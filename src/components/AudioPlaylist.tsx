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
        <p className="text-sm text-ink-2">지금 듣는 곡</p>
        <div className="mt-2 flex items-baseline gap-4">
          <span className="numeral text-4xl font-bold">{number(activeIndex)}</span>
          <div>
            <p className="font-myeongjo text-2xl font-bold leading-snug text-ink">
              {active.title}
            </p>
            <p className="text-sm text-ink-2">{active.dateLabel}</p>
          </div>
        </div>
        <div className="mt-5">
          <SoundCloudPlayer
            url={active.soundcloudUrl}
            title={active.title}
            autoPlay={userPicked}
          />
        </div>
      </div>

      <div>
        <div className="rule-double flex items-baseline justify-between pt-5">
          <h2 className="font-myeongjo text-xl font-bold">찬양 목록</h2>
          <p className="text-sm text-ink-2">{tracks.length}곡</p>
        </div>
        <ol className="mt-3">
          {tracks.map((track, i) => {
            const isActive = track.id === active.id;
            return (
              <li key={track.id} className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => pick(track.id)}
                  aria-pressed={isActive}
                  className="group flex w-full items-baseline py-3.5 text-left"
                >
                  <span className="numeral w-10 shrink-0 text-lg">{number(i)}</span>
                  <span
                    className={`font-myeongjo text-[17px] transition-colors ${
                      isActive
                        ? "font-bold text-wine"
                        : "text-ink group-hover:text-wine"
                    }`}
                  >
                    {track.title}
                  </span>
                  <span aria-hidden className="leader" />
                  <span className="shrink-0 text-sm tabular-nums text-ink-2">
                    {isActive && userPicked ? (
                      <span className="text-wine">선택됨</span>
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
