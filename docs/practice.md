# 찬양연습 (part practice)

`/practice` is part-first: a member selects 소프라노/알토/테너/베이스, then
watches that part's YouTube practice video. The part is remembered in
`localStorage` (`choir:part:v1`); `?part=alto` deep links override it, so
the conductor can share per-part links in KakaoTalk. Switching parts keeps
the playback position. Controls under the player: 10초 뒤로, 처음부터,
구간반복 (A–B), 속도 0.5/0.75/1.

## Weekly workflow (current)

1. Open `/practice/admin` and paste the conductor's KakaoTalk message.
2. Check the parsed date/title/composer and the four part videos.
3. Copy the generated entry into the top of `src/data/practice.ts`
   (or send it to the assistant), commit, and deploy.

## Planned: Supabase table (removes the commit step)

Creating the table needs the Supabase dashboard (SQL editor), which was
not signed in when this shipped. Once signed in, run:

```sql
create table public.choir_practice (
  id uuid primary key default gen_random_uuid(),
  service_date date unique not null,
  title text not null,
  composer text,
  note text,
  soprano_video_id text,
  alto_video_id text,
  tenor_video_id text,
  bass_video_id text,
  score_image_urls text[] not null default '{}',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.choir_practice enable row level security;
create policy "public read published" on public.choir_practice
  for select using (is_published);
-- Writes go through a password-checked RPC, like gllhsn_scores_insert.
```

Then `/practice` reads from Supabase (falling back to the data file) and
`/practice/admin` saves directly with the admin password.

## Notes

- YouTube embeds use the official IFrame API on youtube-nocookie.com;
  related videos cannot be fully disabled (same-channel only with rel=0).
- Do not set `Referrer-Policy: no-referrer` site-wide; embedded players
  need the Referer header (error 153 in WebViews otherwise).
- Sheet-music images: confirm purchased copies / publisher permission
  before hosting; CCLI does not cover copying choral sheet music.
- Test in the KakaoTalk in-app browser on Android and iPhone each time
  the player changes.
