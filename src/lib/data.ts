export type Role = "Visitor" | "Member" | "Admin";
export type ArtworkStatus = "Published" | "Unpublished" | "Featured";

export type Artist = {
  id: string;
  name: string;
  handle: string;
  bio: string;
  lastPosted: string;
};

export type Critique = {
  id: string;
  artistId: string;
  whatWorks: string;
  whatNot: string;
  createdAt: string;
};

export type Artwork = {
  id: string;
  title: string;
  artistId: string;
  date: string;
  medium: string;
  description: string;
  tags: string[];
  featured: boolean;
  status: ArtworkStatus;
  facebookLink?: string;
  palette: number;
  critiques: Critique[];
};

export const artists: Artist[] = [
  { id: "mara", name: "Mara Villanueva", handle: "@marav", bio: "Draws the parts of campus people walk past. Usually with a brush pen and no plan.", lastPosted: "2026-12-14" },
  { id: "elio", name: "Elio Santos", handle: "@elios", bio: "Printmaker, occasional night owl. Interested in public space and private weather.", lastPosted: "2026-12-12" },
  { id: "nina", name: "Nina Reyes", handle: "@ninareyes", bio: "Editorial illustration and little acts of visual trespassing.", lastPosted: "2026-12-09" },
  { id: "rafa", name: "Rafa de Guzman", handle: "@rafadg", bio: "Makes pictures about the city, its noise, and the people trying to get home.", lastPosted: "2026-12-05" },
  { id: "theo", name: "Theo Lim", handle: "@theol", bio: "Ink, paper scraps, and drawings made on the last train.", lastPosted: "2026-11-27" },
  { id: "aya", name: "Aya Mercado", handle: "@ayam", bio: "Acrylic, collage, and the suspiciously ordinary.", lastPosted: "2026-11-18" },
];

const notes = (artistId: string, a: string, b: string, c: string): Critique[] => [
  { id: `${artistId}-c1`, artistId: "nina", whatWorks: a, whatNot: b, createdAt: "2 hours ago" },
  { id: `${artistId}-c2`, artistId: "elio", whatWorks: c, whatNot: "Maybe let one edge stay unresolved.", createdAt: "Yesterday" },
];

const artworkSeeds: Omit<Artwork, "status" | "facebookLink">[] = [
  { id: "last-jeepney", title: "The Last Jeepney", artistId: "mara", date: "Dec 14, 2026", medium: "Ink & digital wash", description: "The route ends before the night does.", tags: ["Night shift", "Campus"], featured: true, palette: 0, critiques: notes("mara", "The empty space makes the driver feel miles away.", "The route sign could use a little more room.", "That red in the window is doing the whole job.") },
  { id: "quiet-floor", title: "Quiet Floor", artistId: "elio", date: "Dec 12, 2026", medium: "Linocut", description: "A library after the lights have given up.", tags: ["Campus", "Print"], featured: true, palette: 1, critiques: notes("elio", "Great use of the paper showing through.", "The stairs flatten out in the middle.", "Strong silhouette. Keep the rough edge.") },
  { id: "red-thread", title: "Red Thread", artistId: "nina", date: "Dec 9, 2026", medium: "Gouache on paper", description: "A map of things we said we'd remember.", tags: ["Memory", "Objects"], featured: true, palette: 2, critiques: notes("nina", "The thread leads the eye without explaining itself.", "Try cropping tighter on the bottom.", "That tiny note in the corner rewards looking.") },
  { id: "crossing", title: "At the Crossing", artistId: "rafa", date: "Dec 5, 2026", medium: "Charcoal & red pencil", description: "Three minutes between rain and the walk signal.", tags: ["City", "Night shift"], featured: true, palette: 3, critiques: notes("rafa", "The crowd feels like it has actual weight.", "Could the signal be less perfectly centered?", "Good rhythm between umbrellas.") },
  { id: "window-study", title: "Window Study No. 4", artistId: "mara", date: "Dec 2, 2026", medium: "Drypoint", description: "Morning arrives in rectangles.", tags: ["Campus", "Print"], featured: false, palette: 4, critiques: notes("mara", "The repeated lines feel measured, not mechanical.", "More contrast at the bottom would help.", "The light is excellent.") },
  { id: "after-class", title: "After Class", artistId: "theo", date: "Nov 27, 2026", medium: "Ballpoint on newsprint", description: "An empty room keeps the sound of the last question.", tags: ["Campus", "People"], featured: false, palette: 5, critiques: notes("theo", "The chair legs are a lovely little chorus.", "The board reads a bit too clean.", "Nice decision to leave the faces out.") },
  { id: "paper-moon", title: "Paper Moon", artistId: "aya", date: "Nov 18, 2026", medium: "Collage & acrylic", description: "Cut from last week's headlines.", tags: ["Memory", "Print"], featured: false, palette: 2, critiques: notes("aya", "The torn edge gives it a real horizon.", "Could the moon overlap the masthead more?", "Good restraint with the scraps.") },
  { id: "wet-market", title: "Closing Time, Market", artistId: "rafa", date: "Nov 14, 2026", medium: "Charcoal", description: "The last crates go home under a bare bulb.", tags: ["City", "Night shift"], featured: false, palette: 1, critiques: notes("rafa", "The bulb makes the whole scene feel close.", "Watch the perspective on the crate.", "That smoke-like shadow is strong.") },
  { id: "study-of-hands", title: "Study of Hands", artistId: "nina", date: "Nov 9, 2026", medium: "Conté crayon", description: "A small archive of gestures from the newsroom.", tags: ["People", "Objects"], featured: false, palette: 3, critiques: notes("nina", "The hands all have different tempos.", "The top one needs a clearer thumb.", "Love the almost-red paper.") },
  { id: "corridor-echo", title: "Corridor Echo", artistId: "elio", date: "Nov 4, 2026", medium: "Woodcut", description: "The long way back from the press room.", tags: ["Campus", "Print"], featured: false, palette: 0, critiques: notes("elio", "Perspective is doing quiet work here.", "Maybe simplify the doorway at the end.", "Nice paper grain.") },
  { id: "bus-stop", title: "Bus Stop, 5:18", artistId: "mara", date: "Oct 28, 2026", medium: "Ink wash", description: "Nobody checks the timetable anymore.", tags: ["City", "Night shift"], featured: false, palette: 4, critiques: notes("mara", "The waiting reads in their shoulders.", "Bring the sign up a little.", "Good limited palette.") },
  { id: "small-weather", title: "Small Weather", artistId: "aya", date: "Oct 21, 2026", medium: "Gouache", description: "A storm contained to a desk drawer.", tags: ["Objects", "Memory"], featured: false, palette: 5, critiques: notes("aya", "The cloud feels genuinely cramped.", "The drawer pull is competing with the rain.", "Great title, better drawing.") },
  { id: "loudspeaker", title: "Loudspeaker", artistId: "rafa", date: "Oct 16, 2026", medium: "Screenprint", description: "The announcement nobody can quite hear.", tags: ["People", "Campus"], featured: false, palette: 2, critiques: notes("rafa", "The sound marks are not overdoing it.", "Try one less row of windows.", "The red has exactly the right volume.") },
  { id: "proof-3", title: "Proof #3", artistId: "elio", date: "Oct 10, 2026", medium: "Linocut", description: "A print before the print is ready.", tags: ["Print", "Objects"], featured: false, palette: 3, critiques: notes("elio", "The misregistration is worth keeping.", "One black patch is closing up.", "Leave those fingerprints in.") },
  { id: "two-stops", title: "Two Stops Away", artistId: "theo", date: "Oct 4, 2026", medium: "Ink on receipt", description: "A commute drawn on the thing that proves it happened.", tags: ["City", "People"], featured: false, palette: 1, critiques: notes("theo", "Receipt paper is a good constraint.", "The line at the left ends abruptly.", "Feels like overhearing a story.") },
  { id: "night-editor", title: "Night Editor", artistId: "nina", date: "Sep 28, 2026", medium: "Pencil & wax", description: "Blue pencil marks, though there is no blue.", tags: ["Night shift", "People"], featured: false, palette: 5, critiques: notes("nina", "The hands tell us everything.", "Could use a quieter background.", "Good dry newsroom detail.") },
  { id: "lost-umbrella", title: "Lost Umbrella Register", artistId: "aya", date: "Sep 22, 2026", medium: "Collage", description: "Items left behind, listed without blame.", tags: ["Objects", "Campus"], featured: false, palette: 4, critiques: notes("aya", "The labels make it feel official.", "Spacing drifts in the third row.", "A very good collection of almost-nothings.") },
  { id: "stairs-at-dusk", title: "Stairs at Dusk", artistId: "theo", date: "Sep 15, 2026", medium: "Graphite", description: "A shortcut nobody takes when it gets dark.", tags: ["Campus", "Night shift"], featured: false, palette: 0, critiques: notes("theo", "The dark feels deep without going muddy.", "One railing tangles with the wall.", "Makes the building look older.") },
  { id: "proofreader", title: "The Proofreader", artistId: "mara", date: "Sep 9, 2026", medium: "Ink & correction fluid", description: "There is always one more mark in the margin.", tags: ["People", "Print"], featured: false, palette: 2, critiques: notes("mara", "Correction fluid as negative space is smart.", "The page might need a wider margin.", "Good stubborn little portrait.") },
  { id: "empty-court", title: "Court After Rain", artistId: "rafa", date: "Sep 2, 2026", medium: "Charcoal & gouache", description: "The game is over; the lines are still bright.", tags: ["Campus", "City"], featured: false, palette: 4, critiques: [] },
];

export const artworks: Artwork[] = artworkSeeds.map((artwork, index) => {
  const status: ArtworkStatus = artwork.featured ? "Featured" : index % 4 === 0 ? "Unpublished" : "Published";
  return {
    ...artwork,
    status,
    ...(status === "Published" && index % 3 === 1
      ? { facebookLink: `https://www.facebook.com/thesearcher/posts/${artwork.id}` }
      : {}),
  };
});

export const tags = Array.from(new Set(artworks.flatMap((artwork) => artwork.tags))).sort();

export function getArtists() {
  return [...artists];
}

export function getTags() {
  return [...tags];
}

export function getArtworks() {
  return [...artworks].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

export function getUnpublishedArtworks() {
  return getArtworks().filter((artwork) => artwork.status === "Unpublished");
}

export function getArtworkById(id: string) {
  return artworks.find((artwork) => artwork.id === id);
}

export function getComments(artworkId: string) {
  return getArtworkById(artworkId)?.critiques ?? [];
}

export function getArtistById(id: string) {
  return artists.find((artist) => artist.id === id);
}

export function getArtistArtworks(artistId: string) {
  return getArtworks().filter((artwork) => artwork.artistId === artistId);
}
