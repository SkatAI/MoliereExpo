import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'moliere.db');

let db: Database.Database | null = null;

export const initServerDatabase = (): Database.Database => {
  if (db) return db;
  
  db = new Database(DB_PATH);
  db.pragma('foreign_keys = ON');
  
  return db;
};

export const getServerDatabase = (): Database.Database => {
  if (!db) {
    return initServerDatabase();
  }
  return db;
};

export const closeDatabase = () => {
  if (db) {
    db.close();
    db = null;
  }
};