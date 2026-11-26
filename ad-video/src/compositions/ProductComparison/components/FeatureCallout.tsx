import React from 'react';
import { useCurrentFrame } from 'remotion';
import { EASE, alpha, ramp } from '../utils/animations';
import { FONT } from '../utils/fonts';

/**
 * Callout anchored to a point of the product: ring pulses on the anchor, a
 * hairline draws to the label, then the label surfaces (blur-slide).
 */
export const FeatureCallout: React.FC<{
  anchor: { x: number; y: number }; label: { x: number; y: number }; text: string; start: number;
  color: string; textColor: string; size?: number; align?: 'left' | 'right'; ring?: number; maxWidth?: number;
}> = ({ anchor, label, text, start, color, textColor, size = 38, align = 'left', ring = 26, maxWidth = 380 }) => {
  const frame = useCurrentFrame();
  const r = ramp(frame, start, 14, EASE.out);
  const line = ramp(frame, start + 4, 14, EASE.smooth);
  const t = ramp(frame, start + 12, 18, EASE.out);
  const elbowX = label.x + (align === 'left' ? -18 : 18);
  const L1 = Math.hypot(elbowX - anchor.x, label.y - anchor.y);
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }} width="100%" height="100%">
        <circle cx={anchor.x} cy={anchor.y} r={ring * (0.6 + 0.4 * r)} fill="none" stroke={color} strokeWidth={2} opacity={0.9 * r} />
        <circle cx={anchor.x} cy={anchor.y} r={4} fill={color} opacity={r} />
        <line
          x1={anchor.x} y1={anchor.y} x2={anchor.x + (elbowX - anchor.x) * line} y2={anchor.y + (label.y - anchor.y) * line}
          stroke={alpha(color, 0.8)} strokeWidth={2} strokeDasharray={`${L1}`} strokeDashoffset={0}
        />
      </svg>
      <div
        style={{
          position: 'absolute', top: label.y, left: align === 'left' ? label.x : undefined, right: align === 'right' ? 1080 - label.x : undefined,
          translate: `0px ${(-0.5 * size * 1.15 + (1 - t) * 18).toFixed(2)}px`, maxWidth,
          fontFamily: FONT, fontSize: size, fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.02em', color: textColor,
          opacity: t, filter: t > 0.995 ? undefined : `blur(${((1 - t) * 10).toFixed(2)}px)`, textAlign: align,
        }}
      >
        {text}
      </div>
    </>
  );
};
