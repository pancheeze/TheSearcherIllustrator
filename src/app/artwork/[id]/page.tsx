import type { Metadata } from "next";
import { ArtworkScreen } from "@/components/screens";
import { getArtworkById } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const artwork = getArtworkById(id);
  const title = artwork ? `${artwork.title} | The Searcher` : "Artwork file | The Searcher";
  const description = artwork?.description ?? "Artwork from The Searcher Illustration Desk.";
  const image = {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: artwork?.title ?? "The Searcher Illustration Desk",
  };

  return {
    title,
    description,
    openGraph: { title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function ArtworkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ArtworkScreen id={id} />;
}
