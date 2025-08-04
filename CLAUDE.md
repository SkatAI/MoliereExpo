# Claude Code Instructions for Molière Mobile App

## Project Overview

This is a React Native Expo app for reading Molière's plays in modern French. The app uses React Native Paper v5 for UI components and SQLite for data storage.

## Tech Stack

- **Framework**: React Native with Expo (~53.0.17)
- **UI Library**: React Native Paper v5 (Material Design 3)
- **Navigation**: React Navigation v7 (Stack Navigator)
- **Database**: SQLite with expo-sqlite
- **Language**: TypeScript
- **State Management**: React hooks (useState, useEffect)

## Architecture Rules

### 1. Styling Guidelines

- **ALWAYS** use React Native Paper's theme system with `useTheme()` hook
- **NEVER** hardcode colors, spacing, or font sizes
- Use theme values: `theme.colors.primary`, `theme.spacing.medium`, etc.
- Place StyleSheet inside component functions to access theme values
- Prefer Paper's built-in variants over custom styling
- avoid styleSheet.create

### 2. Component Structure

```
src/
  components/     # React components
  services/       # Database and business logic
  types/          # TypeScript interfaces
```

### 3. Navigation

- Use Stack Navigator for main navigation
- Pass typed params: `RootStackParamList`
- Hide default headers: `screenOptions={{ headerShown: false }}`
- Use Paper's `Appbar` component for custom headers

### 4. Database

- All database operations in `src/services/`
- Use async/await for database calls
- Handle errors with try/catch blocks
- Initialize database in app startup

### 5. TypeScript

- Define interfaces in `src/types/index.ts`
- Use proper typing for navigation props
- Type all function parameters and return values

## Banned Practices

- ❌ Hardcoded colors (`#1976d2`)
- ❌ Hardcoded spacing (`marginTop: 16`)
- ❌ Inline styles for complex styling
- ❌ Direct database imports in components
- ❌ Missing TypeScript types
- ❌ Using React Native components when Paper alternatives exist

## Preferred Patterns

- ✅ `useTheme()` for all styling
- ✅ Paper components (`Surface`, `Card`, `Text`)
- ✅ Semantic color names (`theme.colors.primary`)
- ✅ Service layer for database operations
- ✅ Proper navigation typing
- ✅ Error handling with try/catch

## When Adding New Features

1. Check if Paper has a built-in component
2. Use theme values for styling
3. Add proper TypeScript types
4. Update navigation types if needed
5. Handle loading and error states
6. Test on multiple screen sizes

## Styling

- avoid any css style
- only use default Paper theme

## prettier

After finishing your tasks, always run prettier to format the code.

```
npx prettier . --write
```

## prevent memory leaks

In order to avoid memory leaks follow these rules

**Always cleanup in useEffect:**

- Return cleanup function for timers, listeners, fetch, events
- Cancel async operations with AbortController on unmount
- Clear setTimeout, setInterval, animation frames on unmount
- Remove all event listeners on unmount

**State & Navigation:**

- Don't hold refs, state, or navigation params after unmount
- Clean up navigation listeners in custom hooks
- Limit array/object growth in state - set max sizes

**Performance:**

- Never nest FlatList/SectionList in same-orientation ScrollView
- Use useCallback for event handlers passed to children
- Use useMemo for expensive calculations
- Load fonts/images once at app start, not in components

**Database (SQLite):**

- Always close database connections in cleanup
- Clean up prepared statements after use

## Custom Memory Leak Prevention Hooks

**useAbortController** - For async operations:

```tsx
import { useAbortController } from "../hooks/useAbortController";

// Use for database calls, API requests, timers
const { signal, abort, getAbortController } = useAbortController();

useEffect(() => {
  const controller = getAbortController();
  fetchData(controller.signal);
  // Automatic cleanup on unmount
}, []);
```

**useLimitedSet/useLimitedMap** - For bounded state:

```tsx
import { useLimitedSet } from "../hooks/useLimitedState";

// Replaces useState<Set> with automatic size limits
const expandedItems = useLimitedSet<string>(50); // max 50 items
expandedItems.add(id);
expandedItems.toggle(id);
expandedItems.has(id);
```

**When to use:**

- `useAbortController`: All async operations (database, fetch, timers)
- `useLimitedSet`: User interaction state (expanded items, selections)
- `useLimitedMap`: Caching, lookups, computed values

## Snackbar Context

**useSnackbar** - For showing user feedback messages:

```tsx
import { useSnackbar } from "../contexts/SnackbarContext";

const { showSnackbar } = useSnackbar();

// Show a message with default duration (4 seconds)
showSnackbar("Action completed successfully");

// Show a message with custom duration
showSnackbar("This will show longer", Snackbar.DURATION_LONG);
```

The SnackbarProvider is already configured in App.tsx and provides:

- Automatic dismissal after duration
- Positioned at bottom with 100px margin from bottom
- Uses theme colors for consistent styling
- Portal component ensures it appears above all other content

## Red Flags

- No cleanup function in useEffect
- Growing arrays/objects with no size limit
- Lists getting slower over time
- RAM usage increasing during navigation

## General

- ask me clarifying questions before jumping into implementation
- don't be a sycophant. Critisize my code when relevant.
- respect DRY, YAGNI, KISS principles. Do not overengineer.
