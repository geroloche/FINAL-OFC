import { staticFile } from 'remotion';
import { loadFont } from '@remotion/fonts';

/** Inter variable (SIL OFL 1.1), vendored in /public/fonts so renders never depend on the network. */
export const FONT = 'Inter Variable';
let loaded = false;
export const ensureFonts = () => {
  if (loaded) return;
  loaded = true;
  loadFont({ family: FONT, url: staticFile('fonts/inter-latin-wght-normal.woff2'), weight: '100 900', format: 'woff2' });
  loadFont({
    family: FONT, url: staticFile('fonts/inter-latin-ext-wght-normal.woff2'), weight: '100 900', format: 'woff2',
    unicodeRange: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF',
  });
};
ensureFonts();

/** Resolve a /public path (or pass a URL through). */
export const asset = (p: string) => (/^(https?:|data:)/.test(p) ? p : staticFile(p));
