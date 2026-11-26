import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { ProductConfig } from '../schema';
import { AnimatedText, Eyebrow } from '../components/AnimatedText';
import { EASE, alpha, mix, mulberry32, ramp } from '../utils/animations';
import { FONT } from '../utils/fonts';
import { LAYOUT, type SceneProps } from '../utils/timing';

/**
 * 5 · Performance. Two chip tiles (clearly labelled as a conceptual
 * representation — no die shots, no benchmarks, no percentages): the border
 * draws on in the product colour, then GPU cells light up one by one (from config (Apple specs)). Below, an abstract vapour-chamber plate where
 * heat flows from the chip outwards (deterministic flow lines).
 */
const Chip: React.FC<{ p: ProductConfig; cx: number; cy: number; start: number; size: number }> = ({ p, cx, cy, start, size }) => {
  const f = useCurrentFrame();
  const rise = ramp(f, start, 26, EASE.out);
  const border = ramp(f, start + 6, 26, EASE.smooth);
  const name = ramp(f, start + 18, 18, EASE.out);
  const cores = p.chip.gpuCores;
  const r = 44;
  const per = 4 * (size - 2 * r) + 2 * Math.PI * r;
  return (
    <div
      style={{
        position: 'absolute', left: cx - size / 2, top: cy - size / 2, width: size, height: size,
        opacity: rise, translate: `0px ${mix(60, 0, rise).toFixed(1)}px`, transform: `perspective(1400px) rotateX(${mix(38, 12, rise).toFixed(2)}deg)`,
      }}
    >
      <div
        style={{
          position: 'absolute', inset: 0, borderRadius: r,
          background: 'linear-gradient(145deg, #1c1c20 0%, #0b0b0d 55%, #141417 100%)',
          boxShadow: `0 30px 80px rgba(0,0,0,0.8), 0 0 ${(60 * border).toFixed(0)}px ${alpha(p.glow, 0.45 * border)}`,
        }}
      />
      {/* fine substrate grid */}
      <div style={{ position: 'absolute', inset: 26, borderRadius: 24, opacity: 0.35, backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 14px), repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 14px)' }} />
      <svg width={size} height={size} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <rect x={1.5} y={1.5} width={size - 3} height={size - 3} rx={r} fill="none" stroke={p.accent} strokeWidth={3} strokeDasharray={per} strokeDashoffset={per * (1 - border)} />
      </svg>
      {/* GPU cells */}
      <div style={{ position: 'absolute', left: 30, right: 30, bottom: 30, display: 'flex', gap: 8 }}>
        {Array.from({ length: cores }, (_, i) => {
          const on = ramp(f, start + 34 + i * 5, 10, EASE.out);
          return <div key={i} style={{ flex: 1, height: 16, borderRadius: 5, background: alpha(p.accent, 0.15 + 0.75 * on), boxShadow: `0 0 ${(14 * on).toFixed(0)}px ${alpha(p.accent, 0.8 * on)}` }} />;
        })}
      </div>
      <div
        style={{
          position: 'absolute', left: 0, right: 0, top: size * 0.3, textAlign: 'center', fontFamily: FONT, fontWeight: 600,
          fontSize: p.chip.name.length > 4 ? 66 : 80, letterSpacing: '-0.03em', color: '#fff',
          opacity: name, filter: name > 0.995 ? undefined : `blur(${((1 - name) * 10).toFixed(1)}px)`, textShadow: `0 0 30px ${alpha(p.glow, 0.7)}`,
        }}
      >
        {p.chip.name}
      </div>
    </div>
  );
};

/** Abstract vapour chamber: heat leaves the chip area and spreads along the plate. */
const ThermalFlow: React.FC<{ p: ProductConfig; top: number; start: number; note: string; muted: string }> = ({ p, top, start, note, muted }) => {
  const f = useCurrentFrame();
  const inP = ramp(f, start, 20, EASE.out);
  const x0 = 120, x1 = 920, h = 250;
  const w = x1 - x0;
  const hx = w * 0.5, hy = h * 0.5;
  const rand = mulberry32(17);
  const lines = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + rand() * 0.2;
    const len = 0.85 + rand() * 0.3;
    const ex = hx + Math.cos(a) * (w * 0.48) * len;
    const ey = hy + Math.sin(a) * (h * 0.46) * len;
    const mx = hx + Math.cos(a + 0.35) * w * 0.22;
    const my = hy + Math.sin(a + 0.35) * h * 0.3;
    return { d: `M ${hx} ${hy} Q ${mx} ${my} ${ex} ${ey}`, phase: rand() };
  });
  const flow = (f - start) / 30;
  return (
    <div style={{ position: 'absolute', left: x0, top, width: w, height: h + 60, opacity: inP }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: 40, border: `2px solid ${alpha(p.accent, 0.35)}`, background: `radial-gradient(ellipse ${(28 + 30 * Math.min(1, Math.max(0, flow) / 2.2)).toFixed(1)}% ${(40 + 30 * Math.min(1, Math.max(0, flow) / 2.2)).toFixed(1)}% at 50% 50%, ${alpha(p.glow, 0.42)}, ${alpha(p.glow, 0.1)} 60%, rgba(0,0,0,0) 100%)`, overflow: 'hidden' }}>
        <svg width={w} height={h} style={{ position: 'absolute', inset: 0 }}>
          {lines.map((l, i) => (
            <path
              key={i} d={l.d} pathLength={1} fill="none" stroke={p.accent} strokeWidth={3} strokeLinecap="round"
              strokeDasharray="0.42 0.58" strokeDashoffset={-((flow * 0.45 + l.phase) % 1)} opacity={0.5}
            />
          ))}
          <circle cx={hx} cy={hy} r={34} fill={alpha(p.accent, 0.9)} />
          <circle cx={hx} cy={hy} r={60} fill="none" stroke={alpha(p.accent, 0.5)} strokeWidth={2} />
        </svg>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: h + 16, textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 500, letterSpacing: '0.04em', color: muted }}>
        {note}
      </div>
    </div>
  );
};

export const Performance: React.FC<SceneProps> = ({ c, t }) => {
  const f = useCurrentFrame();
  const { left: L, right: R } = c;
  const chipY = 560;
  const lStart = Math.round(t.beat(32));
  const rStart = Math.round(t.beat(33));
  const hl = R.chip.highlights;
  return (
    <AbsoluteFill style={{ background: c.colors.background }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 45% 22% at 27% 29%, ${alpha(L.glow, 0.22)}, rgba(0,0,0,0) 70%), radial-gradient(ellipse 45% 22% at 71% 29%, ${alpha(R.glow, 0.24)}, rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: 'absolute', top: 292, left: 0, right: 0 }}>
        <Eyebrow text={c.copy.performanceEyebrow} start={t.enter} color={c.colors.muted} />
      </div>
      <Chip p={L} cx={LAYOUT.XL} cy={chipY} start={lStart} size={290} />
      <Chip p={R} cx={LAYOUT.XR} cy={chipY} start={rStart} size={290} />
      {[L, R].map((p, i) => (
        <div key={i} style={{ position: 'absolute', left: (i ? LAYOUT.XR : LAYOUT.XL) - LAYOUT.COL / 2, width: LAYOUT.COL, top: 750 }}>
          <AnimatedText text={p.chip.tagline} start={(i ? rStart : lStart) + 26} style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.15, color: c.colors.text }} />
        </div>
      ))}
      <ThermalFlow p={R} top={900} start={Math.round(t.beat(36))} note={c.copy.conceptualNote} muted={c.colors.muted} />
      <div style={{ position: 'absolute', left: 120, right: 150, top: 1230, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {hl.map((h, i) => {
          const s = Math.round(t.beat(37 + i * 1));
          const d = ramp(f, s, 12, EASE.out);
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div style={{ width: 12, height: 12, borderRadius: 6, background: R.accent, opacity: d, boxShadow: `0 0 12px ${R.accent}` }} />
              <AnimatedText text={h} start={s} align="left" style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.02em', color: c.colors.text }} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
