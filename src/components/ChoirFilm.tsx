"use client";

import { useRef, useState, useSyncExternalStore } from "react";

const REDUCE = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function motionAllowed() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } })
    .connection;
  return !window.matchMedia(REDUCE).matches && !conn?.saveData;
}

/**
 * Silent loop of the choir singing. Renders the still first; the video is
 * only attached when the visitor hasn't asked for reduced motion or data
 * saving. A visible pause control satisfies WCAG 2.2.2 for looping media.
 */
export default function ChoirFilm({
  alt,
  children,
}: {
  alt: string;
  children?: React.ReactNode;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const enabled = useSyncExternalStore(subscribe, motionAllowed, () => false);
  const [playing, setPlaying] = useState(true);

  function toggle() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="relative isolate flex min-h-[min(88svh,52rem)] items-end overflow-hidden bg-night">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/media/choir-poster.jpg"
        alt={alt}
        width={1280}
        height={576}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      {enabled && (
        <video
          ref={videoRef}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/media/choir-poster.jpg"
          aria-hidden
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/media/choir-loop.webm" type="video/webm" />
          <source src="/media/choir-loop.mp4" type="video/mp4" />
        </video>
      )}
      {/* Night falls from the bottom so the name reads over the choir. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(18_19_22/0.92)_0%,rgb(18_19_22/0.55)_38%,rgb(18_19_22/0.05)_70%)]"
      />
      <div className="w-full">{children}</div>
      {enabled && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "배경 영상 멈춤" : "배경 영상 재생"}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-night/50 text-canvas backdrop-blur-sm transition-colors hover:bg-night/80 sm:right-6 sm:top-6"
        >
          <svg viewBox="0 0 16 16" width={14} height={14} aria-hidden fill="currentColor">
            {playing ? (
              <path d="M4 2.5h2.5v11H4zM9.5 2.5H12v11H9.5z" />
            ) : (
              <path d="M4.5 2.5v11l9-5.5z" />
            )}
          </svg>
        </button>
      )}
    </div>
  );
}
