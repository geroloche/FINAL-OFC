import { Easing, interpolate, spring } from 'remotion';

/**
 * Motion vocabulary ("premium" preset from the shotcraft pipeline: long moves,
 * ≤2% overshoot, no squash). Everything is a pure function of the frame.
 */
export const EASE = {
  out: Easing.bezier(0.22, 1, 0.36, 1),
  snappy: Easing.bezier(0.16, 1, 0.3, 1),
  smooth: Easing.bezier(0.65, 0, 0.35, 1),
  luxe: Easing.bezier(0.4, 0, 0.6, 1),
  swift: Easing.bezier(0.4, 0, 0.2, 1),
  exit: Easing.bezier(0.7, 0, 0.84, 0),
  settle: Easing.bezier(0.3, 1.02, 0.5, 1),
  linear: Easing.linear,
};

/** 0→1 progress of `frame` inside [start, start + dur], eased and clamped. */
export const ramp = (frame: number, start: number, dur: number, easing: (t: number) => number = EASE.out) =>
  interpolate(frame, [start, start + Math.max(1e-3, dur)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Critically damped spring (no bounce) starting at `delay`. */
export const settle = (frame: number, fps: number, delay = 0, stiffness = 90) =>
  spring({ frame: frame - delay, fps, config: { damping: 200, stiffness, mass: 1 } });

export const alpha = (hex: string, a: number) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

/** Deterministic PRNG (never Math.random). */
export const mulberry32 = (seed: number) => () => {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
