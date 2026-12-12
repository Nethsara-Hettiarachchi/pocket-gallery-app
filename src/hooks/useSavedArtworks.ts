// src/hooks/useSavedArtworks.ts



import { desc, eq } from "drizzle-orm";
import { useCallback, useEffect, useState } from "react";

import { db } from "../db/database";
import { savedArtworks } from "../db/schema";
import { deleteImageLocally, saveImageLocally } from "../utils/imageStorage";

type ArtworkToSave = {
  id: number;
  title: string;
  creator: unknown;
  imageUrl: string | null;
  description?: unknown;
  creationDate?: unknown;
  culture?: unknown;
  technique?: unknown;
  department?: unknown;
  measurements?: unknown;
  collection?: unknown;
  creditline?: unknown;
};

function toDatabaseText(value: unknown): string | null {
  if (value === null || value === undefined) {
    return null;
  }

  if (typeof value === "string") {
    return value;
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => toDatabaseText(item))
      .filter(Boolean)
      .join(", ");
  }

  if (typeof value === "object") {
    const obj = value as Record<string, unknown>;

    return Object.values(obj)
      .map((item) => toDatabaseText(item))
      .filter(Boolean)
      .join(", ");
  }

  return null;
}

export function useSavedArtworks() {
  const [artworks, setArtworks] = useState<
    (typeof savedArtworks.$inferSelect)[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSavedArtworks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const database = await db;

      const result = await database
        .select()
        .from(savedArtworks)
        .orderBy(desc(savedArtworks.savedAt));

      setArtworks(result);
    } catch (err) {
      setError("Could not load saved artworks.");
      console.log("DATABASE LOAD ERROR:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveArtwork = useCallback(
    async (artwork: ArtworkToSave) => {
      try {
        setError(null);

        const database = await db;

        // Download and store the artwork image locally.
        const localImageUri = await saveImageLocally(
          artwork.imageUrl,
          artwork.id
        );

        await database
          .insert(savedArtworks)
          .values({
            id: artwork.id,
            title: artwork.title,
            creator: toDatabaseText(artwork.creator),
            imageUrl: artwork.imageUrl,
            localImageUri,
            description: toDatabaseText(artwork.description),
            creationDate: toDatabaseText(artwork.creationDate),
            culture: toDatabaseText(artwork.culture),
            technique: toDatabaseText(artwork.technique),
            department: toDatabaseText(artwork.department),
            measurements: toDatabaseText(artwork.measurements),
            collection: toDatabaseText(artwork.collection),
            creditline: toDatabaseText(artwork.creditline),
            savedAt: new Date().toISOString(),
          })
          .onConflictDoUpdate({
            target: savedArtworks.id,
            set: {
              title: artwork.title,
              creator: toDatabaseText(artwork.creator),
              imageUrl: artwork.imageUrl,
              localImageUri,
              description: toDatabaseText(artwork.description),
              creationDate: toDatabaseText(artwork.creationDate),
              culture: toDatabaseText(artwork.culture),
              technique: toDatabaseText(artwork.technique),
              department: toDatabaseText(artwork.department),
              measurements: toDatabaseText(artwork.measurements),
              collection: toDatabaseText(artwork.collection),
              creditline: toDatabaseText(artwork.creditline),
            },
          });

        await loadSavedArtworks();
      } catch (err) {
        setError("Could not save artwork.");

        console.log(
          "DATABASE SAVE ERROR:",
          err instanceof Error ? err.stack : String(err)
        );
      }
    },
    [loadSavedArtworks]
  );

  const removeArtwork = useCallback(async (id: number) => {
  try {
    setError(null);

    const database = await db;

    // Find the saved artwork before deleting its database record.
    const [artworkToRemove] = await database
      .select()
      .from(savedArtworks)
      .where(eq(savedArtworks.id, id));

    // Delete the locally stored image.
    if (artworkToRemove?.localImageUri) {
      await deleteImageLocally(artworkToRemove.localImageUri);
    }

    // Delete the artwork from SQLite.
    await database
      .delete(savedArtworks)
      .where(eq(savedArtworks.id, id));

    await loadSavedArtworks();
  } catch (err) {
    setError("Could not remove artwork.");
    console.log("DATABASE REMOVE ERROR:", err);
  }
}, [loadSavedArtworks]);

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