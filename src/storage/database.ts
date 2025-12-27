import * as SQLite from "expo-sqlite";

const DB_NAME = "vault.db";

export const db = SQLite.openDatabaseSync(DB_NAME);

/**
 * Initializes the database and creates tables
 */
export function initDatabase(): void {
  db.execSync(
    `
    CREATE TABLE IF NOT EXISTS vault_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      username TEXT,
      password TEXT NOT NULL,
      notes TEXT,
      created_at INTEGER
    );
    `
  );
}
