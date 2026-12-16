"use client";

import { useEffect, useRef } from "react";

/**
 * Native HTML5 player for self-hosted recordings (Cloudflare R2).
 * A single <audio> element keeps iOS lock-screen/background playback
 * working; Media Session gives lock-screen title and controls.
 */
export default function AudioPlayer({
  src,
  title,
  artist,
  autoPlay = false,
}: {
  src: string;
  title: string;
  artist: string;
  autoPlay?: boolean;
}) {
  const ref = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title, artist });
      navigator.mediaSession.setActionHandler("play", () => void el.play());
      navigator.mediaSession.setActionHandler("pause", () => el.pause());
      navigator.mediaSession.setActionHandler("seekbackward", () => {
        el.currentTime = Math.max(0, el.currentTime - 10);
      });
      navigator.mediaSession.setActionHandler("seekforward", () => {
        el.currentTime = Math.min(el.duration || 0, el.currentTime + 10);
      });
    }
    if (autoPlay) void el.play().catch(() => {});
  }, [src, title, artist, autoPlay]);

  return (
    <div className="bg-canvas px-4 py-5">
      <audio
        ref={ref}
        key={src}
        src={src}
        controls
        preload="metadata"
        className="w-full"
        aria-label={`${title} 재생`}
      />
    </div>
  );
}
