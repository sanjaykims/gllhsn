# Graph Report - gllhsn  (2026-12-01)

## Corpus Check
- 34 files · ~12,433 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 116 nodes · 187 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7b3aaf11`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- About & join pages
- Site shell (layout, header, footer, tab bar, nav, site data)
- audio/page.tsx
- Videos & gallery
- Scores library (Supabase)
- Notices
- app/page.tsx
- Next.js config
- Hosanna Choir (호산나찬양대) — Galilee Church
- CLAUDE.md
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `site` - 11 edges
2. `Hosanna Choir (호산나찬양대) — Galilee Church` - 9 edges
3. `PageHeader()` - 8 edges
4. `ScoresPage()` - 6 edges
5. `EmptyState()` - 6 edges
6. `ChoirFilm()` - 5 edges
7. `SectionHeading()` - 5 edges
8. `Adding the weekly hymn recording` - 5 edges
9. `loadRows()` - 4 edges
10. `SoundCloudPlayer()` - 4 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "About & join pages"
Cohesion: 0.18
Nodes (9): metadata, metadata, steps, PageHeader(), SectionHeading(), Leader, leadership, Part (+1 more)

### Community 1 - "Site shell (layout, header, footer, tab bar, nav, site data)"
Cohesion: 0.22
Nodes (9): metadata, viewport, Footer(), Header(), primaryTabs, TabBar(), NavItem, navItems (+1 more)

### Community 2 - "audio/page.tsx"
Cohesion: 0.33
Nodes (4): metadata, AudioPlaylist(), AudioTrack, audioTracks

### Community 3 - "Videos & gallery"
Cohesion: 0.19
Nodes (7): metadata, metadata, EmptyState(), gallery, GalleryItem, VideoItem, videos

### Community 4 - "Scores library (Supabase)"
Cohesion: 0.29
Nodes (10): fetchRows(), ScoreRow, ScoresPage(), handleAdd(), handleDelete(), loadRows(), youtubeEmbedUrl(), SCORES_BUCKET (+2 more)

### Community 5 - "Notices"
Cohesion: 0.40
Nodes (3): metadata, Notice, notices

### Community 6 - "app/page.tsx"
Cohesion: 0.29
Nodes (7): delay(), Home(), ChoirFilm(), motionAllowed(), subscribe(), soundcloudEmbedSrc(), SoundCloudPlayer()

### Community 11 - "Hosanna Choir (호산나찬양대) — Galilee Church"
Cohesion: 0.12
Nodes (15): 1. Add the track, 2. Commit and deploy, 3. If the new track does not appear, 4. Other notes, Adding the weekly hymn recording, Missing Supabase variables (history), Code graph (graphify), Deploying (+7 more)

### Community 12 - "CLAUDE.md"
Cohesion: 0.50
Nodes (3): Changing the home page, graphify, Languages

## Knowledge Gaps
- **33 isolated node(s):** `nextConfig`, `metadata`, `metadata`, `metadata`, `metadata` (+28 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `site` connect `Site shell (layout, header, footer, tab bar, nav, site data)` to `About & join pages`, `audio/page.tsx`, `Videos & gallery`, `Notices`, `app/page.tsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Why does `PageHeader()` connect `About & join pages` to `audio/page.tsx`, `Videos & gallery`, `Scores library (Supabase)`, `Notices`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `nextConfig`, `metadata`, `metadata` to the rest of the system?**
  _33 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Hosanna Choir (호산나찬양대) — Galilee Church` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._