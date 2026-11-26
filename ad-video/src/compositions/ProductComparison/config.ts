import type { ComparisonConfig } from './schema';

/**
 * iPhone 17 (Lavender) vs iPhone 17 Pro (Cosmic Orange).
 * Specs checked on 2026-11-26 against apple.com/iphone-17/specs and support.apple.com/125090.
 * To make another comparison, copy this file (see README → "Nueva comparativa").
 */
export const iphone17VsPro: ComparisonConfig = {
  left: {
    name: 'iPhone 17',
    shortName: '17',
    colorName: 'Lavender',
    accent: '#c7b4f0',
    glow: '#8c6fd8',
    frame: '#b4a6c6',
    price: { currency: 'USD', amount: '850', fallbackLabel: 'Consultá precio' },
    storage: '256 GB',
    assets: {
      frontUnder: 'products/iphone-17/front-under.svg',
      frontOver: 'products/iphone-17/front-over.svg',
      frontAspect: 72.5 / 150,
      screen: { x: 0.0402, y: 0.01643, w: 0.9197, h: 0.96713, r: 0.1434 },
      body: { x: 0.00616, y: 0, w: 0.98768, h: 1, r: 0.17746 },
      back: 'products/iphone-17/back.png',
      backAspect: 1400 / 2936,
      camera: 'products/iphone-17/camera.png',
      cameraAspect: 1000 / 1450,
      lenses: [
        { x: 0.31, y: 0.215 },
        { x: 0.31, y: 0.526 },
      ],
      model3d: '',
    },
    thickness: 7.95 / 71.5,
    design: ['Diseño de aluminio', 'Vidrio con color', 'Ligero y minimalista'],
    cameraTitle: 'iPhone 17',
    cameraFeatures: ['2 cámaras de 48 MP', 'Zoom 2x de calidad óptica', 'Video 4K a 60 fps'],
    zoomReach: 2,
    chip: { name: 'A19', tagline: 'Potencia para todos los días.', highlights: [] },
    buyer: { headline: 'Todo lo que necesitás.', uses: ['Redes sociales', 'Fotografía', 'Uso diario'] },
  },
  right: {
    name: 'iPhone 17 Pro',
    shortName: '17 Pro',
    colorName: 'Cosmic Orange',
    accent: '#ff9a52',
    glow: '#e2631d',
    frame: '#d8702f',
    // TODO(comercio): cargar el precio del Pro cuando esté confirmado (vacío = "Consultá precio").
    price: { currency: 'USD', amount: '', fallbackLabel: 'Consultá precio' },
    storage: '256 GB',
    assets: {
      frontUnder: 'products/iphone-17-pro/front-under.svg',
      frontOver: 'products/iphone-17-pro/front-over.svg',
      frontAspect: 72.5 / 150,
      screen: { x: 0.0402, y: 0.01643, w: 0.9197, h: 0.96713, r: 0.1434 },
      body: { x: 0.00616, y: 0, w: 0.98768, h: 1, r: 0.17746 },
      back: 'products/iphone-17-pro/back.png',
      backAspect: 730 / 1500,
      camera: 'products/iphone-17-pro/camera.png',
      cameraAspect: 730 / 480,
      lenses: [
        { x: 0.203, y: 0.296 },
        { x: 0.203, y: 0.694 },
        { x: 0.442, y: 0.494 },
      ],
      model3d: '',
    },
    thickness: 8.75 / 71.9,
    design: ['Unibody de aluminio', 'Dorso Ceramic Shield', 'Nuevo diseño Pro'],
    cameraTitle: 'iPhone 17 Pro',
    cameraFeatures: ['3 cámaras de 48 MP', 'Teleobjetivo óptico 4x', 'Zoom 8x de calidad óptica', 'Video 4K hasta 120 fps'],
    zoomReach: 8,
    chip: {
      name: 'A19 Pro',
      tagline: 'Rendimiento profesional.',
      highlights: ['GPU de 6 núcleos', 'Refrigeración por cámara de vapor', 'Rendimiento sostenido en tareas exigentes'],
    },
    buyer: {
      headline: 'Para ir un paso más allá.',
      uses: ['Creadores de contenido', 'Fotografía avanzada', 'Gaming exigente'],
    },
  },
  copy: {
    hookTitle: { left: '17', versus: 'vs.', right: '17 Pro' },
    hookSubtitle: '¿Cuál es para vos?',
    sharedTitle: 'Más parecidos que nunca.',
    // value = big figure on BOTH screens; label = full line in the list under the devices
    shared: [
      { value: '6,3″', label: 'Pantalla OLED de 6,3″' },
      { value: '120 Hz', label: 'ProMotion hasta 120 Hz' },
      { value: '18 MP', label: 'Cámara frontal de 18 MP' },
      { value: '256 GB', label: 'Almacenamiento desde 256 GB' },
    ],
    designEyebrow: 'Diseño',
    camerasEyebrow: 'Cámaras',
    zoomTitle: 'Zoom de calidad óptica',
    camerasOutro: 'Más posibilidades. Más creatividad.',
    performanceEyebrow: 'Potencia',
    conceptualNote: 'Representación conceptual',
    buyerEyebrow: 'Elegí según tu estilo',
    idealFor: 'Ideal para',
    finalTitle: 'Dos grandes opciones. Vos elegís.',
    cta: 'Consultanos por WhatsApp',
  },
  brand: {
    // TODO(comercio): reemplazar por los datos reales.
    storeName: 'TU TIENDA',
    logo: '',
    whatsapp: '+54 9 11 0000-0000',
  },
  colors: {
    background: '#000000',
    text: '#f5f5f7',
    muted: '#a1a1a6',
    ctaBackground: '#f5f5f7',
    ctaText: '#0b0b0c',
  },
  music: {
    enabled: true,
    // "Autofahren" — Mauro Urbina (Mixkit Stock Music Free License). Starts on a kick.
    src: 'audio/comparison/autofahren.mp3',
    startSec: 49.318,
    volume: 0.8,
  },
  timing: {
    durationSec: 30,
    bpm: 117.077,
    beatOffsetSec: 0,
    sceneStartBeats: [0, 6, 14, 22, 32, 41, 49],
    // 2 f = cut on the kick (devices keep their pose); longer ones are real camera moves
    transitionFrames: [2, 2, 8, 12, 8, 2],
  },
  sfx: {
    enabled: true,
    volume: 1,
    impact: 'audio/comparison/sfx/fs-736850.mp3',
    sub: 'audio/comparison/sfx/fs-856174.mp3',
    whoosh: 'audio/comparison/sfx/fs-701104.mp3',
    whooshSoft: 'audio/comparison/sfx/fs-648614.mp3',
    shimmer: 'audio/comparison/sfx/fs-879797.mp3',
    pulse: 'audio/comparison/sfx/fs-840164.mp3',
    hit: 'audio/comparison/sfx/fs-757896.mp3',
  },
  debugSafeZones: false,
};
