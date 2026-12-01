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
 * 2. Gold rising from the choir like incense (Psalm 141:2); some of it
 *    overflows the frame (John 7:38).
 * 3. Tap or click: a ripple of light spreads from that point and runs past
 *    the frame, with sparks rising.
 * 4. Press and hold: light gathers at the point; on release it spreads as a
 *    large wave.
 * 5. Rarely (at most twice per visit, only after a long hold): a small dove
 *    of light rises and fades.
 *
 * Brightness inside the film is lowered over the band where the faces are.
 * Purely decorative (aria-hidden) and never captures pointer events, so the
 * page scrolls and the pause button works as usual. `active` false clears
 * it; it also sleeps while off screen or in a hidden tab.
 */

type Mote = {
  x: number; y: number; vx: number; vy: number;
  r: number; phase: number; twinkle: number;
  life: number; max: number;
  kind: "incense" | "spark";
};
type Ripple = { x: number; y: number; age: number; dur: number; maxR: number; strength: number };
type Dove = { x: number; y: number; age: number; dur: number; size: number; dir: number };

const GOLD = "255, 190, 70";
const HOLD_MS = 350; // longer than this is a hold, shorter is a tap
const MAX_DOVES = 2;

function glowSprite(size: number) {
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

/** A soft vertical beam: bright at the top, fading down and to the sides. */
function raySprite(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const across = g.createLinearGradient(0, 0, w, 0);
  across.addColorStop(0, "rgba(255, 220, 150, 0)");
  across.addColorStop(0.5, "rgba(255, 228, 170, 1)");
  across.addColorStop(1, "rgba(255, 220, 150, 0)");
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

/** A small dove of light, centred on (0, 0), flying up and to the right. */
function drawDove(ctx: CanvasRenderingContext2D, s: number, flap: number) {
  ctx.beginPath();
  ctx.ellipse(0, 0, 0.5 * s, 0.16 * s, -0.45, 0, Math.PI * 2); // body
  ctx.moveTo(0.58 * s, -0.33 * s);
  ctx.arc(0.5 * s, -0.33 * s, 0.11 * s, 0, Math.PI * 2); // head
  const lift = 0.45 * flap;
  ctx.moveTo(-0.1 * s, -0.02 * s); // far wing
  ctx.quadraticCurveTo(-0.35 * s, -(0.55 + lift) * s, -0.95 * s, -(0.45 + lift) * s);
  ctx.quadraticCurveTo(-0.4 * s, -0.12 * s, 0.1 * s, 0.04 * s);
  ctx.moveTo(0.02 * s, -0.08 * s); // near wing
  ctx.quadraticCurveTo(0.05 * s, -(0.8 + lift) * s, -0.4 * s, -(0.95 + lift) * s);
  ctx.quadraticCurveTo(-0.05 * s, -0.35 * s, 0.25 * s, -0.12 * s);
  ctx.moveTo(-0.42 * s, 0.14 * s); // tail
  ctx.lineTo(-0.85 * s, 0.38 * s);
  ctx.lineTo(-0.78 * s, 0.12 * s);
  ctx.closePath();
  ctx.fill();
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
    let motes: Mote[] = [];
    let ripples: Ripple[] = [];
    let doves: Dove[] = [];
    let dovesShown = 0;
    let bigUntil = 0; // seconds; no second big moment before this
    let spawnDebt = 0;
    const hold = { on: false, x: 0, y: 0, since: 0, id: -1 };
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, glow: 0, mouse: false };

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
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

    function incense(): Mote {
      const long = Math.random() < 0.35; // these live long enough to overflow the frame
      const life = long ? rand(9, 13) : rand(4.5, 7.5);
      return {
        x: film.x + film.w * rand(0.06, 0.94),
        y: film.y + film.h * rand(0.3, 0.75),
        vx: 0,
        vy: rand(16, 34) * dpr,
        r: rand(7, 18) * dpr,
        phase: rand(0, Math.PI * 2),
        twinkle: rand(1.2, 2.4),
        life, max: life,
        kind: "incense",
      };
    }
    function spark(x: number, y: number, speed: number): Mote {
      const a = rand(-Math.PI * 0.95, -Math.PI * 0.05);
      const s = rand(0.35, 1) * speed * dpr;
      const life = rand(1, 1.8);
      return {
        x, y, vx: Math.cos(a) * s, vy: -Math.sin(a) * s,
        r: rand(7, 16) * dpr, phase: rand(0, Math.PI * 2), twinkle: rand(3, 6),
        life, max: life, kind: "spark",
      };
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
        for (let i = 0; i < 30 + 20 * charge; i++) motes.push(spark(hold.x, hold.y, 170));
        bigUntil = t + 2.4;
        if (charge > 0.6 && dovesShown < MAX_DOVES) {
          dovesShown++;
          const size = Math.min(70, Math.max(38, film.w / dpr / 14)) * dpr;
          doves.push({ x: hold.x, y: hold.y, age: 0, dur: 3.2, size, dir: hold.x < film.x + film.w / 2 ? 1 : -1 });
          bigUntil = t + 3.2;
        }
      } else if (ripples.length < 4) {
        ripples.push({ x: hold.x, y: hold.y, age: 0, dur: 1.8, maxR: film.w * 0.45, strength: 0.7 });
        for (let i = 0; i < 14; i++) motes.push(spark(hold.x, hold.y, 120));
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

      // 2. Incense rising from the choir; spawn rate follows the film's size.
      spawnDebt += dt * Math.max(5, Math.min(12, film.w / dpr / 110));
      while (spawnDebt > 1) { motes.push(incense()); spawnDebt--; }

      // 4. Holding: light gathers at the point.
      if (hold.on) {
        const held = t - hold.since;
        if (held > HOLD_MS / 1000) {
          const c = Math.min(1, (held - HOLD_MS / 1000) / 1.6);
          const R = (40 + 120 * c) * dpr;
          ctx!.globalAlpha = (0.35 + 0.5 * c) * (0.85 + 0.15 * Math.sin(t * 9));
          ctx!.drawImage(glow, hold.x - R, hold.y - R, R * 2, R * 2);
          if (Math.random() < dt * 25) {
            const a = rand(0, Math.PI * 2);
            const d = rand(60, 140) * dpr;
            const m = spark(hold.x + Math.cos(a) * d, hold.y + Math.sin(a) * d, 0);
            m.vx = -Math.cos(a) * d * 1.4; // drawn inward toward the point
            m.vy = Math.sin(a) * d * 1.4;
            m.life = m.max = 0.6;
            motes.push(m);
          }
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

      // 3. Ripples spreading past the frame.
      for (const r of ripples) {
        r.age += dt;
        if (r.age <= 0) continue;
        const p = Math.min(1, r.age / r.dur);
        const rad = r.maxR * (1 - Math.pow(1 - p, 3));
        const band = (14 + 26 * p) * dpr;
        const a = r.strength * Math.pow(1 - p, 1.4) * 0.55 * breath;
        const g = ctx!.createRadialGradient(r.x, r.y, Math.max(0, rad - band), r.x, r.y, rad + band);
        g.addColorStop(0, `rgba(${GOLD}, 0)`);
        g.addColorStop(0.5, `rgba(255, 220, 140, ${a})`);
        g.addColorStop(1, `rgba(${GOLD}, 0)`);
        ctx!.globalAlpha = 1;
        ctx!.fillStyle = g;
        ctx!.fillRect(r.x - rad - band, r.y - rad - band, (rad + band) * 2, (rad + band) * 2);
      }
      ripples = ripples.filter((r) => r.age < r.dur);

      // Motes: incense and sparks.
      for (const m of motes) {
        m.life -= dt;
        m.y -= m.vy * dt;
        if (m.kind === "incense") {
          m.x += Math.sin(t * 0.7 + m.phase) * 10 * dpr * dt; // gentle curl
        } else {
          m.x += m.vx * dt;
          m.vx *= 0.97;
          m.vy *= 0.985;
        }
        const age = m.max - m.life;
        const env = Math.min(1, age / 0.8) * Math.min(1, m.life / (m.kind === "incense" ? 2 : m.max));
        const tw = 0.6 + 0.4 * Math.sin(t * m.twinkle + m.phase);
        ctx!.globalAlpha = (m.kind === "incense" ? 0.75 : 1) * env * tw * faceDim(m.x, m.y) * breath;
        ctx!.drawImage(glow, m.x - m.r, m.y - m.r, m.r * 2, m.r * 2);
      }
      motes = motes.filter((m) => m.life > 0 && m.y > -m.r * 2).slice(-260);

      // 5. Doves of light.
      for (const d of doves) {
        d.age += dt;
        const p = d.age / d.dur;
        const x = d.x + d.dir * film.w * 0.12 * p;
        const y = d.y - film.h * 0.9 * (1 - Math.pow(1 - p, 2));
        const a = Math.min(1, d.age / 0.4) * Math.min(1, (d.dur - d.age) / 1.2);
        const R = d.size * 1.8;
        ctx!.globalAlpha = 0.5 * a;
        ctx!.drawImage(glow, x - R, y - R, R * 2, R * 2);
        ctx!.save();
        ctx!.translate(x, y);
        ctx!.scale(d.dir, 1);
        ctx!.rotate(-0.25);
        ctx!.globalAlpha = 0.85 * a;
        ctx!.fillStyle = "rgba(255, 238, 196, 1)";
        drawDove(ctx!, d.size, Math.sin(d.age * 9));
        ctx!.restore();
      }
      doves = doves.filter((d) => d.age < d.dur);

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
      // Reaches above and beside the film so light can overflow the frame into
      // the dark band; the home page hero clips it (overflow-hidden).
      className="pointer-events-none absolute -left-24 -top-[22rem] z-10 h-[calc(100%+22rem)] w-[calc(100%+12rem)]"
    />
  );
}
