import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ProductHero } from '../components/ProductModel';
import { ScreenGlow } from '../components/ProductImage';
import { StudioLighting } from '../components/StudioLighting';
import { AnimatedText } from '../components/AnimatedText';
import { EASE, alpha, mix, ramp } from '../utils/animations';
import { FONT } from '../utils/fonts';
import { LAYOUT, type SceneProps } from '../utils/timing';
import { TWO_UP } from './Intro';

/**
 * 2 · "More alike than ever". Both fronts aligned; each shared spec appears on
 * BOTH screens at the same time (one per ~1.75 beats) — the screens themselves
 * say "same", no table. The label sits under the devices; dots count progress.
 */
export const SharedFeatures: React.FC<SceneProps> = ({ c, t }) => {
  const f = useCurrentFrame();
  const { left: L, right: R } = c;
  const H = TWO_UP.H;
  const W = H * L.assets.frontAspect;
  const items = c.copy.shared;
  const step = 1.75;
  const starts = items.map((_, i) => Math.round(t.beat(6.75 + i * step)));
  const straighten = ramp(f, 0, 26, EASE.smooth);
  
  const value = (i: number) => {
    // the outgoing value is fully gone before the next one starts (no double exposure)
    const inP = ramp(f, starts[i], 9, EASE.out);
    const outP = i < items.length - 1 ? ramp(f, starts[i + 1] - 5, 5, EASE.exit) : 0;
    return { inP, outP };
  };

  const screen = (p: typeof L) => (
    <ScreenGlow p={p} t={f / 30} intensity={0.85}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        {items.map((it, i) => {
          const { inP, outP } = value(i);
          if (inP <= 0 || outP >= 1) return null;
          return (
            <div
              key={i}
              style={{
                position: 'absolute', fontFamily: FONT, fontWeight: 300, fontSize: Math.round(W * 0.2), letterSpacing: '-0.04em',
                color: '#ffffff', whiteSpace: 'nowrap',
                opacity: inP * (1 - outP),
                translate: `0px ${((1 - inP) * 40 - outP * 40).toFixed(1)}px`,
                filter: inP * (1 - outP) > 0.995 ? undefined : `blur(${((1 - inP) * 12 + outP * 12).toFixed(1)}px)`,
                textShadow: `0 0 40px ${alpha(p.glow, 0.6)}`,
              }}
            >
              {it.value}
            </div>
          );
        })}
      </AbsoluteFill>
    </ScreenGlow>
  );

  const device = (side: 'left' | 'right') => {
    const p = side === 'left' ? L : R;
    const sign = side === 'left' ? 1 : -1;
    const cx = side === 'left' ? LAYOUT.XL : LAYOUT.XR;
    return (
      <div style={{ position: 'absolute', left: cx - W / 2, top: TWO_UP.CY - H / 2, width: W, height: H, perspective: 2200 }}>
        <ProductHero p={p} height={H} rotY={sign * TWO_UP.ROT * (1 - straighten)} lightX={-sign * 0.8} screen={screen(p)} />
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ background: c.colors.background }}>
      <StudioLighting left={L} right={R} leftLight={1} rightLight={1} y={0.46} />
      {device('left')}
      {device('right')}

      <AbsoluteFill style={{ top: 292, height: 100 }}>
        <AnimatedText text={c.copy.sharedTitle} start={t.enter + 2} style={{ fontSize: 72, fontWeight: 650, letterSpacing: '-0.03em', color: c.colors.text }} />
      </AbsoluteFill>

      {/* the shared specs accumulate as a list: newest line bright, earlier ones step back */}
      <div style={{ position: 'absolute', top: 1268, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        {items.map((it, i) => {
          const inP = ramp(f, starts[i], 12, EASE.out);
          const older = i < items.length - 1 ? ramp(f, starts[i + 1], 12, EASE.out) : 0;
          return (
            <div
              key={i}
              style={{
                display: 'flex', alignItems: 'center', gap: 16, fontFamily: FONT, fontSize: 42, fontWeight: 600, letterSpacing: '-0.02em',
                color: c.colors.text, opacity: inP * (1 - 0.45 * older), translate: `0px ${((1 - inP) * 20).toFixed(1)}px`,
                filter: inP > 0.995 ? undefined : `blur(${((1 - inP) * 10).toFixed(1)}px)`,
              }}
            >
              <span style={{ width: 12, height: 12, borderRadius: 6, background: `linear-gradient(90deg, ${L.accent}, ${R.accent})` }} />
              {it.label}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
