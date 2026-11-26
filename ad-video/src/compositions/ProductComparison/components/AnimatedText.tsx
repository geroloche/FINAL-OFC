import React from 'react';
import { useCurrentFrame } from 'remotion';
import { EASE, ramp } from '../utils/animations';
import { FONT } from '../utils/fonts';

/**
 * shotcraft `blur-slide`: opacity, translateY and blur share ONE eased progress
 * per word, so words surface out of focus. Optional exit (blur back out).
 */
export const AnimatedText: React.FC<{
  text: string; start: number; gap?: number; dur?: number; dy?: number; blur?: number;
  out?: number; outDur?: number; style?: React.CSSProperties; align?: 'center' | 'left' | 'right';
}> = ({ text, start, gap = 3.5, dur = 20, dy = 34, blur = 14, out, outDur = 10, style, align = 'center' }) => {
  const frame = useCurrentFrame();
  const exit = out === undefined ? 0 : ramp(frame, out, outDur, EASE.exit);
  const lines = text.split('\n');
  let k = 0;
  return (
    <div style={{ fontFamily: FONT, textAlign: align, opacity: 1 - exit, filter: exit > 0.01 ? `blur(${(exit * 10).toFixed(2)}px)` : undefined, ...style }}>
      {lines.map((line, li) => (
        <div key={li} style={{ display: 'flex', flexWrap: 'wrap', columnGap: '0.26em', justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start' }}>
          {line.split(' ').map((w, wi) => {
            const p = ramp(frame, start + (k++) * gap, dur, EASE.out);
            return (
              <span
                key={wi}
                style={{
                  display: 'inline-block', opacity: p,
                  translate: `0px ${((1 - p) * dy).toFixed(2)}px`,
                  filter: p > 0.995 ? undefined : `blur(${((1 - p) * blur).toFixed(2)}px)`,
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Small letter-spaced eyebrow that tightens into place. */
export const Eyebrow: React.FC<{ text: string; start: number; color: string; style?: React.CSSProperties }> = ({ text, start, color, style }) => {
  const frame = useCurrentFrame();
  const p = ramp(frame, start, 22, EASE.out);
  return (
    <div
      style={{
        fontFamily: FONT, fontSize: 32, fontWeight: 600, textTransform: 'uppercase', color,
        letterSpacing: `${(0.5 - 0.22 * p).toFixed(3)}em`, marginRight: `-${(0.5 - 0.22 * p).toFixed(3)}em`,
        opacity: p, textAlign: 'center', ...style,
      }}
    >
      {text}
    </div>
  );
};
