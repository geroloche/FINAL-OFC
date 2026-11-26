import React from 'react';
import type { TransitionPresentation, TransitionPresentationComponentProps } from '@remotion/transitions';
import { AbsoluteFill, interpolate } from 'remotion';

/**
 * Custom seams (shotcraft `shot-transitions`: no bare cuts, one technique per seam).
 */

type PushProps = { strength: number };

/** Depth "push-through": the outgoing shot flies past the lens, the incoming one lands from slightly behind. */
const PushThrough: React.FC<TransitionPresentationComponentProps<PushProps>> = ({
  children, presentationDirection, presentationProgress: p, passedProps,
}) => {
  const s = passedProps.strength;
  if (presentationDirection === 'exiting') {
    return React.createElement(AbsoluteFill, {
      style: {
        scale: String(1 + 0.35 * s * p),
        opacity: interpolate(p, [0, 0.35, 1], [1, 0.25, 0]),
        filter: `blur(${(14 * s * p).toFixed(2)}px)`,
      },
    }, children);
  }
  return React.createElement(AbsoluteFill, {
    style: {
      scale: String(1 + 0.12 * s * (1 - p)),
      opacity: interpolate(p, [0, 0.45, 1], [0, 0.85, 1]),
      filter: p < 0.999 ? `blur(${(10 * s * (1 - p)).toFixed(2)}px)` : undefined,
    },
  }, children);
};

export const pushThrough = (strength = 1): TransitionPresentation<PushProps> => ({
  component: PushThrough,
  props: { strength },
});

type SweepProps = { colorA: string; colorB: string };

/** A soft vertical band of light travels across the frame and reveals the next shot behind it. */
const LightSweep: React.FC<TransitionPresentationComponentProps<SweepProps>> = ({
  children, presentationDirection, presentationProgress: p, passedProps,
}) => {
  const x = interpolate(p, [0, 1], [-25, 125]);
  if (presentationDirection === 'exiting') {
    const m = `linear-gradient(100deg, rgba(0,0,0,0) ${x - 8}%, #000 ${x + 8}%)`;
    return React.createElement(AbsoluteFill, { style: { WebkitMaskImage: m, maskImage: m } }, children);
  }
  const m = `linear-gradient(100deg, #000 ${x - 8}%, rgba(0,0,0,0) ${x + 8}%)`;
  const band = `linear-gradient(100deg, rgba(0,0,0,0) ${x - 9}%, ${passedProps.colorA} ${x - 1.5}%, rgba(255,255,255,0.55) ${x}%, ${passedProps.colorB} ${x + 1.5}%, rgba(0,0,0,0) ${x + 9}%)`;
  return React.createElement(
    AbsoluteFill,
    null,
    React.createElement(AbsoluteFill, { style: { WebkitMaskImage: m, maskImage: m } }, children),
    React.createElement(AbsoluteFill, {
      style: { background: band, mixBlendMode: 'screen', opacity: Math.sin(Math.PI * p) * 0.55, pointerEvents: 'none' },
    }),
  );
};

export const lightSweep = (colorA: string, colorB: string): TransitionPresentation<SweepProps> => ({
  component: LightSweep,
  props: { colorA, colorB },
});

/** Focus pull: outgoing defocuses, incoming comes into focus (used where positions don't match). */
const FocusPull: React.FC<TransitionPresentationComponentProps<Record<string, never>>> = ({
  children, presentationDirection, presentationProgress: p,
}) => {
  const out = presentationDirection === 'exiting';
  const blur = out ? 16 * p : 16 * (1 - p);
  return React.createElement(AbsoluteFill, {
    style: { opacity: out ? 1 - p : p, filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined },
  }, children);
};

export const focusPull = (): TransitionPresentation<Record<string, never>> => ({ component: FocusPull, props: {} });
