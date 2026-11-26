import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CinematicCamera } from '../components/CinematicCamera';
import { ProductHero } from '../components/ProductModel';
import { ScreenGlow } from '../components/ProductImage';
import { StudioLighting } from '../components/StudioLighting';
import { AnimatedText, Eyebrow } from '../components/AnimatedText';
import { EASE, mix, ramp } from '../utils/animations';
import { LAYOUT, type SceneProps } from '../utils/timing';
import { TWO_UP } from './Intro';

/**
 * 3 · Design. Synchronised, mirrored turn from front to back through the edge
 * (real rail thickness), then a slow orbit while ONE metallic light sweep
 * crosses both backs (left first). Material lines under each device. The scene
 * ends pushing into the camera modules → match cut into Cameras.
 */
export const DESIGN_SWEEP_AT = 44;

export const Design: React.FC<SceneProps> = ({ c, t }) => {
  const f = useCurrentFrame();
  const { left: L, right: R } = c;
  const spinAt = (fr: number) => ramp(fr, 2, 30, EASE.smooth);
  const spin = spinAt(f);
  // directional blur proportional to angular speed: hides the front→back face swap at the edge
  const spinBlur = Math.min(7, Math.abs(spinAt(f) - spinAt(f - 1)) * 180 * 0.22);
  const orbit = ramp(f, 30, t.seq - 30, EASE.luxe);
  const grow = ramp(f, 0, t.seq, EASE.smooth);
  const H = mix(TWO_UP.H, 820, grow);
  const W = H * L.assets.frontAspect;
  const cy = mix(TWO_UP.CY, 830, grow);
  const pushIn = ramp(f, t.seq - 24, 24, EASE.smooth);
  const lightX = mix(-0.8, 0.8, ramp(f, 10, t.seq - 10, EASE.smooth));

  const device = (side: 'left' | 'right') => {
    const p = side === 'left' ? L : R;
    const sign = side === 'left' ? 1 : -1;
    const cx = side === 'left' ? LAYOUT.XL : LAYOUT.XR;
    const sweep = ramp(f, DESIGN_SWEEP_AT + (side === 'left' ? 0 : 8), 30, EASE.swift);
    const rot = sign * (180 * spin + 16 * orbit);
    return (
      <div style={{ position: 'absolute', left: cx - W / 2, top: cy - H / 2, width: W, height: H, perspective: 2200, filter: spinBlur > 0.3 ? `blur(${spinBlur.toFixed(2)}px)` : undefined }}>
        <ProductHero p={p} height={H} rotY={rot} rotX={mix(0, 4, orbit)} lightX={sign * -0.6 + lightX * 0.4} sweep={sweep} screen={<ScreenGlow p={p} t={f / 30} intensity={0.85} />} />
      </div>
    );
  };

  const lines = (p: typeof L, col: { left: number; width: number }, d: number) => (
    <div style={{ position: 'absolute', left: col.left, width: col.width, top: 1290, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {p.design.map((line, i) => (
        <AnimatedText
          key={i} text={line} start={Math.round(t.beat(16 + i * 0.75)) + d} dur={18}
          style={{ fontSize: i === 0 ? 42 : 38, fontWeight: i === 0 ? 650 : 500, letterSpacing: '-0.02em', color: i === 0 ? p.accent : c.colors.text, lineHeight: 1.12 }}
        />
      ))}
    </div>
  );

  return (
    <AbsoluteFill style={{ background: c.colors.background }}>
      <StudioLighting left={L} right={R} leftLight={1} rightLight={1} y={0.45} top={0.6 * orbit} />
      <CinematicCamera zoom={mix(1, 1.9, pushIn)} origin="50% 30%" blur={pushIn * 4}>
        {device('left')}
        {device('right')}
      </CinematicCamera>
      <div style={{ position: 'absolute', top: 292, left: 0, right: 0, opacity: 1 - pushIn }}>
        <Eyebrow text={c.copy.designEyebrow} start={t.enter + 4} color={c.colors.muted} />
      </div>
      <AbsoluteFill style={{ opacity: 1 - pushIn }}>
        {lines(L, LAYOUT.COLS.left, 0)}
        {lines(R, LAYOUT.COLS.right, 6)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
