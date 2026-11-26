import React from 'react';
import { AbsoluteFill, Img } from 'remotion';
import type { ProductConfig } from '../schema';
import { alpha } from '../utils/animations';
import { asset } from '../utils/fonts';

/**
 * 2.5D product rendering from flat assets (no 3D model needed):
 *  - FrontView: layered front (body → live screen → island) so the screen can carry content.
 *  - BackView: rear photo/render, with an optional light band clipped to its own silhouette.
 *  - DeviceSlab: both faces + a stacked metal rail (real depth ratio) for true Y rotations.
 */

export const ScreenGlow: React.FC<{ p: ProductConfig; t: number; intensity?: number; children?: React.ReactNode }> = ({
  p, t, intensity = 1, children,
}) => (
  <AbsoluteFill style={{ background: '#020203' }}>
    <AbsoluteFill
      style={{
        opacity: intensity,
        background: [
          `radial-gradient(ellipse 95% 42% at ${50 + 20 * Math.sin(t * 0.8)}% ${16 + 5 * Math.cos(t * 0.9)}%, ${alpha(p.glow, 0.55)} 0%, rgba(0,0,0,0) 70%)`,
          `radial-gradient(ellipse 85% 40% at ${48 - 18 * Math.sin(t * 0.6)}% ${88 - 4 * Math.sin(t)}%, ${alpha(p.accent, 0.28)} 0%, rgba(0,0,0,0) 72%)`,
          'linear-gradient(180deg, #08080a 0%, #020203 50%, #060608 100%)',
        ].join(','),
      }}
    />
    {children}
  </AbsoluteFill>
);

export const FrontView: React.FC<{ p: ProductConfig; height: number; screen?: React.ReactNode; style?: React.CSSProperties }> = ({
  p, height, screen, style,
}) => {
  const w = height * p.assets.frontAspect;
  const s = p.assets.screen;
  return (
    <div style={{ position: 'relative', width: w, height, ...style }}>
      <Img src={asset(p.assets.frontUnder)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      {s && screen ? (
        <div
          style={{
            position: 'absolute', left: s.x * w, top: s.y * height, width: s.w * w, height: s.h * height,
            borderRadius: s.r * w, overflow: 'hidden',
          }}
        >
          {screen}
          {/* cover glass: a faint fixed reflection so the front reads as glass, not line art */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(128deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 26%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 72%, rgba(255,255,255,0.04) 100%)' }} />
        </div>
      ) : null}
      {p.assets.frontOver ? (
        <Img src={asset(p.assets.frontOver)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      ) : null}
    </div>
  );
};

/** `sweep` in [0,1] moves a soft light band across the back; outside (0,1) no band is mounted. */
export const BackView: React.FC<{ p: ProductConfig; height: number; sweep?: number; light?: number; style?: React.CSSProperties }> = ({
  p, height, sweep = -1, light = 1, style,
}) => {
  const w = height * p.assets.backAspect;
  const mask = `url(${asset(p.assets.back)})`;
  const x = -40 + 180 * sweep;
  return (
    <div style={{ position: 'relative', width: w, height, ...style }}>
      <Img src={asset(p.assets.back)} style={{ width: '100%', height: '100%', filter: `brightness(${light.toFixed(3)})` }} />
      {sweep > 0 && sweep < 1 ? (
        <div
          style={{
            position: 'absolute', inset: 0, mixBlendMode: 'screen',
            WebkitMaskImage: mask, maskImage: mask, WebkitMaskSize: '100% 100%', maskSize: '100% 100%',
            background: `linear-gradient(112deg, rgba(255,255,255,0) ${x - 22}%, rgba(255,255,255,0.10) ${x - 8}%, rgba(255,255,255,0.42) ${x}%, rgba(255,255,255,0.10) ${x + 8}%, rgba(255,255,255,0) ${x + 22}%)`,
          }}
        />
      ) : null}
    </div>
  );
};

/**
 * rotY = 0 shows the FRONT, rotY = 180 the BACK. `lightX` (-1..1) is the key light position:
 * the visible face and the rail are shaded from it, so the light reads as coming from one place.
 */
export const DeviceSlab: React.FC<{
  p: ProductConfig; height: number; rotY: number; rotX?: number; lightX?: number; screen?: React.ReactNode; sweep?: number;
  /** Drawn inside the front face (moves with it), e.g. a rim light. */
  frontOverlay?: React.ReactNode;
  /** Extra brightness multiplier for the whole device (emerging from darkness). */
  exposure?: number;
}> = ({ p, height, rotY, rotX = 0, lightX = -0.4, screen, sweep, frontOverlay, exposure = 1 }) => {
  const w = height * p.assets.frontAspect;
  const depth = w * p.thickness;
  const layers = 20;
  const r = p.assets.body.r * w;
  const rad = (rotY * Math.PI) / 180;
  const frontVisible = Math.cos(rad) >= 0;
  const normal = frontVisible ? rad : rad + Math.PI;
  const faceLight = (0.68 + 0.32 * Math.max(0, Math.cos(normal + lightX * 0.9))) * exposure;
  const railLit = 0.35 + 0.65 * Math.abs(Math.sin(rad)) * (0.6 + 0.4 * Math.max(0, -Math.sin(rad) * lightX + 0.5));
  const n = parseInt(p.frame.slice(1), 16);
  const fr = (n >> 16) & 255, fg = (n >> 8) & 255, fb = n & 255;
  const shade = (k: number) => `rgb(${Math.round(fr * k)},${Math.round(fg * k)},${Math.round(fb * k)})`;
  const fall = Math.max(-1, Math.min(1, lightX - Math.sin(normal) * 0.8));
  const falloff = `linear-gradient(90deg, rgba(0,0,0,${(0.38 * Math.max(0, fall)).toFixed(3)}) 0%, rgba(0,0,0,0) 55%, rgba(0,0,0,${(0.38 * Math.max(0, -fall)).toFixed(3)}) 100%)`;
  return (
    <div style={{ width: w, height, position: 'relative', transformStyle: 'preserve-3d', transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)` }}>
      {Array.from({ length: layers }, (_, i) => {
        const z = -depth / 2 + (depth * (i + 0.5)) / layers;
        const k = (0.55 + 0.55 * railLit) * (1 - Math.abs(i / (layers - 1) - 0.5) * 0.5) * exposure;
        return (
          <div
            key={i}
            style={{
              position: 'absolute', left: w * 0.006, top: height * 0.003, width: w * 0.988, height: height * 0.994,
              borderRadius: r, transform: `translateZ(${z.toFixed(2)}px)`,
              background: `linear-gradient(90deg, ${shade(k * 0.7)} 0%, ${shade(Math.min(1.25, k * 1.15))} 50%, ${shade(k * 0.7)} 100%)`,
            }}
          />
        );
      })}
      {/* front face (towards camera at rotY = 0) */}
      <div
        style={{
          position: 'absolute', inset: 0, transform: `translateZ(${depth / 2 + 0.5}px)`, backfaceVisibility: 'hidden',
          visibility: frontVisible ? 'visible' : 'hidden', filter: `brightness(${faceLight.toFixed(3)})`,
        }}
      >
        <FrontView p={p} height={height} screen={screen} />
        {frontOverlay}
      </div>
      {/* back face */}
      <div
        style={{
          position: 'absolute', inset: 0, transform: `translateZ(${-depth / 2 - 0.5}px) rotateY(180deg)`, backfaceVisibility: 'hidden',
          visibility: frontVisible ? 'hidden' : 'visible', display: 'flex', justifyContent: 'center',
        }}
      >
        <div style={{ position: 'relative' }}>
          <BackView p={p} height={height} sweep={sweep} light={faceLight * 0.95} />
          <div
            style={{
              position: 'absolute', inset: 0, background: falloff,
              WebkitMaskImage: `url(${asset(p.assets.back)})`, maskImage: `url(${asset(p.assets.back)})`,
              WebkitMaskSize: '100% 100%', maskSize: '100% 100%',
            }}
          />
        </div>
      </div>
    </div>
  );
};

/** Rounded-rect outline path of the product body in a `w×h` box, starting at `startSide`. */
export const bodyPath = (p: ProductConfig, w: number, h: number, start: 'left' | 'right') => {
  const b = p.assets.body;
  const x0 = b.x * w, y0 = b.y * h, bw = b.w * w, bh = b.h * h, r = b.r * w;
  const cy = y0 + bh / 2;
  if (start === 'left') {
    // left-middle → up → clockwise
    return [
      `M ${x0} ${cy}`, `V ${y0 + r}`, `A ${r} ${r} 0 0 1 ${x0 + r} ${y0}`, `H ${x0 + bw - r}`,
      `A ${r} ${r} 0 0 1 ${x0 + bw} ${y0 + r}`, `V ${y0 + bh - r}`, `A ${r} ${r} 0 0 1 ${x0 + bw - r} ${y0 + bh}`,
      `H ${x0 + r}`, `A ${r} ${r} 0 0 1 ${x0} ${y0 + bh - r}`, `V ${cy}`,
    ].join(' ');
  }
  // right-middle → up → counter-clockwise (mirror)
  return [
    `M ${x0 + bw} ${cy}`, `V ${y0 + r}`, `A ${r} ${r} 0 0 0 ${x0 + bw - r} ${y0}`, `H ${x0 + r}`,
    `A ${r} ${r} 0 0 0 ${x0} ${y0 + r}`, `V ${y0 + bh - r}`, `A ${r} ${r} 0 0 0 ${x0 + r} ${y0 + bh}`,
    `H ${x0 + bw - r}`, `A ${r} ${r} 0 0 0 ${x0 + bw} ${y0 + bh - r}`, `V ${cy}`,
  ].join(' ');
};
