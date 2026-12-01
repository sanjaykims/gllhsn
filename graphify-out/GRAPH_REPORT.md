# Graph Report - gllhsn  (2026-12-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 129 nodes · 212 edges · 12 communities (11 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `eba3af72`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- About & join pages
- Site shell (layout, header, footer, tab bar, nav, site data)
- Home page & weekly hymns
- Notices
- Scores library (Supabase)
- Choir film (home hero)
- Grace light effect (home film)
- Next.js config
- Docs: weekly upload guide

## God Nodes (most connected - your core abstractions)
1. `GoldenLight()` - 17 edges
2. `site` - 11 edges
3. `Hosanna Choir (호산나찬양대) — Galilee Church` - 9 edges
4. `PageHeader()` - 8 edges
5. `EmptyState()` - 6 edges
6. `ScoresPage()` - 6 edges
7. `SectionHeading()` - 5 edges
8. `ChoirFilm()` - 5 edges
9. `frame()` - 5 edges
10. `Adding the weekly hymn recording` - 5 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (12 total, 1 thin omitted)

### Community 0 - "About & join pages"
Cohesion: 0.19
Nodes (8): metadata, metadata, steps, SectionHeading(), Leader, leadership, Part, parts

### Community 1 - "Site shell (layout, header, footer, tab bar, nav, site data)"
Cohesion: 0.22
Nodes (9): metadata, viewport, Footer(), Header(), primaryTabs, TabBar(), NavItem, navItems (+1 more)

### Community 2 - "Home page & weekly hymns"
Cohesion: 0.23
Nodes (8): metadata, delay(), Home(), AudioPlaylist(), soundcloudEmbedSrc(), SoundCloudPlayer(), AudioTrack, audioTracks

### Community 3 - "Notices"
Cohesion: 0.14
Nodes (11): metadata, metadata, metadata, EmptyState(), PageHeader(), gallery, GalleryItem, Notice (+3 more)

### Community 4 - "Scores library (Supabase)"
Cohesion: 0.29
Nodes (10): fetchRows(), ScoreRow, ScoresPage(), handleAdd(), handleDelete(), loadRows(), youtubeEmbedUrl(), SCORES_BUCKET (+2 more)

### Community 5 - "Choir film (home hero)"
Cohesion: 0.60
Nodes (3): ChoirFilm(), motionAllowed(), subscribe()

### Community 6 - "Grace light effect (home film)"
Cohesion: 0.16
Nodes (14): glowSprite(), GoldenLight(), faceDim(), frame(), incense(), local(), onDown(), onMove() (+6 more)

### Community 11 - "Docs: weekly upload guide"
Cohesion: 0.12
Nodes (15): 1. Add the track, 2. Commit and deploy, 3. If the new track does not appear, 4. Other notes, Adding the weekly hymn recording, Missing Supabase variables (history), Code graph and AI agents, Deploying (+7 more)

## Knowledge Gaps
- **32 isolated node(s):** `Leader`, `Part`, `NavItem`, `GalleryItem`, `Notice` (+27 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `GoldenLight()` connect `Grace light effect (home film)` to `Choir film (home hero)`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Why does `site` connect `Site shell (layout, header, footer, tab bar, nav, site data)` to `About & join pages`, `Home page & weekly hymns`, `Notices`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Why does `SectionHeading()` connect `About & join pages` to `Home page & weekly hymns`, `Scores library (Supabase)`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `GoldenLight()` (e.g. with `onCancel()` and `onDown()`) actually correct?**
  _`GoldenLight()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Leader`, `Part`, `NavItem` to the rest of the system?**
  _32 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Notices` be split into smaller, more focused modules?**
  _Cohesion score 0.13852813852813853 - nodes in this community are weakly interconnected._
- **Should `Docs: weekly upload guide` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._