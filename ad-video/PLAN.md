# PLAN — ProductComparison · «¿iPhone 17 o 17 Pro?»

Reel 1080×1920 · 30 s · 30 fps (900 fotogramas) · H.264 + AAC · Reels / TikTok / WhatsApp.

## 1. Skills

| Skill | Origen | Instalación | Uso en este proyecto |
|---|---|---|---|
| `remotion-best-practices` | remotion-dev/skills | `npx remotion skills add` (ejecuta `skills@1.7.0 add remotion-dev/skills`, revisado antes de correrlo) | Router general: Studio, estructura |
| `remotion-markup` | remotion-dev/skills | ídem | `interpolate`/`Easing`, `TransitionSeries` ([transitions.md](.agents/skills/remotion-markup/transitions.md)), [3d.md](.agents/skills/remotion-markup/3d.md) (ThreeCanvas, sin `useFrame`), [multi-scene-video.md](.agents/skills/remotion-markup/multi-scene-video.md), fuentes locales |
| `remotion-create` | remotion-dev/skills | ídem | Registro de la composición `ProductComparison` |
| `remotion-render` | remotion-dev/skills | ídem | Render H.264/AAC, CRF, stills |
| `remotion-studio` | remotion-dev/skills | ídem | Previsualización y verificación de carga |
| `remotion-docs` | remotion-dev/skills | ídem | Consulta de API |
| `video-shotcraft` | Vincentwei1021/video-shotcraft (Apache-2.0, verificado: repo público, licencia, último commit 2026-11-25, scripts revisados) | `npx skills@1.7.0 add Vincentwei1021/video-shotcraft` | Dirección: storyboard, reglas estéticas (R/Q/S/C), recetas de luz, transiciones, macro, sincronización musical, SFX de Freesound |

Las seis skills pedidas existen con esos nombres exactos en el repo oficial; el repo trae además `captions`, `elements`, `interactivity`, `license`, `maps`, `multimedia`, `saas`, `upgrade`, que no se usan acá. `video-shotcraft` (57 MB) se reinstala desde `skills-lock.json` y no se versiona.

## 2. Técnicas seleccionadas (recetas Shotcraft → escena)

| Escena | Receta / regla | Adaptación |
|---|---|---|
| 1 Gancho | `light-play-moves` A (luz que revela) + `spotlight-hero-card` (arco completo) + R4 (1 impacto de cuadro completo) | Dos rim lights de color (lavanda izq., naranja der.) recorren cada equipo; entrada sincronizada en el primer kick |
| 2 Parecidos | `blur-slide` (texto), `pill-slot-cycle` (una cifra por beat) | Las cifras compartidas aparecen **en las pantallas de ambos equipos a la vez**: "lo mismo en los dos" sin tabla |
| 3 Diseño | `tension-camera-moves` A (órbita), `light-play-moves` B (sheen, 1 vez), Q7 (material + volumen) | Giro sincronizado frente→dorso con espesor real (canto metálico en capas), barrido metálico, foco al módulo |
| 4 Cámaras | `depth-layer-moves` (DoF), callouts, `shot-transitions` C (match cut) | Macro de cada módulo con callouts anclados a las lentes; gráfico de alcance 1×–8× |
| 5 Potencia | `glow-flyline-moves`, `fui-hud-moves` (sobrio) | Chips **conceptuales** (rotulados como tales) + flujo térmico abstracto de la cámara de vapor |
| 6 Estilo | `title-demote-to-label`, `word-relay` | Dos columnas con equipo en 3/4, un titular por lado, 3 usos por lado |
| 7 Cierre | `outro` hold ≥1 s (R1), `tension-camera-moves` B (pull-back), sheen en precio | Equipos sobre piso negro con reflejo, precios, CTA WhatsApp, logo |

Reglas transversales: sin shake (Q3), ≤2 efectos de brillo puntuales (Q4), texto de lectura ≥56 px y auxiliar ≥32 px (Q11), cortes en beat y SFX anclados a fotogramas (S2, S5), render determinista.

## 3. Recursos visuales (todos con licencia que permite uso comercial; ver `CREDITS.md`)

| Necesidad | Recurso | Licencia |
|---|---|---|
| iPhone 17 Lavender — dorso | "Lavender iPhone 17 (cropped).jpg", Ahmad Ali Karim (Wikimedia Malaysia) | CC0 |
| iPhone 17 — frente | "IPhone 17 Vector.svg", Rafael Fernandez | CC BY-SA 4.0 |
| iPhone 17 Pro Cosmic Orange — dorso | "IPhone 17 Pro.png", Eugen Prostakov | CC BY 4.0 |
| iPhone 17 Pro — frente | "IPhone 17 Pro Vector.svg", Rafael Fernandez | CC BY-SA 4.0 |
| Laterales | Se generan en 2.5D con canto metálico en capas (espesores reales: 7,95 mm y 8,75 mm) | — |
| Módulos de cámara | Recortes en alta resolución de los dorsos | — |

**Modelos 3D**: no se encontró ningún GLB/GLTF fiel del iPhone 17 / 17 Pro con licencia comercial verificable (los de marketplaces son de pago o con licencia editorial). Se usa 2.5D; `ProductModel.tsx` soporta GLB para cuando el comercio consiga uno.

## 4. Storyboard (cortes en beat · tema 117,08 BPM, 1 beat = 15,37 f)

Los cortes se desplazan como máximo 12 f de los tiempos del brief para caer en el beat.

| # | Escena | Fotogramas | Beats | Contenido |
|---|---|---|---|---|
| 1 | Intro | 0–91 | 0–6 | Negro → impacto grave → rim lights lavanda/naranja → ambos flotan al centro. «17 vs. 17 Pro» / «¿Cuál es para vos?» |
| 2 | SharedFeatures | 92–214 | 6–14 | Frentes alineados. «Más parecidos que nunca.» Cifras en ambas pantallas: 6,3″ OLED · 120 Hz ProMotion · 18 MP frontal · 256 GB |
| 3 | Design | 215–337 | 14–22 | Giro sincronizado al dorso, barrido metálico, materiales por lado |
| 4 | Cameras | 338–491 | 22–32 | Macros con callouts; alcance 2× vs 8×; «Más posibilidades. Más creatividad.» |
| 5 | Performance | 492–629 | 32–41 | A19 / A19 Pro (conceptual), GPU 6 núcleos, cámara de vapor, flujo térmico |
| 6 | BuyerProfile | 630–752 | 41–49 | «Todo lo que necesitás.» / «Para ir un paso más allá.» + usos |
| 7 | FinalCTA | 753–899 | 49–58,5 | Plano héroe, precios, «Dos grandes opciones. Vos elegís.», CTA WhatsApp, logo |

## 5. Arquitectura

```
src/compositions/ProductComparison/
  index.tsx        TransitionSeries de 7 escenas; transiciones centradas en cada beat
  config.ts        datos del anuncio (productos, textos, precios, colores, música, tiempos)
  schema.ts        zod: valida config y expone props en Studio
  scenes/          Intro, SharedFeatures, Design, Cameras, Performance, BuyerProfile, FinalCTA
  components/      ProductModel (GLB/R3F), ProductImage (2.5D), CinematicCamera, StudioLighting,
                   AnimatedText, FeatureCallout, PriceReveal, LogoReveal
  utils/           animations.ts (easing, ramp), timing.ts (grilla de beats → cortes), transitions.ts
public/products/<id>/ · public/models/ · public/audio/ · public/branding/
```

Ningún componente reutilizable menciona "iPhone": nombres, cifras, colores y textos salen de `config.ts`.

## 6. Render

1. `tsc --noEmit` + `remotion studio` (verificar carga).
2. Stills de cada escena → `out/comparison-qa/` + contact sheet.
3. Preview completo (`--scale=0.5`) → revisión de ritmo y audio.
4. Revisión independiente (checklists de video-shotcraft) → correcciones.
5. Final: H.264 CRF 16, AAC 48 kHz, masterizado −1 dBTP → `out/iphone-17-vs-iphone-17-pro-premium.mp4`.
