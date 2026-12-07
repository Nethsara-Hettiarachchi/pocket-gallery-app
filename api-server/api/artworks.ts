
// api-server/api/artworks.ts

export default async function handler(req: any, res: any) {
  // Allow requests from our local Expo web app
  const allowedOrigins = [
    "http://localhost:8081",
    "http://127.0.0.1:8081",
  ];

  const origin = req.headers.origin;

  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Handle browser preflight requests
  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const id = req.query.id;

    // Parameters allowed for both search and detail requests
    const allowedParams = [
      "q",
      "has_image",
      "cc0",
      "skip",
      "limit",
      "fields",
    ];

    const params = new URLSearchParams();

    for (const key of allowedParams) {
      const value = req.query[key];

      if (typeof value === "string") {
        params.set(key, value);
      }
    }

    let museumUrl: string;

    if (typeof id === "string") {
      // Validate artwork ID
      if (!/^\d+(\.\d+)?$/.test(id)) {
        return res.status(400).json({
          error: "Invalid artwork ID",
        });
      }

      // Request one artwork
      museumUrl =
        "https://openaccess-api.clevelandart.org/api/artworks/" +
        id +
        "?" +
        params.toString();
    } else {
      // Normal artwork search
      museumUrl =
        "https://openaccess-api.clevelandart.org/api/artworks/?" +
        params.toString();
    }

    const response = await fetch(museumUrl);
    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    console.error("Museum API error:", error);

    return res.status(500).json({
      error: "Unable to retrieve artworks",
    });
  }
}
