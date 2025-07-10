import { getServerDatabase } from './database';
import { Play, Character, Verse, ActStructure, SceneInfo } from '../types';

// ===== PLAY OPERATIONS =====

export const getAllPlays = (): Play[] => {
  const db = getServerDatabase();
  const stmt = db.prepare('SELECT * FROM plays ORDER BY play_key');
  return stmt.all() as Play[];
};

export const getPlay = (playKey: string): Play | null => {
  const db = getServerDatabase();
  const stmt = db.prepare('SELECT * FROM plays WHERE play_key = ?');
  return stmt.get(playKey) as Play || null;
};

// ===== SCENE OPERATIONS =====

export const getPlayScenes = (playKey: string): SceneInfo[] => {
  const db = getServerDatabase();
  const stmt = db.prepare('SELECT * FROM scenes WHERE play_key = ? ORDER BY act, scene');
  return stmt.all(playKey) as SceneInfo[];
};

export const getSceneInfo = (playKey: string, act: number, scene: number): SceneInfo | null => {
  const db = getServerDatabase();
  const stmt = db.prepare('SELECT * FROM scenes WHERE play_key = ? AND act = ? AND scene = ?');
  return stmt.get(playKey, act, scene) as SceneInfo || null;
};

// ===== CHARACTER OPERATIONS =====

export const getPlayCharacters = (playKey: string): Character[] => {
  const db = getServerDatabase();
  const stmt = db.prepare('SELECT * FROM characters WHERE play_key = ? ORDER BY featured DESC, name ASC');
  return stmt.all(playKey) as Character[];
};

export const getFeaturedCharacters = (playKey: string): Character[] => {
  const db = getServerDatabase();
  const stmt = db.prepare('SELECT * FROM characters WHERE play_key = ? AND featured = 1 ORDER BY name ASC');
  return stmt.all(playKey) as Character[];
};

export const getCharacter = (slug: string): Character | null => {
  const db = getServerDatabase();
  const stmt = db.prepare('SELECT * FROM characters WHERE slug = ?');
  return stmt.get(slug) as Character || null;
};

// ===== VERSE OPERATIONS =====

export const getSceneVerses = (playKey: string, act: number, scene: number): Verse[] => {
  const db = getServerDatabase();
  const stmt = db.prepare(
    'SELECT * FROM verses WHERE play_key = ? AND act = ? AND scene = ? ORDER BY verse_id ASC'
  );
  return stmt.all(playKey, act, scene) as Verse[];
};

export const getCharacterVerses = (char: string): Verse[] => {
  const db = getServerDatabase();
  const stmt = db.prepare(
    'SELECT * FROM verses WHERE char = ? ORDER BY play_key, act, scene, verse_id ASC'
  );
  return stmt.all(char) as Verse[];
};

// ===== COMPUTED NAVIGATION =====

export const getPlayStructure = (playKey: string): ActStructure[] => {
  const db = getServerDatabase();
  const stmt = db.prepare(
    'SELECT DISTINCT act, scene FROM verses WHERE play_key = ? ORDER BY act, scene'
  );
  const result = stmt.all(playKey) as { act: number; scene: number }[];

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
    scenes: scenes.sort((a, b) => a - b)
  }));
};

// ===== SEARCH OPERATIONS =====

export const searchVerses = (query: string): Verse[] => {
  const db = getServerDatabase();
  const searchTerm = `%${query}%`;
  const stmt = db.prepare(
    'SELECT * FROM verses WHERE original LIKE ? OR modern LIKE ? ORDER BY play_key, act, scene, verse_id'
  );
  return stmt.all(searchTerm, searchTerm) as Verse[];
};