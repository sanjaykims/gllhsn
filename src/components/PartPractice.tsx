"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PARTS, type PartKey, type PracticeSong } from "@/data/practice";

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement,
        opts: Record<string, unknown>,
      ) => YTPlayer;
      PlayerState: { PLAYING: number; PAUSED: number; ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}
type YTPlayer = {
  loadVideoById: (o: { videoId: string; startSeconds?: number }) => void;
  cueVideoById: (o: { videoId: string; startSeconds?: number }) => void;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  seekTo: (s: number, allow: boolean) => void;
  setPlaybackRate: (r: number) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  destroy: () => void;
};

const STORAGE_KEY = "choir:part:v1";
let apiPromise: Promise<void> | null = null;
function loadYouTubeApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  if (!apiPromise) {
    apiPromise = new Promise((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        resolve();
      };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(s);
    });
  }
  return apiPromise;
}

export default function PartPractice({ song }: { song: PracticeSong }) {
  const [part, setPart] = useState<PartKey | null>(null);
  const [rate, setRate] = useState(1);
  const [loop, setLoop] = useState<{ a: number; b: number } | null>(null);
  const [loopStart, setLoopStart] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const [started, setStarted] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const rateRef = useRef(rate);
  useEffect(() => {
    rateRef.current = rate;
  }, [rate]);

  // Initial part: ?part= wins, then the remembered part.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("part");
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const initial = [q, saved].find(
      (v): v is PartKey =>
        !!v && PARTS.some((p) => p.key === v) && !!song.videos[v as PartKey],
    );
    // Reading browser storage after mount; the first render is part-less.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (initial) setPart(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const createPlayer = useCallback(
    async (videoId: string) => {
      await loadYouTubeApi();
      if (!hostRef.current || !window.YT) return;
      playerRef.current?.destroy();
      const el = document.createElement("div");
      hostRef.current.replaceChildren(el);
      playerRef.current = new window.YT.Player(el, {
        host: "https://www.youtube-nocookie.com",
        videoId,
        playerVars: {
          playsinline: 1,
          rel: 0,
          hl: "ko",
          iv_load_policy: 3,
          origin: window.location.origin,
        },
        events: {
          onReady: (e: { target: YTPlayer }) => e.target.playVideo(),
          onStateChange: (e: { data: number; target: YTPlayer }) => {
            if (e.data === window.YT!.PlayerState.PLAYING)
              e.target.setPlaybackRate(rateRef.current);
          },
          onError: () => setError(true),
        },
      });
    },
    [],
  );

  function choosePart(next: PartKey) {
    const videoId = song.videos[next];
    if (!videoId) return;
    window.localStorage.setItem(STORAGE_KEY, next);
    setError(false);
    const player = playerRef.current;
    if (started && part && player) {
      // Switch part at the same position in the song.
      const t = player.getCurrentTime();
      const playing =
        player.getPlayerState() === window.YT?.PlayerState.PLAYING;
      if (playing) player.loadVideoById({ videoId, startSeconds: t });
      else player.cueVideoById({ videoId, startSeconds: t });
      setPart(next);
    } else {
      setPart(next);
      setStarted(true);
      void createPlayer(videoId);
    }
  }

  // A-B loop polling.
  useEffect(() => {
    if (!loop) return;
    const id = window.setInterval(() => {
      const p = playerRef.current;
      if (p && p.getCurrentTime() >= loop.b) p.seekTo(loop.a, true);
    }, 250);
    return () => window.clearInterval(id);
  }, [loop]);

  const player = () => playerRef.current;
  const fmtDate = song.serviceDate.replace(
    /(\d+)-(\d+)-(\d+)/,
    (_, y, m, d) => `${y}년 ${Number(m)}월 ${Number(d)}일 주일`,
  );

  return (
    <div>
      <p className="t-label text-stole">{fmtDate}</p>
      <h2 className="t-title mt-2">{song.title}</h2>
      {song.composer && (
        <p className="mt-1 text-lg text-ink-2">{song.composer}</p>
      )}
      {song.note && <p className="mt-2 text-base">{song.note}</p>}

      <p className="mt-4 text-lg font-medium" aria-live="polite">
        {part
          ? `${PARTS.find((p) => p.key === part)?.label} 파트로 연습 중이에요`
          : "내 파트를 먼저 선택해 주세요"}
      </p>

      <div className="mt-3 grid grid-cols-2 gap-3" role="group" aria-label="파트 선택">
        {PARTS.map((p) => {
          const ready = !!song.videos[p.key];
          const selected = part === p.key;
          return (
            <button
              key={p.key}
              type="button"
              disabled={!ready}
              aria-pressed={selected}
              onClick={() => choosePart(p.key)}
              className={`min-h-14 rounded-md border-2 px-4 py-2 text-left transition-colors ${
                selected
                  ? "border-stole bg-stole font-bold text-canvas"
                  : "border-ink-2/50 bg-canvas hover:border-stole"
              } disabled:opacity-45`}
            >
              <span className="block text-[20px] leading-tight">
                {selected ? "✓ " : ""}
                {p.label}
              </span>
              <span className="block text-sm opacity-75">
                {ready ? p.short : "준비 중"}
              </span>
            </button>
          );
        })}
      </div>

      {part && !started && (
        <button
          type="button"
          onClick={() => choosePart(part)}
          className="mt-5 flex min-h-16 w-full items-center justify-center rounded-md bg-stole px-4 py-3 text-[22px] font-bold text-canvas"
        >
          ▶ {PARTS.find((p) => p.key === part)?.label} 파트 연습 시작
        </button>
      )}
      {part && started && (
        <div className="mt-4">
          <div className="aspect-video w-full overflow-hidden rounded-md bg-ink [&_iframe]:h-full [&_iframe]:w-full">
            <div ref={hostRef} className="h-full w-full" />
          </div>
          {error && (
            <p className="mt-3 text-base">
              이 영상은 여기서 재생할 수 없어요. 아래 “유튜브에서 보기”를
              눌러 주세요.
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <ControlButton
              label="⏪ 10초 뒤로"
              onClick={() =>
                player()?.seekTo(Math.max(0, player()!.getCurrentTime() - 10), true)
              }
            />
            <ControlButton
              label="처음부터"
              onClick={() => {
                player()?.seekTo(0, true);
                player()?.playVideo();
              }}
            />
            <ControlButton
              label={
                loop
                  ? "구간반복 끄기"
                  : loopStart === null
                    ? "구간반복 시작"
                    : "구간반복 끝"
              }
              active={!!loop || loopStart !== null}
              onClick={() => {
                const t = player()?.getCurrentTime() ?? 0;
                if (loop) {
                  setLoop(null);
                  setLoopStart(null);
                } else if (loopStart === null) setLoopStart(t);
                else {
                  setLoop({ a: Math.min(loopStart, t), b: Math.max(loopStart, t) });
                  setLoopStart(null);
                }
              }}
            />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-base font-medium">속도</span>
            {[
              { r: 0.5, label: "느리게" },
              { r: 0.75, label: "조금 느리게" },
              { r: 1, label: "보통" },
            ].map(({ r, label }) => (
              <ControlButton
                key={r}
                label={label}
                active={rate === r}
                onClick={() => {
                  setRate(r);
                  player()?.setPlaybackRate(r);
                }}
              />
            ))}
            <a
              href={`https://www.youtube.com/watch?v=${song.videos[part]}`}
              target="_blank"
              rel="noreferrer"
              className="ml-auto inline-flex min-h-12 items-center text-base font-medium text-stole underline underline-offset-4"
            >
              유튜브에서 보기 ↗
            </a>
          </div>
        </div>
      )}

      {song.scoreImageUrl && (
        <a
          href={song.scoreImageUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 block"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={song.scoreImageUrl}
            alt={`${song.title} 악보`}
            className="w-full rounded-md border border-ink-2/30"
          />
          <span className="mt-2 block text-base font-medium text-stole">
            악보 크게 보기 ↗
          </span>
        </a>
      )}
    </div>
  );
}

function ControlButton({
  label,
  onClick,
  active = false,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-12 rounded-md border px-4 py-2 text-base font-medium transition-colors ${
        active
          ? "border-stole bg-stole text-canvas"
          : "border-ink-2/50 bg-canvas hover:border-stole"
      }`}
    >
      {label}
    </button>
  );
}
