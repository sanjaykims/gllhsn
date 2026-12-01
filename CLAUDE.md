@AGENTS.md

## Languages

- **Website: Korean only.** Everything a visitor can read or hear is Korean:
  page text, buttons, `alt`, `aria-label`, `title`, placeholders, error and
  404 pages, metadata. Brand names are written in Korean (유튜브,
  사운드클라우드, 카카오톡); file formats such as PDF stay as they are.
- **Repository: English only.** Code comments, docs, README, commit messages,
  PR titles and descriptions are English. The only Korean in the repository
  is visitor-facing text and content data.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

If the `graphify` command is missing, install it first: `uv tool install graphifyy`
(or `pipx install graphifyy`), then run `graphify update .`.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).

### Changing the home page

Every change to the home page (`src/app/page.tsx` and what it uses) starts
from the graph:

1. `graphify explain "app/page.tsx"` to see every component and data file the
   home page imports (community "Home page & weekly hymns").
2. Before editing a shared component or data file it uses (`ChoirFilm`,
   `SectionHeading`, `SoundCloudPlayer`, `site`, `audioTracks`, `parts`, …),
   run `graphify affected "<name>"` and check every other page it reaches.
   `site` is the most connected node: a change there shows up on every page,
   the header and the footer.
3. Make the change, then run `graphify update .` and commit the updated
   `graphify-out/` together with the code.
4. Check the home page at phone width (390px and 360px) and desktop width
   before pushing; the home page is designed mobile-first.
