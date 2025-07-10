import { getDatabase } from './database';
import { Play, Character, Verse, ActStructure, SceneInfo } from '../types';
import { Platform } from 'react-native';

// ===== PLAY OPERATIONS =====

export const getAllPlays = async (): Promise<Play[]> => {
  if (Platform.OS === 'web') {
    try {
      const response = await fetch('http://localhost:3001/api/plays');
      if (!response.ok) {
        console.error('API Error:', response.status);
        return [];
      }
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch from API:', error);
      return [];
    }
  }
  
  const db = await getDatabase();
  if (!db) return [];
  
  const result = await db.getAllAsync<Play>('SELECT * FROM plays ORDER BY play_key');
  return result;
};

export const getPlay = async (playKey: string): Promise<Play | null> => {
  const db = await getDatabase();
  if (!db) return null;
  
  const result = await db.getFirstAsync<Play>('SELECT * FROM plays WHERE play_key = ?', [playKey]);
  return result || null;
};

// ===== CHARACTER OPERATIONS =====

export const getPlayCharacters = async (playKey: string): Promise<Character[]> => {
  const db = await getDatabase();
  if (!db) return [];
  
  const result = await db.getAllAsync<Character>(
    'SELECT * FROM characters WHERE play_key = ? ORDER BY featured DESC, name ASC',
    [playKey]
  );
  return result;
};

export const getFeaturedCharacters = async (playKey: string): Promise<Character[]> => {
  const db = await getDatabase();
  if (!db) return [];
  
  const result = await db.getAllAsync<Character>(
    'SELECT * FROM characters WHERE play_key = ? AND featured = 1 ORDER BY name ASC',
    [playKey]
  );
  return result;
};

export const getCharacter = async (slug: string): Promise<Character | null> => {
  const db = await getDatabase();
  if (!db) return null;
  
  const result = await db.getFirstAsync<Character>('SELECT * FROM characters WHERE slug = ?', [slug]);
  return result || null;
};

// ===== SCENE OPERATIONS =====

export const getPlayScenes = async (playKey: string): Promise<SceneInfo[]> => {
  const db = await getDatabase();
  if (!db) return [];
  
  const result = await db.getAllAsync<SceneInfo>(
    'SELECT * FROM scenes WHERE play_key = ? ORDER BY act, scene',
    [playKey]
  );
  return result;
};

export const getSceneInfo = async (playKey: string, act: number, scene: number): Promise<SceneInfo | null> => {
  const db = await getDatabase();
  if (!db) return null;
  
  const result = await db.getFirstAsync<SceneInfo>(
    'SELECT * FROM scenes WHERE play_key = ? AND act = ? AND scene = ?',
    [playKey, act, scene]
  );
  return result || null;
};

// ===== VERSE OPERATIONS =====

export const getSceneVerses = async (playKey: string, act: number, scene: number): Promise<Verse[]> => {
  const db = await getDatabase();
  if (!db) return [];
  
  const result = await db.getAllAsync<Verse>(
    'SELECT * FROM verses WHERE play_key = ? AND act = ? AND scene = ? ORDER BY verse_id ASC',
    [playKey, act, scene]
  );
  return result;
};

export const getCharacterVerses = async (char: string): Promise<Verse[]> => {
  const db = await getDatabase();
  if (!db) return [];
  
  const result = await db.getAllAsync<Verse>(
    'SELECT * FROM verses WHERE char = ? ORDER BY play_key, act, scene, verse_id ASC',
    [char]
  );
  return result;
};

// ===== COMPUTED NAVIGATION =====

export const getPlayStructure = async (playKey: string): Promise<ActStructure[]> => {
  const db = await getDatabase();
  if (!db) return [];
  
  const result = await db.getAllAsync<{act: number, scene: number}>(
    'SELECT DISTINCT act, scene FROM verses WHERE play_key = ? ORDER BY act, scene',
    [playKey]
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
    scenes: scenes.sort((a, b) => a - b)
  }));
};

// ===== SEARCH OPERATIONS =====

export const searchVerses = async (query: string): Promise<Verse[]> => {
  const db = await getDatabase();
  if (!db) return [];
  
  const searchTerm = `%${query}%`;
  const result = await db.getAllAsync<Verse>(
    'SELECT * FROM verses WHERE original LIKE ? OR modern LIKE ? ORDER BY play_key, act, scene, verse_id',
    [searchTerm, searchTerm]
  );
  return result;
};