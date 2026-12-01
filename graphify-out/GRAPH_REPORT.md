# Graph Report - gllhsn  (2026-12-01)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 144 nodes · 237 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e163135d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- About & join pages
- Site shell (layout, header, footer, tab bar, nav, site data)
- Weekly hymns page (audio)
- Videos
- Scores library (Supabase)
- Home page & weekly hymns
- Choir film (home hero)
- Next.js config
- Docs: weekly upload guide
- Four-part Amen (home interaction)

## God Nodes (most connected - your core abstractions)
1. `GoldenLight()` - 15 edges
2. `site` - 11 edges
3. `Hosanna Choir (호산나찬양대) — Galilee Church` - 9 edges
4. `PageHeader()` - 8 edges
5. `Harmony()` - 7 edges
6. `EmptyState()` - 6 edges
7. `ScoresPage()` - 6 edges
8. `SectionHeading()` - 5 edges
9. `amen()` - 5 edges
10. `start()` - 5 edges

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
Cohesion: 0.26
Nodes (6): metadata, AudioPlaylist(), soundcloudEmbedSrc(), SoundCloudPlayer(), AudioTrack, audioTracks

### Community 3 - "Videos"
Cohesion: 0.19
Nodes (7): metadata, metadata, EmptyState(), gallery, GalleryItem, VideoItem, videos

### Community 4 - "Scores library (Supabase)"
Cohesion: 0.29
Nodes (10): fetchRows(), ScoreRow, ScoresPage(), handleAdd(), handleDelete(), loadRows(), youtubeEmbedUrl(), SCORES_BUCKET (+2 more)

### Community 5 - "Home page & weekly hymns"
Cohesion: 0.18
Nodes (9): metadata, delay(), Home(), NextGathering(), status(), Reveal(), VerseScroll(), Notice (+1 more)

### Community 6 - "Choir film (home hero)"
Cohesion: 0.14
Nodes (13): ChoirFilm(), motionAllowed(), subscribe(), glowSprite(), GoldenLight(), faceDim(), frame(), local() (+5 more)

### Community 11 - "Docs: weekly upload guide"
Cohesion: 0.12
Nodes (15): 1. Add the track, 2. Commit and deploy, 3. If the new track does not appear, 4. Other notes, Adding the weekly hymn recording, Missing Supabase variables (history), Code graph and AI agents, Deploying (+7 more)

### Community 12 - "Four-part Amen (home interaction)"
Cohesion: 0.33
Nodes (10): Harmony(), amen(), audio(), draw(), start(), stop(), makeVoice(), Sounding (+2 more)

## Knowledge Gaps
- **34 isolated node(s):** `Leader`, `Part`, `NavItem`, `Sounding`, `Voice` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `site` connect `Site shell (layout, header, footer, tab bar, nav, site data)` to `About & join pages`, `Weekly hymns page (audio)`, `Videos`, `Home page & weekly hymns`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Why does `Harmony()` connect `Four-part Amen (home interaction)` to `Home page & weekly hymns`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `GoldenLight()` (e.g. with `onCancel()` and `onDown()`) actually correct?**
  _`GoldenLight()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Leader`, `Part`, `NavItem` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Choir film (home hero)` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._
- **Should `Docs: weekly upload guide` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._