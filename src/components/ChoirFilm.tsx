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
  caption,
  alt,
}: {
  caption: string;
  alt: string;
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
    <figure>
      <div className="relative aspect-[4/3] overflow-hidden bg-paper-2 sm:aspect-[20/9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/choir-poster.jpg"
          alt={alt}
          width={1280}
          height={576}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {enabled && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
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
        {enabled && (
          <button
            type="button"
            onClick={toggle}
            className="absolute bottom-3 right-3 bg-ink/75 px-3 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-ink"
          >
            {playing ? "영상 멈춤" : "영상 재생"}
          </button>
        )}
      </div>
      <figcaption className="mx-auto max-w-6xl px-5 pt-3 text-sm text-ink-2">
        {caption}
      </figcaption>
    </figure>
  );
}
