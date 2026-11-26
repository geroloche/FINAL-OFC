import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CinematicCamera } from '../components/CinematicCamera';
import { ProductHero } from '../components/ProductModel';
import { ScreenGlow } from '../components/ProductImage';
import { RimTrace, StudioLighting } from '../components/StudioLighting';
import { AnimatedText } from '../components/AnimatedText';
import { EASE, mix, ramp } from '../utils/animations';
import { FONT } from '../utils/fonts';
import { LAYOUT, type SceneProps } from '../utils/timing';

/** Final pose of the intro = first pose of SharedFeatures (seamless dissolve). */
export const TWO_UP = { H: 760, CY: 862, ROT: 6 };

/**
 * 1 · Hook. Black → bass hit on the first kick → a lavender rim light draws the
 * left device from its left edge while an orange one draws the right device
 * from its right edge; both float in to the centre. Title lands within 0.5 s.
 */
export const Intro: React.FC<SceneProps> = ({ c, t }) => {
  const f = useCurrentFrame();
  const { left: L, right: R } = c;
  const H = TWO_UP.H;
  const W = H * L.assets.frontAspect;

  const enterL = ramp(f, 0, 40, EASE.out);
  const enterR = ramp(f, 2, 40, EASE.out);
  // light hits on frame 0 (bass impact), then settles
  const bloom = 1 + 1.1 * (1 - ramp(f, 0, 20, EASE.out));
  const lap = (d: number) => ramp(f, d, 40, EASE.smooth);
  const lapFade = (d: number) => 1 - ramp(f, 38 + d, 10, EASE.out);
  const exposure = (d: number) => mix(0.55, 1, ramp(f, d, 26, EASE.out));
  const push = ramp(f, 0, t.seq, EASE.smooth);

  const device = (side: 'left' | 'right') => {
    const p = side === 'left' ? L : R;
    const e = side === 'left' ? enterL : enterR;
    const d = side === 'left' ? 0 : 3;
    const sign = side === 'left' ? 1 : -1;
    const cx = side === 'left' ? LAYOUT.XL : LAYOUT.XR;
    return (
      <div
        style={{
          position: 'absolute', left: cx - W / 2, top: TWO_UP.CY - H / 2, width: W, height: H, perspective: 2200,
          translate: `${(-sign * 170 * (1 - e)).toFixed(1)}px ${(30 * (1 - e)).toFixed(1)}px`,
          scale: String(mix(0.9, 1, e)),
        }}
      >
        <ProductHero
          p={p} height={H} rotY={sign * mix(38, TWO_UP.ROT, e)} rotX={mix(6, 0, e)} lightX={-sign * 0.8}
          exposure={exposure(d)}
          screen={<ScreenGlow p={p} t={f / 30} intensity={mix(0.25, 0.75, ramp(f, 6, 30))} />}
          frontOverlay={<RimTrace p={p} width={W} height={H} head={lap(d)} fade={lapFade(d)} side={side} id={`intro-${side}`} />}
        />
      </div>
    );
  };

  const word = (start: number, from: number) => {
    const p = ramp(f, start, 9, EASE.out);
    return { opacity: p, translate: `${(from * (1 - p)).toFixed(1)}px 0px`, filter: p > 0.995 ? undefined : `blur(${((1 - p) * 14).toFixed(1)}px)` };
  };
  const vs = ramp(f, 3, 10, EASE.out);
  // title leaves before the dissolve into SharedFeatures (no overlapping headlines)
  const titleOut = ramp(f, t.len - 12, 10, EASE.exit);

  return (
    <AbsoluteFill style={{ background: c.colors.background }}>
      <StudioLighting left={L} right={R} leftLight={bloom} rightLight={bloom} y={0.46} />
      <CinematicCamera zoom={mix(1.0, 1.05, push)} tilt={mix(3, 0, push)} origin="50% 46%">
        {device('left')}
        {device('right')}
      </CinematicCamera>

      <div
        style={{
          position: 'absolute', left: 0, right: 0, top: 254, display: 'flex', justifyContent: 'center', alignItems: 'baseline',
          gap: 26, fontFamily: FONT, fontWeight: 650, fontSize: 124, letterSpacing: '-0.045em', lineHeight: 1,
          opacity: 1 - titleOut, filter: titleOut > 0.01 ? `blur(${(titleOut * 12).toFixed(1)}px)` : undefined,
        }}
      >
        <span style={{ color: L.accent, ...word(0, -50) }}>{c.copy.hookTitle.left}</span>
        <span style={{ color: c.colors.muted, fontSize: 56, fontWeight: 500, letterSpacing: '-0.01em', opacity: vs, scale: String(mix(0.7, 1, vs)) }}>
          {c.copy.hookTitle.versus}
        </span>
        <span style={{ color: R.accent, ...word(1, 50) }}>{c.copy.hookTitle.right}</span>
      </div>
      <AbsoluteFill style={{ top: 392, height: 80 }}>
        <AnimatedText
          text={c.copy.hookSubtitle} start={Math.round(t.beat(2.5))} out={t.len - 12} outDur={10}
          style={{ fontSize: 64, fontWeight: 550, letterSpacing: '-0.02em', color: c.colors.text }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
