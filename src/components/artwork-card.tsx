import Link from "next/link";
import type { Artwork } from "@/lib/data";
import { getArtistById } from "@/lib/data";
import { ArtworkVisual } from "./artwork-visual";

export function ArtworkCard({ artwork, compact = false }: { artwork: Artwork; compact?: boolean }) {
  const artist = getArtistById(artwork.artistId);
  return (
    <article className={`art-card ${compact ? "art-card-compact" : ""}`}>
      <Link href={`/artwork/${artwork.id}`} className="art-card-image">
        <ArtworkVisual palette={artwork.palette} title={artwork.title} />
        {artwork.featured && <span className="feature-stamp">ON THE WALL</span>}
        <span className={`card-status status-${artwork.status.toLowerCase()}`}>{artwork.status}</span>
      </Link>
      <div className="art-card-info">
        <div>
          <p className="eyebrow">{artist?.name} · {artwork.date}</p>
          <h3><Link href={`/artwork/${artwork.id}`}>{artwork.title}</Link></h3>
          <p className="art-card-artist">{artwork.medium}</p>
        </div>
        {!compact && <div className="tag-row">{artwork.tags.slice(0, 2).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>}
      </div>
    </article>
  );
}
