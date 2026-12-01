"use client";

import { useEffect, useRef } from "react";

/**
 * Golden light over the choir film: a few motes rising and twinkling, a warm
 * halo that follows the pointer, and a burst of light where the visitor taps
 * or clicks. Drawn on one canvas with additive blending; it is purely
 * decorative (aria-hidden) and never captures pointer events, so the page
 * scrolls and the pause button works as usual.
 *
 * `active` false stops the animation and clears the canvas. The loop also
 * sleeps while the film is off screen or the tab is hidden.
 */

type Mote = {
  x: number; // px, canvas space
  y: number;
  r: number; // glow radius, px
  vy: number; // px/s, upward
  sway: number; // horizontal sway amplitude, px
  phase: number;
  twinkle: number; // twinkle speed, rad/s
  life: number; // seconds left; Infinity for ambient motes
  max: number; // starting life, for fading
  vx: number;
};

const GOLD = "255, 190, 70"; // saturated warm gold: reads against the pale wall

/** A soft round glow, pre-rendered once and stamped with drawImage. */
function makeSprite(size: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255, 246, 214, 1)");
  grad.addColorStop(0.12, `rgba(${GOLD}, 0.95)`);
  grad.addColorStop(0.45, `rgba(${GOLD}, 0.3)`);
  grad.addColorStop(1, `rgba(${GOLD}, 0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export default function GoldenLight({
  active,
  surface,
}: {
  active: boolean;
  /** The element that receives pointer and tap events (the film frame). */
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

    const sprite = makeSprite(128);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let motes: Mote[] = [];
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, glow: 0, inside: false, lastSpark: 0 };

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const ambient = (y?: number): Mote => ({
      x: rand(0, w),
      y: y ?? rand(0, h),
      r: rand(9, 24) * dpr,
      vy: rand(10, 26) * dpr,
      vx: 0,
      sway: rand(4, 14) * dpr,
      phase: rand(0, Math.PI * 2),
      twinkle: rand(1.2, 2.6),
      life: Infinity,
      max: Infinity,
    });
    const spark = (x: number, y: number, speed: number): Mote => {
      const a = rand(-Math.PI * 0.95, -Math.PI * 0.05); // mostly upward
      const s = rand(0.35, 1) * speed * dpr;
      const life = rand(0.9, 1.6);
      return {
        x, y,
        r: rand(8, 18) * dpr,
        vx: Math.cos(a) * s,
        vy: -Math.sin(a) * s,
        sway: 0,
        phase: rand(0, Math.PI * 2),
        twinkle: rand(3, 6),
        life, max: life,
      };
    };

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width * dpr));
      h = Math.max(1, Math.round(rect.height * dpr));
      canvas!.width = w;
      canvas!.height = h;
      // About one ambient mote per 22,000 css px², between 10 and 34.
      const n = Math.max(10, Math.min(34, Math.round((rect.width * rect.height) / 22000)));
      motes = motes.filter((m) => m.life !== Infinity).concat(Array.from({ length: n }, () => ambient()));
    }

    function local(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      return { x: (e.clientX - rect.left) * dpr, y: (e.clientY - rect.top) * dpr };
    }
    function onMove(e: PointerEvent) {
      const p = local(e);
      pointer.tx = p.x;
      pointer.ty = p.y;
      if (!pointer.inside) { pointer.x = p.x; pointer.y = p.y; }
      pointer.inside = e.pointerType === "mouse"; // the halo follows a mouse, not a finger
      const now = performance.now();
      if (pointer.inside && now - pointer.lastSpark > 70) {
        pointer.lastSpark = now;
        motes.push(spark(p.x, p.y, 40));
      }
    }
    function onLeave() { pointer.inside = false; }
    function onDown(e: PointerEvent) {
      if ((e.target as HTMLElement).closest("button")) return; // not on the pause button
      const p = local(e);
      for (let i = 0; i < 26; i++) motes.push(spark(p.x, p.y, 150));
    }

    let raf = 0;
    let last = performance.now();
    let visible = true;
    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx!.clearRect(0, 0, w, h);
      ctx!.globalCompositeOperation = "lighter";

      // Pointer halo eases toward the pointer and fades in and out.
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 8);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 8);
      pointer.glow += ((pointer.inside ? 1 : 0) - pointer.glow) * Math.min(1, dt * 4);
      if (pointer.glow > 0.01) {
        const R = 200 * dpr;
        ctx!.globalAlpha = 0.5 * pointer.glow;
        ctx!.drawImage(sprite, pointer.x - R, pointer.y - R, R * 2, R * 2);
      }

      const t = now / 1000;
      for (const m of motes) {
        m.y -= m.vy * dt;
        m.x += m.vx * dt;
        if (m.life !== Infinity) {
          m.life -= dt;
          m.vy *= 0.985; // sparks slow as they rise
          m.vx *= 0.97;
        } else if (m.y < -m.r * 2) {
          Object.assign(m, ambient(h + m.r * 2)); // recycle at the bottom
        }
        const tw = 0.55 + 0.45 * Math.sin(t * m.twinkle + m.phase);
        const fade = m.life === Infinity ? 1 : Math.max(0, m.life / m.max);
        const x = m.x + Math.sin(t * 0.6 + m.phase) * m.sway;
        ctx!.globalAlpha = (m.life === Infinity ? 0.8 : 1) * tw * fade;
        ctx!.drawImage(sprite, x - m.r, m.y - m.r, m.r * 2, m.r * 2);
      }
      motes = motes.filter((m) => m.life > 0);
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
    io.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [active, surface]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
