// src/api/museum.ts

import { Platform } from "react-native";

const BASE =
  Platform.OS === "web"
    ? "https://pocket-gallery-api.vercel.app/api/artworks"
    : "https://openaccess-api.clevelandart.org/api/artworks/";
    
type ApiArtwork = {
  id: number;
  title: string;
  creators?: {
    description: string;
  }[];
  images: {
    web?: {
      url: string;
    };
  } | null;
};

export type Artwork = {
  id: number;
  title: string;
  creator: string | null;
  imageUrl: string | null;
};

type ApiResponse = {
  info: {
    total: number;
  };
  data: ApiArtwork[];
};

export async function searchArtworks(
  query: string,
  skip: number,
  limit: number,
  signal?: AbortSignal
) {
  const url =
    BASE +
    "?q=" + encodeURIComponent(query) +
    "&has_image=1&cc0=1" +
    "&skip=" + skip +
    "&limit=" + limit +
    "&fields=id,title,creators,images";

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Failed to fetch artworks");
  }

  const json: ApiResponse = await response.json();

  const items: Artwork[] = json.data.map((artwork) => ({
    id: artwork.id,
    title: artwork.title,
    creator: artwork.creators?.[0]?.description ?? null,
    imageUrl: artwork.images?.web?.url ?? null,
  }));

  return {
    total: json.info.total,
    items,
  };
}
