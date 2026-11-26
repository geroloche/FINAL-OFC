// Easing primitives. Adapted from video-shotcraft `demos/_fixtures/Polish.tsx`
// (https://github.com/Vincentwei1021/video-shotcraft, Apache-2.0).
// Pure functions of frame → deterministic renders (no Math.random / Date).

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

/** cubic-bezier(x1,y1,x2,y2) → (t) => value, same semantics as CSS. */
export const bezier = (x1: number, y1: number, x2: number, y2: number) => {
  if (x1 === y1 && x2 === y2) return (t: number) => clamp01(t);
  const ax = 1 - 3 * x2 + 3 * x1, bx = 3 * x2 - 6 * x1, cx = 3 * x1;
  const ay = 1 - 3 * y2 + 3 * y1, by = 3 * y2 - 6 * y1, cy = 3 * y1;
  const sx = (u: number) => ((ax * u + bx) * u + cx) * u;
  const sy = (u: number) => ((ay * u + by) * u + cy) * u;
  const dx = (u: number) => (3 * ax * u + 2 * bx) * u + cx;
  const solve = (x: number) => {
    let u = x;
    for (let i = 0; i < 8; i++) {
      const err = sx(u) - x;
      if (Math.abs(err) < 1e-7) return u;
      const d = dx(u);
      if (Math.abs(d) < 1e-6) break;
      u -= err / d;
    }
    let lo = 0, hi = 1;
    u = x;
    for (let i = 0; i < 40; i++) {
      const v = sx(u);
      if (Math.abs(v - x) < 1e-7) break;
      if (v < x) lo = u; else hi = u;
      u = (lo + hi) / 2;
    }
    return u;
  };
  return (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : sy(solve(t)));
};

/**
 * Motion personality: "premium / luxury" preset from the shotcraft pipeline
 * (long ~48f moves, bezier(0.4,0,0.6,1), overshoot ≤ 1.02, no squash).
 */
export const EASE = {
  out: bezier(0.22, 1, 0.36, 1), // soft quint-out: text, secondary entrances
  snappy: bezier(0.16, 1, 0.3, 1), // expo-out: quick settles
  smooth: bezier(0.65, 0, 0.35, 1), // symmetric in-out: camera moves
  luxe: bezier(0.4, 0, 0.6, 1), // premium preset
  swift: bezier(0.4, 0, 0.2, 1), // light sweeps
  exit: bezier(0.7, 0, 0.84, 0), // exits / push-ins
  settle: bezier(0.3, 1.02, 0.5, 1), // ≤2% overshoot landing
  linear: (t: number) => clamp01(t),
};

/** Progress of `frame` inside [start, start+dur], eased and clamped. */
export const ramp = (frame: number, start: number, dur: number, ease: (t: number) => number = EASE.out) =>
  ease(clamp01((frame - start) / Math.max(1e-6, dur)));

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Deterministic PRNG (mulberry32). */
export const mulberry32 = (seed: number) => () => {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const alpha = (hex: string, a: number) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};
