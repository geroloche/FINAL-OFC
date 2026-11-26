import type { AdConfig } from './schema';

/**
 * iPhone · USD 850 — Instagram Reels ad.
 * Duplicate this file to make a new ad (see README → "Nuevo producto").
 */
export const iphoneAd: AdConfig = {
  product: {
    name: 'iPhone',
    model: '',
    currency: 'USD',
    price: '850',
    priceNote: '',
  },

  copy: {
    scene1: 'No es un celular más.',
    scene2: 'Cada detalle importa.',
    scene3Words: ['Diseño.', 'Potencia.', 'Experiencia.'],
    scene4: 'Tu próximo iPhone.',
    availability: 'Disponible ahora.',
    cta: 'Consultanos por WhatsApp',
  },

  brand: {
    // TODO(comercio): reemplazar por el nombre / logo / número reales.
    storeName: 'TU TIENDA',
    logo: '',
    whatsappNumber: '+54 9 11 0000-0000',
    showWhatsappIcon: true,
  },

  colors: {
    background: '#000000',
    text: '#f5f5f7',
    textMuted: '#a1a1a6',
    metalLight: '#f4f4f6',
    metalMid: '#a7a9ae',
    metalDark: '#5d6066',
    light: '#e9eef7',
    ctaBackground: '#f5f5f7',
    ctaText: '#0b0b0c',
  },

  visual: {
    mode: 'images',
    front: {
      under: 'products/iphone/front-under.svg',
      over: 'products/iphone/front-over.svg',
      screen: { x: 0.04372, y: 0.0162, w: 0.91257, h: 0.96759, radius: 0.1416 },
      body: { x: 0.00657, y: 0.00059, w: 0.98686, h: 0.99882, radius: 0.1659 },
    },
    rear: 'products/iphone/rear.png',
    macro: 'products/iphone/camera-macro.png',
    macroFocusFrom: { x: 0.61, y: 0.22 },
    macroFocusTo: { x: 0.3, y: 0.54 },
    aspect: 0.4877,
    thickness: 0.105,
    cornerRadius: 0.165,
    model3d: '',
    model3dYawOffset: 0,
  },

  music: {
    enabled: true,
    // "Cat Walk" — Arulo (Mixkit Stock Music Free License). First drop kick at 29.565 s → lands at 6.00 s.
    src: 'audio/bgm/cat-walk.mp3',
    startSec: 23.565,
    volume: 0.72,
  },

  timing: {
    bpm: 129.99,
    beatOffsetSec: 0,
    scene2Beat: 7.5, // 3.46 s — build-up accent (off-beat)
    scene3Beat: 13, // 6.00 s — the drop
    scene4Beat: 21, // 9.69 s
    scene5Beat: 26, // 12.00 s
    wordEveryBeats: 2,
  },

  sfx: {
    enabled: true,
    volume: 1,
    whooshSoft: 'audio/sfx/fs-648614.mp3',
    whooshLight: 'audio/sfx/fs-701104.mp3',
    subDrop: 'audio/sfx/fs-856174.mp3',
    hit: 'audio/sfx/fs-757896.mp3',
    stab: 'audio/sfx/fs-736850.mp3',
  },

  debugSafeZones: false,
};
