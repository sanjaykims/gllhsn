"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import GoldenLight from "@/components/GoldenLight";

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
 * saving. A visible pause control satisfies WCAG 2.2.2 for looping media;
 * it stops the golden light layer too.
 */
export default function ChoirFilm({ alt }: { alt: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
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

  // Media file names carry a version (YYYYMMDD): a page left open from an
  // older deploy keeps its matching video instead of loading a new one with a
  // different shape. object-contain never crops anyone even if they disagree.
  // Shown at the clip's own 16:9 shape, never cropped, so every member of
  // the choir stays in view. Only light (no text) is laid over the singers;
  // the light layer sits outside the frame so it can overflow past it.
  return (
    <div
      // On wide screens, shrink to fit under the title so the whole choir is
      // visible on the first screen (lg: title band ≈ 19.5rem incl. header).
      className="relative mx-auto w-full max-w-[1600px] lg:w-[min(100%,calc((100svh-19.5rem)*16/9))]"
    >
      <div
        ref={frameRef}
        className="relative aspect-video w-full select-none overflow-hidden bg-night [-webkit-touch-callout:none]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/choir-poster-20261201.jpg"
          alt={alt}
          width={1280}
          height={720}
          fetchPriority="high"
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain"
        />
        {enabled && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-contain"
            autoPlay
            muted
            loop
            playsInline
            disablePictureInPicture
            poster="/media/choir-poster-20261201.jpg"
            aria-hidden
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            <source src="/media/choir-loop-20261201.webm" type="video/webm" />
            <source src="/media/choir-loop-20261201.mp4" type="video/mp4" />
          </video>
        )}
        {/* Warm light falling on the choir from above. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_-10%,rgb(255_196_92/0.42),transparent_72%)] mix-blend-soft-light"
        />
      </div>
      {enabled && <GoldenLight active={playing} surface={frameRef} />}
      {enabled && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "배경 영상과 빛 효과 멈춤" : "배경 영상과 빛 효과 재생"}
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-night/50 text-canvas backdrop-blur-sm transition-colors hover:bg-night/80 sm:right-5 sm:top-5"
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
