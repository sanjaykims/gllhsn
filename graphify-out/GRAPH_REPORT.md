# Graph Report - gllhsn  (2026-12-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 140 nodes · 251 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `92a5ca2c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- About & join pages
- Site shell (layout, header, footer, tab bar, nav, site data)
- Scores library (Supabase)
- Scores library (Supabase)
- Home page & weekly hymns
- Choir film (home hero)
- Next.js config
- Docs: weekly upload guide

## God Nodes (most connected - your core abstractions)
1. `GoldenLight()` - 15 edges
2. `Slide()` - 12 edges
3. `site` - 11 edges
4. `chunk()` - 9 edges
5. `Hosanna Choir (호산나찬양대) — Galilee Church` - 9 edges
6. `PageHeader()` - 8 edges
7. `ScoresPage()` - 7 edges
8. `EmptyState()` - 6 edges
9. `ChoirFilm()` - 5 edges
10. `Adding the weekly hymn recording` - 5 edges

## Surprising Connections (you probably didn't know these)
- `GalleryPage()` --calls--> `chunk()`  [EXTRACTED]
  src/app/gallery/page.tsx → src/lib/chunk.ts
- `NoticesPage()` --calls--> `chunk()`  [EXTRACTED]
  src/app/notices/page.tsx → src/lib/chunk.ts
- `slidesOf()` --calls--> `chunk()`  [EXTRACTED]
  src/app/scores/page.tsx → src/lib/chunk.ts
- `AudioPlaylist()` --calls--> `chunk()`  [EXTRACTED]
  src/components/AudioPlaylist.tsx → src/lib/chunk.ts

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "About & join pages"
Cohesion: 0.13
Nodes (9): metadata, metadata, steps, Slide(), tones, Leader, leadership, Part (+1 more)

### Community 1 - "Site shell (layout, header, footer, tab bar, nav, site data)"
Cohesion: 0.19
Nodes (10): metadata, viewport, Deck(), Footer(), Header(), primaryTabs, TabBar(), NavItem (+2 more)

### Community 3 - "Scores library (Supabase)"
Cohesion: 0.11
Nodes (17): metadata, GalleryPage(), metadata, metadata, NoticesPage(), slidesOf(), metadata, AudioPlaylist() (+9 more)

### Community 4 - "Scores library (Supabase)"
Cohesion: 0.29
Nodes (10): fetchRows(), ScoreRow, ScoresPage(), handleAdd(), handleDelete(), loadRows(), youtubeEmbedUrl(), SCORES_BUCKET (+2 more)

### Community 5 - "Home page & weekly hymns"
Cohesion: 0.20
Nodes (10): delay(), Home(), NextGathering(), status(), SectionHeading(), soundcloudEmbedSrc(), SoundCloudPlayer(), VerseScroll() (+2 more)

### Community 6 - "Choir film (home hero)"
Cohesion: 0.14
Nodes (13): ChoirFilm(), motionAllowed(), subscribe(), glowSprite(), GoldenLight(), faceDim(), frame(), local() (+5 more)

### Community 11 - "Docs: weekly upload guide"
Cohesion: 0.12
Nodes (15): 1. Add the track, 2. Commit and deploy, 3. If the new track does not appear, 4. Other notes, Adding the weekly hymn recording, Missing Supabase variables (history), Code graph and AI agents, Deploying (+7 more)

## Knowledge Gaps
- **32 isolated node(s):** `Leader`, `Part`, `NavItem`, `GalleryItem`, `Notice` (+27 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `site` connect `Site shell (layout, header, footer, tab bar, nav, site data)` to `About & join pages`, `Scores library (Supabase)`, `Home page & weekly hymns`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Why does `Slide()` connect `About & join pages` to `Scores library (Supabase)`, `Scores library (Supabase)`, `Home page & weekly hymns`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `GoldenLight()` (e.g. with `onCancel()` and `onDown()`) actually correct?**
  _`GoldenLight()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Leader`, `Part`, `NavItem` to the rest of the system?**
  _32 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `About & join pages` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `Scores library (Supabase)` be split into smaller, more focused modules?**
  _Cohesion score 0.11264367816091954 - nodes in this community are weakly interconnected._
- **Should `Choir film (home hero)` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._