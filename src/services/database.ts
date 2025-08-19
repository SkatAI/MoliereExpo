import * as SQLite from "expo-sqlite";

const DATABASE_NAME = "moliere.db";

let db: SQLite.SQLiteDatabase | null = null;

export const getDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!db) {
    // The `asset` option handles copying the database from the app bundle/APK
    // to the appropriate location on the device.
    db = await SQLite.openDatabaseAsync(DATABASE_NAME, {
      asset: require("../../assets/moliere.db"),
    });
    await db.execAsync("PRAGMA foreign_keys = ON;");
  }
  return db;
};
