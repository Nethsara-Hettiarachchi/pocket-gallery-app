// src/hooks/useArtworks.ts


import { useCallback, useEffect, useState } from "react";

import {
  Artwork,
  searchArtworks,
} from "../api/museum";

import { useAppSettings } from "./useAppSettings";

const NORMAL_PAGE_SIZE = 20;
const DATA_SAVER_PAGE_SIZE = 8;
const DEBOUNCE_DELAY = 400;

export function useArtworks(query: string) {
  const { settings } = useAppSettings();

  const pageSize = settings.dataSaver
    ? DATA_SAVER_PAGE_SIZE
    : NORMAL_PAGE_SIZE;

  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const [search, setSearch] = useState({
    query: "",
    skip: 0,
  });

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      const newQuery = query.trim();

      setSearch((current) =>
        current.query === newQuery
          ? current
          : { query: newQuery, skip: 0 }
      );
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timer);
  }, [query]);

  // Reset pagination when Data Saver changes
  useEffect(() => {
    setSearch((current) =>
      current.skip === 0
        ? current
        : { ...current, skip: 0 }
    );
  }, [pageSize]);

  // Fetch artworks
  useEffect(() => {
    if (!search.query) {
      setArtworks([]);
      setTotal(0);
      setError(null);
      setLoading(false);
      setLoadingMore(false);
      return;
    }

    const controller = new AbortController();
    const isFirstPage = search.skip === 0;

    async function loadArtworks() {
      try {
        if (isFirstPage) {
          setLoading(true);
          setArtworks([]);
          setTotal(0);
        } else {
          setLoadingMore(true);
        }

        setError(null);

        const result = await searchArtworks(
          search.query,
          search.skip,
          pageSize,
          controller.signal
        );

        if (controller.signal.aborted) return;

        setArtworks((current) =>
          isFirstPage
            ? result.items
            : [...current, ...result.items]
        );

        setTotal(result.total);
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error("Artwork loading error:", err);
          setError("Unable to load artworks. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          setLoadingMore(false);
        }
      }
    }

    loadArtworks();

    return () => controller.abort();
  }, [search, pageSize,retryCount]);

  // Retry the current artwork request
const retry = useCallback(() => {
  setError(null);
  setRetryCount((current) => current + 1);
}, []);

  // Load next page
  const loadMore = useCallback(() => {
    if (
      loading ||
      loadingMore ||
      artworks.length >= total ||
      !search.query
    ) {
      return;
    }

    setSearch((current) => ({
      ...current,
      skip: current.skip + pageSize,
    }));
  }, [
    loading,
    loadingMore,
    artworks.length,
    total,
    search.query,
    pageSize,
  ]);

  return {
    artworks,
    total,
    loading,
    loadingMore,
    error,
    loadMore,
    retry,
    hasMore: artworks.length < total,
  };
}
