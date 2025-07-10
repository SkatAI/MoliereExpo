import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';

const DATABASE_NAME = 'moliere.db';
const DATABASE_VERSION = 1;

let db: SQLite.SQLiteDatabase | null = null;

export const initDatabase = async (): Promise<SQLite.SQLiteDatabase | null> => {
  if (Platform.OS === 'web') {
    console.log('SQLite not supported on web platform - using mock implementation');
    return null;
  }

  if (db) return db;

  db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  
  // Enable foreign keys
  await db.execAsync('PRAGMA foreign_keys = ON;');
  
  await createTables();
  return db;
};

export const getDatabase = async (): Promise<SQLite.SQLiteDatabase | null> => {
  if (Platform.OS === 'web') {
    return null;
  }
  
  if (!db) {
    return await initDatabase();
  }
  return db;
};

const createTables = async () => {
  if (!db) throw new Error('Database not initialized');

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS plays (
      play_key TEXT PRIMARY KEY,
      title TEXT,
      slug TEXT,
      subtitle TEXT,
      quote TEXT,
      presentation TEXT,
      summary TEXT
    );

    CREATE TABLE IF NOT EXISTS characters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      play_key TEXT,
      name TEXT,
      avatar TEXT,
      bio TEXT,
      long_bio TEXT,
      featured BOOLEAN,
      slug TEXT
    );

    CREATE TABLE IF NOT EXISTS scenes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      play_key TEXT,
      act INTEGER,
      scene INTEGER,
      title TEXT,
      personnages TEXT,
      subtitle TEXT,
      summary TEXT
    );

    CREATE TABLE IF NOT EXISTS verses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      play_key TEXT,
      verse_id INTEGER,
      act INTEGER,
      scene INTEGER,
      char TEXT,
      original TEXT,
      modern TEXT
    );
  `);

  console.log('Database tables created successfully');
};

