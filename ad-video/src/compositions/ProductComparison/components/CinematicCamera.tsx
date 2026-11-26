import React from 'react';
import { AbsoluteFill } from 'remotion';

/**
 * Virtual camera over a 2.5D stage. Scenes pass already-eased values; the
 * camera only composes them (push/dolly = scale, truck = x/y, orbit = rotateY
 * with perspective, roll = rotate). No hand-held noise (shotcraft Q3).
 */
export const CinematicCamera: React.FC<{
  children: React.ReactNode;
  zoom?: number; x?: number; y?: number; orbit?: number; tilt?: number; roll?: number;
  origin?: string; perspective?: number; blur?: number;
}> = ({ children, zoom = 1, x = 0, y = 0, orbit = 0, tilt = 0, roll = 0, origin = '50% 50%', perspective = 2400, blur = 0 }) => (
  <AbsoluteFill style={{ perspective, perspectiveOrigin: origin }}>
    <AbsoluteFill
      style={{
        transformStyle: 'preserve-3d',
        transformOrigin: origin,
        translate: `${x}px ${y}px`,
        scale: String(zoom),
        rotate: `${roll}deg`,
        transform: `rotateY(${orbit}deg) rotateX(${tilt}deg)`,
        filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  </AbsoluteFill>
);
