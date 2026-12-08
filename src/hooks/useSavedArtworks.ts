// src/hooks/useSavedArtworks.ts

import { desc, eq } from "drizzle-orm";
import { useCallback, useEffect, useState } from "react";

import type { Artwork } from "../api/museum";
import { db } from "../db/database";
import { savedArtworks } from "../db/schema";

export function useSavedArtworks() {
  const [artworks, setArtworks] = useState<
    (typeof savedArtworks.$inferSelect)[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load saved artworks from SQLite
  const loadSavedArtworks = useCallback(async () => {
  try {
    setLoading(true);
    setError(null);

    const database = await db;
    console.log("DATABASE READY:", !!database);
    console.log("TABLE:", savedArtworks);
    console.log("TABLE COLUMNS:", Object.keys(savedArtworks));
    console.log("SAVED AT COLUMN:", savedArtworks.savedAt);

    const result = await database
      .select()
      .from(savedArtworks)
      .orderBy(desc(savedArtworks.savedAt));

    setArtworks(result);
  } catch (err) {
    setError("Could not load saved artworks.");
    console.log(
    "DATABASE LOAD ERROR:",
    err instanceof Error ? err.stack : String(err)
    );
  } finally {
    setLoading(false);
  }
}, []);

  // Save an artwork to SQLite
 const saveArtwork = useCallback(async (artwork: Artwork) => {
  try {
    setError(null);

    const database = await db;

    await database
      .insert(savedArtworks)
      .values({
        id: artwork.id,
        title: artwork.title,
        creator: artwork.creator,
        imageUrl: artwork.imageUrl,
        savedAt: new Date().toISOString(),
      })
      .onConflictDoNothing();

    await loadSavedArtworks();
  } catch (err) {
    setError("Could not save artwork.");
    console.log("DATABASE SAVE ERROR:", String(err));
  }
}, [loadSavedArtworks]);

  // Remove an artwork from SQLite
  const removeArtwork = useCallback(async (id: number) => {
  try {
    setError(null);

    const database = await db;

    await database
      .delete(savedArtworks)
      .where(eq(savedArtworks.id, id));

    await loadSavedArtworks();
  } catch (err) {
    setError("Could not remove artwork.");
    console.log("DATABASE REMOVE ERROR:", String(err));
  }
}, [loadSavedArtworks]);

  // Load saved artworks when the hook is first used
  useEffect(() => {
    loadSavedArtworks();
  }, [loadSavedArtworks]);

  return {
    artworks,
    loading,
    error,
    saveArtwork,
    removeArtwork,
    loadSavedArtworks,
  };
}