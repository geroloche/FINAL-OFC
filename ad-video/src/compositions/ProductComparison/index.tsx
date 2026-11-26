import React, { useMemo } from 'react';
import { AbsoluteFill, useVideoConfig, type CalculateMetadataFunction } from 'remotion';
import { TransitionSeries, linearTiming, type TransitionPresentation } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import type { ComparisonConfig } from './schema';
import { buildTimeline, type SceneTiming } from './utils/timing';
import { focusPull, lightSweep, pushThrough } from './utils/transitions';
import { Intro } from './scenes/Intro';
import { SharedFeatures } from './scenes/SharedFeatures';
import { Design } from './scenes/Design';
import { Cameras } from './scenes/Cameras';
import { Performance } from './scenes/Performance';
import { BuyerProfile } from './scenes/BuyerProfile';
import { FinalCTA } from './scenes/FinalCTA';
import { FilmFinish } from './components/StudioLighting';
import { Soundtrack } from './components/Soundtrack';

export { comparisonSchema } from './schema';
export { iphone17VsPro } from './config';

const SCENES: Record<SceneTiming['id'], React.FC<{ c: ComparisonConfig; t: SceneTiming }>> = {
  intro: Intro,
  shared: SharedFeatures,
  design: Design,
  cameras: Cameras,
  performance: Performance,
  buyer: BuyerProfile,
  final: FinalCTA,
};

const NAMES = ['1 · Gancho', '2 · Más parecidos', '3 · Diseño', '4 · Cámaras', '5 · Potencia', '6 · Tu estilo', '7 · Cierre'];

/** Universal two-product comparison (see config.ts / schema.ts). */
export const ProductComparison: React.FC<ComparisonConfig> = (c) => {
  const { fps } = useVideoConfig();
  const tl = useMemo(() => buildTimeline(c, fps), [c, fps]);
  // One seam technique per cut (shotcraft shot-transitions): matched dissolves where the
  // devices keep their pose, push-through into the macros, light sweep, focus pull.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const seams: TransitionPresentation<any>[] = [
    fade(),
    fade(),
    pushThrough(1),
    lightSweep(c.left.accent, c.right.accent),
    focusPull(),
    fade(),
  ];
  return (
    <AbsoluteFill style={{ background: c.colors.background }}>
      <TransitionSeries>
        {tl.scenes.map((s, i) => {
          const Scene = SCENES[s.id];
          return (
            <React.Fragment key={s.id}>
              <TransitionSeries.Sequence name={NAMES[i]} durationInFrames={s.seq}>
                <Scene c={c} t={s} />
              </TransitionSeries.Sequence>
              {i < tl.scenes.length - 1 ? (
                <TransitionSeries.Transition presentation={seams[i]} timing={linearTiming({ durationInFrames: tl.transitions[i] })} />
              ) : null}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
      <FilmFinish grain={0.045} vignette={0.5} />
      <Soundtrack c={c} tl={tl} />
      {c.debugSafeZones ? (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 250, background: 'rgba(255,0,0,0.25)' }} />
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 400, background: 'rgba(255,0,0,0.25)' }} />
          <div style={{ position: 'absolute', right: 0, top: 250, bottom: 400, width: 150, background: 'rgba(255,160,0,0.2)' }} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

/** Duration comes from the config (timing.durationSec), so other comparisons can be longer/shorter. */
export const calculateComparisonMetadata: CalculateMetadataFunction<ComparisonConfig> = ({ props }) => ({
  durationInFrames: Math.round(props.timing.durationSec * 30),
  fps: 30,
});
