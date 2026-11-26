import type { ComparisonConfig } from '../schema';

export const SCENE_IDS = ['intro', 'shared', 'design', 'cameras', 'performance', 'buyer', 'final'] as const;
export type SceneId = (typeof SCENE_IDS)[number];

export type SceneTiming = {
  id: SceneId;
  /** Global frame of the (beat-aligned) cut that starts this scene. */
  cut: number;
  /** Frames from this cut to the next one. */
  len: number;
  /** Local frame (inside the scene's sequence) where `cut` happens. */
  enter: number;
  /** Duration of the scene's TransitionSeries.Sequence (includes transition overlaps). */
  seq: number;
  /** Local frame of beat n of the global grid. */
  beat: (n: number) => number;
};

/**
 * Single source of truth for timing. Scene starts are written in BEATS in the
 * config; every transition is centred on its cut, so TransitionSeries still
 * sums to exactly `durationInFrames`.
 */
export const buildTimeline = (c: ComparisonConfig, fps: number) => {
  const total = Math.round(c.timing.durationSec * fps);
  const beatF = (n: number) => (c.timing.beatOffsetSec + (n * 60) / c.timing.bpm) * fps;
  const starts = c.timing.sceneStartBeats; // 7 values, first is 0
  const cuts = [...starts.map((b, i) => (i === 0 ? 0 : Math.round(beatF(b)))), total];
  const T = c.timing.transitionFrames; // 6 values
  const scenes: SceneTiming[] = SCENE_IDS.map((id, i) => {
    const enter = i === 0 ? 0 : Math.round(T[i - 1] / 2);
    const exit = i === SCENE_IDS.length - 1 ? 0 : T[i] - Math.round(T[i] / 2);
    const len = cuts[i + 1] - cuts[i];
    return { id, cut: cuts[i], len, enter, seq: len + enter + exit, beat: (n: number) => beatF(n) - cuts[i] + enter };
  });
  return { total, beatF, scenes, transitions: T };
};

export type Timeline = ReturnType<typeof buildTimeline>;

/** Shared stage geometry (1080×1920). Text stays inside SAFE (Reels/TikTok UI). */
export const LAYOUT = {
  W: 1080,
  H: 1920,
  SAFE: { top: 250, bottom: 1520, left: 72, right: 930 },
  /** Column centres for the two products (right column text ends ≤ 930). */
  XL: 290,
  XR: 770,
  COL: 330,
  /** Text column boxes; the right one ends at x = 920 (clear of the Reels/TikTok button column). */
  COLS: { left: { left: 110, width: 360 }, right: { left: 560, width: 360 } },
} as const;

export type SceneProps = { c: import('../schema').ComparisonConfig; t: SceneTiming };
