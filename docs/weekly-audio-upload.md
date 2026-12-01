# Adding the weekly hymn recording

How to add each Sunday's recording to the site (`/audio`). Follow these steps
in order, whether you are a person or a Claude session picking up the task.

## 1. Add the track

Add a new entry at the **top** of the `audioTracks` array in
`src/data/audio.ts`. The list is newest first, and the top entry is also what
the home page shows as “이번 주 찬양” (this week's hymn).

```ts
{ id: "YYYY-MM-DD", dateLabel: "YYYY-MM-DD", title: "Song title in Korean", soundcloudUrl: "https://soundcloud.com/..." },
```

- Use the date (`YYYY-MM-DD`) as the `id`. If there are two tracks on the
  same day, add `-2` and so on (for example `2026-07-19-2`).
- `soundcloudUrl` must be the **full track URL**
  (`https://soundcloud.com/<user>/<track-slug>`). **Do not use
  `on.soundcloud.com/...` short links.** The embedded player
  (`w.soundcloud.com/player`) cannot resolve them and shows only a grey
  “Play on SoundCloud” box, so the track will not play on the site. (This
  happened with the 2026-09-20 track: two short links in a row, neither
  played.)
  - If you only have an `on.soundcloud.com/...` link (for example from
    KakaoTalk), open it in a browser (not the app), let it redirect, and copy
    the `soundcloud.com/...` address from the address bar.
  - After adding a track, check on `/audio` that the waveform and uploader
    name appear, not just the grey box.

## 2. Commit and deploy

1. Commit only the change to `src/data/audio.ts`.
2. Once it is merged into `main`, Vercel redeploys automatically.
3. When the deployment finishes, check that the new track is at the top of
   <https://gllhsn.vercel.app/audio> and on the home page.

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
