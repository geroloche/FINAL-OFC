// Renders key frames of every scene to out/qa/<tag>/ for visual inspection.
// Usage: node tools/qa-stills.mjs <tag> [frame,frame,...] [--safe] [--comp=ProductComparison]
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';

const tag = process.argv[2] ?? 'v1';
const frames = (process.argv[3] ?? '20,50,88,110,140,175,186,215,262,300,318,340,362,390,440').split(',').map(Number);
const safe = process.argv.includes('--safe');
const out = path.resolve('out/qa', tag);
fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const inputProps = safe ? { debugSafeZones: true } : {};
const compId = (process.argv.find((a) => a.startsWith('--comp=')) ?? '--comp=ProductAd').slice(7);
const comp = await selectComposition({ serveUrl, id: compId, inputProps });
for (const f of frames) {
  const file = path.join(out, `f${String(f).padStart(3, '0')}.png`);
  await renderStill({ serveUrl, composition: comp, frame: f, output: file, inputProps: { ...comp.defaultProps, ...inputProps } });
  console.log('still', file);
}
