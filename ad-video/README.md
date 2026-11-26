# Anuncio cinematográfico de producto (Remotion) · iPhone USD 850

Reel vertical 1080×1920, 15 s a 30 fps, para Instagram. Las animaciones leen todo de un único
archivo de configuración, así que el mismo proyecto genera anuncios de celulares, consolas,
auriculares, etc. sin tocar código.

**Videos finales**

- `out/iphone-850-reels.mp4`: versión final con música y SFX (−13.5 LUFS, pico −1.3 dBTP).
- `out/iphone-850-reels-sin-musica.mp4`: el mismo montaje solo con SFX, por si querés usar un audio de tendencia de Instagram.

## Estructura

```
ad-video/
├─ src/
│  ├─ config/
│  │  ├─ schema.ts        ← qué se puede configurar (zod; editable en Remotion Studio)
│  │  ├─ iphone.ts        ← ESTE anuncio: textos, precio, colores, imágenes, música, tiempos
│  │  └─ index.ts         ← lista de anuncios + cuál renderiza "ProductAd"
│  ├─ timeline.ts         ← cortes calculados desde la grilla de beats (fuente única de tiempos)
│  ├─ scenes/
│  │  ├─ Scene1Reveal.tsx   1 · luz que recorre los bordes y revela la silueta
│  │  ├─ Scene2Macro.tsx    2 · macro del módulo de cámaras (rack focus + reflejo metálico)
│  │  ├─ HeroSequence.tsx   3→5 · rig continuo: flotación + giro, vista frontal, plano final
│  │  └─ OfferCard.tsx      5 · nombre, precio (con un único brillo), disponibilidad, CTA WhatsApp
│  ├─ components/
│  │  ├─ primitives.tsx     BlurWords, FrontDevice, DeviceSlab (2.5D con espesor real), luces, grano
│  │  └─ ModelStage.tsx     modo 3D (GLB + React Three Fiber) para escenas 3–5
│  ├─ audio/Soundtrack.tsx  música + tabla central de SFX anclada a los cortes
│  └─ lib/ease.ts           curvas bezier, ramp, mulberry32
├─ public/
│  ├─ products/iphone/      front-under.svg, front-over.svg, rear.png, camera-macro.png
│  ├─ audio/bgm/            música
│  ├─ audio/sfx/            SFX CC0 + audio-manifest.json + FREESOUND-CREDITS.md
│  └─ fonts/                Inter (OFL)
├─ tools/
│  ├─ qa-stills.mjs         fotogramas de control → out/qa/<tag>/
│  ├─ contact.py            hoja de contactos de esos fotogramas
│  ├─ master-audio.sh       limitador true-peak −1 dBTP (el video se copia sin recomprimir)
│  ├─ beat-analysis.py      BPM y fase de la música (librosa)
│  ├─ beat-energy.py        energía y kick por beat (para encontrar el drop)
│  └─ asset-prep/           scripts que generaron las imágenes del producto
├─ props-nobgm.json         override para la versión sin música
├─ CREDITS.md               licencias y atribuciones (leer antes de publicar)
└─ out/                     videos finales
```

## Uso

```bash
npm install
npm run studio          # previsualizar y editar props en vivo (http://localhost:3000)
npm run render          # → out/video.mp4 (render + masterizado de audio)
npm run render:nobgm    # → out/video-sin-musica.mp4
npm run qa -- v1        # fotogramas de control en out/qa/v1/
python3 tools/contact.py v1 5   # hoja de contactos out/qa/v1/contact.jpg
```

Requisitos: Node 18+ y ffmpeg (para `master-audio.sh`). La primera vez, Remotion descarga su propio Chromium headless.

## Storyboard implementado

Cada corte cae a ≤0.4 fotogramas de un golpe de bombo de la música (130 BPM, medido sobre el audio). El primer kick del drop coincide con la escena 3.

| # | Tiempo | Imagen | Texto | Sonido |
|---|---|---|---|---|
| 1 | 0.00–3.46 s | Negro. Una luz recorre el contorno del equipo una vuelta y deja el filo encendido; el cuerpo emerge de la oscuridad. Dolly-out lento y empuje con desenfoque al final. | No es un celular más. | Intro musical. Whoosh que llega al corte |
| 2 | 3.46–6.00 s | Macro de las cámaras: push-in, deriva diagonal, rack focus entre flash y lente, reflejo metálico que barre la superficie. Fundido a negro. | Cada detalle importa. | |
| 3 | 6.00–9.69 s | **Drop**: el equipo aparece ya iluminado en el golpe, sube y flota girando −16°→12°. Un reflejo especular lo recorre. La key light cruza de izquierda a derecha (fría → neutra), con reflejo en piso negro. | Diseño. / Potencia. / Experiencia. (una palabra cada 2 beats) | Sub-drop + golpe de medios |
| 4 | 9.69–12.00 s | El giro se acelera con desenfoque de movimiento, pasa de canto (espesor metálico) y termina en la vista frontal a casi toda la altura. El texto aparece *en la pantalla del equipo*. | Tu próximo iPhone. | Whoosh al pasar de canto |
| 5 | 12.00–15.00 s | El equipo se aleja y sube bajo una luz cenital, con el logo del comercio en pantalla. El precio aterriza en el beat, seguido de un único brillo y el CTA. Más de 1.5 s quieto al final. | iPhone · USD 850 · Disponible ahora. · Consultanos por WhatsApp + número | Impacto en el precio (graves + medios), fade-out de 1.5 s |

Zonas seguras de Reels (`SAFE` en `timeline.ts`): todo el texto queda entre y=250 y y=1520,
lejos de la columna derecha de botones. Para verlas, activá `debugSafeZones: true` en Studio o
corré `node tools/qa-stills.mjs safe 400 --safe`.

## Nuevo producto (sin reprogramar)

1. **Recursos** en `public/products/<producto>/`:
   - *Frente*: una imagen (SVG/PNG con transparencia). Si tiene pantalla, dividila en dos capas:
     `under` (cuerpo con la pantalla en negro) y `over` (lo que va encima de la pantalla: isla,
     notch). Si el producto no tiene pantalla, usá solo `under`, `over: ''` y `screen: null`.
   - *Trasera / vista alternativa* (`rear`): se usa en la rotación flotante.
   - *Macro* (`macro`): primer plano del detalle estrella, con transparencia donde termina el producto.
2. **Config**: copiá `src/config/iphone.ts` a `src/config/<producto>.ts` y cambiá:
   - `product`: nombre, modelo, moneda, precio y nota opcional (p. ej. "256 GB").
   - `copy`: los textos de cada escena (1 a 4 palabras en la escena 3).
   - `brand`: nombre del comercio, `logo` (ruta en /public, claro sobre transparente) y WhatsApp.
   - `colors`: fondo, textos, degradé metálico del precio, color de luz y del CTA.
   - `visual`: rutas, `aspect` (ancho/alto del frente), `thickness` (espesor/ancho),
     `cornerRadius`, rectángulo de `screen` y de `body` (fracciones de la imagen frontal) y
     puntos de foco de la macro.
   - `music` y `timing` (ver abajo).
3. Registralo en `src/config/index.ts` (`ads`) y, si querés, ponelo como `activeAd`.
4. `npm run qa -- prueba` → revisá la hoja de contactos → `npm run render`.

También podés renderizar sin editar código pasando un JSON:
`npx remotion render ProductAd out/x.mp4 --props=mi-anuncio.json`.
Las claves de primer nivel reemplazan los objetos completos (`product`, `copy`, …).

### Modo 3D (modelo real)

Si conseguís un GLB fiel del producto **con licencia comercial**, ponelo en `public/` y configurá
`visual.mode: 'model3d'`, `visual.model3d: 'products/x/modelo.glb'` (y `model3dYawOffset` si el
frente no mira a la cámara). Las escenas 3–5 rotan el modelo real con las mismas curvas. En
servidores sin GPU, renderizá con `--gl=swangle`. Las escenas 1–2 siguen usando el frente y la
macro.

### Música y sincronización

1. Elegí un tema con licencia comercial y copialo a `public/audio/bgm/`.
2. `python3 tools/beat-analysis.py tema.mp3` → BPM y fase (`t0`).
3. `python3 tools/beat-energy.py tema.mp3 <desde> <hasta> <t0> <segundos_por_beat>` → buscá el
   beat donde el kick salta (el drop).
4. `music.startSec` = tiempo del **primer kick** del drop − 6 s, para que el drop caiga en la escena 3.
   Verificá la fase filtrando graves (<150 Hz): `beat_track` puede devolver la grilla desfasada medio beat.
5. `timing.bpm` y los `sceneNBeat` (beats desde el inicio del anuncio). Con otro BPM, elegí los
   beats más cercanos a 3 s / 6 s / 10 s / 12 s.

Los SFX se recalculan solos desde los cortes (`src/audio/Soundtrack.tsx`). Si cambiás los
archivos de SFX, medí dónde está el pico de cada uno y actualizá `peak`.

## Control de calidad realizado

- Revisé fotogramas de cada escena en cada iteración (`out/qa/`) y una tira completa del MP4 final.
- Una revisión independiente (checklists de video-shotcraft) encontró estos problemas, ya corregidos: grilla de beats desfasada medio beat, un fotograma negro en el drop, giro que se leía como "tarjeta", bordes escalonados en el recorte trasero, SFX inaudibles en parlantes de celular, producto chico en el plano final, frase de la escena 4 con menos de 1 s de pausa, y texto auxiliar chico.
- Audio: −13.5 LUFS integrados, true peak −1.3 dBTP. Cada corte cae a ±0.4 fotogramas del kick.

## Fotos propias (recomendado para pauta)

Para resultados de agencia, fotografiá el equipo real sobre fondo negro mate con una sola luz
blanda lateral: frente con la pantalla apagada, dorso y macro de cámaras. Recortalos con
transparencia y reemplazá las tres rutas en la config. Así no dependés de licencias CC BY-SA y
mostrás exactamente el equipo que vendés. Ver `CREDITS.md`.

## Pendientes del comercio

- `brand.storeName` / `brand.logo` y `brand.whatsappNumber`: hoy son *placeholders*
  ("TU TIENDA", "+54 9 11 0000-0000").
- Las imágenes muestran un iPhone 16 Pro / Pro Max en titanio. Si vendés otro modelo, reemplazalas.
