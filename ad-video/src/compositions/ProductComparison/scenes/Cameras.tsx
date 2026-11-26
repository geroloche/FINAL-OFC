import React from 'react';
import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import type { ProductConfig } from '../schema';
import { FeatureCallout } from '../components/FeatureCallout';
import { AnimatedText } from '../components/AnimatedText';
import { EASE, alpha, mix, ramp } from '../utils/animations';
import { FONT, asset } from '../utils/fonts';
import { LAYOUT, type SceneProps } from '../utils/timing';

/**
 * 4 · Cameras. Two macro panels (top: left product, bottom: right product) with
 * a slow push-in, simulated depth of field around the lenses, a light glint
 * travelling across each lens, and callouts drawn from the module. Then the
 * panels recede and an optical-quality zoom reach graphic compares both ranges.
 * Nothing here is presented as a photo taken by the devices.
 */
const PANEL = { x: 60, w: 540, h: 590 } as const;

const MacroPanel: React.FC<{
  p: ProductConfig; top: number; start: number; focusAt: number; dim: number; muted: string; text: string; featureStart: number; step: number;
}> = ({ p, top, start, focusAt, dim, muted, text, featureStart, step }) => {
  const f = useCurrentFrame();
  const inP = ramp(f, start, 22, EASE.out);
  const push = ramp(f, start, 150, EASE.smooth);
  const focus = ramp(f, focusAt, 20, EASE.smooth);
  // fit the camera crop: tall crops fill the width, wide crops are centred vertically
  // cover-fit: tall crops fill the width, wide crops fill the height (left-aligned on the lenses)
  const cover = Math.max(PANEL.w / p.assets.cameraAspect, PANEL.h);
  const imgH = cover;
  const imgW = cover * p.assets.cameraAspect;
  const offY = 0;
  const lenses = p.assets.lenses.map((l) => ({ x: PANEL.x + l.x * imgW, y: top + offY + l.y * imgH }));
  const ringR = imgW * (p.assets.lenses.length > 2 ? 0.1 : 0.17) * (imgW > PANEL.w ? 1 : 1);
  const blur = mix(8, 0, focus);
  const focusMask = `radial-gradient(ellipse 360px 300px at ${(lenses.reduce((a, l) => a + l.x, 0) / lenses.length - PANEL.x).toFixed(0)}px ${(lenses.reduce((a, l) => a + l.y, 0) / lenses.length - top).toFixed(0)}px, #000 45%, rgba(0,0,0,0) 100%)`;
  const glint = ramp(f, focusAt + 10, 26, EASE.swift);
  const plate: React.CSSProperties = { position: 'absolute', left: 0, top: offY, width: imgW, height: imgH };
  const moduleRight = PANEL.x + Math.max(...lenses.map((l) => l.x)) + ringR + 10;
  const labelX = 640;
  const rows = p.cameraFeatures.length;
  const rowGap = rows > 3 ? 116 : 140;
  const firstY = top + PANEL.h / 2 - ((rows - 1) * rowGap) / 2 + 30;
  return (
    <AbsoluteFill style={{ opacity: inP * (1 - dim), filter: dim > 0.01 ? `blur(${(dim * 6).toFixed(1)}px)` : undefined }}>
      <div
        style={{
          position: 'absolute', left: PANEL.x, top, width: PANEL.w, height: PANEL.h, overflow: 'hidden', borderRadius: 36,
          background: '#050506', boxShadow: `0 0 0 1px ${alpha(p.accent, 0.18)}, 0 30px 80px rgba(0,0,0,0.6)`,
        }}
      >
        <div style={{ position: 'absolute', inset: 0, scale: String(mix(1.12, 1.0, inP) * mix(1, 1.06, push)), transformOrigin: '30% 40%' }}>
          <Img src={asset(p.assets.camera)} style={{ ...plate, filter: `blur(${(blur + 5).toFixed(1)}px) brightness(0.72) contrast(1.15)` }} />
          <div style={{ ...plate, top: 0, height: PANEL.h, WebkitMaskImage: focusMask, maskImage: focusMask }}>
            <Img src={asset(p.assets.camera)} style={{ ...plate, filter: `contrast(1.15) brightness(0.92)${blur > 0.1 ? ` blur(${blur.toFixed(1)}px)` : ''}` }} />
          </div>
          {/* cover glass on every lens (both products): soft key reflection + faint coating tint */}
          {p.assets.lenses.map((l, i) => {
            const cx = l.x * imgW, cy = offY + l.y * imgH, R = ringR * 0.74;
            return (
              <div
                key={`g${i}`}
                style={{
                  position: 'absolute', left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: '50%', mixBlendMode: 'screen',
                  background: `radial-gradient(circle ${(R * 0.32).toFixed(0)}px at ${(R * 0.62).toFixed(0)}px ${(R * 0.58).toFixed(0)}px, rgba(255,255,255,0.42), rgba(255,255,255,0) 100%), radial-gradient(circle ${(R * 0.95).toFixed(0)}px at 50% 50%, rgba(0,0,0,0) 62%, rgba(120,140,255,0.16) 82%, rgba(0,0,0,0) 100%), radial-gradient(circle ${(R * 0.5).toFixed(0)}px at ${(R * 1.25).toFixed(0)}px ${(R * 1.35).toFixed(0)}px, rgba(190,160,255,0.12), rgba(0,0,0,0) 100%)`,
                }}
              />
            );
          })}
          {/* lens glints: a small specular highlight crossing each lens, clipped to the lens */}
          {glint > 0 && glint < 1
            ? p.assets.lenses.map((l, i) => {
                const cx = l.x * imgW, cy = offY + l.y * imgH, R = ringR * 0.72;
                const gx = mix(-0.7, 0.7, glint) * R;
                return (
                  <div
                    key={i}
                    style={{
                      position: 'absolute', left: cx - R, top: cy - R, width: 2 * R, height: 2 * R, borderRadius: '50%', overflow: 'hidden',
                      background: `radial-gradient(circle ${R * 0.55}px at ${R + gx}px ${R - gx * 0.6}px, rgba(255,255,255,0.55), rgba(255,255,255,0) 70%)`,
                      mixBlendMode: 'screen',
                    }}
                  />
                );
              })
            : null}
        </div>
        <AbsoluteFill style={{ background: 'radial-gradient(ellipse 90% 80% at 40% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)' }} />
      </div>
      {/* title of the panel */}
      <div style={{ position: 'absolute', left: labelX, top: top + 14, fontFamily: FONT, fontSize: 36, fontWeight: 650, letterSpacing: '-0.01em', color: p.accent, opacity: ramp(f, start + 6, 16) }}>
        {p.cameraTitle}
      </div>
      {/* lens rings: count the cameras */}
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible' }} width="100%" height="100%">
        {lenses.map((l, i) => {
          const r = ramp(f, featureStart + i * 3, 14, EASE.out);
          return <circle key={i} cx={l.x} cy={l.y} r={ringR * mix(1.25, 1.06, r)} fill="none" stroke={p.accent} strokeWidth={2.5} opacity={0.85 * r} />;
        })}
      </svg>
      {p.cameraFeatures.map((txt, i) => (
        <FeatureCallout
          key={i}
          anchor={{ x: moduleRight, y: mix(lenses[0].y, lenses[lenses.length - 1].y, rows > 1 ? i / (rows - 1) : 0.5) }}
          label={{ x: labelX, y: firstY + i * rowGap }}
          text={txt} start={featureStart + i * step} color={p.accent} textColor={text} size={i === 0 ? 42 : 38} ring={5} maxWidth={285}
        />
      ))}
    </AbsoluteFill>
  );
};

/** log-scale zoom ruler: where each product's optical-quality zoom reaches. */
const ZoomReach: React.FC<{ L: ProductConfig; R: ProductConfig; start: number; title: string; text: string; muted: string }> = ({ L, R, start, title, text, muted }) => {
  const f = useCurrentFrame();
  const inP = ramp(f, start + 1, 14, EASE.out);
  const stops = [0.5, 1, 2, 4, 8];
  const x0 = 150, x1 = 800;
  const xOf = (z: number) => x0 + ((Math.log2(z) + 1) / 4) * (x1 - x0);
  const bar = (p: ProductConfig, y: number, delay: number) => {
    const g = ramp(f, start + delay, 24, EASE.smooth);
    const end = mix(xOf(0.5), xOf(p.zoomReach), g);
    return (
      <>
        <div style={{ position: 'absolute', left: x0, top: y - 34, fontFamily: FONT, fontSize: 38, fontWeight: 650, color: p.accent, opacity: inP }}>{p.name}</div>
        <div style={{ position: 'absolute', left: xOf(0.5), top: y + 22, width: end - xOf(0.5), height: 14, borderRadius: 7, background: `linear-gradient(90deg, ${alpha(p.accent, 0.35)}, ${p.accent})`, boxShadow: `0 0 24px ${alpha(p.glow, 0.7)}` }} />
        <div style={{ position: 'absolute', left: end - 12, top: y + 18, width: 22, height: 22, borderRadius: 11, background: '#fff', opacity: g, boxShadow: `0 0 18px ${p.accent}` }} />
        <div style={{ position: 'absolute', left: end + 18, top: y + 2, fontFamily: FONT, fontSize: 48, fontWeight: 700, color: '#fff', opacity: ramp(f, start + delay + 22, 10) }}>
          {p.zoomReach}×
        </div>
      </>
    );
  };
  return (
    <AbsoluteFill style={{ opacity: inP }}>
      <div style={{ position: 'absolute', top: 630, left: 110, right: 160, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: muted }}>
        {title}
      </div>
      {/* ruler */}
      <div style={{ position: 'absolute', left: x0, top: 1060, width: x1 - x0, height: 2, background: 'rgba(255,255,255,0.25)' }} />
      {stops.map((z) => (
        <React.Fragment key={z}>
          <div style={{ position: 'absolute', left: xOf(z) - 1, top: 1050, width: 2, height: 22, background: 'rgba(255,255,255,0.45)' }} />
          <div style={{ position: 'absolute', left: xOf(z) - 60, width: 120, top: 1084, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 500, color: muted }}>
            {String(z).replace('.', ',')}×
          </div>
        </React.Fragment>
      ))}
      {bar(L, 760, 4)}
      {bar(R, 890, 10)}
      <div style={{ position: 'absolute', top: 1220, left: 110, width: 810 }}>
        <AnimatedText text={text.replace('. ', '.\n')} start={start + 4} gap={2.5} dur={16} style={{ fontSize: 74, fontWeight: 650, letterSpacing: '-0.035em', lineHeight: 1.06, color: '#fff' }} />
      </div>
    </AbsoluteFill>
  );
};

export const Cameras: React.FC<SceneProps> = ({ c, t }) => {
  const f = useCurrentFrame();
  const { left: L, right: R } = c;
  const reachAt = Math.round(t.beat(28.25));
  const dim = ramp(f, reachAt - 10, 10, EASE.smooth); // panels are gone before the graphic arrives
  return (
    <AbsoluteFill style={{ background: c.colors.background }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 30% at 30% 30%, ${alpha(L.glow, 0.16)}, rgba(0,0,0,0) 70%), radial-gradient(ellipse 70% 30% at 30% 68%, ${alpha(R.glow, 0.16)}, rgba(0,0,0,0) 70%)` }} />
      <MacroPanel p={L} top={260} start={0} focusAt={t.enter + 2} dim={dim} muted={c.colors.muted} text={c.colors.text} featureStart={Math.round(t.beat(22.4))} step={6} />
      <MacroPanel p={R} top={900} start={8} focusAt={t.enter + 14} dim={dim} muted={c.colors.muted} text={c.colors.text} featureStart={Math.round(t.beat(23.3))} step={6} />
      <ZoomReach L={L} R={R} start={reachAt} title={c.copy.zoomTitle} text={c.copy.camerasOutro} muted={c.colors.muted} />
    </AbsoluteFill>
  );
};
