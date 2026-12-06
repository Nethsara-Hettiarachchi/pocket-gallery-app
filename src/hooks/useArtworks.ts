
import { useEffect, useState } from "react";
import { Artwork, searchArtworks } from "../api/museum";

export function useArtworks() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadArtworks() {
      try {
        setLoading(true);
        setError(null);

        const result = await searchArtworks("cat", 0, 20);

        setArtworks(result.items);
      } catch {
        setError("Unable to load artworks.");
      } finally {
        setLoading(false);
      }
    }

    loadArtworks();
  }, []);

  return { artworks, loading, error };
}
