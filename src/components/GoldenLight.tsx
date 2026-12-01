"use client";

import { useEffect, useRef } from "react";

/**
 * Grace overflowing from the choir's praise, drawn on one canvas that is
 * larger than the film so the light can spill past the frame into the dark
 * band and the choir's name above it.
 *
 * Layers, quietest first; at most one "big" moment plays at a time:
 * 1. Light rays falling from above onto the choir, breathing slowly
 *    ("호흡이 있는 자마다", Psalm 150:6).
 * 2. Tap or click: a ripple of light spreads from that point and runs past
 *    the frame.
 * 3. Press and hold: light gathers at the point; on release it spreads as a
 *    large wave.
 *
 * Brightness inside the film is lowered over the band where the faces are.
 * Purely decorative (aria-hidden) and never captures pointer events, so the
 * page scrolls and the pause button works as usual. `active` false clears
 * it; it also sleeps while off screen or in a hidden tab.
 */

type Ripple = { x: number; y: number; age: number; dur: number; maxR: number; strength: number };

const LIGHT = "255, 252, 244"; // soft white light
const HOLD_MS = 350; // longer than this is a hold, shorter is a tap

function glowSprite(size: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.12, `rgba(${LIGHT}, 0.95)`);
  grad.addColorStop(0.45, `rgba(${LIGHT}, 0.3)`);
  grad.addColorStop(1, `rgba(${LIGHT}, 0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

/** A soft vertical beam: bright at the top, fading down and to the sides. */
function raySprite(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const across = g.createLinearGradient(0, 0, w, 0);
  across.addColorStop(0, "rgba(255, 253, 248, 0)");
  across.addColorStop(0.5, "rgba(255, 255, 252, 1)");
  across.addColorStop(1, "rgba(255, 253, 248, 0)");
  g.fillStyle = across;
  g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = "destination-in";
  const down = g.createLinearGradient(0, 0, 0, h);
  down.addColorStop(0, "rgba(0,0,0,1)");
  down.addColorStop(0.7, "rgba(0,0,0,0.45)");
  down.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = down;
  g.fillRect(0, 0, w, h);
  return c;
}

export default function GoldenLight({
  active,
  surface,
}: {
  active: boolean;
  /** The film frame: receives taps and clicks, and is where the light rises from. */
  surface: React.RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = surface.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (!active) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const glow = glowSprite(128);
    const ray = raySprite(64, 512);
    let dpr = 1;
    let w = 0;
    let h = 0;
    const film = { x: 0, y: 0, w: 0, h: 0 }; // film frame inside the canvas, device px
    let ripples: Ripple[] = [];
    let bigUntil = 0; // seconds; no second big moment before this
    const hold = { on: false, x: 0, y: 0, since: 0, id: -1 };
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, glow: 0, mouse: false };

    const now = () => performance.now() / 1000;

    /** Lower brightness over the band of the film where the faces are. */
    function faceDim(x: number, y: number) {
      if (x < film.x || x > film.x + film.w || y < film.y || y > film.y + film.h) return 1;
      const v = (y - film.y) / film.h;
      return v > 0.12 && v < 0.68 ? 0.55 : 1;
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const f = host!.getBoundingClientRect();
      // Keep the canvas under ~2.5 million device pixels.
      const ideal = Math.min(window.devicePixelRatio || 1, 2);
      dpr = Math.min(ideal, Math.sqrt(2.5e6 / Math.max(1, rect.width * rect.height)));
      w = Math.max(1, Math.round(rect.width * dpr));
      h = Math.max(1, Math.round(rect.height * dpr));
      canvas!.width = w;
      canvas!.height = h;
      film.x = (f.left - rect.left) * dpr;
      film.y = (f.top - rect.top) * dpr;
      film.w = f.width * dpr;
      film.h = f.height * dpr;
    }

    function local(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      return { x: (e.clientX - rect.left) * dpr, y: (e.clientY - rect.top) * dpr };
    }
    function onMove(e: PointerEvent) {
      const p = local(e);
      pointer.tx = p.x;
      pointer.ty = p.y;
      if (!pointer.mouse) { pointer.x = p.x; pointer.y = p.y; }
      pointer.mouse = e.pointerType === "mouse";
      if (hold.on && e.pointerId === hold.id) { hold.x = p.x; hold.y = p.y; }
    }
    function onLeave() { pointer.mouse = false; }
    function onDown(e: PointerEvent) {
      if ((e.target as HTMLElement).closest("button")) return; // not on the pause button
      const p = local(e);
      Object.assign(hold, { on: true, x: p.x, y: p.y, since: now(), id: e.pointerId });
    }
    function onUp(e: PointerEvent) {
      if (!hold.on || e.pointerId !== hold.id) return;
      hold.on = false;
      const t = now();
      const held = t - hold.since;
      const charge = Math.min(1, Math.max(0, (held - HOLD_MS / 1000) / 1.6));
      const big = charge > 0.25 && t >= bigUntil;
      if (big) {
        ripples.push({ x: hold.x, y: hold.y, age: 0, dur: 2.6, maxR: film.w * (0.8 + 0.5 * charge), strength: 0.8 + 0.6 * charge });
        ripples.push({ x: hold.x, y: hold.y, age: -0.35, dur: 2.6, maxR: film.w * (0.6 + 0.4 * charge), strength: 0.5 + 0.4 * charge });
        bigUntil = t + 2.4;
      } else if (ripples.length < 4) {
        ripples.push({ x: hold.x, y: hold.y, age: 0, dur: 1.8, maxR: film.w * 0.45, strength: 0.7 });
      }
    }
    function onCancel() { hold.on = false; } // e.g. the visitor started scrolling

    let raf = 0;
    let last = performance.now();
    let visible = true;
    function frame(ms: number) {
      const dt = Math.min(0.05, (ms - last) / 1000);
      last = ms;
      const t = ms / 1000;
      const breath = 0.8 + 0.2 * Math.sin((t * Math.PI * 2) / 6.5);
      ctx!.clearRect(0, 0, w, h);
      ctx!.globalCompositeOperation = "lighter";

      // 1. Rays from above, slanting in from the upper left, breathing.
      const rayLen = film.y + film.h * 0.95;
      const rays = [0.18, 0.4, 0.62, 0.84];
      rays.forEach((p, i) => {
        const x = film.x + film.w * p - rayLen * 0.18;
        const ang = -0.2 + 0.03 * Math.sin(t * 0.25 + i * 1.7);
        const rw = film.w * (0.07 + 0.03 * ((i * 7) % 3));
        ctx!.save();
        ctx!.translate(x, 0);
        ctx!.rotate(ang);
        ctx!.globalAlpha = (0.07 + 0.03 * Math.sin(t * 0.4 + i)) * breath;
        ctx!.drawImage(ray, -rw / 2, 0, rw, rayLen);
        ctx!.restore();
      });

      // 3. Holding: light gathers at the point.
      if (hold.on) {
        const held = t - hold.since;
        if (held > HOLD_MS / 1000) {
          const c = Math.min(1, (held - HOLD_MS / 1000) / 1.6);
          const R = (40 + 120 * c) * dpr;
          ctx!.globalAlpha = (0.35 + 0.5 * c) * (0.85 + 0.15 * Math.sin(t * 9));
          ctx!.drawImage(glow, hold.x - R, hold.y - R, R * 2, R * 2);
        }
      }

      // Mouse halo (desktop).
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 8);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 8);
      pointer.glow += ((pointer.mouse ? 1 : 0) - pointer.glow) * Math.min(1, dt * 4);
      if (pointer.glow > 0.01) {
        const R = 180 * dpr;
        ctx!.globalAlpha = 0.35 * pointer.glow * faceDim(pointer.x, pointer.y);
        ctx!.drawImage(glow, pointer.x - R, pointer.y - R, R * 2, R * 2);
      }

      // 2. Ripples spreading past the frame.
      for (const r of ripples) {
        r.age += dt;
        if (r.age <= 0) continue;
        const p = Math.min(1, r.age / r.dur);
        const rad = r.maxR * (1 - Math.pow(1 - p, 3));
        const band = (40 + 70 * p) * dpr; // wide and soft: light, not a ring
        const a = r.strength * Math.pow(1 - p, 1.6) * 0.3 * breath;
        const g = ctx!.createRadialGradient(r.x, r.y, Math.max(0, rad - band), r.x, r.y, rad + band);
        g.addColorStop(0, `rgba(${LIGHT}, 0)`);
        g.addColorStop(0.5, `rgba(255, 254, 250, ${a})`);
        g.addColorStop(1, `rgba(${LIGHT}, 0)`);
        ctx!.globalAlpha = 1;
        ctx!.fillStyle = g;
        ctx!.fillRect(r.x - rad - band, r.y - rad - band, (rad + band) * 2, (rad + band) * 2);
      }
      ripples = ripples.filter((r) => r.age < r.dur);

      ctx!.globalAlpha = 1;
      if (visible) raf = requestAnimationFrame(frame);
    }

    function start() {
      if (raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start(); else stop();
    });
    const onVisibility = () => (document.hidden ? stop() : start());
    const ro = new ResizeObserver(resize);

    resize();
    ro.observe(canvas);
    ro.observe(host);
    io.observe(host);
    document.addEventListener("visibilitychange", onVisibility);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [active, surface]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      // Spans the full viewport width and reaches above the film, so light can
      // overflow the frame into the dark band without hitting a visible edge;
      // the home page hero clips it (overflow-hidden).
      className="pointer-events-none absolute -top-[22rem] left-1/2 z-10 h-[calc(100%+22rem)] w-screen -translate-x-1/2"
    />
  );
}
