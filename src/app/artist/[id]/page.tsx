import { ArtistScreen } from "@/components/screens";

export default async function ArtistPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ArtistScreen id={id} />;
}
