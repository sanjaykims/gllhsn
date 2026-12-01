"use client";

import { useEffect, useRef } from "react";

/**
 * Scripture that lights up word by word as it scrolls through the screen,
 * like a line being read aloud. With reduced motion every word is lit.
 */
export default function VerseScroll({ text, cite }: { text: string; cite: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-w]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => (s.style.opacity = "1"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the verse enters the lower part of the screen, 1 by mid-screen.
      const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.55)));
      const n = spans.length;
      spans.forEach((s, i) => {
        const local = Math.min(1, Math.max(0, p * (n + 1) - i));
        s.style.opacity = String(0.18 + 0.82 * local);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <figure ref={ref}>
      <blockquote className="scripture text-[clamp(2rem,6.5vw,4.75rem)] font-semibold leading-[1.25] tracking-[-0.03em] text-ink">
        {words.map((w, i) => (
          <span key={i} data-w className="transition-opacity duration-300">
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </blockquote>
      <figcaption className="t-label mt-6 text-ink-2">{cite}</figcaption>
    </figure>
  );
}
