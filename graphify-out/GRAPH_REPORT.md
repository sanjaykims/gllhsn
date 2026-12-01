# Graph Report - gllhsn  (2026-12-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 110 nodes · 183 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bf7276c2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- About & join pages
- Site shell (layout, header, footer, tab bar, nav, site data)
- Weekly hymns page (audio)
- Gallery
- Scores library (Supabase)
- Notices
- Home page & weekly hymns
- Next.js config
- Docs: weekly upload guide
- Videos

## God Nodes (most connected - your core abstractions)
1. `site` - 11 edges
2. `Hosanna Choir (호산나찬양대) — Galilee Church` - 9 edges
3. `PageHeader()` - 8 edges
4. `EmptyState()` - 6 edges
5. `ScoresPage()` - 6 edges
6. `SectionHeading()` - 5 edges
7. `ChoirFilm()` - 5 edges
8. `Adding the weekly hymn recording` - 5 edges
9. `loadRows()` - 4 edges
10. `SoundCloudPlayer()` - 4 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (13 total, 1 thin omitted)

### Community 0 - "About & join pages"
Cohesion: 0.18
Nodes (9): metadata, metadata, steps, PageHeader(), SectionHeading(), Leader, leadership, Part (+1 more)

### Community 1 - "Site shell (layout, header, footer, tab bar, nav, site data)"
Cohesion: 0.22
Nodes (9): metadata, viewport, Footer(), Header(), primaryTabs, TabBar(), NavItem, navItems (+1 more)

### Community 2 - "Weekly hymns page (audio)"
Cohesion: 0.27
Nodes (5): metadata, AudioPlaylist(), EmptyState(), AudioTrack, audioTracks

### Community 3 - "Gallery"
Cohesion: 0.40
Nodes (3): metadata, gallery, GalleryItem

### Community 4 - "Scores library (Supabase)"
Cohesion: 0.29
Nodes (10): fetchRows(), ScoreRow, ScoresPage(), handleAdd(), handleDelete(), loadRows(), youtubeEmbedUrl(), SCORES_BUCKET (+2 more)

### Community 5 - "Notices"
Cohesion: 0.40
Nodes (3): metadata, Notice, notices

### Community 6 - "Home page & weekly hymns"
Cohesion: 0.29
Nodes (7): delay(), Home(), ChoirFilm(), motionAllowed(), subscribe(), soundcloudEmbedSrc(), SoundCloudPlayer()

### Community 11 - "Docs: weekly upload guide"
Cohesion: 0.12
Nodes (15): 1. Add the track, 2. Commit and deploy, 3. If the new track does not appear, 4. Other notes, Adding the weekly hymn recording, Missing Supabase variables (history), Code graph and AI agents, Deploying (+7 more)

### Community 12 - "Videos"
Cohesion: 0.40
Nodes (3): metadata, VideoItem, videos

## Knowledge Gaps
- **30 isolated node(s):** `Leader`, `Part`, `NavItem`, `VideoItem`, `GalleryItem` (+25 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `site` connect `Site shell (layout, header, footer, tab bar, nav, site data)` to `About & join pages`, `Weekly hymns page (audio)`, `Gallery`, `Notices`, `Home page & weekly hymns`, `Videos`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Why does `PageHeader()` connect `About & join pages` to `Weekly hymns page (audio)`, `Gallery`, `Scores library (Supabase)`, `Notices`, `Videos`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **What connects `Leader`, `Part`, `NavItem` to the rest of the system?**
  _30 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Docs: weekly upload guide` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._