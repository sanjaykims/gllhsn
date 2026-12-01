"use client";

import { useRef, useState } from "react";
import type { AudioTrack } from "@/data/audio";
import SoundCloudPlayer from "@/components/SoundCloudPlayer";
import Slide from "@/components/Slide";
import { chunk } from "@/lib/chunk";

/**
 * One player, one hymnal-style index, laid out as slides: the player first,
 * then the list five songs per slide. Tapping a title loads it into the
 * player and slides back up to it.
 */
export default function AudioPlaylist({ tracks }: { tracks: AudioTrack[] }) {
  const [activeId, setActiveId] = useState(tracks[0]?.id);
  const [userPicked, setUserPicked] = useState(false);
  const playerRef = useRef<HTMLElement>(null);

  const active = tracks.find((t) => t.id === activeId) ?? tracks[0];
  const number = (i: number) => tracks.length - i;
  const activeIndex = tracks.findIndex((t) => t.id === active.id);

  function pick(id: string) {
    setActiveId(id);
    setUserPicked(true);
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const PER_SLIDE = 5;

  return (
    <>
      <Slide ref={playerRef} split tone="ink" aria-label="지금 듣는 곡">
        <div>
          <p className="t-label text-canvas/75">지금 듣는 곡</p>
          <p className="t-title mt-2 max-w-4xl">{active.title}</p>
          <p className="num mt-3 text-lg text-canvas/80">
            {number(activeIndex)}번째 찬양 · {active.dateLabel}
          </p>
        </div>
        <div className="mt-8 max-w-2xl overflow-hidden rounded-[4px] bg-canvas lg:mt-0">
          <SoundCloudPlayer
            url={active.soundcloudUrl}
            title={active.title}
            autoPlay={userPicked}
            height={166}
          />
        </div>
      </Slide>

      {chunk(tracks, PER_SLIDE).map((group, g) => (
        <Slide
          key={g}
          split
          tone={g % 2 ? "mist" : "paper"}
          aria-label={`찬양 목록 ${g + 1}`}
        >
          <div className="flex items-baseline justify-between">
            <h2 className="t-section">찬양 목록</h2>
            <p className="num text-[15px] text-ink-2">
              {g * PER_SLIDE + 1}–{g * PER_SLIDE + group.length} /{" "}
              {tracks.length}곡
            </p>
          </div>
          <ol className="mt-4 border-t border-ink sm:mt-6 lg:mt-0">
            {group.map((track, j) => {
              const i = g * PER_SLIDE + j;
              const isActive = track.id === active.id;
              return (
                <li key={track.id} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => pick(track.id)}
                    aria-pressed={isActive}
                    className={`group flex w-full items-center gap-4 px-2 py-3 text-left sm:py-4 transition-colors ${
                      isActive
                        ? g % 2
                          ? "bg-canvas"
                          : "bg-mist"
                        : g % 2
                          ? "hover:bg-canvas/70"
                          : "hover:bg-mist/70"
                    }`}
                  >
                    <span
                      className={`num w-8 shrink-0 text-right text-[15px] ${isActive ? "font-semibold text-stole" : "text-ink-2"}`}
                    >
                      {number(i)}
                    </span>
                    <span
                      className={`min-w-0 flex-1 text-lg ${isActive ? "font-semibold text-stole" : "text-ink"}`}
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
        </Slide>
      ))}
    </>
  );
}
