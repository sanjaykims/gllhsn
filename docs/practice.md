# Part practice (찬양연습)

`/practice` is part-first: a member selects 소프라노/알토/테너/베이스, then
watches that part's YouTube practice video. The part is remembered in
`localStorage` (`choir:part:v1`); `?part=alto` deep links override it, so
the conductor can share per-part links in KakaoTalk. Switching parts keeps
the playback position. Controls under the player: 10초 뒤로, 처음부터,
구간반복 (A–B), 속도 0.5/0.75/1.

## Weekly workflow

1. Open `/practice/admin` and paste the conductor's KakaoTalk message.
2. Check the parsed date/title/composer and the four part videos.
3. Enter the admin password and press the register button. The song is saved to the
   Supabase `choir_practice` table and appears on `/practice` immediately.
   (Fallback: copy the generated entry into `src/data/practice.ts`.)

`/practice` reads published rows from `choir_practice` and falls back to
the data file when the table is empty or unreachable. The home-page slide
still reads the data file, so update it when a new song should headline
the home page.

## Supabase setup

Table `public.choir_practice` (created 2026-12-15 in the sermorizer
project, which also hosts `gllhsn_scores`): service_date (unique), title,
composer, note, soprano/alto/tenor/bass_video_id, score_image_urls,
is_published, timestamps. RLS: public select on published rows.

Writes go through a password-checked RPC, like `gllhsn_scores_insert`.
Run once in the SQL editor, replacing the password placeholder with the
admin password (never commit the real value):

```sql
create or replace function public.choir_practice_upsert(
  p_service_date date, p_title text, p_composer text,
  p_soprano text, p_alto text, p_tenor text, p_bass text,
  p_password text
) returns void language plpgsql security definer as $$
begin
  if p_password <> 'REPLACE_WITH_ADMIN_PASSWORD' then
    raise exception 'invalid password';
  end if;
  insert into public.choir_practice
    (service_date, title, composer, soprano_video_id, alto_video_id,
     tenor_video_id, bass_video_id)
  values (p_service_date, p_title, p_composer, p_soprano, p_alto,
          p_tenor, p_bass)
  on conflict (service_date) do update set
    title = excluded.title, composer = excluded.composer,
    soprano_video_id = excluded.soprano_video_id,
    alto_video_id = excluded.alto_video_id,
    tenor_video_id = excluded.tenor_video_id,
    bass_video_id = excluded.bass_video_id,
    is_published = true, updated_at = now();
end;
$$;
```

## Notes

- YouTube embeds use the official IFrame API on youtube-nocookie.com;
  related videos cannot be fully disabled (same-channel only with rel=0).
- Do not set `Referrer-Policy: no-referrer` site-wide; embedded players
  need the Referer header (error 153 in WebViews otherwise).
- Sheet-music images: confirm purchased copies / publisher permission
  before hosting; CCLI does not cover copying choral sheet music.
- Test in the KakaoTalk in-app browser on Android and iPhone each time
  the player changes.
