# Graph Report - gllhsn  (2026-12-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 131 nodes · 215 edges · 12 communities (11 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a74b0eb1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- About & join pages
- Site shell (layout, header, footer, tab bar, nav, site data)
- Home page & weekly hymns
- Videos
- Scores library (Supabase)
- Notices
- Choir film (home hero)
- Next.js config
- Docs: weekly upload guide

## God Nodes (most connected - your core abstractions)
1. `GoldenLight()` - 17 edges
2. `site` - 11 edges
3. `Hosanna Choir (호산나찬양대) — Galilee Church` - 9 edges
4. `PageHeader()` - 8 edges
5. `EmptyState()` - 6 edges
6. `ScoresPage()` - 6 edges
7. `frame()` - 6 edges
8. `SectionHeading()` - 5 edges
9. `ChoirFilm()` - 5 edges
10. `Adding the weekly hymn recording` - 5 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (12 total, 1 thin omitted)

### Community 0 - "About & join pages"
Cohesion: 0.18
Nodes (9): metadata, metadata, steps, PageHeader(), SectionHeading(), Leader, leadership, Part (+1 more)

### Community 1 - "Site shell (layout, header, footer, tab bar, nav, site data)"
Cohesion: 0.22
Nodes (9): metadata, viewport, Footer(), Header(), primaryTabs, TabBar(), NavItem, navItems (+1 more)

### Community 2 - "Home page & weekly hymns"
Cohesion: 0.23
Nodes (8): metadata, delay(), Home(), AudioPlaylist(), soundcloudEmbedSrc(), SoundCloudPlayer(), AudioTrack, audioTracks

### Community 3 - "Videos"
Cohesion: 0.19
Nodes (7): metadata, metadata, EmptyState(), gallery, GalleryItem, VideoItem, videos

### Community 4 - "Scores library (Supabase)"
Cohesion: 0.29
Nodes (10): fetchRows(), ScoreRow, ScoresPage(), handleAdd(), handleDelete(), loadRows(), youtubeEmbedUrl(), SCORES_BUCKET (+2 more)

### Community 5 - "Notices"
Cohesion: 0.40
Nodes (3): metadata, Notice, notices

### Community 6 - "Choir film (home hero)"
Cohesion: 0.12
Nodes (19): ChoirFilm(), motionAllowed(), subscribe(), Dove, drawDove(), glowSprite(), GoldenLight(), faceDim() (+11 more)

### Community 11 - "Docs: weekly upload guide"
Cohesion: 0.12
Nodes (15): 1. Add the track, 2. Commit and deploy, 3. If the new track does not appear, 4. Other notes, Adding the weekly hymn recording, Missing Supabase variables (history), Code graph and AI agents, Deploying (+7 more)

## Knowledge Gaps
- **33 isolated node(s):** `Leader`, `Part`, `NavItem`, `GalleryItem`, `VideoItem` (+28 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `site` connect `Site shell (layout, header, footer, tab bar, nav, site data)` to `About & join pages`, `Home page & weekly hymns`, `Videos`, `Notices`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Why does `SectionHeading()` connect `About & join pages` to `Home page & weekly hymns`, `Scores library (Supabase)`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `GoldenLight()` (e.g. with `onCancel()` and `onDown()`) actually correct?**
  _`GoldenLight()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Leader`, `Part`, `NavItem` to the rest of the system?**
  _33 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Choir film (home hero)` be split into smaller, more focused modules?**
  _Cohesion score 0.11692307692307692 - nodes in this community are weakly interconnected._
- **Should `Docs: weekly upload guide` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._