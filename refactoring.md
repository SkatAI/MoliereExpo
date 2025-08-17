# Refactoring Report for Molière Mobile App

This report outlines several refactoring strategies to improve the performance, readability, and maintainability of the Molière mobile application. The suggestions are based on a review of the existing codebase.

## 1. Database Initialization

**Issue:**

The current implementation of `getDatabase` in `src/services/database.ts` copies the pre-populated `moliere.db` file from the app's assets to the document directory every time the application starts. This is an unnecessary and inefficient operation, as the database only needs to be copied once when the app is first launched.

**Current Code (`src/services/database.ts`):**

```typescript
// ...
// Load the bundled database asset
const asset = Asset.fromModule(require("../../assets/moliere.db"));
await asset.downloadAsync();

// Copy to documents directory (overwrite if exists)
await FileSystem.copyAsync({
  from: asset.localUri!,
  to: dbPath,
});
// ...
```

**Suggestion:**

Modify the `getDatabase` function to check if the database file already exists in the document directory before attempting to copy it. This will ensure the database is only initialized on the first run.

**Proposed Refactoring:**

```typescript
import * as SQLite from "expo-sqlite";
import * as FileSystem from "expo-file-system";
import { Asset } from "expo-asset";

const DATABASE_NAME = "moliere.db";

let db: SQLite.SQLiteDatabase | null = null;

export const getDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!db) {
    const dbPath = `${FileSystem.documentDirectory}SQLite/${DATABASE_NAME}`;
    const dbFileExists = await FileSystem.getInfoAsync(dbPath);

    if (!dbFileExists.exists) {
      // Ensure SQLite directory exists
      await FileSystem.makeDirectoryAsync(
        `${FileSystem.documentDirectory}SQLite`,
        { intermediates: true },
      );

      // Load the bundled database asset
      const asset = Asset.fromModule(require("../../assets/moliere.db"));
      await asset.downloadAsync();

      // Copy to documents directory
      await FileSystem.copyAsync({
        from: asset.localUri!,
        to: dbPath,
      });
    }

    db = await SQLite.openDatabaseAsync(DATABASE_NAME);
    await db.execAsync("PRAGMA foreign_keys = ON;");
  }
  return db;
};
```

## 2. Data Fetching and Caching

### 2.1. Redundant Data Fetching on the Home Page

**Issue:**

In `App.tsx`, all plays are fetched during application initialization and are available to be passed to the `HomePage` component as route parameters. However, `HomePage.tsx` ignores these parameters and proceeds to fetch the list of all plays again using `getAllPlays()`. This results in a redundant and unnecessary database query every time the user visits the home screen.

**Current Code (`HomePage.tsx`):**

```typescript
// ...
export default function HomePage({ navigation, route }: HomePageProps) {
  const [plays, setPlays] = useState<Play[]>([]);
  // ...
  useEffect(() => {
    const loadPlays = async () => {
      try {
        const allPlays = await getAllPlays(); // Redundant call
        setPlays(allPlays);
      } catch (error) {
        console.error("Error loading plays:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPlays();
    // ...
  }, []);
  // ...
}
```

**Suggestion:**

Remove the data fetching logic from `HomePage.tsx` and use the `plays` array passed via route parameters from `App.tsx`.

**Proposed Refactoring (`HomePage.tsx`):**

```typescript
// ...
type HomePageProps = StackScreenProps<RootStackParamList, "Home">;

export default function HomePage({ route }: HomePageProps) {
  const { plays } = route.params; // Use plays from route params
  const [loading, setLoading] = useState(false); // No need for loading state
  const [hasLastViewed, setHasLastViewed] = useState(false);
  const { handlePlayPress } = usePlayNavigation();
  const { navigateToLastViewed } = useNavigationHistory();

  useEffect(() => {
    const checkLastViewed = async () => {
      const history = await getNavigationHistory();
      setHasLastViewed(!!history);
    };

    checkLastViewed();
  }, []);
  //...
}
```

### 2.2. Lack of Caching for Database Queries

**Issue:**

The `playService.ts` does not implement any form of caching. This means that every call to functions like `getPlayCharacters` or `getPlayStructure` results in a database query, even if the same data has been requested recently. For data that does not change during the app's lifecycle, this is inefficient.

**Suggestion:**

Implement a simple in-memory caching mechanism to store the results of database queries. This will reduce the number of database queries and improve the responsiveness of the UI, especially when navigating between screens.

**Proposed Refactoring (`playService.ts` with a simple cache):**

```typescript
import { getDatabase } from "./database";
import { Play, Character, Verse, ActStructure, Scene } from "../types";
import { processPlayText } from "../utils/textUtils";

// Simple in-memory cache
const cache = new Map<string, any>();

async function getCached<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  if (cache.has(key)) {
    return cache.get(key) as T;
  }
  const data = await fetcher();
  cache.set(key, data);
  return data;
}

// ===== PLAY OPERATIONS =====

export const getAllPlays = async (): Promise<Play[]> => {
  return getCached("allPlays", async () => {
    const db = await getDatabase();
    const result = await db.getAllAsync<Play>(
      "SELECT * FROM plays ORDER BY play_key",
    );

    return result.map((play) => ({
      ...play,
      quote: processPlayText(play.quote),
      presentation: play.presentation
        ? processPlayText(play.presentation)
        : play.presentation,
      summary: processPlayText(play.summary),
      detailed_summary: play.detailed_summary
        ? processPlayText(play.detailed_summary)
        : play.detailed_summary,
    }));
  });
};

// ... apply the same pattern to other functions like getPlayCharacters, getPlayStructure etc.

export const getPlayCharacters = async (
  playKey: string,
): Promise<Character[]> => {
  return getCached(`characters_${playKey}`, async () => {
    const db = await getDatabase();
    return db.getAllAsync<Character>(
      "SELECT * FROM characters WHERE play_key = ? ORDER BY featured DESC, name ASC",
      [playKey],
    );
  });
};
```

## 3. Search Functionality

**Issue:**

The `searchVerses` function in `playService.ts` performs a search using the `LIKE` operator with leading and trailing wildcards (`%query%`). This type of query is inefficient on large datasets as it cannot utilize database indexes, resulting in a full table scan for every search operation. This can lead to slow search performance as the amount of data grows.

**Current Code (`playService.ts`):**

```typescript
// ...
export const searchVerses = async (query: string): Promise<Verse[]> => {
  const db = await getDatabase();
  const searchTerm = `%${query}%`;
  const result = await db.getAllAsync<Verse>(
    "SELECT * FROM verses WHERE original LIKE ? OR modern LIKE ? ORDER BY play_key, act, scene, verse_id",
    [searchTerm, searchTerm],
  );
  return result;
};
```

**Suggestion:**

For an efficient text search, it's recommended to use SQLite's FTS5 (Full-Text Search) extension. This involves creating a virtual FTS table with the content that needs to be searched and then using the `MATCH` operator for fast, indexed searches.

**Proposed Refactoring:**

**Step 1: Update the Database Schema**

The database `moliere.db` would need to be updated to include an FTS5 virtual table. This is typically done once during the database creation.

```sql
-- Create a virtual table for full-text search on verses
CREATE VIRTUAL TABLE verses_fts USING fts5(
    original,
    modern,
    content='verses',
    content_rowid='id'
);

-- Populate the FTS table with data from the verses table
INSERT INTO verses_fts(rowid, original, modern)
SELECT id, original, modern FROM verses;
```

**Step 2: Update the Search Function**

Modify the `searchVerses` function to use the new FTS table.

```typescript
// src/services/playService.ts

// ...
export const searchVerses = async (query: string): Promise<Verse[]> => {
  const db = await getDatabase();
  // The query needs to be formatted for FTS5. This is a simple case.
  // For more complex queries, you might need to process the query string.
  const ftsQuery = `"${query}"*`;
  const result = await db.getAllAsync<Verse>(
    `SELECT v.*
     FROM verses v
     JOIN verses_fts fts ON v.id = fts.rowid
     WHERE fts.verses_fts MATCH ?
     ORDER BY v.play_key, v.act, v.scene, v.verse_id`,
    [ftsQuery],
  );
  return result;
};
```

This approach will be significantly more performant and provide a better user experience for the search feature.

## 4. Code Structure and Readability

**Issue:**

In `src/services/playService.ts`, every exported function begins with a call to `await getDatabase()`. This leads to repetitive code and makes the service harder to test, as each function is tightly coupled to the `getDatabase` implementation.

**Current Code (`playService.ts`):**

```typescript
export const getAllPlays = async (): Promise<Play[]> => {
  const db = await getDatabase();
  // ...
};

export const getPlayCharacters = async (playKey: string): Promise<Character[]> => {
  const db = await getDatabase();
  // ...
};

// ... and so on for every function
```

**Suggestion:**

Refactor `playService.ts` into a class-based service. This allows the database instance to be retrieved once in the constructor and reused across all methods. This approach improves code readability, reduces repetition, and makes the service easier to manage and test (e.g., by allowing a mock database to be injected).

**Proposed Refactoring (`playService.ts` as a class):**

```typescript
import { SQLiteDatabase } from "expo-sqlite";
import { getDatabase } from "./database";
import { Play, Character, /* ... */ } from "../types";
import { processPlayText } from "../utils/textUtils";

export class PlayService {
  private db: SQLiteDatabase;

  private constructor(db: SQLiteDatabase) {
    this.db = db;
  }

  static async create(): Promise<PlayService> {
    const db = await getDatabase();
    return new PlayService(db);
  }

  async getAllPlays(): Promise<Play[]> {
    const result = await this.db.getAllAsync<Play>(
      "SELECT * FROM plays ORDER BY play_key",
    );
    // ... processing logic
    return result;
  }

  async getPlayCharacters(playKey: string): Promise<Character[]> {
    return this.db.getAllAsync<Character>(
      "SELECT * FROM characters WHERE play_key = ? ORDER BY featured DESC, name ASC",
      [playKey],
    );
  }

  // ... other methods
}

// Usage in the app would be updated to create an instance of the service
// For example, in App.tsx:
// const playService = await PlayService.create();
```

This change would make the service more robust and align it with common object-oriented design patterns.
