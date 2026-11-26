import { z } from 'zod';
import { zColor } from '@remotion/zod-types';

/**
 * Everything an ad needs. Animations read ONLY from this object, so a new
 * product (phone, console, headphones…) is a new config file — no code edits.
 */

const point = z.object({ x: z.number().min(0).max(1), y: z.number().min(0).max(1) });

export const adSchema = z.object({
  product: z.object({
    /** Big name in the end card, e.g. "iPhone". */
    name: z.string(),
    /** Model line, e.g. "16 Pro". Empty string hides it. */
    model: z.string(),
    currency: z.string(),
    /** Shown as-is ("850", "1.299.999"). */
    price: z.string(),
    /** Optional small line under the price (e.g. "256 GB · Titanio natural"). */
    priceNote: z.string(),
  }),

  copy: z.object({
    scene1: z.string(),
    scene2: z.string(),
    /** Scene 3 words, revealed on consecutive beats. 1–4 words. */
    scene3Words: z.array(z.string()).min(1).max(4),
    scene4: z.string(),
    availability: z.string(),
    cta: z.string(),
  }),

  brand: z.object({
    storeName: z.string(),
    /** Path inside /public to a logo (svg/png, light on transparent). Empty → text wordmark. */
    logo: z.string(),
    whatsappNumber: z.string(),
    /** Show the WhatsApp glyph inside the CTA pill. */
    showWhatsappIcon: z.boolean(),
  }),

  colors: z.object({
    background: zColor(),
    text: zColor(),
    textMuted: zColor(),
    /** Light / mid / dark stops of the metallic gradient (price, edges). */
    metalLight: zColor(),
    metalMid: zColor(),
    metalDark: zColor(),
    /** Colour of edge light, key lights and glows. */
    light: zColor(),
    /** CTA pill colour. */
    ctaBackground: zColor(),
    ctaText: zColor(),
  }),

  visual: z.object({
    /**
     * "images": 2.5D layered images (parallax, stacked-edge thickness, light rigs).
     * "model3d": a GLB rendered with React Three Fiber (real rotations) for scenes 3–5.
     */
    mode: z.enum(['images', 'model3d']),
    /** Front of the device, two layers so the screen can be animated *under* the island/bezel. */
    front: z.object({
      under: z.string(),
      /** Optional overlay drawn above the screen (notch, island…). Empty → none. */
      over: z.string(),
      /** Screen rectangle as fractions of the front image; null → product has no screen. */
      screen: z
        .object({ x: z.number(), y: z.number(), w: z.number(), h: z.number(), radius: z.number() })
        .nullable(),
      /** Body outline (fractions of the front image) traced by the scene-1 edge light. */
      body: z.object({ x: z.number(), y: z.number(), w: z.number(), h: z.number(), radius: z.number() }),
    }),
    /** Back view used for the floating rotation. Empty → front is used. */
    rear: z.string(),
    /** Close-up / detail photo for scene 2 (transparent where the product ends). */
    macro: z.string(),
    /** Focus pull in the macro: from → to (fractions of the macro image). */
    macroFocusFrom: point,
    macroFocusTo: point,
    /** width / height of the product outline. */
    aspect: z.number(),
    /** depth / width (thickness rendered on the rotating slab). */
    thickness: z.number(),
    /** Corner radius as a fraction of the width. */
    cornerRadius: z.number(),
    /** GLB path inside /public, used when mode = "model3d". */
    model3d: z.string(),
    /** Optional rotation offset (radians) applied to the GLB so its front faces the camera. */
    model3dYawOffset: z.number(),
  }),

  music: z.object({
    enabled: z.boolean(),
    src: z.string(),
    /** Second inside the track where the ad starts. */
    startSec: z.number(),
    volume: z.number().min(0).max(1),
  }),

  /** Beat grid that drives every cut. Measured with tools/beat-analysis.py. */
  timing: z.object({
    bpm: z.number(),
    /** Seconds from the ad start to beat 0 of the grid. */
    beatOffsetSec: z.number(),
    /** Scene starts in beats (scene 1 always starts at 0). */
    scene2Beat: z.number(),
    scene3Beat: z.number(),
    scene4Beat: z.number(),
    scene5Beat: z.number(),
    /** Beats between scene-3 words. */
    wordEveryBeats: z.number(),
  }),

  sfx: z.object({
    enabled: z.boolean(),
    volume: z.number().min(0).max(2),
    whooshSoft: z.string(),
    whooshLight: z.string(),
    subDrop: z.string(),
    hit: z.string(),
    /** Short mid-band transient layered on the big hits (audible on phone speakers). */
    stab: z.string(),
  }),

  /** Draws Instagram Reels safe-zone guides (never enable for final renders). */
  debugSafeZones: z.boolean(),
});

export type AdConfig = z.infer<typeof adSchema>;
