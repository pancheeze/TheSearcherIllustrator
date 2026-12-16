# The Searcher — Illustration Desk

A frontend-only prototype for The Searcher's illustration department. It uses seeded sample data and browser storage; there is no database or real authentication.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use the header's **View as** switch to preview Visitor, Member, and Admin. The theme toggle switches between dark and paper themes; public showcase pages default to dark, while staff writing and admin pages default to paper. Role, submissions, and critique changes are kept in this browser's local storage; use the browser console to clear `searcher-prototype` and restore the original sample set.

## Routes

- `/` — public showcase with the cursor/touch spotlight
- `/gallery` — featured work for visitors; full tagged feed for staff
- `/artwork/[id]` and `/artist/[id]` — artwork files and contributor profiles
- `/login` — demo-only staff entry
- `/feed`, `/upload`, `/my-works` — member views
- `/admin` and `/admin/review` — ledger and moderation views
- `/manifest.webmanifest` — installable web app metadata

The login form accepts any valid-looking email and password. It switches the preview role to Member; use the header switcher to test Admin.

## Fake data and backend seam

The sample roster, 20 artworks, publication statuses, tags, and starting critiques live in [`src/lib/data.ts`](./src/lib/data.ts). The selector functions (`getArtworks`, `getUnpublishedArtworks`, `getArtworkById`, `getComments`, `getArtistById`, `getArtistArtworks`, `getArtists`, and `getTags`) are the read seam for screens. Browser-only mutations and local persistence are centralized in [`src/lib/state.tsx`](./src/lib/state.tsx). Replace those selectors and provider actions with API-backed equivalents when a backend is ready; screens should not need to know how records are stored.

The upload accepts image MIME types up to 10 MB and shows a local preview. In this prototype, the image file itself is not uploaded or persisted; the submitted record uses a generated illustration placeholder.

## Visual system

The CSS variables in [`src/app/globals.css`](./src/app/globals.css) define the black, warm paper, maroon, red, bright red, and gray palette. Google Fonts supply Anton, Libre Caslon Text, Special Elite, Courier Prime, and Reenie Beanie. The header uses a plain text wordmark until the official logo is supplied. The web manifest is in `src/app/manifest.ts`; red/black app icons are in `public/`. Browsers require a secure context for installation except on localhost.
