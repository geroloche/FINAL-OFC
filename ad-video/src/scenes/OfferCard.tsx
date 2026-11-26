import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { AdConfig } from '../config/schema';
import { EASE, mix, ramp } from '../lib/ease';
import { BlurWords, INTER } from '../components/primitives';
import { WHATSAPP_PATH } from '../components/whatsappPath';

/** Frame (relative to scene 5) where the price lands — the hit SFX is pinned here. */
export const PRICE_LAND = 28;

/**
 * Scene 5 text block. Price is the hero: large, metallic, one single light
 * sheen across the digits (shotcraft light-play "sheen", clipped to glyphs).
 */
export const OfferCard: React.FC<{ c: AdConfig }> = ({ c }) => {
  const frame = useCurrentFrame();
  const p = ramp(frame, PRICE_LAND - 9, 24, EASE.out);
  const sheen = ramp(frame, 50, 28, EASE.swift);
  const sheenX = mix(-40, 140, sheen);
  const cta = ramp(frame, 44, 20, EASE.out);

  const metal = `linear-gradient(180deg, ${c.colors.metalLight} 0%, ${c.colors.metalLight} 30%, ${c.colors.metalMid} 62%, ${c.colors.metalDark} 100%)`;
  const band = `linear-gradient(105deg, rgba(255,255,255,0) ${sheenX - 14}%, rgba(255,255,255,0.95) ${sheenX}%, rgba(255,255,255,0) ${sheenX + 14}%)`;
  const name = [c.product.name, c.product.model].filter(Boolean).join(' ');

  return (
    <AbsoluteFill style={{ fontFamily: INTER, color: c.colors.text }}>
      <AbsoluteFill style={{ top: 1012, height: 100 }}>
        <BlurWords text={name} start={17} style={{ fontWeight: 600, fontSize: 74, letterSpacing: '-0.03em' }} />
      </AbsoluteFill>

      {/* price */}
      <div
        style={{
          position: 'absolute', left: 0, right: 0, top: 1092, display: 'flex', justifyContent: 'center', alignItems: 'baseline',
          gap: 22, opacity: p, transform: `translateY(${mix(34, 0, p)}px) scale(${mix(1.06, 1, p)})`,
          filter: p < 0.999 ? `blur(${((1 - p) * 16).toFixed(2)}px)` : undefined,
        }}
      >
        <span style={{ fontWeight: 500, fontSize: 54, letterSpacing: '0.02em', color: c.colors.textMuted }}>{c.product.currency}</span>
        <span style={{ position: 'relative', fontWeight: 700, fontSize: 184, lineHeight: 1, letterSpacing: '-0.045em' }}>
          {/* sheen band and metal share one background-clip:text layer → always clipped to the glyphs */}
          <span
            style={{
              backgroundImage: sheen > 0 && sheen < 1 ? `${band}, ${metal}` : metal,
              WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
            }}
          >
            {c.product.price}
          </span>
        </span>
      </div>
      {c.product.priceNote ? (
        <AbsoluteFill style={{ top: 1286, height: 50 }}>
          <BlurWords text={c.product.priceNote} start={34} gap={2} style={{ fontWeight: 500, fontSize: 32, color: c.colors.textMuted }} />
        </AbsoluteFill>
      ) : null}

      <AbsoluteFill style={{ top: c.product.priceNote ? 1330 : 1296, height: 60 }}>
        <BlurWords text={c.copy.availability} start={36} gap={3} style={{ fontWeight: 500, fontSize: 42, letterSpacing: '-0.01em', color: c.colors.textMuted }} />
      </AbsoluteFill>

      {/* CTA pill */}
      <div
        style={{
          position: 'absolute', left: 0, right: 0, top: c.product.priceNote ? 1398 : 1376, display: 'flex', justifyContent: 'center',
          opacity: cta, transform: `translateY(${mix(26, 0, cta)}px)`,
        }}
      >
        <div
          style={{
            display: 'flex', alignItems: 'center', gap: 22, padding: '18px 40px 18px 26px', borderRadius: 999,
            background: c.colors.ctaBackground, color: c.colors.ctaText, boxShadow: '0 18px 50px rgba(0,0,0,0.55)',
          }}
        >
          {c.brand.showWhatsappIcon ? (
            <svg width={68} height={68} viewBox="0 0 24 24" style={{ display: 'block', flexShrink: 0 }}>
              <path d={WHATSAPP_PATH} fill="#25D366" />
            </svg>
          ) : null}
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.12 }}>
            <span style={{ fontWeight: 600, fontSize: 38, letterSpacing: '-0.01em' }}>{c.copy.cta}</span>
            <span style={{ fontWeight: 500, fontSize: 34, opacity: 0.62, letterSpacing: '0.01em' }}>{c.brand.whatsappNumber}</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
