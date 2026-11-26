import React from 'react';
import { Html5Audio, Sequence, interpolate, useVideoConfig } from 'remotion';
import type { ComparisonConfig } from '../schema';
import type { Timeline } from '../utils/timing';
import { asset } from '../utils/fonts';
import { DESIGN_SWEEP_AT } from '../scenes/Design';

/** AAC encoder priming ≈ 1.3 f @ 30 fps (shotcraft sound-design §4.6), subtracted once here. */
const OUTPUT_OFFSET = 1;

type Cue = { at: number; src: string; peak: number; volume: number; dur: number; note: string };

/** Central SFX table. Every cue is pinned to a picture event derived from the timeline. */
export const buildCues = (c: ComparisonConfig, tl: Timeline): Cue[] => {
  const s = tl.scenes;
  const g = (i: number, local: number) => s[i].cut - s[i].enter + local; // scene-local → global
  const final = s[6];
  return [
    { at: 0, src: c.sfx.impact, peak: 0.02, volume: 0.55, dur: 50, note: 'Hook: bass impact on the first kick' },
    { at: 0, src: c.sfx.sub, peak: 0.0, volume: 0.42, dur: 70, note: 'Hook: sub body' },
    { at: g(2, 2 + 14), src: c.sfx.whoosh, peak: 0.45, volume: 0.5, dur: 36, note: 'Design: devices pass edge-on' },
    { at: g(2, DESIGN_SWEEP_AT + 4), src: c.sfx.shimmer, peak: 0.15, volume: 0.32, dur: 60, note: 'Design: metallic light sweep' },
    { at: s[3].cut, src: c.sfx.whooshSoft, peak: 1.8, volume: 0.42, dur: 66, note: 'Push-through into the camera macros' },
    { at: s[4].cut, src: c.sfx.whoosh, peak: 0.45, volume: 0.36, dur: 36, note: 'Light-sweep into Performance' },
    { at: Math.round(tl.beatF(34.5)), src: c.sfx.pulse, peak: 0.25, volume: 0.32, dur: 14, note: 'Thermal flow starts' },
    { at: s[5].cut, src: c.sfx.whoosh, peak: 0.45, volume: 0.3, dur: 36, note: 'Focus pull into Buyer profile' },
    { at: final.cut, src: c.sfx.hit, peak: 0.42, volume: 0.62, dur: 80, note: 'Closing hero: final impact (low)' },
    { at: final.cut, src: c.sfx.impact, peak: 0.02, volume: 0.42, dur: 50, note: 'Closing hero: final impact (mid)' },
    { at: Math.round(tl.beatF(52)), src: c.sfx.hit, peak: 0.42, volume: 0.55, dur: 80, note: 'CTA + logo reveal: closing impact (low)' },
    { at: Math.round(tl.beatF(52)), src: c.sfx.impact, peak: 0.02, volume: 0.38, dur: 50, note: 'CTA + logo reveal: closing impact (mid)' },
    { at: Math.round(tl.beatF(54)) + 4, src: c.sfx.shimmer, peak: 0.15, volume: 0.26, dur: 60, note: 'Price sheen' },
  ];
};

export const Soundtrack: React.FC<{ c: ComparisonConfig; tl: Timeline }> = ({ c, tl }) => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <>
      {c.music.enabled ? (
        <Html5Audio
          src={asset(c.music.src)}
          trimBefore={Math.round(c.music.startSec * fps)}
          volume={(f) =>
            c.music.volume *
            interpolate(f, [0, 4, durationInFrames - 20, durationInFrames - 1], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          }
        />
      ) : null}
      {c.sfx.enabled
        ? buildCues(c, tl).map((q, i) => {
            const from = Math.round(q.at - q.peak * fps - OUTPUT_OFFSET);
            return (
              <Sequence key={i} from={Math.max(0, from)} durationInFrames={q.dur} layout="none" name={`sfx · ${q.note}`}>
                <Html5Audio
                  src={asset(q.src)}
                  trimBefore={from < 0 ? -from : 0}
                  volume={(f) => q.volume * c.sfx.volume * interpolate(f, [0, q.dur - 10, q.dur], [1, 1, 0], { extrapolateRight: 'clamp' })}
                />
              </Sequence>
            );
          })
        : null}
    </>
  );
};
