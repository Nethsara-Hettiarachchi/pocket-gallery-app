// src/db/database.ts

import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseAsync } from "expo-sqlite";

import { appSettings, savedArtworks } from "./schema";

export const db = (async () => {
  const sqlite = await openDatabaseAsync("pocket-gallery.db");

  // Create saved artworks table
  await sqlite.execAsync(`
    CREATE TABLE IF NOT EXISTS saved_artworks (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      creator TEXT,
      image_url TEXT,
      saved_at TEXT NOT NULL
    );
  `);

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
