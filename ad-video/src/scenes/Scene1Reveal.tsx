import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { AdConfig } from '../config/schema';
import { EASE, alpha, mix, ramp } from '../lib/ease';
import { BlurWords, FrontDevice, INTER, ScreenGlow } from '../components/primitives';
import { HEIGHT, WIDTH } from '../timeline';

/**
 * Scene 1 — black frame, a light travels the edges of the device and reveals
 * its silhouette (shotcraft light-play "spotlight-sweep" idea applied to the
 * product outline: dark version almost invisible, light reveals it).
 */
export const Scene1Reveal: React.FC<{ c: AdConfig; dur: number }> = ({ c, dur }) => {
  const frame = useCurrentFrame();
  const H = 1000;
  const W = H * c.visual.aspect;
  const left = (WIDTH - W) / 2;
  const top = 300;

  // Light comet: one full lap, starts at top-centre, clockwise.
  const lapStart = 4;
  const lapEnd = 74;
  const head = ramp(frame, lapStart, lapEnd - lapStart, EASE.luxe);
  const trail = head; // lit rim left behind
  const rimAfter = ramp(frame, lapEnd - 6, 18, EASE.out); // rim blooms when the loop closes
  const cometOn = frame >= lapStart && frame <= lapEnd + 4;
  const cometFade = 1 - ramp(frame, lapEnd - 4, 8, EASE.out);

  // The body emerges from the dark only after the light has drawn it.
  const body = ramp(frame, 34, 50, EASE.luxe);

  // Slow dolly-out + tilt settle, then push-in exit into the macro shot.
  const settle = ramp(frame, 0, dur, EASE.smooth);
  const exitP = ramp(frame, dur - 9, 9, EASE.exit);
  const scale = mix(1.07, 1.0, settle) * mix(1, 1.32, exitP);
  const rotX = mix(7, 0, settle);

  const b = c.visual.front.body;
  const x0 = b.x * W, y0 = b.y * H, bw = b.w * W, bh = b.h * H, r = b.radius * W;
  const cx = x0 + bw / 2;
  const d = [
    `M ${cx} ${y0}`,
    `H ${x0 + bw - r}`, `A ${r} ${r} 0 0 1 ${x0 + bw} ${y0 + r}`,
    `V ${y0 + bh - r}`, `A ${r} ${r} 0 0 1 ${x0 + bw - r} ${y0 + bh}`,
    `H ${x0 + r}`, `A ${r} ${r} 0 0 1 ${x0} ${y0 + bh - r}`,
    `V ${y0 + r}`, `A ${r} ${r} 0 0 1 ${x0 + r} ${y0}`,
    `H ${cx}`,
  ].join(' ');

  const comet = (len: number, width: number, op: number, key: string) => (
    <path
      key={key}
      d={d}
      pathLength={1}
      fill="none"
      stroke={c.colors.light}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={`${len} ${1 - len}`}
      strokeDashoffset={-(head - len)}
      opacity={op * cometFade}
    />
  );

  return (
    <AbsoluteFill style={{ background: c.colors.background, overflow: 'hidden' }}>
      {/* faint top key light that appears with the body */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 60% 40% at 50% 30%, ${alpha(c.colors.light, 0.09 * body)} 0%, rgba(0,0,0,0) 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          transform: `perspective(2200px) rotateX(${rotX}deg) scale(${scale})`,
          transformOrigin: `50% ${(top + H * 0.42) / HEIGHT * 100}%`,
          filter: exitP > 0.001 ? `blur(${(exitP * 14).toFixed(2)}px)` : undefined,
          opacity: 1 - exitP * 0.6,
        }}
      >
        <div style={{ position: 'absolute', left, top, filter: `brightness(${mix(0.0, 0.62, body).toFixed(3)})` }}>
          <FrontDevice c={c} height={H} screen={<ScreenGlow c={c} t={frame / 30} intensity={0.35 * body} />} />
        </div>
        <svg
          width={W + 80}
          height={H + 80}
          viewBox={`-40 -40 ${W + 80} ${H + 80}`}
          style={{ position: 'absolute', left: left - 40, top: top - 40, overflow: 'visible' }}
        >
          <defs>
            <filter id="edgeGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
            <filter id="edgeSoft" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.2" />
            </filter>
          </defs>
          {/* lit rim left behind by the light */}
          <path
            d={d} pathLength={1} fill="none" stroke={c.colors.light} strokeWidth={2}
            strokeDasharray={`${trail} ${1.0001 - trail}`}
            opacity={mix(0.28, 0.5, rimAfter) * (1 - 0.55 * ramp(frame, lapEnd + 12, 30, EASE.out))}
            filter="url(#edgeSoft)"
          />
          {cometOn ? (
            <>
              <g filter="url(#edgeGlow)">
                {comet(0.16, 16, 0.35, 'g1')}
                {comet(0.05, 22, 0.55, 'g2')}
              </g>
              {comet(0.12, 3, 0.35, 'c1')}
              {comet(0.05, 3.5, 0.7, 'c2')}
              {comet(0.015, 4.5, 1, 'c3')}
            </>
          ) : null}
        </svg>
      </AbsoluteFill>

      <AbsoluteFill style={{ top: 1390, height: 120 }}>
        <BlurWords
          text={c.copy.scene1}
          start={28}
          style={{ fontFamily: INTER, fontWeight: 600, fontSize: 64, letterSpacing: '-0.025em', color: c.colors.text }}
          out={dur - 10}
          outDur={8}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
