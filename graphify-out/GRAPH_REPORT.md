# Graph Report - gllhsn  (2026-12-15)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 143 nodes · 250 edges · 11 communities (9 shown, 2 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1cae9e7b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- About & join pages
- Site shell (layout, header, footer, tab bar, nav, site data)
- AdminPage
- Scores library (Supabase)
- scores/page.tsx
- Home page & weekly hymns
- Grace light effect (home film)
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
9. `Adding the weekly hymn recording` - 6 edges
10. `ChoirFilm()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `GalleryPage()` --calls--> `chunk()`  [EXTRACTED]
  src/app/gallery/page.tsx → src/lib/chunk.ts
- `NoticesPage()` --calls--> `chunk()`  [EXTRACTED]
  src/app/notices/page.tsx → src/lib/chunk.ts
- `AudioPlaylist()` --calls--> `chunk()`  [EXTRACTED]
  src/components/AudioPlaylist.tsx → src/lib/chunk.ts
- `slidesOf()` --calls--> `chunk()`  [EXTRACTED]
  src/app/scores/page.tsx → src/lib/chunk.ts

## Import Cycles
- None detected.

## Communities (11 total, 2 thin omitted)

### Community 0 - "About & join pages"
Cohesion: 0.13
Nodes (9): metadata, metadata, steps, Slide(), tones, Leader, leadership, Part (+1 more)

### Community 1 - "Site shell (layout, header, footer, tab bar, nav, site data)"
Cohesion: 0.19
Nodes (10): metadata, viewport, Deck(), Footer(), Header(), primaryTabs, TabBar(), NavItem (+2 more)

### Community 3 - "Scores library (Supabase)"
Cohesion: 0.14
Nodes (14): metadata, GalleryPage(), metadata, metadata, NoticesPage(), slidesOf(), metadata, EmptyState() (+6 more)

### Community 4 - "scores/page.tsx"
Cohesion: 0.29
Nodes (10): fetchRows(), ScoreRow, ScoresPage(), handleAdd(), handleDelete(), loadRows(), youtubeEmbedUrl(), SCORES_BUCKET (+2 more)

### Community 5 - "Home page & weekly hymns"
Cohesion: 0.13
Nodes (14): delay(), Home(), AudioPlayer(), AudioPlaylist(), ChoirFilm(), motionAllowed(), subscribe(), NextGathering() (+6 more)

### Community 6 - "Grace light effect (home film)"
Cohesion: 0.17
Nodes (10): glowSprite(), GoldenLight(), faceDim(), frame(), local(), onDown(), onMove(), start() (+2 more)

### Community 11 - "Docs: weekly upload guide"
Cohesion: 0.11
Nodes (16): 1. Upload the MP3, 2. Add the track entry, 3. Commit and deploy, 3. If the new track does not appear, 4. Other notes, Adding the weekly hymn recording, Missing Supabase variables (history), Code graph and AI agents (+8 more)

## Knowledge Gaps
- **33 isolated node(s):** `Leader`, `Part`, `NavItem`, `GalleryItem`, `VideoItem` (+28 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `GoldenLight()` connect `Grace light effect (home film)` to `Home page & weekly hymns`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Why does `site` connect `Site shell (layout, header, footer, tab bar, nav, site data)` to `About & join pages`, `Scores library (Supabase)`, `Home page & weekly hymns`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Why does `Slide()` connect `About & join pages` to `Scores library (Supabase)`, `scores/page.tsx`, `Home page & weekly hymns`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `GoldenLight()` (e.g. with `onCancel()` and `onDown()`) actually correct?**
  _`GoldenLight()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Leader`, `Part`, `NavItem` to the rest of the system?**
  _33 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `About & join pages` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `Scores library (Supabase)` be split into smaller, more focused modules?**
  _Cohesion score 0.14 - nodes in this community are weakly interconnected._