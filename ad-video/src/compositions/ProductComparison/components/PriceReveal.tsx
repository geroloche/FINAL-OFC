import React from 'react';
import { useCurrentFrame } from 'remotion';
import type { ProductConfig } from '../schema';
import { EASE, mix, ramp } from '../utils/animations';
import { FONT } from '../utils/fonts';
import { AnimatedText } from './AnimatedText';

/**
 * Name + price under a product. Price is metallic, tinted by the product accent,
 * with ONE sheen (band and metal share the same background-clip:text layer, so
 * the light can never leak outside the glyphs). Empty amount → fallback label.
 */
export const PriceReveal: React.FC<{ p: ProductConfig; start: number; sheenAt: number; width: number; textColor: string; muted: string }> = ({
  p, start, sheenAt, width, textColor, muted,
}) => {
  const frame = useCurrentFrame();
  const v = ramp(frame, start + 8, 22, EASE.out);
  const s = ramp(frame, sheenAt, 26, EASE.swift);
  const sx = mix(-30, 130, s);
  const metal = `linear-gradient(180deg, #ffffff 0%, #f3f1f5 35%, ${p.accent} 100%)`;
  const band = `linear-gradient(105deg, rgba(255,255,255,0) ${sx - 12}%, rgba(255,255,255,1) ${sx}%, rgba(255,255,255,0) ${sx + 12}%)`;
  const hasAmount = p.price.amount.trim().length > 0;
  return (
    <div style={{ width, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <AnimatedText text={p.name} start={start} style={{ fontSize: 42, fontWeight: 600, letterSpacing: '-0.02em', color: textColor }} />
      <div
        style={{
          display: 'flex', alignItems: 'baseline', gap: 12, opacity: v, translate: `0px ${mix(24, 0, v)}px`,
          filter: v < 0.995 ? `blur(${((1 - v) * 12).toFixed(2)}px)` : undefined,
        }}
      >
        {hasAmount ? (
          <>
            <span style={{ fontFamily: FONT, fontSize: 40, fontWeight: 600, color: muted }}>{p.price.currency}</span>
            <span
              style={{
                fontFamily: FONT, fontSize: 96, fontWeight: 700, letterSpacing: '-0.045em', lineHeight: 1,
                backgroundImage: s > 0 && s < 1 ? `${band}, ${metal}` : metal, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
              }}
            >
              {p.price.amount}
            </span>
          </>
        ) : (
          <span
            style={{
              fontFamily: FONT, fontSize: 46, fontWeight: 650, letterSpacing: '-0.02em', lineHeight: 2.08,
              backgroundImage: metal, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
            }}
          >
            {p.price.fallbackLabel}
          </span>
        )}
      </div>
    </div>
  );
};
