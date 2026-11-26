import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import type { AdConfig } from '../config/schema';
import type { Shots } from '../timeline';
import { WIDTH } from '../timeline';
import { EASE, alpha, mix, ramp } from '../lib/ease';
import { BlurWords, DeviceSlab, INTER, ScreenGlow, StageLight, StoreMark } from '../components/primitives';
import { ModelStage } from '../components/ModelStage';
import { OfferCard } from './OfferCard';

/**
 * Scenes 3 → 5 share ONE continuous product rig so the float, the spin to the
 * front view and the final placement never cut:
 *   S3 float   — the drop turns the lights on, the device rises and turns slowly
 *                while the key light travels across it (cool → neutral).
 *   S4 front   — the turn accelerates through the edge (real thickness) into a
 *                big front view; the line lives on the device's own screen.
 *   S5 offer   — the device steps back and up under a top light; offer card.
 */
export const HeroSequence: React.FC<{ c: AdConfig; shots: Shots }> = ({ c, shots }) => {
  const frame = useCurrentFrame(); // 0 = scene-3 start
  const L3 = shots.float.dur;
  const L4 = shots.front.dur;
  const f4 = frame - L3; // relative to scene 4
  const f5 = f4 - L4; // relative to scene 5

  // ── lights ──
  const lightsOn = mix(0.55, 1, ramp(frame, 0, 7, EASE.snappy)); // the drop: lit on the kick, no black frame
  const sweep = ramp(frame, 0, L3 + 10, EASE.smooth);
  const keyX = mix(0.22, 0.78, sweep);
  const lightX = mix(-0.9, 0.9, sweep);
  const offerLight = ramp(f5, 0, 26, EASE.out);

  // ── rotation ──
  const rotAt = (fr: number) => {
    const g4 = fr - L3, g5 = g4 - L4;
    return mix(-16, 12, ramp(fr, 0, L3, EASE.luxe)) + (180 - 12) * ramp(g4, -2, 26, EASE.smooth)
      + 5 * ramp(g5, 0, 90, EASE.out) - 5 * ramp(g5, 0, 26, EASE.smooth);
  };
  const rotY = rotAt(frame);
  // Directional motion blur while spinning (hides the edge-on swap of faces).
  const spinBlur = Math.min(9, Math.abs(rotAt(frame) - rotAt(frame - 1)) * 0.55);

  // ── size & position (centre y) ──
  const rise = ramp(frame, 0, 34, EASE.settle);
  const bigger = ramp(f4, -2, 28, EASE.smooth);
  const back = ramp(f5, 0, 22, EASE.smooth);
  const H = mix(mix(840, 1440, bigger), 800, back);
  const cy = mix(mix(mix(760, 690, rise), 985, bigger), 655, back) + 9 * Math.sin(frame / 22) * (1 - bigger);
  const W = H * c.visual.aspect;
  const rotX = mix(7, 0, bigger) + mix(0, 3, back);
  const emerge = ramp(frame, -1, 2, EASE.linear); // fully present on the kick
  const exposure = mix(0.55, 1, ramp(frame, 0, 14, EASE.out));

  // ── screen contents (visible once the front faces the camera) ──
  const t = frame / 30;
  const screen = (
    <ScreenGlow c={c} t={t} intensity={0.9}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        {f5 < 2 ? (
          <BlurWords
            text={c.copy.scene4}
            start={L3 + 12}
            out={L3 + L4 - 6}
            outDur={8}
            gap={3}
            dur={20}
            dy={26}
            blur={12}
            style={{
              fontFamily: INTER, fontWeight: 600, fontSize: Math.round(W * 0.098), letterSpacing: '-0.03em',
              lineHeight: 1.08, color: c.colors.text, maxWidth: W * 0.7, textAlign: 'center',
            }}
          />
        ) : (
          <div
            style={{
              opacity: ramp(f5, 6, 20, EASE.out),
              transform: `translateY(${mix(10, 0, ramp(f5, 6, 24, EASE.out))}px)`,
            }}
          >
            <StoreMark c={c} size={Math.max(40, Math.round(W * 0.1))} />
          </div>
        )}
      </AbsoluteFill>
    </ScreenGlow>
  );

  const product =
    c.visual.mode === 'model3d' && c.visual.model3d ? (
      <ModelStage c={c} height={H} rotY={rotY} rotX={rotX} lightX={lightX} />
    ) : (
      <DeviceSlab c={c} height={H} rotY={rotY} rotX={rotX} lightX={lightX} screen={screen} />
    );

  return (
    <AbsoluteFill style={{ background: c.colors.background, overflow: 'hidden' }}>
      {/* studio: travelling key light (cool → neutral) + top spot for the offer */}
      <div style={{ position: 'absolute', inset: 0, opacity: lightsOn * (1 - 0.5 * offerLight) }}>
        <StageLight c={c} x={keyX} y={0.36} intensity={1} size={70} tint={sweep < 0.5 ? '#cdd8ec' : '#efece6'} />
      </div>
      <AbsoluteFill
        style={{
          opacity: offerLight,
          background: `radial-gradient(ellipse 52% 30% at 50% 26%, ${alpha(c.colors.light, 0.16)} 0%, ${alpha(
            c.colors.light, 0.05,
          )} 45%, rgba(0,0,0,0) 75%)`,
        }}
      />
      {/* floor glow under the device */}
      <div
        style={{
          position: 'absolute', left: WIDTH / 2 - W * 0.9, top: cy + H / 2 - 30, width: W * 1.8, height: 90,
          borderRadius: '50%', background: alpha(c.colors.light, 0.07 * lightsOn), filter: 'blur(30px)',
        }}
      />

      {/* the product */}
      <div
        style={{
          position: 'absolute', left: WIDTH / 2 - W / 2, top: cy - H / 2, width: W, height: H,
          perspective: 2600, opacity: emerge,
          filter: `brightness(${exposure.toFixed(3)})${spinBlur > 0.3 ? ` blur(${spinBlur.toFixed(2)}px)` : ''} drop-shadow(0 40px 60px rgba(0,0,0,0.8))`,
        }}
      >
        {product}
      </div>

      {/* reflection on a black glossy floor (scenes 3 & 5) */}
      <div
        style={{
          position: 'absolute', left: WIDTH / 2 - W / 2, top: cy + H / 2 + 6, width: W, height: H,
          perspective: 2600, transform: 'scaleY(-1)', transformOrigin: '50% 50%',
          opacity: 0.2 * emerge * (1 - bigger),
          WebkitMaskImage: 'linear-gradient(0deg, #000 0%, rgba(0,0,0,0) 26%)',
          maskImage: 'linear-gradient(0deg, #000 0%, rgba(0,0,0,0) 26%)',
        }}
      >
        {c.visual.mode === 'model3d' && c.visual.model3d ? null : (
          <DeviceSlab c={c} height={H} rotY={rotY} rotX={-rotX} lightX={lightX} screen={screen} />
        )}
      </div>

      {/* Scene 3 words, one per beat, stacked; earlier words step back */}
      <Sequence from={0} durationInFrames={L3} layout="none">
        <AbsoluteFill style={{ top: 1244 }}>
          {c.copy.scene3Words.map((w, i) => {
            const start = shots.words[i];
            const next = shots.words[i + 1];
            const dim = next === undefined ? 0 : ramp(frame, next, 14, EASE.out);
            return (
              <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: i * 88, opacity: 1 - 0.55 * dim }}>
                <BlurWords
                  text={w}
                  start={start - 2}
                  dur={18}
                  dy={30}
                  out={L3 - 10}
                  outDur={9}
                  style={{ fontFamily: INTER, fontWeight: 600, fontSize: 68, letterSpacing: '-0.03em', color: c.colors.text }}
                />
              </div>
            );
          })}
        </AbsoluteFill>
      </Sequence>

      {/* Scene 5 offer */}
      <Sequence from={L3 + L4} layout="none">
        <OfferCard c={c} />
      </Sequence>
    </AbsoluteFill>
  );
};
