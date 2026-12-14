# Graph Report - gllhsn  (2026-12-14)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 175 nodes · 320 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `665baaaf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- About & join pages
- Site shell (layout, header, footer, tab bar, nav, site data)
- AdminPage
- Notices
- Scores library (Supabase)
- Home page & weekly hymns
- Choir film (home hero)
- Next.js config
- PracticeSongs.tsx
- Docs: weekly upload guide
- 찬양연습 (part practice)
- Videos

## God Nodes (most connected - your core abstractions)
1. `GoldenLight()` - 15 edges
2. `Slide()` - 14 edges
3. `site` - 11 edges
4. `PageHeader()` - 10 edges
5. `Hosanna Choir (호산나찬양대) — Galilee Church` - 10 edges
6. `chunk()` - 9 edges
7. `EmptyState()` - 7 edges
8. `ScoresPage()` - 7 edges
9. `Adding the weekly hymn recording` - 6 edges
10. `ChoirFilm()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `GalleryPage()` --calls--> `chunk()`  [EXTRACTED]
  src/app/gallery/page.tsx → src/lib/chunk.ts
- `NoticesPage()` --calls--> `chunk()`  [EXTRACTED]
  src/app/notices/page.tsx → src/lib/chunk.ts
- `slidesOf()` --calls--> `chunk()`  [EXTRACTED]
  src/app/scores/page.tsx → src/lib/chunk.ts
- `PracticeAdminPage()` --calls--> `parsePracticeMessage()`  [EXTRACTED]
  src/app/practice/admin/page.tsx → src/lib/practiceMessage.ts
- `PracticeAdminPage()` --calls--> `practiceEntryCode()`  [EXTRACTED]
  src/app/practice/admin/page.tsx → src/lib/practiceMessage.ts

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "About & join pages"
Cohesion: 0.13
Nodes (9): metadata, metadata, steps, Slide(), tones, Leader, leadership, Part (+1 more)

### Community 1 - "Site shell (layout, header, footer, tab bar, nav, site data)"
Cohesion: 0.19
Nodes (10): metadata, viewport, Deck(), Footer(), Header(), primaryTabs, TabBar(), NavItem (+2 more)

### Community 3 - "Notices"
Cohesion: 0.14
Nodes (14): metadata, GalleryPage(), metadata, metadata, NoticesPage(), AudioPlayer(), AudioPlaylist(), EmptyState() (+6 more)

### Community 4 - "Scores library (Supabase)"
Cohesion: 0.27
Nodes (11): fetchRows(), ScoreRow, ScoresPage(), handleAdd(), handleDelete(), loadRows(), slidesOf(), youtubeEmbedUrl() (+3 more)

### Community 5 - "Home page & weekly hymns"
Cohesion: 0.26
Nodes (8): delay(), Home(), NextGathering(), status(), SectionHeading(), Notice, notices, currentPracticeSong()

### Community 6 - "Choir film (home hero)"
Cohesion: 0.14
Nodes (13): ChoirFilm(), motionAllowed(), subscribe(), glowSprite(), GoldenLight(), faceDim(), frame(), local() (+5 more)

### Community 10 - "PracticeSongs.tsx"
Cohesion: 0.15
Nodes (16): PracticeAdminPage(), metadata, loadYouTubeApi(), PartPractice(), Window, YTPlayer, pickCurrent(), PracticeSongs() (+8 more)

### Community 11 - "Docs: weekly upload guide"
Cohesion: 0.11
Nodes (17): 1. Upload the MP3, 2. Add the track entry, 3. Commit and deploy, 3. If the new track does not appear, 4. Other notes, Adding the weekly hymn recording, Missing Supabase variables (history), Code graph and AI agents (+9 more)

### Community 12 - "찬양연습 (part practice)"
Cohesion: 0.40
Nodes (4): Notes, Supabase setup, Weekly workflow, 찬양연습 (part practice)

### Community 13 - "Videos"
Cohesion: 0.40
Nodes (3): metadata, VideoItem, videos

## Knowledge Gaps
- **41 isolated node(s):** `Leader`, `Part`, `NavItem`, `Window`, `YTPlayer` (+36 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Slide()` connect `About & join pages` to `Notices`, `Scores library (Supabase)`, `Home page & weekly hymns`, `PracticeSongs.tsx`, `Videos`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Why does `site` connect `Site shell (layout, header, footer, tab bar, nav, site data)` to `About & join pages`, `Videos`, `Notices`, `Home page & weekly hymns`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `GoldenLight()` (e.g. with `onCancel()` and `onDown()`) actually correct?**
  _`GoldenLight()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Leader`, `Part`, `NavItem` to the rest of the system?**
  _41 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `About & join pages` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `Notices` be split into smaller, more focused modules?**
  _Cohesion score 0.14461538461538462 - nodes in this community are weakly interconnected._
- **Should `Choir film (home hero)` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._