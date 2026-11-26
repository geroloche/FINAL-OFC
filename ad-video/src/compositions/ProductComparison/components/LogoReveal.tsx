import React from 'react';
import { Img, useCurrentFrame } from 'remotion';
import { EASE, ramp } from '../utils/animations';
import { FONT, asset } from '../utils/fonts';

/** Store logo (image) or wordmark: a mask opens from the centre while tracking tightens. */
export const LogoReveal: React.FC<{ logo: string; name: string; start: number; color: string; size?: number }> = ({ logo, name, start, color, size = 34 }) => {
  const frame = useCurrentFrame();
  const p = ramp(frame, start, 30, EASE.out);
  const open = 50 - 50 * p;
  const mask = `linear-gradient(90deg, rgba(0,0,0,0) ${open - 6}%, #000 ${open}%, #000 ${100 - open}%, rgba(0,0,0,0) ${106 - open}%)`;
  return (
    <div style={{ display: 'flex', justifyContent: 'center', WebkitMaskImage: mask, maskImage: mask, opacity: Math.min(1, p * 3) }}>
      {logo ? (
        <Img src={asset(logo)} style={{ height: size * 1.8, objectFit: 'contain' }} />
      ) : (
        <div
          style={{
            fontFamily: FONT, fontSize: size, fontWeight: 600, color, whiteSpace: 'nowrap',
            letterSpacing: `${(0.5 - 0.14 * p).toFixed(3)}em`, marginRight: `-${(0.5 - 0.14 * p).toFixed(3)}em`,
          }}
        >
          {name}
        </div>
      )}
    </div>
  );
};
