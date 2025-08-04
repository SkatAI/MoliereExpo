import * as SQLite from "expo-sqlite";
import * as FileSystem from "expo-file-system";
import { Asset } from "expo-asset";

const DATABASE_NAME = "moliere.db";

let db: SQLite.SQLiteDatabase | null = null;

export const getDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!db) {
    const dbPath = `${FileSystem.documentDirectory}SQLite/${DATABASE_NAME}`;

    // Ensure SQLite directory exists
    await FileSystem.makeDirectoryAsync(
      `${FileSystem.documentDirectory}SQLite`,
      { intermediates: true },
    );

    // Load the bundled database asset
    const asset = Asset.fromModule(require("../../assets/moliere.db"));
    await asset.downloadAsync();

    // Copy to documents directory (overwrite if exists)
    await FileSystem.copyAsync({
      from: asset.localUri!,
      to: dbPath,
    });

    db = await SQLite.openDatabaseAsync(DATABASE_NAME);
    await db.execAsync("PRAGMA foreign_keys = ON;");
  }
  return db;
};
