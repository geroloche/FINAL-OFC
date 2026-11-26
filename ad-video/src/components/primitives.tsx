import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/fonts';
import { EASE, alpha, ramp } from '../lib/ease';
import type { AdConfig } from '../config/schema';

/** Inter variable (SIL OFL 1.1), vendored in /public/fonts so renders work offline. */
export const INTER = 'Inter Variable';
loadFont({ family: INTER, url: staticFile('fonts/inter-latin-wght-normal.woff2'), weight: '100 900', format: 'woff2' });
loadFont({
  family: INTER, url: staticFile('fonts/inter-latin-ext-wght-normal.woff2'), weight: '100 900', format: 'woff2',
  unicodeRange: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF',
});

/** Resolves a /public path, or passes through absolute URLs. */
export const asset = (p: string) => (/^(https?:|data:)/.test(p) ? p : staticFile(p));

// ───────────────────────── Text ─────────────────────────

type BlurWordsProps = {
  text: string;
  start: number;
  /** Frames between words (shotcraft blur-slide: 3–4f sweet spot). */
  gap?: number;
  dur?: number;
  dy?: number;
  blur?: number;
  style?: React.CSSProperties;
  align?: 'center' | 'left';
  /** Optional exit: frame at which the line blurs back out. */
  out?: number;
  outDur?: number;
};

/**
 * shotcraft `blur-slide`: opacity, translateY and blur share ONE eased
 * progress per word, so words surface out of focus instead of sliding in.
 */
export const BlurWords: React.FC<BlurWordsProps> = ({
  text, start, gap = 4, dur = 22, dy = 40, blur = 14, style, align = 'center', out, outDur = 12,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');
  const exit = out === undefined ? 0 : ramp(frame, out, outDur, EASE.exit);
  return (
    <div
      style={{
        display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start',
        columnGap: '0.26em', ...style,
        opacity: 1 - exit,
        filter: exit > 0.001 ? `blur(${(exit * 10).toFixed(2)}px)` : undefined,
      }}
    >
      {words.map((w, i) => {
        const p = ramp(frame, start + i * gap, dur, EASE.out);
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: p,
              transform: `translateY(${((1 - p) * dy).toFixed(2)}px)`,
              filter: p >= 0.999 ? undefined : `blur(${((1 - p) * blur).toFixed(2)}px)`,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

// ───────────────────────── Atmosphere ─────────────────────────

/** Deterministic film grain (SVG turbulence re-seeded every frame). */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.06 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'overlay', opacity }}>
      <svg width="100%" height="100%">
        <filter id={`g${frame}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 97} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#g${frame})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.85 }) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse 75% 60% at 50% 46%, rgba(0,0,0,0) 40%, rgba(0,0,0,${strength}) 100%)`,
    }}
  />
);

/** Soft studio light behind the product. x/y are 0..1 of the frame. */
export const StageLight: React.FC<{
  c: AdConfig; x: number; y: number; intensity: number; size?: number; tint?: string;
}> = ({ c, x, y, intensity, size = 62, tint }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse ${size}% ${size * 0.62}% at ${x * 100}% ${y * 100}%, ${alpha(
        tint ?? c.colors.light, 0.2 * intensity,
      )} 0%, ${alpha(tint ?? c.colors.light, 0.07 * intensity)} 38%, rgba(0,0,0,0) 72%)`,
    }}
  />
);

/** Reels safe-zone overlay for layout checks. */
export const SafeZones: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: 'none' }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 250, background: 'rgba(255,0,0,0.25)' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 400, background: 'rgba(255,0,0,0.25)' }} />
    <div style={{ position: 'absolute', right: 0, top: 250, bottom: 400, width: 150, background: 'rgba(255,160,0,0.2)' }} />
    <div style={{ position: 'absolute', left: 72, right: 150, top: 250, bottom: 400, outline: '2px dashed rgba(0,255,120,0.7)' }} />
  </AbsoluteFill>
);

// ───────────────────────── Product ─────────────────────────

/**
 * Front view in three layers: under (body + black panel) → live screen → over (island).
 * `height` drives the size; width follows the image aspect.
 */
export const FrontDevice: React.FC<{
  c: AdConfig; height: number; screen?: React.ReactNode; style?: React.CSSProperties;
}> = ({ c, height, screen, style }) => {
  const w = height * c.visual.aspect;
  const s = c.visual.front.screen;
  return (
    <div style={{ position: 'relative', width: w, height, ...style }}>
      <Img src={asset(c.visual.front.under)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      {s && screen ? (
        <div
          style={{
            position: 'absolute', left: s.x * w, top: s.y * height, width: s.w * w, height: s.h * height,
            borderRadius: s.radius * w, overflow: 'hidden', background: '#000',
          }}
        >
          {screen}
        </div>
      ) : null}
      {c.visual.front.over ? (
        <Img src={asset(c.visual.front.over)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      ) : null}
    </div>
  );
};

/** Screen content: deep black with a slow titanium aurora; optional children on top. */
export const ScreenGlow: React.FC<{ c: AdConfig; t: number; intensity?: number; children?: React.ReactNode }> = ({
  c, t, intensity = 1, children,
}) => (
  <AbsoluteFill style={{ background: '#030304' }}>
    <AbsoluteFill
      style={{
        opacity: intensity,
        background: [
          `radial-gradient(ellipse 90% 45% at ${50 + 22 * Math.sin(t * 0.9)}% ${18 + 6 * Math.cos(t)}%, ${alpha(c.colors.metalMid, 0.55)} 0%, rgba(0,0,0,0) 70%)`,
          `radial-gradient(ellipse 80% 40% at ${46 - 20 * Math.sin(t * 0.7)}% ${86 - 5 * Math.sin(t)}%, ${alpha(c.colors.metalDark, 0.7)} 0%, rgba(0,0,0,0) 70%)`,
          `linear-gradient(180deg, #0b0c0e 0%, #030304 55%, #08090b 100%)`,
        ].join(','),
      }}
    />
    {children}
  </AbsoluteFill>
);

/**
 * 2.5D device slab: front face, back face and a metal edge made of stacked
 * rounded layers (shotcraft sheen-sweep "metal thick edge" technique), so a real
 * Y-rotation shows thickness instead of a paper card.
 */
export const DeviceSlab: React.FC<{
  c: AdConfig;
  height: number;
  rotY: number; // degrees
  rotX?: number;
  /** -1..1, where the key light sits horizontally (drives edge + face shading). */
  lightX?: number;
  screen?: React.ReactNode;
}> = ({ c, height, rotY, rotX = 0, lightX = -0.4, screen }) => {
  const w = height * c.visual.aspect;
  const depth = w * c.visual.thickness;
  const layers = 22;
  const r = c.visual.cornerRadius * w;
  const rad = (rotY * Math.PI) / 180;
  // Edge brightness: edges catch light when they turn toward the key light.
  const edgeLit = Math.max(0, Math.sin(rad) * -lightX) * 0.9 + 0.25;
  const rearW = c.visual.rear ? height * c.visual.aspect * 0.976 : w;
  const showBack = Math.cos(rad) > 0; // rotY 0 → rear faces camera
  // Shading on the visible face: brighter when its normal points at the key light.
  const normal = showBack ? rad : rad + Math.PI;
  const faceLight = 0.62 + 0.38 * Math.max(0, Math.cos(normal + lightX * 0.9));
  // Directional falloff across the visible face (light side → shadow side).
  const fall = Math.max(-1, Math.min(1, lightX - Math.sin(normal) * 0.8));
  const specPos = 50 + 55 * (lightX - Math.sin(normal));
  const specular = `linear-gradient(100deg, rgba(255,255,255,0) ${specPos - 30}%, rgba(255,255,255,0.16) ${specPos}%, rgba(255,255,255,0) ${specPos + 30}%)`;
  const falloff = `${specular}, linear-gradient(90deg, rgba(0,0,0,${(0.42 * Math.max(0, fall)).toFixed(3)}) 0%, rgba(0,0,0,0) 55%, rgba(0,0,0,${(0.42 * Math.max(0, -fall)).toFixed(3)}) 100%)`;
  return (
    <div style={{ width: w, height, position: 'relative', transformStyle: 'preserve-3d', transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)` }}>
      {Array.from({ length: layers }, (_, i) => {
        const z = -depth / 2 + (depth * (i + 0.5)) / layers;
        const k = 1 - Math.abs(i / (layers - 1) - 0.5) * 0.35; // rounded rails: centre brighter
        const L = Math.round(Math.min(255, (70 + 150 * edgeLit) * k));
        return (
          <div
            key={i}
            style={{
              position: 'absolute', left: (w - rearW * 0.985) / 2, top: height * 0.004, width: rearW * 0.985, height: height * 0.992,
              borderRadius: r, transform: `translateZ(${z.toFixed(2)}px)`,
              background: `linear-gradient(90deg, rgb(${L - 40},${L - 38},${L - 34}) 0%, rgb(${L},${L + 2},${L + 6}) 50%, rgb(${L - 40},${L - 38},${L - 34}) 100%)`,
            }}
          />
        );
      })}
      {/* back face (rear photo) */}
      <div
        style={{
          position: 'absolute', inset: 0, transform: `translateZ(${depth / 2 + 0.5}px)`,
          backfaceVisibility: 'hidden', display: 'flex', justifyContent: 'center',
          visibility: showBack ? 'visible' : 'hidden',
        }}
      >
        <div style={{ position: 'relative', height: '100%', width: rearW }}>
          <Img
            src={asset(c.visual.rear || c.visual.front.under)}
            style={{ height: '100%', width: '100%', filter: `brightness(${(faceLight * 0.86).toFixed(3)}) contrast(1.08)` }}
          />
          <div
            style={{
              position: 'absolute', inset: 0, background: falloff,
              WebkitMaskImage: `url(${asset(c.visual.rear || c.visual.front.under)})`, maskImage: `url(${asset(c.visual.rear || c.visual.front.under)})`,
              WebkitMaskSize: '100% 100%', maskSize: '100% 100%',
            }}
          />
        </div>
      </div>
      {/* front face */}
      <div
        style={{
          position: 'absolute', inset: 0, transform: `translateZ(${-depth / 2 - 0.5}px) rotateY(180deg)`,
          backfaceVisibility: 'hidden', visibility: showBack ? 'hidden' : 'visible',
          filter: `brightness(${faceLight.toFixed(3)})`,
        }}
      >
        <FrontDevice c={c} height={height} screen={screen} />
      </div>
    </div>
  );
};

/** Store mark: logo image if configured, otherwise a spaced wordmark. */
export const StoreMark: React.FC<{ c: AdConfig; size: number; color?: string }> = ({ c, size, color }) =>
  c.brand.logo ? (
    <Img src={asset(c.brand.logo)} style={{ height: size * 1.6, objectFit: 'contain' }} />
  ) : (
    <div
      style={{
        fontFamily: INTER, fontWeight: 600, fontSize: size, letterSpacing: '0.34em', marginRight: '-0.34em',
        color: color ?? c.colors.text, whiteSpace: 'nowrap',
      }}
    >
      {c.brand.storeName}
    </div>
  );
