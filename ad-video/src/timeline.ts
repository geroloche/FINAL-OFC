import type { AdConfig } from './config/schema';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION = 15 * FPS; // 450 frames

/**
 * Instagram Reels safe area (1080×1920). Top: account/header chrome,
 * bottom: caption + audio row, right: like/comment/share column.
 */
export const SAFE = { top: 250, bottom: 1920 - 400, left: 72, right: 1080 - 150 } as const;

export type Shots = ReturnType<typeof buildShots>;

/** Single source of truth for every cut (all derived from the beat grid). */
export const buildShots = (c: AdConfig) => {
  const beatF = (n: number) => (c.timing.beatOffsetSec + (n * 60) / c.timing.bpm) * FPS;
  const s2 = Math.round(beatF(c.timing.scene2Beat));
  const s3 = Math.round(beatF(c.timing.scene3Beat));
  const s4 = Math.round(beatF(c.timing.scene4Beat));
  const s5 = Math.round(beatF(c.timing.scene5Beat));
  return {
    beatF,
    reveal: { from: 0, dur: s2 },
    macro: { from: s2, dur: s3 - s2 },
    float: { from: s3, dur: s4 - s3 },
    front: { from: s4, dur: s5 - s4 },
    offer: { from: s5, dur: DURATION - s5 },
    /** Frames (relative to scene 3) at which each scene-3 word lands. */
    words: c.copy.scene3Words.map((_, i) =>
      Math.round(beatF(c.timing.scene3Beat + i * c.timing.wordEveryBeats)) - s3,
    ),
  };
};
