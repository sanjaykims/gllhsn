"use client";

import { useRef, useState } from "react";
import type { AudioTrack } from "@/data/audio";
import SoundCloudPlayer from "@/components/SoundCloudPlayer";

/**
 * One player, one hymnal-style index. Tapping a title loads it into the
 * player (instead of stacking a SoundCloud embed for every track).
 */
export default function AudioPlaylist({ tracks }: { tracks: AudioTrack[] }) {
  const [activeId, setActiveId] = useState(tracks[0]?.id);
  const [userPicked, setUserPicked] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  const active = tracks.find((t) => t.id === activeId) ?? tracks[0];
  const number = (i: number) => tracks.length - i;
  const activeIndex = tracks.findIndex((t) => t.id === active.id);

  function pick(id: string) {
    setActiveId(id);
    setUserPicked(true);
    const el = playerRef.current;
    if (el && el.getBoundingClientRect().top < 0) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
      <div ref={playerRef} className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl bg-celadon-soft p-6 sm:p-8">
          <p className="t-label text-celadon-deep">지금 듣는 곡</p>
          <p className="mt-3 text-[1.75rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
            {active.title}
          </p>
          <p className="num mt-1 text-[15px] text-ink-2">
            {number(activeIndex)}번째 찬양 · {active.dateLabel}
          </p>
          <div className="mt-6 overflow-hidden rounded-xl bg-canvas">
            <SoundCloudPlayer
              url={active.soundcloudUrl}
              title={active.title}
              autoPlay={userPicked}
            />
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <h2 className="t-section">찬양 목록</h2>
          <p className="num text-[15px] text-ink-2">{tracks.length}곡</p>
        </div>
        <ol className="mt-6 border-t border-ink">
          {tracks.map((track, i) => {
            const isActive = track.id === active.id;
            return (
              <li key={track.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => pick(track.id)}
                  aria-pressed={isActive}
                  className={`group flex w-full items-center gap-4 px-2 py-4 text-left transition-colors ${
                    isActive ? "bg-celadon-soft/70" : "hover:bg-celadon-soft/40"
                  }`}
                >
                  <span
                    className={`num w-8 shrink-0 text-right text-[15px] ${
                      isActive ? "font-semibold text-stole" : "text-ink-2"
                    }`}
                  >
                    {number(i)}
                  </span>
                  <span
                    className={`min-w-0 flex-1 text-lg ${
                      isActive ? "font-semibold text-stole" : "text-ink"
                    }`}
                  >
                    {track.title}
                  </span>
                  <span className="num shrink-0 text-sm text-ink-2">
                    {isActive && userPicked ? (
                      <span className="font-medium text-stole">재생 중</span>
                    ) : (
                      track.dateLabel
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
