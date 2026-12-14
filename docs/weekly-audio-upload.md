# Adding the weekly hymn recording

How to add each Sunday's recording to the site (`/audio`). Recordings are
self-hosted in Vercel Blob (store `gllhsn-audio`) and played with a native
HTML5 player. SoundCloud is no longer used.

## 1. Upload the MP3

1. Export the recording as MP3 (192 kbps is plenty), named by date:
   `YYYY-MM-DD.mp3` (add `-2` for a second track the same day).
2. Open <https://gllhsn.vercel.app/admin>, enter the admin password, choose
   the file, and upload. Note the returned Blob URL.

## 2. Add the track entry

Add a new entry at the **top** of the `audioTracks` array in
`src/data/audio.ts` (newest first; the top entry is the home page's
"this week's hymn"):

```ts
{ id: "YYYY-MM-DD", src: "<blob URL from step 1>", dateLabel: "YYYY-MM-DD", title: "Song title in Korean" },
```

## 3. Commit and deploy

Commit the `src/data/audio.ts` change; once merged into `main`, Vercel
redeploys automatically. Check the new track plays on `/audio` and the
home page, including seeking.

---

## 3. If the new track does not appear

When a build fails, Vercel **keeps serving the last successful deployment**.
The site looks fine, but it can be an older version without your change.

- In the Vercel project (`gllhsn`, team `sanjaykims-projects`), check that the
  newest production deployment is **Ready**. If it shows **Error**, the
  previous deployment is still live.
- The deployment's commit SHA tells you exactly which commit is live.

### Missing Supabase variables (history)

On 2026-09-23 production builds failed with `Error: supabaseUrl is required.`
because the Supabase variables were not set in Vercel, and the site stayed on
an older commit until they were added. Builds no longer fail this way: since
the client in `src/lib/supabase.ts` now tolerates missing keys, only the
`/scores` page is affected and it shows a notice instead.

If `/scores` shows “자료실을 잠시 열 수 없습니다” (the library can't be
opened), add or restore these in Vercel → Project Settings → Environment
Variables, for both Production and Preview, then redeploy:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Take the values from the Supabase project that has the `gllhsn_scores`
table (Supabase → Project Settings → API). See `.env.example`.

## 4. Other notes

- `tsconfig.tsbuildinfo` is a build cache and must not be committed;
  `*.tsbuildinfo` is already in `.gitignore`.
- For every editable content file, see the “Editing content” table in the
  root `README.md`.
