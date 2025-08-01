import { getDatabase } from "./database";
import { Play, Character, Verse, ActStructure, Scene } from "../types";
import { processPlayText } from "../utils/textUtils";

// ===== PLAY OPERATIONS =====

export const getAllPlays = async (): Promise<Play[]> => {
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
};

export const getPlay = async (playKey: string): Promise<Play | null> => {
  const db = await getDatabase();
  const result = await db.getFirstAsync<Play>(
    "SELECT * FROM plays WHERE play_key = ?",
    [playKey],
  );

  if (!result) return null;

  return {
    ...result,
    quote: processPlayText(result.quote),
    presentation: result.presentation
      ? processPlayText(result.presentation)
      : result.presentation,
    summary: processPlayText(result.summary),
    detailed_summary: result.detailed_summary
      ? processPlayText(result.detailed_summary)
      : result.detailed_summary,
  };
};

// ===== CHARACTER OPERATIONS =====

export const getPlayCharacters = async (
  playKey: string,
): Promise<Character[]> => {
  const db = await getDatabase();
  const result = await db.getAllAsync<Character>(
    "SELECT * FROM characters WHERE play_key = ? ORDER BY featured DESC, name ASC",
    [playKey],
  );
  return result;
};

export const getFeaturedCharacters = async (
  playKey: string,
): Promise<Character[]> => {
  const db = await getDatabase();
  const result = await db.getAllAsync<Character>(
    "SELECT * FROM characters WHERE play_key = ? AND featured = 1 ORDER BY name ASC",
    [playKey],
  );
  return result;
};

export const getCharacter = async (slug: string): Promise<Character | null> => {
  const db = await getDatabase();
  const result = await db.getFirstAsync<Character>(
    "SELECT * FROM characters WHERE slug = ?",
    [slug],
  );
  return result || null;
};

export const getCharactersBySlugs = async (
  slugs: string[],
): Promise<Character[]> => {
  if (slugs.length === 0) return [];

  try {
    const db = await getDatabase();
    const placeholders = slugs.map(() => "?").join(",");
    const result = await db.getAllAsync<Character>(
      `SELECT * FROM characters WHERE slug IN (${placeholders})`,
      slugs,
    );
    return result;
  } catch (error) {
    console.error("Failed to fetch characters:", error);
    return [];
  }
};

// ===== SCENE OPERATIONS =====

export const getPlayScenes = async (playKey: string): Promise<Scene[]> => {
  console.log("🗄️ [playService] getPlayScenes called for:", playKey);
  const db = await getDatabase();
  const result = await db.getAllAsync<Scene>(
    "SELECT * FROM scenes WHERE play_key = ? ORDER BY act, scene",
    [playKey],
  );
  console.log(
    "🗄️ [playService] getPlayScenes returned:",
    result.length,
    "scenes",
  );
  return result;
};

export const getScene = async (
  playKey: string,
  act: number,
  scene: number,
): Promise<Scene | null> => {
  const db = await getDatabase();
  const result = await db.getFirstAsync<Scene>(
    "SELECT * FROM scenes WHERE play_key = ? AND act = ? AND scene = ?",
    [playKey, act, scene],
  );
  return result || null;
};

// ===== VERSE OPERATIONS =====

export const getSceneVerses = async (
  playKey: string,
  act: number,
  scene: number,
): Promise<Verse[]> => {
  console.log(
    "🗄️ [playService] getSceneVerses called for:",
    playKey,
    "act:",
    act,
    "scene:",
    scene,
  );
  const db = await getDatabase();
  const result = await db.getAllAsync<Verse>(
    "SELECT * FROM verses WHERE play_key = ? AND act = ? AND scene = ? ORDER BY verse_id ASC",
    [playKey, act, scene],
  );
  console.log(
    "🗄️ [playService] getSceneVerses returned:",
    result.length,
    "verses",
  );
  return result;
};

export const getCharacterVerses = async (char: string): Promise<Verse[]> => {
  const db = await getDatabase();
  const result = await db.getAllAsync<Verse>(
    "SELECT * FROM verses WHERE char = ? ORDER BY play_key, act, scene, verse_id ASC",
    [char],
  );
  return result;
};

// ===== COMPUTED NAVIGATION =====

export const getPlayStructure = async (
  playKey: string,
): Promise<ActStructure[]> => {
  const db = await getDatabase();
  const result = await db.getAllAsync<{ act: number; scene: number }>(
    "SELECT DISTINCT act, scene FROM verses WHERE play_key = ? ORDER BY act, scene",
    [playKey],
  );

  // Group scenes by act
  const actMap = new Map<number, number[]>();
  result.forEach(({ act, scene }) => {
    if (!actMap.has(act)) {
      actMap.set(act, []);
    }
    actMap.get(act)!.push(scene);
  });

  // Convert to ActStructure array
  return Array.from(actMap.entries()).map(([act_number, scenes]) => ({
    act_number,
    scenes: scenes.sort((a, b) => a - b),
  }));
};

// ===== SEARCH OPERATIONS =====

export const searchVerses = async (query: string): Promise<Verse[]> => {
  const db = await getDatabase();
  const searchTerm = `%${query}%`;
  const result = await db.getAllAsync<Verse>(
    "SELECT * FROM verses WHERE original LIKE ? OR modern LIKE ? ORDER BY play_key, act, scene, verse_id",
    [searchTerm, searchTerm],
  );
  return result;
};
