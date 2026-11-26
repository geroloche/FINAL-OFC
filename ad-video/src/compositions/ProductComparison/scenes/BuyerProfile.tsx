import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ProductHero } from '../components/ProductModel';
import { StudioLighting } from '../components/StudioLighting';
import { AnimatedText, Eyebrow } from '../components/AnimatedText';
import { EASE, alpha, mix, ramp } from '../utils/animations';
import { FONT } from '../utils/fonts';
import { LAYOUT, type SceneProps } from '../utils/timing';

/** Pose shared with the start of FinalCTA (seamless dissolve). */
export const BUYER_POSE = { H: 700, CY: 720, ROT: 26 };

/**
 * 6 · Choose by style. Backs in 3/4 (their best angle: colour + camera module),
 * one headline per product and three uses, read left → right on consecutive beats.
 */
export const BuyerProfile: React.FC<SceneProps> = ({ c, t }) => {
  const f = useCurrentFrame();
  const { left: L, right: R } = c;
  const settleP = ramp(f, 0, 40, EASE.out);
  const H = BUYER_POSE.H;
  const W = H * L.assets.frontAspect;
  const cy = mix(BUYER_POSE.CY + 90, BUYER_POSE.CY, settleP);
  const drift = ramp(f, 40, t.seq - 40, EASE.luxe);

  const device = (side: 'left' | 'right') => {
    const p = side === 'left' ? L : R;
    const sign = side === 'left' ? 1 : -1;
    const cx = side === 'left' ? LAYOUT.XL : LAYOUT.XR;
    const rot = sign * (180 + mix(70, BUYER_POSE.ROT, settleP) - 4 * drift);
    return (
      <div style={{ position: 'absolute', left: cx - W / 2, top: cy - H / 2 + (side === 'left' ? 0 : 6) * (1 - settleP), width: W, height: H, perspective: 2200, opacity: ramp(f, 0, 10) }}>
        <ProductHero p={p} height={H} rotY={rot} rotX={3} lightX={-sign * 0.7} />
      </div>
    );
  };

  const column = (p: typeof L, cx: number, b: number) => (
    <div style={{ position: 'absolute', left: cx - LAYOUT.COL / 2, width: LAYOUT.COL, top: 1110, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <AnimatedText text={p.buyer.headline} start={Math.round(t.beat(b))} style={{ fontSize: 44, fontWeight: 650, letterSpacing: '-0.025em', lineHeight: 1.1, color: p.accent }} />
      <div style={{ height: 8 }} />
      <AnimatedText text={c.copy.idealFor} start={Math.round(t.beat(b + 1))} style={{ fontSize: 28, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: c.colors.muted }} />
      {p.buyer.uses.map((u, i) => (
        <AnimatedText key={i} text={u} start={Math.round(t.beat(b + 1.5 + i * 0.6))} dur={16} style={{ fontSize: 34, fontWeight: 500, letterSpacing: '-0.015em', color: c.colors.text, lineHeight: 1.15 }} />
      ))}
    </div>
  );

  return (
    <AbsoluteFill style={{ background: c.colors.background }}>
      <StudioLighting left={L} right={R} leftLight={1} rightLight={1} y={0.37} top={0.5} />
      {device('left')}
      {device('right')}
      {/* hairline between the two columns */}
      <div style={{ position: 'absolute', left: (LAYOUT.XL + LAYOUT.XR) / 2, top: 1120, width: 1, height: 300 * ramp(f, Math.round(t.beat(42)), 24, EASE.smooth), background: `linear-gradient(180deg, ${alpha(L.accent, 0.5)}, ${alpha(R.accent, 0.5)})` }} />
      <div style={{ position: 'absolute', top: 292, left: 0, right: 0 }}>
        <Eyebrow text={c.copy.buyerEyebrow} start={t.enter} color={c.colors.muted} style={{ fontSize: 28 }} />
      </div>
      {column(L, LAYOUT.XL, 41.5)}
      {column(R, LAYOUT.XR, 43)}
    </AbsoluteFill>
  );
};
