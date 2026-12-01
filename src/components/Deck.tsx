"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Turns every page into slides: snaps scrolling to one `.slide` at a time
 * and marks the slide on screen `is-active` so its content can rise in.
 * Without JavaScript the page is a normal scrolling page with everything
 * visible.
 */
export default function Deck() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("deck");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.classList.add("is-active");
          else if (e.intersectionRatio === 0) e.target.classList.remove("is-active");
        }
      },
      { threshold: [0, 0.5] },
    );
    const watched = new WeakSet<Element>();
    const scan = () =>
      document.querySelectorAll(".slide").forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    scan();
    const mo = new MutationObserver(scan);
    const main = document.getElementById("main");
    if (main) mo.observe(main, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  useEffect(() => () => document.documentElement.classList.remove("deck"), []);

  return null;
}
