"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Four voices you can play. Each voice part is a string that sounds its note
 * of the final chord while pressed; "아멘 들어보기" sings the plagal Amen
 * cadence (IV → I in G major) with all four parts. Sound is a small
 * Web Audio voice (two detuned sawtooths through "ah" formants with
 * vibrato), created only after the visitor presses something.
 */

type Voice = { name: string; note: string; amen: [number, number] };

// Amen in G major: C chord (IV) resolving to G (I).
const VOICES: Voice[] = [
  { name: "소프라노", note: "레", amen: [659.26, 587.33] }, // E5 → D5
  { name: "알토", note: "시", amen: [523.25, 493.88] }, // C5 → B4
  { name: "테너", note: "솔", amen: [196.0, 196.0] }, // G3 → G3
  { name: "베이스", note: "솔", amen: [130.81, 98.0] }, // C3 → G2
];

type Sounding = { stop: (when?: number) => void; glide: (hz: number, at: number) => void };

function makeVoice(ctx: AudioContext, out: AudioNode, hz: number, at: number): Sounding {
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0, at);
  amp.gain.linearRampToValueAtTime(0.16, at + 0.18);

  // Two vowel formants for an open "ah".
  const f1 = ctx.createBiquadFilter();
  f1.type = "bandpass";
  f1.frequency.value = 800;
  f1.Q.value = 5;
  const f2 = ctx.createBiquadFilter();
  f2.type = "bandpass";
  f2.frequency.value = 1150;
  f2.Q.value = 7;
  const body = ctx.createBiquadFilter();
  body.type = "lowpass";
  body.frequency.value = 2600;
  const f2gain = ctx.createGain();
  f2gain.gain.value = 0.6;

  const vib = ctx.createOscillator();
  vib.frequency.value = 5.4;
  const vibDepth = ctx.createGain();
  vibDepth.gain.value = hz * 0.006;
  vib.connect(vibDepth);

  const oscs = [-6, 6].map((cents) => {
    const o = ctx.createOscillator();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(hz, at);
    o.detune.value = cents;
    vibDepth.connect(o.frequency);
    o.connect(body);
    return o;
  });
  body.connect(f1);
  body.connect(f2);
  f1.connect(amp);
  f2.connect(f2gain).connect(amp);
  amp.connect(out);

  [vib, ...oscs].forEach((o) => o.start(at));

  return {
    glide(next, when) {
      oscs.forEach((o) => {
        o.frequency.setValueAtTime(o.frequency.value, when);
        o.frequency.exponentialRampToValueAtTime(next, when + 0.12);
      });
      vibDepth.gain.setValueAtTime(next * 0.006, when);
    },
    stop(when = ctx.currentTime) {
      amp.gain.cancelScheduledValues(when);
      amp.gain.setValueAtTime(amp.gain.value, when);
      amp.gain.linearRampToValueAtTime(0, when + 0.7);
      [vib, ...oscs].forEach((o) => o.stop(when + 0.75));
    },
  };
}

export default function Harmony() {
  const ctxRef = useRef<{ ctx: AudioContext; out: GainNode } | null>(null);
  const playing = useRef<(Sounding | null)[]>([null, null, null, null]);
  const energy = useRef([0, 0, 0, 0]); // target loudness per string, 0..1
  const amp = useRef([0, 0, 0, 0]); // drawn amplitude, eased toward energy
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const raf = useRef(0);
  const [lit, setLit] = useState([false, false, false, false]);
  const [word, setWord] = useState<"" | "아" | "멘">("");
  const [amenOn, setAmenOn] = useState(false);
  const timers = useRef<number[]>([]);

  function audio() {
    if (!ctxRef.current) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctx();
      const out = ctx.createGain();
      out.gain.value = 0.9;
      const comp = ctx.createDynamicsCompressor();
      out.connect(comp).connect(ctx.destination);
      ctxRef.current = { ctx, out };
    }
    const a = ctxRef.current;
    if (a.ctx.state === "suspended") void a.ctx.resume();
    return a;
  }

  function draw() {
    cancelAnimationFrame(raf.current);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = (ms: number) => {
      let busy = false;
      for (let i = 0; i < 4; i++) {
        amp.current[i] += (energy.current[i] - amp.current[i]) * 0.12;
        if (amp.current[i] > 0.002 || energy.current[i] > 0) busy = true;
        const p = paths.current[i];
        if (!p) continue;
        const a = reduce ? 0 : amp.current[i] * 9;
        // A plucked-string look: the whole string swings, with a softer
        // travelling ripple; higher parts swing faster.
        const swing = Math.sin(ms * (0.05 - i * 0.008));
        let d = "M 50 0";
        for (let y = 0; y <= 100; y += 2) {
          const env = Math.sin((Math.PI * y) / 100);
          const x = 50 + a * env * (swing + 0.35 * Math.sin(y * 0.18 - ms * 0.012));
          d += ` L ${x.toFixed(2)} ${y}`;
        }
        p.setAttribute("d", d);
      }
      if (busy) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }

  function start(i: number, hz = VOICES[i].amen[1]) {
    const { ctx, out } = audio();
    playing.current[i]?.stop();
    playing.current[i] = makeVoice(ctx, out, hz, ctx.currentTime);
    energy.current[i] = 1;
    setLit((l) => l.map((v, j) => (j === i ? true : v)));
    draw();
  }
  function stop(i: number) {
    playing.current[i]?.stop();
    playing.current[i] = null;
    energy.current[i] = 0;
    setLit((l) => l.map((v, j) => (j === i ? false : v)));
  }

  function amen() {
    if (amenOn) return;
    setAmenOn(true);
    const { ctx, out } = audio();
    const t0 = ctx.currentTime + 0.05;
    VOICES.forEach((v, i) => {
      playing.current[i]?.stop();
      const s = makeVoice(ctx, out, v.amen[0], t0);
      s.glide(v.amen[1], t0 + 1.5);
      s.stop(t0 + 4);
      playing.current[i] = null;
      energy.current[i] = 0.8;
    });
    setLit([true, true, true, true]);
    setWord("아");
    draw();
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    at(1550, () => {
      setWord("멘");
      energy.current = [1, 1, 1, 1];
    });
    at(4000, () => {
      energy.current = [0, 0, 0, 0];
      setLit([false, false, false, false]);
    });
    at(4700, () => {
      setWord("");
      setAmenOn(false);
    });
  }

  useEffect(() => {
    const t = timers.current;
    const p = playing.current;
    return () => {
      cancelAnimationFrame(raf.current);
      t.forEach(clearTimeout);
      p.forEach((s) => s?.stop());
      void ctxRef.current?.ctx.close();
    };
  }, []);

  const keyDown = (i: number) => (e: React.KeyboardEvent) => {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      start(i);
    }
  };
  const keyUp = (i: number) => (e: React.KeyboardEvent) => {
    if (e.key === " " || e.key === "Enter") stop(i);
  };

  return (
    <div>
      <div className="relative grid h-72 grid-cols-4 sm:h-96">
        {VOICES.map((v, i) => (
          <button
            key={v.name}
            type="button"
            aria-pressed={lit[i]}
            aria-label={`${v.name} 소리 듣기 (${v.note})`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              start(i);
            }}
            onPointerUp={() => stop(i)}
            onPointerCancel={() => stop(i)}
            onKeyDown={keyDown(i)}
            onKeyUp={keyUp(i)}
            onBlur={() => lit[i] && !amenOn && stop(i)}
            className="group relative flex touch-none select-none flex-col items-center rounded-md transition-colors hover:bg-canvas/[0.04]"
          >
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-x-0 top-4 bottom-16 h-[calc(100%-5rem)] w-full" aria-hidden>
              <path
                ref={(el) => {
                  paths.current[i] = el;
                }}
                d="M 50 0 L 50 100"
                vectorEffect="non-scaling-stroke"
                className={`fill-none transition-[stroke,stroke-width] duration-300 ${lit[i] ? "stroke-canvas [stroke-width:2.5px]" : "stroke-canvas/35 [stroke-width:1.5px] group-hover:stroke-canvas/70"}`}
              />
            </svg>
            <span className="absolute bottom-3 flex flex-col items-center gap-0.5">
              <span className={`text-sm font-semibold transition-colors sm:text-base ${lit[i] ? "text-canvas" : "text-canvas/80"}`}>
                {v.name}
              </span>
              <span className="text-xs text-canvas/60">{v.note}</span>
            </span>
          </button>
        ))}
        <p
          aria-live="polite"
          className={`pointer-events-none absolute inset-x-0 top-1/3 text-center font-serif text-7xl font-semibold text-canvas transition-all duration-500 sm:text-9xl ${word ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
        >
          {word}
        </p>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="button"
          onClick={amen}
          disabled={amenOn}
          className="inline-flex h-12 items-center rounded-full bg-canvas px-6 text-base font-semibold text-ink transition-colors hover:bg-mist disabled:opacity-70"
        >
          {amenOn ? "아멘…" : "네 파트로 아멘 듣기"}
        </button>
        <p className="text-sm text-canvas/70">줄을 누르고 있으면 그 파트의 음이 이어집니다. 여러 줄을 함께 누르면 화음이 됩니다.</p>
      </div>
    </div>
  );
}
