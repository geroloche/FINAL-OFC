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
  const move = ramp(f, 0, 44, EASE.smooth);
  const H = mix(BUYER_POSE.H, 640, move);
  const W = H * L.assets.frontAspect;
  const cy = mix(BUYER_POSE.CY, 800, move) + 6 * Math.sin(f / 24) * move;
  const floorY = 800 + 640 / 2 + 14;
  const pull = ramp(f, 0, 70, EASE.smooth);
  const ctaP = ramp(f, Math.round(t.beat(52)), 22, EASE.out);

  const device = (side: 'left' | 'right', reflect = false) => {
    const p = side === 'left' ? L : R;
    const sign = side === 'left' ? 1 : -1;
    const cx = side === 'left' ? LAYOUT.XL : LAYOUT.XR;
    const rot = sign * (180 + mix(BUYER_POSE.ROT - 4, 14, move));
    return (
      <div
        style={{
          position: 'absolute', left: cx - W / 2, top: reflect ? floorY + 4 : cy - H / 2, width: W, height: H, perspective: 2200,
          scale: reflect ? '1 -1' : undefined, opacity: reflect ? 0.2 * move : 1,
          WebkitMaskImage: reflect ? 'linear-gradient(0deg, #000 0%, rgba(0,0,0,0) 30%)' : undefined,
          maskImage: reflect ? 'linear-gradient(0deg, #000 0%, rgba(0,0,0,0) 30%)' : undefined,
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
        <LogoReveal logo={c.brand.logo} name={c.brand.storeName} start={Math.round(t.beat(52.5))} color={c.colors.text} size={30} />
      </div>
      <AbsoluteFill style={{ top: 330, height: 160 }}>
        <AnimatedText text={c.copy.finalTitle.replace('. ', '.\n')} start={Math.round(t.beat(49.5))} style={{ fontSize: 62, fontWeight: 650, letterSpacing: '-0.03em', lineHeight: 1.08, color: c.colors.text }} />
      </AbsoluteFill>

      {[L, R].map((p, i) => (
        <div key={i} style={{ position: 'absolute', left: (i ? LAYOUT.XR : LAYOUT.XL) - 200, top: 1150 }}>
          <PriceReveal p={p} start={Math.round(t.beat(50.5 + i * 0.75))} sheenAt={Math.round(t.beat(54 + i * 0.5))} width={400} textColor={c.colors.text} muted={c.colors.muted} />
        </div>
      ))}

      {/* CTA */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1372, display: 'flex', justifyContent: 'center', opacity: ctaP, translate: `0px ${mix(26, 0, ctaP)}px` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '14px 38px 14px 22px', borderRadius: 999, background: c.colors.ctaBackground, color: c.colors.ctaText, boxShadow: '0 18px 50px rgba(0,0,0,0.55)' }}>
          <svg width={66} height={66} viewBox="0 0 24 24" style={{ display: 'block', flexShrink: 0 }}>
            <path d={WHATSAPP_PATH} fill="#25D366" />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.12, fontFamily: FONT }}>
            <span style={{ fontWeight: 650, fontSize: 38, letterSpacing: '-0.01em' }}>{c.copy.cta}</span>
            <span style={{ fontWeight: 600, fontSize: 34, opacity: 0.68 }}>{c.brand.whatsapp}</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
