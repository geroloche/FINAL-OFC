import React, { useMemo } from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import type { AdConfig } from './config/schema';
import { buildShots } from './timeline';
import { Scene1Reveal } from './scenes/Scene1Reveal';
import { Scene2Macro } from './scenes/Scene2Macro';
import { HeroSequence } from './scenes/HeroSequence';
import { Soundtrack } from './audio/Soundtrack';
import { Grain, SafeZones, Vignette } from './components/primitives';

export const ProductAd: React.FC<AdConfig> = (c) => {
  const shots = useMemo(() => buildShots(c), [c]);
  return (
    <AbsoluteFill style={{ background: c.colors.background }}>
      <Sequence from={shots.reveal.from} durationInFrames={shots.reveal.dur} name="1 · Revelado">
        <Scene1Reveal c={c} dur={shots.reveal.dur} />
      </Sequence>
      <Sequence from={shots.macro.from} durationInFrames={shots.macro.dur} name="2 · Macro cámaras">
        <Scene2Macro c={c} dur={shots.macro.dur} />
      </Sequence>
      <Sequence from={shots.float.from} name="3-5 · Producto + oferta">
        <HeroSequence c={c} shots={shots} />
      </Sequence>
      <Vignette strength={0.55} />
      <Grain opacity={0.05} />
      <Soundtrack c={c} shots={shots} />
      {c.debugSafeZones ? <SafeZones /> : null}
    </AbsoluteFill>
  );
};
