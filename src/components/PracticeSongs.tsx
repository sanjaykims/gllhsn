"use client";

import { useEffect, useState } from "react";
import Slide from "@/components/Slide";
import PartPractice from "@/components/PartPractice";
import EmptyState from "@/components/EmptyState";
import { supabase, supabaseConfigured } from "@/lib/supabase";
import {
  practiceSongs as fallbackSongs,
  type PracticeSong,
} from "@/data/practice";

type Row = {
  service_date: string;
  title: string;
  composer: string | null;
  note: string | null;
  soprano_video_id: string | null;
  alto_video_id: string | null;
  tenor_video_id: string | null;
  bass_video_id: string | null;
  score_image_urls: string[] | null;
};

function toSong(r: Row): PracticeSong {
  return {
    serviceDate: r.service_date,
    title: r.title,
    composer: r.composer ?? undefined,
    note: r.note ?? undefined,
    videos: {
      ...(r.soprano_video_id ? { soprano: r.soprano_video_id } : {}),
      ...(r.alto_video_id ? { alto: r.alto_video_id } : {}),
      ...(r.tenor_video_id ? { tenor: r.tenor_video_id } : {}),
      ...(r.bass_video_id ? { bass: r.bass_video_id } : {}),
    },
    scoreImageUrl: r.score_image_urls?.[0],
  };
}

function pickCurrent(songs: PracticeSong[]): PracticeSong | null {
  if (!songs.length) return null;
  const todayKst = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
  }).format(new Date());
  const upcoming = songs
    .filter((s) => s.serviceDate >= todayKst)
    .sort((a, b) => a.serviceDate.localeCompare(b.serviceDate));
  return upcoming[0] ?? songs[0];
}

/**
 * Practice songs from Supabase (choir_practice), falling back to the data
 * file in src/data/practice.ts when the table is empty or unreachable.
 */
export default function PracticeSongs() {
  const [songs, setSongs] = useState<PracticeSong[]>(fallbackSongs);

  useEffect(() => {
    if (!supabaseConfigured) return;
    let cancelled = false;
    supabase
      .from("choir_practice")
      .select("*")
      .order("service_date", { ascending: false })
      .then(({ data, error }) => {
        if (cancelled || error || !data?.length) return;
        setSongs((data as Row[]).map(toSong));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const current = pickCurrent(songs);
  const past = songs.filter((s) => s !== current);
  return (
    <>
      <Slide aria-label="이번 주일 연습곡">
        {current ? (
          <PartPractice song={current} />
        ) : (
          <EmptyState
            title="아직 연습곡이 올라오지 않았어요"
            description="지휘자님이 공유해 주시면 이곳에 올라옵니다."
          />
        )}
      </Slide>
      {past.map((song) => (
        <Slide key={song.serviceDate} aria-label={`지난 연습곡 ${song.title}`}>
          <p className="t-label text-ink-2">지난 연습곡</p>
          <div className="mt-3">
            <PartPractice song={song} />
          </div>
        </Slide>
      ))}
    </>
  );
}
