import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import type { AdConfig } from '../config/schema';
import { EASE, alpha, mix, ramp } from '../lib/ease';
import { BlurWords, INTER, asset } from '../components/primitives';
import { WIDTH } from '../timeline';

/**
 * Scene 2 — macro on the camera module. Slow push-in + drift, simulated depth
 * of field (blurred plate + sharp plate under a moving focus mask = rack focus)
 * and a slow metallic key light gliding across the surface.
 */
export const Scene2Macro: React.FC<{ c: AdConfig; dur: number }> = ({ c, dur }) => {
  const frame = useCurrentFrame();
  const IMG_W = 1620, IMG_H = 2150; // macro asset size (only the aspect matters)
  const dispW = 1360;
  const dispH = (dispW * IMG_H) / IMG_W;

  // Camera: push-in with a slight diagonal drift and roll settle.
  const t = ramp(frame, 0, dur, EASE.smooth);
  const enter = ramp(frame, 0, 12, EASE.out); // arrives from the scene-1 push-in
  const scale = mix(1.0, 1.16, t) * mix(1.12, 1, enter);
  const tx = mix(30, -24, t);
  const ty = mix(40, -10, t);
  const roll = mix(-2.2, 0.4, t);

  // Rack focus between two points of interest.
  const fp = ramp(frame, 8, 46, EASE.smooth);
  const fx = mix(c.visual.macroFocusFrom.x, c.visual.macroFocusTo.x, fp) * dispW;
  const fy = mix(c.visual.macroFocusFrom.y, c.visual.macroFocusTo.y, fp) * dispH;
  const focusMask = `radial-gradient(ellipse 430px 400px at ${fx}px ${fy}px, #000 40%, rgba(0,0,0,0) 100%)`;

  // Key light sweep (slow, broad — reads as a reflection, not a "glint").
  const lp = ramp(frame, 0, dur, EASE.linear);
  const lightX = mix(-30, 120, lp);

  const left = (WIDTH - dispW) / 2;
  const top = 120;
  const plate: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: dispW, height: dispH };
  const grade = 'brightness(0.66) contrast(1.18) saturate(0.6)';
  const exit = ramp(frame, dur - 6, 6, EASE.exit);

  return (
    <AbsoluteFill style={{ background: c.colors.background, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute', left, top, width: dispW, height: dispH,
          transform: `translate(${tx}px, ${ty}px) rotate(${roll}deg) scale(${scale})`,
          transformOrigin: '45% 32%',
          filter: enter < 0.999 ? `blur(${((1 - enter) * 12).toFixed(2)}px)` : undefined,
        }}
      >
        {/* out-of-focus plate */}
        <Img src={asset(c.visual.macro)} style={{ ...plate, filter: `${grade} blur(9px)` }} />
        {/* in-focus plate under a moving mask */}
        <div style={{ ...plate, WebkitMaskImage: focusMask, maskImage: focusMask }}>
          <Img src={asset(c.visual.macro)} style={{ ...plate, filter: grade }} />
        </div>
        {/* metallic key light, clipped to the product silhouette */}
        <div
          style={{
            ...plate,
            WebkitMaskImage: `url(${asset(c.visual.macro)})`, maskImage: `url(${asset(c.visual.macro)})`,
            WebkitMaskSize: '100% 100%', maskSize: '100% 100%',
            background: `linear-gradient(112deg, rgba(0,0,0,0) ${lightX - 26}%, ${alpha(c.colors.light, 0.16)} ${lightX - 6}%, ${alpha(c.colors.light, 0.26)} ${lightX}%, ${alpha(c.colors.light, 0.16)} ${lightX + 6}%, rgba(0,0,0,0) ${lightX + 26}%)`,
            mixBlendMode: 'screen',
          }}
        />
      </div>

      {/* lens vignette + floor of darkness for the caption */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 85% 62% at 50% 38%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.75) 100%),' +
            'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 54%, rgba(0,0,0,0.92) 72%, #000 82%)',
        }}
      />

      <AbsoluteFill style={{ top: 1390, height: 120 }}>
        <BlurWords
          text={c.copy.scene2}
          start={12}
          style={{ fontFamily: INTER, fontWeight: 600, fontSize: 64, letterSpacing: '-0.025em', color: c.colors.text }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#000', opacity: exit }} />
    </AbsoluteFill>
  );
};
