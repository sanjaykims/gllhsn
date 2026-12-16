# Hosanna Choir (호산나찬양대) — Galilee Church

The website of the Hosanna Choir at Galilee Church (갈릴리교회), the choir that
leads worship at the second Sunday service. Live at
<https://gllhsn.vercel.app>.

The code, comments and docs are in English. Everything visitors read on the
site is Korean.

> [!IMPORTANT]
> **Working on this repo with an AI assistant? Set up graphify first. It saves
> you tokens.**
>
> The repo ships with a code graph in `graphify-out/`. With graphify
> installed, your assistant asks the graph what a change touches instead of
> reading and grepping file after file. On this repo that is about **7× fewer
> tokens per question** (measured with `graphify benchmark`: ~1,000 tokens per
> query instead of ~7,300).
>
> ```bash
> uv tool install graphifyy    # once per machine (or: pipx install graphifyy)
> npm run graph                # after every code change; commit graphify-out/
> ```
>
> Agents find the rest of the workflow in `AGENTS.md`. Details are under
> [Code graph and AI agents](#code-graph-and-ai-agents).

## Status (2026-12-15)

- **Live** at <https://gllhsn.vercel.app>, deployed from `main` on Vercel.
- **Home page:** six full-screen slides — choir film, this week's hymn,
  gathering info, notices, the 2026-12-13 fellowship photo
  ("찬양 후, 함께 나누는 시간", also the first gallery photo), and the
  invitation. (PR #14 redesign, PR #15 photo.)
- **Weekly recordings:** self-hosted in Vercel Blob since 2026-12-15
  (PR #16). All 19 tracks migrated from SoundCloud; SoundCloud is no
  longer used. Upload new tracks at `/admin` (password required), then
  add the entry to `src/data/audio.ts` — see
  [`docs/weekly-audio-upload.md`](docs/weekly-audio-upload.md).
  Free-tier headroom: ~83 MB of 1 GB storage used.
- **Sheet music:** Supabase-backed library at `/scores`.
- **Code graph:** `graphify-out/` is current as of the PR #16 refresh
  (143 nodes · 250 edges · 11 communities). Check it before changing
  code (see `AGENTS.md`), refresh with `npm run graph` after.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19 and TypeScript
- [Tailwind CSS](https://tailwindcss.com) 4 (tokens in `src/app/globals.css`)
- [Supabase](https://supabase.com) for the sheet-music library (`/scores`)
- [Vercel Blob](https://vercel.com/docs/vercel-blob) for weekly recordings (store `gllhsn-audio`, Seoul region; native HTML5 player), YouTube embeds for videos
- Hosted on [Vercel](https://vercel.com); every push to `main` deploys

This Next.js version differs from older ones. Before changing framework code,
read the guide in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Getting started

Requires Node.js 20 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the Supabase values
npm run dev                  # http://localhost:3000
```

The site builds and runs without the Supabase values; only `/scores` needs
them and shows a notice when they are missing.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Environment variables

| Name | Used by |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | `/scores` (sheet-music library) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `/scores` (sheet-music library) |
| `BLOB_READ_WRITE_TOKEN` | Weekly recordings (added automatically when the Blob store is connected) |
| `ADMIN_PASSWORD` | `/admin` weekly upload page |

Set the Supabase variables and `ADMIN_PASSWORD` in Vercel for
**Production and Preview** (Project Settings → Environment Variables);
without `ADMIN_PASSWORD` the `/admin` upload page rejects every upload.
`BLOB_READ_WRITE_TOKEN` is added automatically when the Blob store is
connected to the project. The Supabase project must have the `gllhsn_scores`
table, the `gllhsn_scores_insert` / `gllhsn_scores_delete` functions (which
check the upload password) and the public `gllhsn-scores` storage bucket.

## Editing content

Most content lives in plain data files; no other code needs to change.

| Content | File |
| --- | --- |
| Choir name, verse, service, rehearsal day/time/place | `src/data/site.ts` |
| Conductor, accompanist, choir leader, voice parts | `src/data/members.ts` |
| Notices | `src/data/notices.ts` |
| Worship videos (YouTube) | `src/data/videos.ts` |
| Photo gallery | `src/data/gallery.ts` (images in `public/gallery/`) |
| Weekly hymn recordings (Vercel Blob) | `src/data/audio.ts` — see [`docs/weekly-audio-upload.md`](docs/weekly-audio-upload.md) |
| Sheet music and part-practice videos | On the site at `/scores` → “자료 올리기” (password required; stored in Supabase) |
| Main menu | `src/data/nav.ts` |

Each data file starts with a comment showing the format.

## Project layout

```
src/
  app/            routes (home, about, videos, gallery, audio, scores, notices, join, admin)
    globals.css   colour and type tokens
    fonts/        self-hosted Pretendard
  components/     Header, Footer, TabBar (mobile), ChoirFilm, AudioPlaylist, …
  data/           editable content
  lib/supabase.ts Supabase client
public/media/     home-page choir film and poster
docs/             how-to guides
```

## Design

Direction: **three colours from the choir's Sunday** — white paper, the ink
teal of the chancel wall behind the choir, and the burgundy of their stoles.
Everything else is space and thin lines, so the choir film carries the colour.

- **Colour** (`:root` in `src/app/globals.css`): three colours. White paper
  `--canvas #fbfcfc` for every page; ink teal `--ink #0e2a35` (the chancel
  wall behind the choir, darkened) for all text, the home page's top band and
  the footer; robe burgundy `--stole #6b2233` only for the main action, links
  and the current page. `--mist #eef2f3` is a faint ink tint for hover and
  loading states only. Sections are separated by space and thin lines, not
  colour fills or shadowed cards.
- **Type:** Pretendard for body text (self-hosted in `src/app/fonts/pretendard/`,
  OFL) at weights 400/500/600. Noto Serif KR (myeongjo) for titles
  (`.t-display`, `.t-title`, `.t-section`) and Scripture (`.scripture`).
- **Type ladder:** 13 label (`.t-label`) · 16 body · 20 lead (`.t-lead`) ·
  28 section (`.t-section`) · page title (`.t-title`) · home title
  (`.t-display`). Use these steps rather than adding new sizes.
- **Signature:** the choir film edge to edge at the top of the home page,
  at its own 16:9 shape, uncropped, so every member is visible. On wide
  screens the choir's name sits over the bottom of the film on a dark fade
  that stays below the faces; on phones it sits above the film. The film is
  cut from the 2026-11-29 service with the burned-in lyrics removed by AI
  inpainting (LaMa), graded bright, with a slow diagonal 3D camera move
  rendered from an AI depth map (MiDaS).
- **Slides:** every page is a stack of full-screen slides (`Slide`). Each
  slide fills the screen between the header and the phone tab bar; one
  swipe or wheel step snaps to the next slide (CSS scroll snap, turned on by
  `Deck` in the layout), and the slide's content rises in as it arrives.
  Keep each slide short enough for a small phone (360×640); split longer
  content into more slides (`chunk()` in `src/lib/chunk.ts`). Lists are
  split this way: five songs, four notices, six photos or one video per
  slide. Without JavaScript the pages scroll normally with everything shown.
- **Responsive:** checked at 360×640, 390×844, 768×1024, 1024×768,
  1440×900 and 1920×1080 (every slide fits, no sideways scrolling).
  - Wide screens (lg): `Slide split` puts the title in a left column and the
    content beside it.
  - Home film: full width on phones; on tablets and laptops it shrinks so
    the title and buttons fit above and below it; from xl the title sits
    over the film's lower edge, below the faces.
  - Short windows (height ≤ 520px, e.g. a phone held sideways): snapping
    turns off and slides grow with their content.
  - Hover effects apply only on devices that can hover (Tailwind default).
  - The header is solid, not see-through, so it reads the same over every
    slide colour.
- **Home page:** the choir film on ink; this week's hymn on burgundy; the
  rehearsal details on ink beside a
  choir photo; notices (when there are any); and the invitation over a choir
  photo washed in burgundy (grayscale image with `mix-blend-multiply`). The
  photos are stills from the same service (`public/media/choir-*-YYYYMMDD.jpg`).
- **Motion:** one entrance animation in the home header band. The film is a
  silent loop (`public/media/choir-loop-YYYYMMDD.*`; give a new date to every
  new cut so pages opened before a deploy keep their matching video) with soft
  white light over it (`GoldenLight`): light rays from above that breathe
  slowly, a ripple of light where the visitor taps or clicks that runs past
  the frame, and a press-and-hold that gathers light and releases a large
  wave. One big moment plays at a time and the band where the faces are is
  kept dimmer. The pause button stops the film and the light; reduced motion
  and data saving get the still photo and no animation.
- **Home page interactions:** a live countdown to the next rehearsal in Korea
  time (`NextGathering`).
- **Mobile:** below 640px a bottom tab bar (`TabBar`) replaces the header
  menu, and the layout keeps clear of the iPhone home indicator and notch.
- **Link previews:** `src/app/opengraph-image.jpg` (a photo of the choir).

## Deploying

Vercel deploys every push to `main` automatically. If a build fails, Vercel
keeps serving the last good deployment, so after merging check that the
newest production deployment is **Ready** in the Vercel dashboard.

## Code graph and AI agents

`graphify-out/` holds a knowledge graph of the codebase built with
[graphify](https://github.com/Graphify-Labs/graphify). Code is parsed locally;
no API key is needed. AI coding agents use it to see what a change touches
before making it. `AGENTS.md` is the guide for every agent (Claude Code reads
it through `CLAUDE.md`), including the graph-first workflow for the home page.

```bash
uv tool install graphifyy          # once (or: pipx install graphifyy)
npm run graph                      # rebuild graph, community names and wiki
graphify explain "app/page.tsx"    # what the home page uses
graphify affected "site"           # what changes if site data changes
```

| Path | What it is |
| --- | --- |
| `graphify-out/wiki/index.md` | Agent entry point: one article per area of the site |
| `graphify-out/GRAPH_REPORT.md` | Summary: communities, most-connected nodes |
| `graphify-out/graph.html` | Interactive map; open in a browser |
| `graphify-out/graph.json` | The graph that `graphify` commands query |
| `scripts/graph-refresh.*` | What `npm run graph` runs |
| `scripts/graph-labels.json` | Community names, keyed by a file in each community |
| `.claude/skills/graphify/`, `.agents/skills/graphify/` | graphify skill for Claude Code and other agents |
| `.graphifyignore` | Files kept out of the graph |
| `.claude/skills/ponytail/`, `.agents/skills/ponytail/` | ponytail skill: write the least code that works |

Commit the updated `graphify-out/` together with any code change.

Agents also write every change with
[ponytail](https://github.com/DietrichGebert/ponytail) (vendored skill above):
reuse what exists, prefer the platform, and write the minimum that works,
without cutting validation, error handling, security or accessibility. A
SessionStart hook in `.claude/settings.json` reminds Claude Code of both.
