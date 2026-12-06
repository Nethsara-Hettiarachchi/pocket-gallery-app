
const BASE =
  "https://openaccess-api.clevelandart.org/api/artworks/";

type ApiArtwork = {
  id: number;
  title: string;
  creators: { description: string }[];
  images: { web?: { url: string } } | null;
};

export type Artwork = {
  id: number;
  title: string;
  creator: string | null;
  imageUrl: string | null;
};

export async function searchArtworks(
  query: string,
  skip: number,
  limit: number
) {
  const url =
    BASE +
    "?q=" + encodeURIComponent(query) +
    "&has_image=1&cc0=1" +
    "&skip=" + skip +
    "&limit=" + limit +
    "&fields=id,title,creators,images";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Could not load artworks");
  }

  const json: {
    info: { total: number };
    data: ApiArtwork[];
  } = await response.json();

  const items: Artwork[] = json.data.map((a) => ({
    id: a.id,
    title: a.title,
    creator: a.creators[0]?.description ?? null,
    imageUrl: a.images?.web?.url ?? null,
  }));

  return {
    total: json.info.total,
    items,
  };
}
