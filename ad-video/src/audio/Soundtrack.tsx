import React from 'react';
import { Html5Audio, Sequence, interpolate } from 'remotion';
import type { AdConfig } from '../config/schema';
import { DURATION, FPS, type Shots } from '../timeline';
import { PRICE_LAND } from '../scenes/OfferCard';
import { asset } from '../components/primitives';

/**
 * Render pipeline output offset (AAC priming ≈ 1.3f @ 30fps, shotcraft
 * sound-design §4.6) — subtracted once here, never per cue.
 */
const OUTPUT_OFFSET = 1;

type Cue = {
  /** Frame where the sound's peak must land. */
  at: number;
  src: string;
  /** Seconds from file start to its perceived peak (measured, see audio-manifest.json). */
  peak: number;
  volume: number;
  dur?: number;
  note: string;
};

/** Central SFX table — every cue pinned to a picture event from SHOTS. */
export const buildCues = (c: AdConfig, s: Shots): Cue[] => [
  { at: s.macro.from, src: c.sfx.whooshSoft, peak: 1.8, volume: 0.42, dur: 70, note: 'S1→S2 push-in into the camera macro' },
  { at: s.float.from, src: c.sfx.subDrop, peak: 0.35, volume: 0.4, dur: 80, note: 'Drop: studio lights on, device rises (body)' },
  { at: s.float.from, src: c.sfx.stab, peak: 0.02, volume: 0.5, dur: 60, note: 'Drop: mid-band transient' },
  { at: s.front.from + 11, src: c.sfx.whooshLight, peak: 0.45, volume: 0.55, dur: 40, note: 'Spin passes edge-on to the front view' },
  { at: s.offer.from + PRICE_LAND, src: c.sfx.hit, peak: 0.42, volume: 0.7, dur: 62, note: 'Price lands (low end)' },
  { at: s.offer.from + PRICE_LAND, src: c.sfx.stab, peak: 0.02, volume: 0.42, dur: 60, note: 'Price lands (mid transient)' },
];

export const Soundtrack: React.FC<{ c: AdConfig; shots: Shots }> = ({ c, shots }) => {
  const cues = buildCues(c, shots);
  return (
    <>
      {c.music.enabled ? (
        <Html5Audio
          src={asset(c.music.src)}
          trimBefore={Math.round(c.music.startSec * FPS)}
          volume={(f) =>
            c.music.volume *
            interpolate(f, [0, 8, DURATION - 45, DURATION - 1], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            })
          }
        />
      ) : null}
      {c.sfx.enabled
        ? cues.map((q, i) => {
            const from = Math.round(q.at - q.peak * FPS - OUTPUT_OFFSET);
            const trim = from < 0 ? -from : 0;
            return (
              <Sequence key={i} from={Math.max(0, from)} durationInFrames={q.dur} layout="none" name={`sfx: ${q.note}`}>
                <Html5Audio
                  src={asset(q.src)}
                  trimBefore={trim}
                  volume={(f) =>
                    q.volume * c.sfx.volume *
                    interpolate(f, [0, (q.dur ?? 60) - 12, q.dur ?? 60], [1, 1, 0], { extrapolateRight: 'clamp' })
                  }
                />
              </Sequence>
            );
          })
        : null}
    </>
  );
};
