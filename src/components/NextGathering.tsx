"use client";

import { useEffect, useState } from "react";

/**
 * A live line under the schedule: how long until the next rehearsal
 * (Sundays 1:00–1:30 pm, Korea time), or that it is happening now.
 */
function status(now: Date) {
  // Work in Korea time regardless of the visitor's clock.
  const kst = new Date(now.getTime() + (now.getTimezoneOffset() + 540) * 60000);
  const day = kst.getDay();
  const mins = kst.getHours() * 60 + kst.getMinutes();
  if (day === 0 && mins >= 780 && mins < 810) return { now: true, d: 0, h: 0, m: 0 };
  let daysAhead = (7 - day) % 7;
  if (day === 0 && mins >= 810) daysAhead = 7;
  const target = new Date(kst);
  target.setDate(kst.getDate() + daysAhead);
  target.setHours(13, 0, 0, 0);
  const left = Math.max(0, Math.round((target.getTime() - kst.getTime()) / 60000));
  return { now: false, d: Math.floor(left / 1440), h: Math.floor((left % 1440) / 60), m: left % 60 };
}

export default function NextGathering({ onDark = false }: { onDark?: boolean }) {
  const [s, setS] = useState<ReturnType<typeof status> | null>(null);

  useEffect(() => {
    const tick = () => setS(status(new Date()));
    tick();
    const id = window.setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  if (!s) return <p className="h-7" aria-hidden />;
  return (
    <p className={`flex items-center gap-2.5 text-base ${onDark ? "text-canvas" : "text-ink"}`} aria-live="polite">
      <span className="relative flex h-2.5 w-2.5" aria-hidden>
        <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${onDark ? "bg-canvas/60" : "bg-stole/60"}`} />
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${onDark ? "bg-canvas" : "bg-stole"}`} />
      </span>
      {s.now ? (
        <span className="font-semibold">지금 연습하고 있어요</span>
      ) : (
        <span>
          다음 연습까지{" "}
          <span className="num font-semibold">
            {s.d > 0 && `${s.d}일 `}
            {s.h}시간 {s.m}분
          </span>
        </span>
      )}
    </p>
  );
}
