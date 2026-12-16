"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { getArtists, getArtistById, getTags, type Artwork, type ArtworkStatus, type Critique } from "@/lib/data";
import { usePrototype } from "@/lib/state";
import { ArtworkCard } from "./artwork-card";
import { ArtworkVisual } from "./artwork-visual";

function PageIntro({ label, title, copy }: { label: string; title: string; copy?: string }) {
  return <div className="page-intro"><p className="eyebrow">{label}</p><h1>{title}</h1>{copy && <p className="page-copy">{copy}</p>}</div>;
}

function TagFilters({ value, onChange, includeAll = true }: { value: string; onChange: (tag: string) => void; includeAll?: boolean }) {
  return <div className="filter-strip" aria-label="Filter by tag">
    {includeAll && <button className={`filter-chip ${value === "All" ? "selected" : ""}`} onClick={() => onChange("All")}>Everything</button>}
    {getTags().map((tag) => <button key={tag} className={`filter-chip ${value === tag ? "selected" : ""}`} onClick={() => onChange(tag)}>{tag}</button>)}
  </div>;
}

export function HomeScreen() {
  const { posts } = usePrototype();
  const featured = [...posts].filter((artwork) => artwork.featured).sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const lead = featured[0];
  useEffect(() => {
    const updateVisibility = () => {
      document.documentElement.dataset.visibility = document.visibilityState;
    };
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
      delete document.documentElement.dataset.visibility;
    };
  }, []);
  return <div className="home-screen">
    <section className="home-masthead">
      <div className="home-kicker"><span>THE SEARCHER</span><span>VOL. 01 / ILLUSTRATION DESK</span><span className="home-stamp">FIELD COPY / NO. 01</span></div>
      <div className="home-title-wrap"><p className="eyebrow">PUP STO. TOMAS · OFFICIAL STUDENT PUBLICATION</p><h1>LOOK<br /><em>CLOSER.</em></h1><p className="home-intro">The pictures behind the paper.<br />Made by the people who make it.</p>{lead && <div className="home-peek"><ArtworkVisual palette={lead.palette} title={lead.title} /><span>FILE 001 · {lead.title}</span></div>}<span className="home-index">01<br />—<br />26</span></div>
      <div className="masthead-rule"><span>SELECTED WORK · DECEMBER 2026</span><span>SCROLL TO INVESTIGATE ↓</span></div>
    </section>
    {lead && <section className="spotlight-section">
      <div className="spotlight-heading"><span className="eyebrow">IN THE FILE / 001</span><p>Move in. See what turns up.</p></div>
      <Link href={`/artwork/${lead.id}`} className="spotlight-art" onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        setSpot({ x: ((event.clientX - bounds.left) / bounds.width) * 100, y: ((event.clientY - bounds.top) / bounds.height) * 100 });
      }} onTouchMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const touch = event.touches[0];
        setSpot({ x: ((touch.clientX - bounds.left) / bounds.width) * 100, y: ((touch.clientY - bounds.top) / bounds.height) * 100 });
      }} style={{ "--spot-x": `${spot.x}%`, "--spot-y": `${spot.y}%` } as React.CSSProperties} aria-label={`Spotlight: ${lead.title}`}>
        <ArtworkVisual className="spotlight-dark" palette={lead.palette} title={lead.title} />
        <div className="spotlight-reveal" aria-hidden="true">
          <ArtworkVisual palette={lead.palette} title={lead.title} />
        </div>
        <span className="spotlight-instruction">DRAG / MOVE TO UNCOVER</span>
      </Link>
      <div className="spotlight-caption"><div><p className="eyebrow">01—{lead.date.toUpperCase()} / {lead.medium.toUpperCase()}</p><h2>{lead.title}</h2><p>{lead.description}</p></div><Link className="text-link" href={`/artwork/${lead.id}`}>OPEN THE FILE <span>↗</span></Link></div>
    </section>}
    <section className="home-wall">
      <div className="section-heading"><div><p className="eyebrow">THE WALL / RECENT FINDS</p><h2>Marked for keeping.</h2></div><Link className="text-link" href="/gallery">VIEW THE GALLERY ↗</Link></div>
      <div className="art-grid home-grid">{featured.slice(1).map((artwork, index) => <div key={artwork.id} className={index === 0 ? "offset-card" : ""}><ArtworkCard artwork={artwork} /></div>)}</div>
    </section>
    <section className="about-strip"><div className="about-inner"><div className="about-count"><span className="about-number">06</span><span className="about-count-label">ILLUSTRATORS ON FILE</span></div><p>We draw for the stories that don’t fit in the headline.<br /><strong>Illustration desk. The Searcher.</strong></p><Link className="text-link" href="/login">COME DRAW WITH US ↗</Link></div></section>
  </div>;
}

export function GalleryScreen() {
  const { role, posts } = usePrototype();
  const [tag, setTag] = useState("All");
  const all = role === "Visitor" ? posts.filter((post) => post.featured) : posts;
  const filtered = all.filter((post) => tag === "All" || post.tags.includes(tag));
  return <div className="page-wrap">
    <PageIntro label="THE SEARCH ROOM / 01" title="The wall." copy="Selected work from the illustration desk. Filed by hand, not by algorithm." />
    <TagFilters value={tag} onChange={setTag} />
    {filtered.length ? <div className="art-grid gallery-grid">{filtered.map((artwork) => <ArtworkCard key={artwork.id} artwork={artwork} />)}</div> : <p className="empty-note">Nothing here yet. Somebody’s slacking.</p>}
  </div>;
}

export function ArtworkScreen({ id }: { id: string }) {
  const { role, posts, addCritique } = usePrototype();
  const artwork = posts.find((item) => item.id === id);
  const [whatWorks, setWhatWorks] = useState("");
  const [whatNot, setWhatNot] = useState("");
  if (!artwork || (role === "Visitor" && !artwork.featured)) return <div className="page-wrap"><PageIntro label="FILE NOT FOUND" title="Nothing on this page." /><Link className="text-link" href="/gallery">BACK TO THE WALL ↗</Link></div>;
  const artist = getArtistById(artwork.artistId);
  const canCritique = role !== "Visitor" && (role === "Admin" || artwork.artistId !== "mara");
  function submitCritique(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!artwork || !whatWorks.trim() || !whatNot.trim()) return;
    const critique: Critique = { id: `note-${Date.now()}`, artistId: "mara", whatWorks: whatWorks.trim(), whatNot: whatNot.trim(), createdAt: "Just now" };
    addCritique(artwork.id, critique);
    setWhatWorks(""); setWhatNot("");
  }
  return <div className="artwork-detail">
    <div className="artwork-back"><Link className="text-link" href="/gallery">← BACK TO GALLERY</Link></div>
    <div className="artwork-hero"><ArtworkVisual palette={artwork.palette} title={artwork.title} className="detail-visual" /><div className="detail-index">FILE {artwork.id.toUpperCase()} / 2026</div></div>
    <div className="artwork-detail-grid">
      <section className="artwork-meta">
        <p className="eyebrow">ILLUSTRATION FILE / {artwork.date.toUpperCase()}</p>
        <h1>{artwork.title}</h1><p className="detail-description">{artwork.description}</p>
        <div className="archive-label"><span>ARTIST</span><Link href={`/artist/${artist?.id}`}>{artist?.name}</Link><span>MEDIUM</span><strong>{artwork.medium}</strong><span>FILED</span><strong>{artwork.date}</strong><span>STATUS</span><strong>{artwork.status}</strong>{artwork.facebookLink && <><span>FACEBOOK</span><a href={artwork.facebookLink} target="_blank" rel="noreferrer">OPEN POST ↗</a></>}</div>
        <div className="tag-row detail-tags">{artwork.tags.map((tag) => <Link className="tag" href="/gallery" key={tag}>{tag}</Link>)}</div>
      </section>
      <aside className="critique-column">
        <div className="margin-heading"><p className="eyebrow">RED-PEN MARGINALIA</p><h2>In the margin.</h2></div>
        {role === "Visitor" ? <div className="private-note">STAFF NOTES AREN’T PUBLIC.<br /><Link href="/login">STAFF ACCESS ↗</Link></div> : <>
          {artwork.critiques.map((note) => <div className="critique-note" key={note.id}><span className="note-author">{getArtistById(note.artistId)?.name ?? "Mara Villanueva"} · {note.createdAt}</span><p><strong>WORKING:</strong> {note.whatWorks}</p><p><strong>RECONSIDER:</strong> {note.whatNot}</p></div>)}
          {!artwork.critiques.length && <p className="empty-note">No notes yet. Be the first with a red pen.</p>}
          {canCritique ? <form className="critique-form" onSubmit={submitCritique}><label>What’s working<textarea value={whatWorks} onChange={(event) => setWhatWorks(event.target.value)} required rows={2} placeholder="Name the thing that’s landing." /></label><label>What’s not<textarea value={whatNot} onChange={(event) => setWhatNot(event.target.value)} required rows={2} placeholder="Be useful. Be kind." /></label><button className="button button-red" type="submit">LEAVE A NOTE ↗</button></form> : <p className="private-note">YOU MADE THIS ONE. LET IT BREATHE.</p>}
        </>}
      </aside>
    </div>
  </div>;
}

export function ArtistScreen({ id }: { id: string }) {
  const artist = getArtistById(id);
  const { posts, role } = usePrototype();
  if (!artist) return <div className="page-wrap"><PageIntro label="RECORD MISSING" title="No artist on file." /></div>;
  const works = posts.filter((item) => item.artistId === id && (role !== "Visitor" || item.featured));
  return <div className="page-wrap artist-page">
    <div className="artist-profile-head"><div className="artist-seal">{artist.name.split(" ").map((word) => word[0]).join("")}</div><div><p className="eyebrow">CONTRIBUTOR FILE / {artist.handle}</p><h1>{artist.name}</h1><p className="artist-bio">{artist.bio}</p></div><span className="artist-status">ON FILE<br />ACTIVE</span></div>
    <div className="section-heading"><div><p className="eyebrow">WORKS FILED / {works.length}</p><h2>By this hand.</h2></div></div>
    {works.length ? <div className="art-grid gallery-grid">{works.map((work) => <ArtworkCard artwork={work} key={work.id} />)}</div> : <p className="empty-note">Nothing here yet. Somebody’s slacking.</p>}
  </div>;
}

export function LoginScreen() {
  const router = useRouter();
  const { setRole } = usePrototype();
  function enter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setRole("Member"); router.push("/feed");
  }
  return <div className="login-page"><div className="login-paper"><p className="eyebrow">STAFF ACCESS / ILLUSTRATION DESK</p><h1>Show your<br />press pass.</h1><p>This is a prototype. Any email and password will do. We’ll pretend not to check.</p><form onSubmit={enter}><label>Email<input type="email" placeholder="you@thesearcher.ph" required /></label><label>Password<input type="password" placeholder="Something you’ll forget" required /></label><button className="button button-red" type="submit">IN THROUGH THE SIDE DOOR ↗</button></form><span className="login-file">AUTH / 001—LOCAL PREVIEW</span></div><div className="login-aside"><span>THE<br />SEARCHER</span><p>STAFF ONLY.<br />THE DOOR ISN’T LOCKED YET.</p></div></div>;
}

export function FeedScreen() {
  const { role, posts } = usePrototype();
  const [tag, setTag] = useState("All");
  const [artistId, setArtistId] = useState("All");
  const [activeTab, setActiveTab] = useState<"feed" | "morgue">("feed");
  if (role === "Visitor") return <AccessPrompt />;
  const filtered = posts
    .filter((post) => activeTab === "morgue" ? post.status === "Unpublished" : true)
    .filter((post) => (tag === "All" || post.tags.includes(tag)) && (artistId === "All" || post.artistId === artistId))
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  return <div className="page-wrap"><PageIntro label="THE DESK / LIVE FEED" title="Fresh off the press." copy="Every new mark, in the order it landed." />
    <div className="feed-tabs" role="tablist" aria-label="Feed view">
      <button role="tab" aria-selected={activeTab === "feed"} className={activeTab === "feed" ? "active" : ""} onClick={() => setActiveTab("feed")}>THE FEED <span>{posts.length}</span></button>
      <button role="tab" aria-selected={activeTab === "morgue"} className={`morgue-tab ${activeTab === "morgue" ? "active" : ""}`} onClick={() => setActiveTab("morgue")}>THE MORGUE <span>{posts.filter((post) => post.status === "Unpublished").length}</span></button>
    </div>
    {activeTab === "morgue" && <p className="morgue-intro">Unpublished, unforgotten. The back room stays open to the desk.</p>}
    <div className="feed-filters"><TagFilters value={tag} onChange={setTag} />    <label className="select-filter">BY HAND <select value={artistId} onChange={(event) => setArtistId(event.target.value)}><option value="All">Everybody</option>{getArtists().map((artist) => <option value={artist.id} key={artist.id}>{artist.name}</option>)}</select></label></div>
    {filtered.length ? <div className={`art-grid gallery-grid ${activeTab === "morgue" ? "morgue-grid" : ""}`}>{filtered.map((artwork) => <ArtworkCard artwork={artwork} key={artwork.id} />)}</div> : <p className="empty-note">Nothing here yet. Somebody’s slacking.</p>}
  </div>;
}

function AccessPrompt() {
  return <div className="access-prompt"><p className="eyebrow">STAFF FILE / CLOSED</p><h1>Not for the public wall.</h1><p>Switch to Member or Admin in the header to preview the desk.</p><Link className="button button-red" href="/login">STAFF ACCESS ↗</Link></div>;
}

export function UploadScreen() {
  const { role, addPost } = usePrototype();
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [medium, setMedium] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  function chooseFile(file?: File) {
    setError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) { setPreview(""); setError("That’s not an image. Try JPEG, PNG, GIF, or WebP."); return; }
    if (file.size > 10 * 1024 * 1024) { setPreview(""); setError("Too large. Keep it under 10 MB."); return; }
    setPreview(URL.createObjectURL(file));
  }
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  if (role === "Visitor") return <AccessPrompt />;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!preview) { setError("Add an image before putting it on the wall."); return; }
    const post: Artwork = { id: `submission-${Date.now()}`, title, artistId: "mara", date: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date()), medium: medium || "Digital", description, tags: selectedTags.length ? selectedTags : ["Campus"], featured: false, status: "Unpublished", palette: Math.floor(Math.random() * 6), critiques: [] };
    addPost(post);
    setSubmitted(true);
  }
  return <div className="page-wrap upload-page"><PageIntro label="SUBMISSION FORM / 01" title="Put it on the wall." copy="A work in progress is still a work. The room is small; the file can be too." />
    {submitted ? <div className="upload-success" role="status"><p className="eyebrow">FILED / THANK YOU</p><p>Your work is now in the archive.</p><Link className="button button-red" href="/my-works">VIEW MY WORKS ↗</Link></div> : <form className="upload-layout" onSubmit={submit}>
      <div className="upload-fields">
        <label>TITLE<input value={title} onChange={(event) => setTitle(event.target.value)} required placeholder="Give it a name, or a number." /></label>
        <label>WHAT’S THE STORY?<textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={4} placeholder="A short note for the archive." /></label>
        <label>MEDIUM<input value={medium} onChange={(event) => setMedium(event.target.value)} placeholder="Ink, graphite, stubbornness" /></label>
        <fieldset><legend>FILE UNDER</legend><div className="tag-selector">{getTags().map((tag) => <label key={tag} className={`tag-choice ${selectedTags.includes(tag) ? "checked" : ""}`}><input type="checkbox" checked={selectedTags.includes(tag)} onChange={(event) => setSelectedTags((current) => event.target.checked ? [...current, tag] : current.filter((item) => item !== tag))} />{tag}</label>)}</div></fieldset>
      </div>
      <div className="upload-preview-column">
        <label className="upload-drop" htmlFor="art-upload">{preview ? <Image src={preview} alt="Your artwork preview" fill unoptimized sizes="(max-width: 650px) 100vw, 40vw" /> : <><span className="upload-cross">+</span><strong>ADD THE IMAGE</strong><small>Choose a file or take a photo on your phone.</small></>}<span className="upload-file-note">IMAGE FILES ONLY · MAX 10 MB</span></label>
        <input id="art-upload" className="visually-hidden" type="file" accept="image/*" capture="environment" onChange={(event) => { chooseFile(event.target.files?.[0]); event.currentTarget.value = ""; }} />
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-red upload-submit" type="submit">PUT IT ON THE WALL ↗</button>
      </div>
    </form>}
  </div>;
}

export function MyWorksScreen() {
  const { role, posts, removePost, updatePost } = usePrototype();
  const [editing, setEditing] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const works = posts.filter((post) => post.artistId === "mara");
  if (role === "Visitor") return <AccessPrompt />;
  return <div className="page-wrap"><PageIntro label="PERSONAL FILE / MARA V." title="Your work." copy="Keep, revise, or quietly take it down. The archive is yours." /><div className="my-work-list">
    {works.map((work) => <article className="my-work-row" key={work.id}><Link href={`/artwork/${work.id}`} className="my-work-image"><ArtworkVisual palette={work.palette} title={work.title} /></Link><div className="my-work-details">{editing === work.id ? <form onSubmit={(event) => { event.preventDefault(); updatePost({ ...work, title: editTitle, description: editDescription }); setEditing(null); }}><input value={editTitle} onChange={(event) => setEditTitle(event.target.value)} aria-label="Edit title" /><textarea value={editDescription} onChange={(event) => setEditDescription(event.target.value)} aria-label="Edit description" rows={2} /><button className="text-link" type="submit">SAVE ↗</button></form> : <><h2><Link href={`/artwork/${work.id}`}>{work.title}</Link></h2><p className="eyebrow">{work.date} · {work.medium}</p><p>{work.critiques.length} margin notes · {work.featured ? "On the wall" : "In the file"}</p></>}</div><div className="my-work-actions"><button className="text-link" onClick={() => { setEditing(work.id); setEditTitle(work.title); setEditDescription(work.description); }}>EDIT</button><button className="text-link destructive" onClick={() => { if (window.confirm("Delete this? This can't be undone.")) removePost(work.id); }}>REMOVE</button></div></article>)}
  </div></div>;
}

export function AdminOverviewScreen() {
  const { role, posts } = usePrototype();
  const now = Date.now();
  const quiet = getArtists().filter((artist) => new Date(artist.lastPosted).getTime() <= now - 14 * 24 * 60 * 60 * 1000);
  const noNotes = posts.filter((post) => post.critiques.length === 0);
  const morgueCount = posts.filter((post) => post.status === "Unpublished").length;
  const week = posts.filter((post) => {
    const uploadedAt = new Date(post.date).getTime();
    return uploadedAt >= now - 7 * 24 * 60 * 60 * 1000 && uploadedAt <= now;
  }).length;
  if (role !== "Admin") return <AccessPrompt />;
  return <div className="page-wrap admin-page"><PageIntro label="EDITOR’S LEDGER / 01" title="Keep the desk moving." copy="A small count of what has landed, what needs looking at, and who disappeared after midterms." />
    <div className="ledger-stats"><div><span>TOTAL FILES</span><strong>{posts.length.toString().padStart(2, "0")}</strong><small>IN THE ARCHIVE</small></div><div><span>THIS WEEK</span><strong>{week.toString().padStart(2, "0")}</strong><small>NEW ARRIVALS</small></div><div><span>WENT QUIET</span><strong>{quiet.length.toString().padStart(2, "0")}</strong><small>14+ DAYS WITHOUT A POST</small></div><div><span>NO RED PEN</span><strong>{noNotes.length.toString().padStart(2, "0")}</strong><small>STILL WAITING ON A NOTE</small></div><div className="morgue-stat"><span>IN THE MORGUE</span><strong>{morgueCount.toString().padStart(2, "0")}</strong><small>PIECES WAITING IN THE MORGUE</small></div></div>
    <div className="admin-lower"><section><div className="section-heading"><div><p className="eyebrow">MEMBER CHECK / {quiet.length} FLAGS</p><h2>Went quiet.</h2></div></div>{quiet.map((artist) => <div className="quiet-row" key={artist.id}><span className="quiet-mark">!</span><div><strong>{artist.name}</strong><small>{artist.handle} · Last filed {artist.lastPosted}</small></div><Link href={`/artist/${artist.id}`}>OPEN FILE ↗</Link></div>)}</section><section><div className="section-heading"><div><p className="eyebrow">UNREVIEWED / {noNotes.length} FILES</p><h2>Needs a look.</h2></div></div>{noNotes.map((work) => <div className="quiet-row" key={work.id}><span className="quiet-mark">—</span><div><strong>{work.title}</strong><small>{getArtistById(work.artistId)?.name} · {work.date}</small></div><Link href={`/artwork/${work.id}`}>READ ↗</Link></div>)}</section></div>
  </div>;
}

export function AdminReviewScreen() {
  const { role, posts, toggleFeatured, setArtworkStatus, setFacebookLink, removePost, removeCritique } = usePrototype();
  const [filter, setFilter] = useState("");
  const filtered = posts.filter((post) => post.title.toLowerCase().includes(filter.toLowerCase()) || (getArtistById(post.artistId)?.name.toLowerCase().includes(filter.toLowerCase()) ?? false));
  if (role !== "Admin") return <AccessPrompt />;
  return <div className="page-wrap admin-page"><PageIntro label="EDITOR’S LEDGER / 02" title="The whole pile." copy="Feature the work. Remove what shouldn’t be here. Mind the margins." />
    <div className="review-toolbar"><label>SEARCH THE FILES<input value={filter} onChange={(event) => setFilter(event.target.value)} placeholder="Title or artist" /></label><span>{filtered.length} RECORDS</span></div>
    {filtered.length ? <div className="review-list">{filtered.map((work) => <article className="review-record" key={work.id}><div className="review-main"><div className="review-thumb"><ArtworkVisual palette={work.palette} title={work.title} /></div><div className="review-title"><p className="eyebrow">{work.date} · {work.medium}</p><h2><Link href={`/artwork/${work.id}`}>{work.title}</Link></h2><p>{getArtistById(work.artistId)?.name} · {work.critiques.length} notes</p></div><div className="review-actions"><label className="status-control">STATUS<select value={work.status} onChange={(event) => setArtworkStatus(work.id, event.target.value as ArtworkStatus)}><option>Published</option><option>Unpublished</option><option>Featured</option></select></label><button className={`feature-toggle ${work.featured ? "on" : ""}`} onClick={() => toggleFeatured(work.id)} aria-pressed={work.featured}><span />{work.featured ? "ON THE WALL" : "FEATURE"}</button></div><button className="remove-button" onClick={() => removePost(work.id)}>REMOVE</button></div>
      {work.status === "Published" && <label className="facebook-link-field">FACEBOOK POST LINK<input type="url" value={work.facebookLink ?? ""} onChange={(event) => setFacebookLink(work.id, event.target.value)} placeholder="https://facebook.com/..." /></label>}
      {work.critiques.length > 0 && <div className="review-comments">{work.critiques.map((note) => <div className="review-comment" key={note.id}><span>{getArtistById(note.artistId)?.name ?? "Mara Villanueva"}</span><p>“{note.whatWorks}” / “{note.whatNot}”</p><button className="text-link destructive" onClick={() => removeCritique(work.id, note.id)}>REMOVE NOTE</button></div>)}</div>}
    </article>)}</div> : <p className="empty-note">No results. Try another search.</p>}
  </div>;
}
