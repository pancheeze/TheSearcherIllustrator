import type { MetadataRoute } from "next";
import { getArtists, getArtworks } from "@/lib/data";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPages = ["/", "/gallery"];
  const artworkPages = getArtworks().map((artwork) => `/artwork/${artwork.id}`);
  const artistPages = getArtists().map((artist) => `/artist/${artist.id}`);

  return [...publicPages, ...artworkPages, ...artistPages].map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
