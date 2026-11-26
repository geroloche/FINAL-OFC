import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CinematicCamera } from '../components/CinematicCamera';
import { ProductHero } from '../components/ProductModel';
import { StudioLighting } from '../components/StudioLighting';
import { AnimatedText } from '../components/AnimatedText';
import { PriceReveal } from '../components/PriceReveal';
import { LogoReveal } from '../components/LogoReveal';
import { EASE, mix, ramp } from '../utils/animations';
import { FONT } from '../utils/fonts';
import { LAYOUT, type SceneProps } from '../utils/timing';
import { BUYER_POSE } from './BuyerProfile';
import { WHATSAPP_PATH } from '../../../components/whatsappPath';

/**
 * 7 · Closing hero. Both devices float over a black glossy floor with soft
 * reflections; a slow pull-back reveals the headline, the prices (one sheen),
 * the WhatsApp CTA and the store logo. Everything is on screen ≥ 2 s.
 */
export const FinalCTA: React.FC<SceneProps> = ({ c, t }) => {
  const f = useCurrentFrame();
  const { left: L, right: R } = c;
  const move = ramp(f, 0, 40, EASE.smooth);
  const H = mix(BUYER_POSE.H, 620, move);
  const W = H * L.assets.frontAspect;
  const baseY = mix(BUYER_POSE.CY, 800, move);
  const floorY = 800 + 620 / 2 + 8;
  const drift = ramp(f, 30, t.seq - 30, EASE.linear);
  // hero duo: closer than the two-column scenes, Pro in front; both keep floating to the last frame
  const X = { left: mix(LAYOUT.XL, 360, move), right: mix(LAYOUT.XR, 720, move) };
  const pull = ramp(f, 0, 70, EASE.smooth);
  const ctaP = ramp(f, Math.round(t.beat(52)), 22, EASE.out);

  const device = (side: 'left' | 'right', reflect = false) => {
    const p = side === 'left' ? L : R;
    const sign = side === 'left' ? 1 : -1;
    const cx = X[side];
    const float = 7 * Math.sin(f / 26 + (side === 'left' ? 0 : 1.6)) * move;
    const cy = baseY + float;
    const rot = sign * (180 + mix(BUYER_POSE.ROT - 4, 16, move) - 6 * drift);
    return (
      <div
        style={{
          position: 'absolute', left: cx - W / 2, top: reflect ? floorY + 4 - float : cy - H / 2, width: W, height: H, perspective: 2200,
          scale: reflect ? '1 -1' : undefined, opacity: reflect ? 0.22 * move : 1,
          WebkitMaskImage: reflect ? 'linear-gradient(0deg, #000 0%, rgba(0,0,0,0) 14%)' : undefined,
          maskImage: reflect ? 'linear-gradient(0deg, #000 0%, rgba(0,0,0,0) 14%)' : undefined,
        }}
      >
        <ProductHero p={p} height={H} rotY={rot} rotX={reflect ? -3 : 3} lightX={-sign * 0.6} />
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ background: c.colors.background }}>
      <StudioLighting left={L} right={R} leftLight={1} rightLight={1} y={0.4} top={mix(0.5, 1, move)} floorY={floorY} floor={move} />
      <CinematicCamera zoom={mix(1.08, 1.0, pull)} origin="50% 45%">
        {device('left', true)}
        {device('right', true)}
        {device('left')}
        {device('right')}
      </CinematicCamera>

      <div style={{ position: 'absolute', top: 262, left: 0, right: 0 }}>
        <LogoReveal logo={c.brand.logo} name={c.brand.storeName} start={Math.round(t.beat(52.5))} color={c.colors.text} size={44} />
      </div>
      <AbsoluteFill style={{ top: 336, height: 160 }}>
        <AnimatedText text={c.copy.finalTitle.replace('. ', '.\n')} start={Math.round(t.beat(49.5))} style={{ fontSize: 66, fontWeight: 650, letterSpacing: '-0.03em', lineHeight: 1.08, color: c.colors.text }} />
      </AbsoluteFill>

      {[L, R].map((p, i) => (
        <div key={i} style={{ position: 'absolute', left: (i ? 720 : 360) - 180, top: 1196 }}>
          <PriceReveal p={p} start={Math.round(t.beat(50.5 + i * 0.75))} sheenAt={Math.round(t.beat(54 + i * 0.5))} width={360} textColor={c.colors.text} muted={c.colors.muted} />
        </div>
      ))}

      {/* CTA */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1384, display: 'flex', justifyContent: 'center', opacity: ctaP, translate: `0px ${mix(26, 0, ctaP)}px` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '14px 38px 14px 22px', borderRadius: 999, background: c.colors.ctaBackground, color: c.colors.ctaText, boxShadow: '0 18px 50px rgba(0,0,0,0.55)' }}>
          <svg width={66} height={66} viewBox="0 0 24 24" style={{ display: 'block', flexShrink: 0 }}>
            <path d={WHATSAPP_PATH} fill="#25D366" />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.12, fontFamily: FONT }}>
            <span style={{ fontWeight: 650, fontSize: 38, letterSpacing: '-0.01em' }}>{c.copy.cta}</span>
            <span style={{ fontWeight: 600, fontSize: 36, opacity: 0.75 }}>{c.brand.whatsapp}</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
