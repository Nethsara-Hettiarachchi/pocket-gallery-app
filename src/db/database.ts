// src/db/database.ts
import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseAsync } from "expo-sqlite";

import { savedArtworks } from "./schema";

// Open the database
export const db = (async () => {
  const sqlite = await openDatabaseAsync("pocket-gallery.db");

  await sqlite.execAsync(`
    CREATE TABLE IF NOT EXISTS saved_artworks (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      creator TEXT,
      image_url TEXT,
      saved_at TEXT NOT NULL
    );
  `);

  // Pass the table directly to Drizzle
  return drizzle(sqlite, {
    schema: { savedArtworks },
  });
})();