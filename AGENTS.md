<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Working on this repository (for AI agents)

This is the website of the Hosanna Choir (호산나찬양대) at Galilee Church: a
Next.js 16 App Router site deployed on Vercel from `main`. This file is the
single guide for every coding agent (Claude Code reads it through
`CLAUDE.md`; Codex, Cursor, Copilot and others read it directly).

## Languages

- **Website: Korean only.** Everything a visitor can read or hear is Korean:
  page text, buttons, `alt`, `aria-label`, `title`, placeholders, error and
  404 pages, metadata. Brand names are written in Korean (유튜브,
  사운드클라우드, 카카오톡); file formats such as PDF stay as they are.
- **Repository: English only.** Code comments, docs, README, commit messages,
  PR titles and descriptions are English. The only Korean in the repository
  is visitor-facing text and content data.

## Start from the code graph (graphify)

`graphify-out/` holds a knowledge graph of the code, built locally with
graphify (no API key). Use it before reading or grepping source files.

1. **Install once per machine** if `graphify` is missing:
   `uv tool install graphifyy` (or `pipx install graphifyy`). Do this before
   anything else: querying the graph costs about 7× fewer tokens per
   question than reading the source (`graphify benchmark`).
2. **Orient:** read `graphify-out/wiki/index.md`, then the article for the
   area you are changing (for example `wiki/Home_page_&_weekly_hymns.md`).
   Each article lists the area's key code, source files and neighbours.
3. **Ask the graph** instead of grepping:
   - `graphify explain "app/page.tsx"`: what a file or symbol connects to
   - `graphify affected "site"`: everything that changes if `site` changes
   - `graphify path "app/page.tsx" "site"`: how two things connect
     (add `--undirected` when no directed path exists)
   - `graphify query "<question>"`: a scoped subgraph for a question
4. **Read source** only for the files the graph pointed you to.
5. **Refresh after code changes:** `npm run graph`. It updates the graph,
   re-applies the community names from `scripts/graph-labels.json`, and
   rewrites `GRAPH_REPORT.md`, `graph.html` and `wiki/`. Commit the updated
   `graphify-out/` with your code change.

When you add a page or a major component, add its key file and a name to
`scripts/graph-labels.json` so its community gets a readable name.

Notes:
- Agent skills: `.claude/skills/graphify/` (Claude Code; also `/graphify`)
  and `.agents/skills/graphify/` (Codex and other agents). Use them for
  anything beyond the commands above.
- `.claude/settings.json` hooks remind Claude Code to query the graph before
  searching; they do nothing when graphify is not installed.
- `.graphifyignore` keeps agent skills, fonts, media, tooling config and
  agent instructions out of the graph.
- The graph covers code and Markdown structure only. Run `/graphify --update`
  with an LLM backend if you need semantic links from docs.

### Changing the home page

Every change to the home page (`src/app/page.tsx` and what it uses) starts
from the graph:

1. Read `graphify-out/wiki/Home_page_&_weekly_hymns.md` and run
   `graphify explain "app/page.tsx"` to see every component and data file
   the home page uses.
2. Before editing a shared component or data file it uses (`ChoirFilm`,
   `SectionHeading`, `SoundCloudPlayer`, `site`, `audioTracks`, `parts`, …),
   run `graphify affected "<name>"` and check every other page it reaches.
   `site` is the most connected node: a change there shows up on every page,
   the header and the footer.
3. Make the change, run `npm run graph`, and commit `graphify-out/` with it.
4. Check the home page at phone widths (360px and 390px) and at desktop
   width before pushing. The home page is designed mobile-first: the choir
   film must show every member on the first screen.

## Every code change: graphify, then ponytail

Both are required for every code change, however small:

1. **graphify first:** orient and check what the change reaches (the steps
   above), and run `npm run graph` before committing.
2. **ponytail while writing:** follow `.claude/skills/ponytail/SKILL.md`
   (Codex and other agents: `.agents/skills/ponytail/SKILL.md`). Stop at the
   first rung that holds: no change needed, reuse what is already here, the
   platform or an installed package, one line, and only then the minimum
   code that works. Never cut validation, error handling, security or
   accessibility.

The skill is vendored from
[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) v4.10.0
(MIT, licence alongside it). Update it by copying `skills/ponytail/SKILL.md`
from a newer release.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server at http://localhost:3000 |
| `npm run build` | Production build (works without Supabase keys) |
| `npm run lint` | ESLint (expected: 0 problems) |
| `npm run graph` | Rebuild the code graph and wiki |

## Where things are

- Content to edit: `src/data/` (see the table in `README.md`)
- Design tokens and type ladder: `src/app/globals.css` (see "Design" in
  `README.md`); reuse the existing tokens and `.t-*` type steps
- Weekly recording workflow: `docs/weekly-audio-upload.md`
- Environment variables: `.env.example`
