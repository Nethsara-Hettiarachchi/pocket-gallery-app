// src/hooks/useArtworks.ts

import { useEffect, useState } from "react";

import {
    Artwork,
    searchArtworks,
} from "../api/museum";

export function useArtworks(query: string) {
  const [artworks, setArtworks] = useState<Artwork[]>([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setArtworks([]);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    async function loadArtworks() {
      try {
        setLoading(true);
        setError(null);

        const result = await searchArtworks(
          query,
          0,
          20,
          controller.signal
        );
        

        setArtworks(result.items);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError("Unable to load artworks. Please try again.");
        }
      } 
      finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadArtworks();

    return () => {
      controller.abort();
    };
  }, [query]);

  return {
    artworks,
    loading,
    error,
  };
}
