import { z } from 'zod';
import { zColor } from '@remotion/zod-types';

/**
 * Generic two-product comparison. Nothing here is specific to one brand:
 * phones, consoles, headphones… only need these fields.
 */

const rect = z.object({ x: z.number(), y: z.number(), w: z.number(), h: z.number(), r: z.number() });
const point = z.object({ x: z.number(), y: z.number() });

export const productSchema = z.object({
  /** Full commercial name ("iPhone 17 Pro"). */
  name: z.string(),
  /** Short tag used in the hook title ("17 Pro"). */
  shortName: z.string(),
  colorName: z.string(),
  /** Main accent of this product (lighting, text tints, bars). */
  accent: zColor(),
  /** Deeper version of the accent for glows. */
  glow: zColor(),
  /** Colour of the metal frame / rail (2.5D thickness). */
  frame: zColor(),
  price: z.object({
    currency: z.string(),
    /** Empty string → show `fallbackLabel` instead of a number. */
    amount: z.string(),
    fallbackLabel: z.string(),
  }),
  storage: z.string(),
  assets: z.object({
    /** Front, split in two layers so the screen can be animated under the island/notch. */
    frontUnder: z.string(),
    frontOver: z.string(),
    frontAspect: z.number(),
    /** Screen and body rectangles as fractions of the front image (r = radius / width). */
    screen: rect.nullable(),
    body: rect,
    back: z.string(),
    backAspect: z.number(),
    /** Close-up of the camera module and the lens centres (fractions of that image). */
    camera: z.string(),
    cameraAspect: z.number(),
    lenses: z.array(point),
    /** Optional GLB inside /public (switches the hero to real 3D when set). */
    model3d: z.string(),
  }),
  /** depth / width, for the rotating slab. */
  thickness: z.number(),
  design: z.array(z.string()),
  cameraTitle: z.string(),
  cameraFeatures: z.array(z.string()),
  /** Max optical-quality zoom (drives the reach graphic). */
  zoomReach: z.number(),
  chip: z.object({ name: z.string(), tagline: z.string(), highlights: z.array(z.string()) }),
  buyer: z.object({ headline: z.string(), uses: z.array(z.string()) }),
});

export const comparisonSchema = z.object({
  left: productSchema,
  right: productSchema,
  copy: z.object({
    hookTitle: z.object({ left: z.string(), versus: z.string(), right: z.string() }),
    hookSubtitle: z.string(),
    sharedTitle: z.string(),
    /** value: big figure shown on both screens; label: full line in the list. */
    shared: z.array(z.object({ value: z.string(), label: z.string() })).min(1).max(5),
    designEyebrow: z.string(),
    camerasEyebrow: z.string(),
    zoomTitle: z.string(),
    camerasOutro: z.string(),
    performanceEyebrow: z.string(),
    conceptualNote: z.string(),
    buyerEyebrow: z.string(),
    idealFor: z.string(),
    finalTitle: z.string(),
    cta: z.string(),
  }),
  brand: z.object({
    storeName: z.string(),
    /** Path in /public (light logo on transparent). Empty → text wordmark. */
    logo: z.string(),
    whatsapp: z.string(),
  }),
  colors: z.object({
    background: zColor(),
    text: zColor(),
    muted: zColor(),
    ctaBackground: zColor(),
    ctaText: zColor(),
  }),
  music: z.object({
    enabled: z.boolean(),
    src: z.string(),
    startSec: z.number(),
    volume: z.number().min(0).max(1),
  }),
  timing: z.object({
    durationSec: z.number(),
    bpm: z.number(),
    beatOffsetSec: z.number(),
    /** Start beat of each of the 7 scenes (first is 0). */
    sceneStartBeats: z.array(z.number()).length(7),
    /** Overlap frames of the 6 transitions (centred on each cut). */
    transitionFrames: z.array(z.number()).length(6),
  }),
  sfx: z.object({
    enabled: z.boolean(),
    volume: z.number(),
    impact: z.string(),
    sub: z.string(),
    whoosh: z.string(),
    whooshSoft: z.string(),
    shimmer: z.string(),
    pulse: z.string(),
    hit: z.string(),
  }),
  debugSafeZones: z.boolean(),
});

export type ComparisonConfig = z.infer<typeof comparisonSchema>;
export type ProductConfig = z.infer<typeof productSchema>;
