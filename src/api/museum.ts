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

export type ArtworkDetails = {
  id: number;
  title: string;
  creator: string | null;
  imageUrl: string | null;
  creationDate: string | null;
  culture: string | null;
  technique: string | null;
  department: string | null;
  measurements: string | null;
  creditline: string | null;
  description: string | null;
  collection: string | null;
};

type ApiArtworkDetails = {
  id: number;
  title: string;
  creators?: { description?: string }[];
  images?: {
    web?: { url?: string };
  } | null;
  creation_date?: string;
  culture?: string;
  technique?: string;
  department?: string;
  measurements?: string;
  creditline?: string;
  wall_description?: string;
  collection?: string;
};

type ArtworkDetailsResponse = {
  data: ApiArtworkDetails;
};

export async function getArtworkById(
  id: string,
  signal?: AbortSignal
): Promise<ArtworkDetails> {
  const url =
    Platform.OS === "web"
      ? `${BASE}?id=${encodeURIComponent(id)}`
      : `${BASE}${encodeURIComponent(id)}`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Unable to load artwork details");
  }

  const json: ArtworkDetailsResponse = await response.json();
  const artwork = json.data;

  return {
    id: artwork.id,
    title: artwork.title,
    creator: artwork.creators?.[0]?.description ?? null,
    imageUrl: artwork.images?.web?.url ?? null,
    creationDate: artwork.creation_date ?? null,
    culture: artwork.culture ?? null,
    technique: artwork.technique ?? null,
    department: artwork.department ?? null,
    measurements: artwork.measurements ?? null,
    creditline: artwork.creditline ?? null,
    description: artwork.wall_description ?? null,
    collection: artwork.collection ?? null,
  };
}
