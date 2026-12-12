// src/db/database.ts
import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseAsync } from "expo-sqlite";

import { appSettings, savedArtworks } from "./schema";

export const db = (async () => {
  const sqlite = await openDatabaseAsync("pocket-gallery.db");

  // Create saved artworks table if it doesn't exist
  await sqlite.execAsync(`
    CREATE TABLE IF NOT EXISTS saved_artworks (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      creator TEXT,
      image_url TEXT,
      description TEXT,
      creation_date TEXT,
      culture TEXT,
      technique TEXT,
      department TEXT,
      measurements TEXT,
      collection TEXT,
      creditline TEXT,
      saved_at TEXT NOT NULL
    );
  `);

  // Check existing columns
  const columns = await sqlite.getAllAsync<{ name: string }>(
    "PRAGMA table_info(saved_artworks)"
  );

  const existingColumns = columns.map((column) => column.name);

  // Add missing columns to older databases
  const newColumns = [
    ["description", "TEXT"],
    ["creation_date", "TEXT"],
    ["culture", "TEXT"],
    ["technique", "TEXT"],
    ["department", "TEXT"],
    ["measurements", "TEXT"],
    ["collection", "TEXT"],
    ["creditline", "TEXT"],
    ["local_image_uri", "TEXT"],
  ];

  for (const [columnName, columnType] of newColumns) {
    if (!existingColumns.includes(columnName)) {
      await sqlite.execAsync(
        `ALTER TABLE saved_artworks ADD COLUMN ${columnName} ${columnType};`
      );
    }
  }

  // Create app settings table
  await sqlite.execAsync(`
    CREATE TABLE IF NOT EXISTS app_settings (
      setting_key TEXT PRIMARY KEY,
      setting_value TEXT NOT NULL
    );
  `);

  return drizzle(sqlite, {
    schema: { savedArtworks, appSettings },
  });
})();
