import type { AdConfig } from './schema';
import { iphoneAd } from './iphone';

/** Every saved ad. Add new configs here (key = composition suffix). */
export const ads: Record<string, AdConfig> = {
  iphone: iphoneAd,
};

/** The config rendered by the default "ProductAd" composition. */
export const activeAd: AdConfig = iphoneAd;
