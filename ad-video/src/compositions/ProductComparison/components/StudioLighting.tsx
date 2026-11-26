import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { ProductConfig } from '../schema';
import { alpha } from '../utils/animations';
import { bodyPath } from './ProductImage';

/**
 * Black studio: two coloured key lights (one per product), an optional top
 * spot, a glossy floor line and grain/vignette. All intensities are inputs, so
 * scenes animate light instead of moving coloured shapes around.
 */
export const StudioLighting: React.FC<{
  left: ProductConfig; right: ProductConfig;
  leftLight: number; rightLight: number; top?: number; floorY?: number; floor?: number;
  leftX?: number; rightX?: number; y?: number; spread?: number;
}> = ({ left, right, leftLight, rightLight, top = 0, floorY = 1500, floor = 0, leftX = 0.22, rightX = 0.78, y = 0.42, spread = 56 }) => (
  <AbsoluteFill style={{ background: '#000' }}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse ${spread}% ${spread * 0.55}% at ${leftX * 100}% ${y * 100}%, ${alpha(left.glow, 0.32 * leftLight)} 0%, ${alpha(left.glow, 0.1 * leftLight)} 42%, rgba(0,0,0,0) 72%)`,
      }}
    />
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse ${spread}% ${spread * 0.55}% at ${rightX * 100}% ${y * 100}%, ${alpha(right.glow, 0.32 * rightLight)} 0%, ${alpha(right.glow, 0.1 * rightLight)} 42%, rgba(0,0,0,0) 72%)`,
      }}
    />
    {top > 0 ? (
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 60% 34% at 50% 18%, rgba(235,238,245,${0.13 * top}) 0%, rgba(235,238,245,${0.04 * top}) 45%, rgba(0,0,0,0) 75%)`,
        }}
      />
    ) : null}
    {floor > 0 ? (
      <div
        style={{
          position: 'absolute', left: 0, right: 0, top: floorY, height: 2,
          background: `linear-gradient(90deg, rgba(0,0,0,0), ${alpha(left.accent, 0.25 * floor)} 30%, rgba(255,255,255,${0.18 * floor}) 50%, ${alpha(right.accent, 0.25 * floor)} 70%, rgba(0,0,0,0))`,
          filter: 'blur(1px)',
        }}
      />
    ) : null}
  </AbsoluteFill>
);

export const FilmFinish: React.FC<{ grain?: number; vignette?: number }> = ({ grain = 0.05, vignette = 0.6 }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <AbsoluteFill
        style={{ pointerEvents: 'none', background: `radial-gradient(ellipse 80% 62% at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,${vignette}) 100%)` }}
      />
      <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'overlay', opacity: grain }}>
        <svg width="100%" height="100%">
          <filter id={`grain-${frame}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 97} stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#grain-${frame})`} />
        </svg>
      </AbsoluteFill>
    </>
  );
};

/**
 * Rim light that travels the product outline once (shotcraft light-play: light
 * draws the silhouette; a faint lit rim stays behind). `head` 0→1 = one lap.
 */
export const RimTrace: React.FC<{ p: ProductConfig; width: number; height: number; head: number; fade: number; side: 'left' | 'right'; id: string }> = ({
  p, width, height, head, fade, side, id,
}) => {
  const d = bodyPath(p, width, height, side);
  const comet = (len: number, sw: number, op: number, key: string) => (
    <path
      key={key} d={d} pathLength={1} fill="none" stroke={p.accent} strokeWidth={sw} strokeLinecap="round"
      strokeDasharray={`${len} ${1 - len}`} strokeDashoffset={-(head - len)} opacity={op * fade}
    />
  );
  return (
    <svg width={width + 80} height={height + 80} viewBox={`-40 -40 ${width + 80} ${height + 80}`} style={{ position: 'absolute', left: -40, top: -40, overflow: 'visible', pointerEvents: 'none' }}>
      <defs>
        <filter id={`glow-${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <path d={d} pathLength={1} fill="none" stroke={p.accent} strokeWidth={2.2} strokeDasharray={`${head} ${1.0001 - head}`} opacity={0.55} />
      {head > 0 && head < 1.02 ? (
        <>
          <g filter={`url(#glow-${id})`}>
            {comet(0.18, 18, 0.45, 'g1')}
            {comet(0.06, 26, 0.6, 'g2')}
          </g>
          {comet(0.12, 3.5, 0.45, 'c1')}
          {comet(0.04, 4.5, 0.85, 'c2')}
          {comet(0.012, 5.5, 1, 'c3')}
        </>
      ) : null}
    </svg>
  );
};
