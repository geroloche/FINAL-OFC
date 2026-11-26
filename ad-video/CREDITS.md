# Créditos y licencias de los recursos

Leé esto antes de publicar. Varias licencias piden **atribución**, y dos imágenes son
**CC BY-SA** (ver "Uso comercial").

## Imágenes del producto (Wikimedia Commons)

| Archivo en el proyecto | Original | Autor | Licencia | Cambios |
|---|---|---|---|---|
| `public/products/iphone/front-under.svg`, `front-over.svg` | [IPhone 16 Pro Vector.svg](https://commons.wikimedia.org/wiki/File:IPhone_16_Pro_Vector.svg) | Rafael Fernandez | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Marco recoloreado de Desert Titanium a titanio plateado; dividido en dos capas (cuerpo / Dynamic Island) para animar la pantalla; pantalla en negro. Script: `tools/asset-prep/front.py` |
| `public/products/iphone/rear.png` | [IPhone 16 Pro Max Desert Titanium Rear.png](https://commons.wikimedia.org/wiki/File:IPhone_16_Pro_Max_Desert_Titanium_Rear.png) | Padgriffin | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Perspectiva rectificada, recorte con alfa, desaturado a titanio plateado. Scripts: `tools/asset-prep/rear.py`, `grade.py` |
| `public/products/iphone/camera-macro.png` | [Camera of iPhone 16 Pro.jpg](https://commons.wikimedia.org/wiki/File:Camera_of_iPhone_16_Pro.jpg) | Kyu3a | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Recorte (sin la mano ni el fondo), máscara del borde superior, gradación a plateado. Script: `tools/asset-prep/camera_macro.py` |

Texto sugerido para la descripción del post:

> Imágenes del producto: "IPhone 16 Pro Vector" por Rafael Fernandez (CC BY-SA 4.0), "iPhone 16 Pro Max Desert Titanium Rear" por Padgriffin (CC BY 4.0), "Camera of iPhone 16 Pro" por Kyu3a (CC BY-SA 4.0), vía Wikimedia Commons, modificadas. Música: "Cat Walk" de Arulo (Mixkit).

## Audio

- **Música**: "Cat Walk" de Arulo. [Mixkit Stock Music Free License](https://mixkit.co/license/#musicFree): uso comercial permitido y sin atribución obligatoria. No se puede redistribuir el tema suelto ni registrarlo en Content ID. Origen: `https://assets.mixkit.co/music/371/371.mp3`. Se usa el tramo 23.341 s → 38.341 s.
- **Efectos de sonido**: 4 sonidos **CC0** de Freesound. Detalle en `public/audio/sfx/FREESOUND-CREDITS.md`; procedencia, hashes y mediciones en `audio-manifest.json`.

## Tipografía e íconos

- **Inter** (variable), SIL Open Font License 1.1: `public/fonts/Inter-OFL-LICENSE.txt`.
- **Glifo de WhatsApp**: [Simple Icons](https://simpleicons.org) (CC0). WhatsApp es marca de WhatsApp LLC; acá solo indica el canal de contacto.

## Código

Las técnicas de animación (blur-slide, sheen, borde metálico en capas, compensación de audio,
tabla de SFX anclada a fotogramas) se adaptaron de
[video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) (Apache-2.0).
`src/lib/ease.ts` deriva de su `Polish.tsx`.

## Marcas y uso comercial

- *iPhone* y el logo de Apple son marcas de Apple Inc. El anuncio es de un revendedor que
  ofrece el producto, y no implica relación con Apple. El logo de Apple aparece en la foto
  trasera real del equipo.
- **CC BY-SA**: el vector frontal y la foto macro tienen *ShareAlike*. Las versiones modificadas
  de esos archivos se distribuyen bajo CC BY-SA 4.0. Es razonable entender que un video que las
  incorpora también es una adaptación, así que conviene acreditarlas en el post. **Para un anuncio
  pago o una campaña recurrente, lo más simple y seguro es reemplazar las tres imágenes por fotos
  propias del equipo que vendés** (ver README → "Fotos propias"). El código no cambia.
- Las imágenes muestran un iPhone 16 Pro / Pro Max. Si vendés otro modelo, reemplazalas para
  no mostrar características físicas que tu equipo no tiene.

---

# ProductComparison · iPhone 17 vs. iPhone 17 Pro

## Imágenes (Wikimedia Commons)

| Archivo en el proyecto | Original | Autor | Licencia | Cambios |
|---|---|---|---|---|
| `public/products/iphone-17/back.png`, `camera.png` | [Lavender iPhone 17 (cropped).jpg](https://commons.wikimedia.org/wiki/File:Lavender_iPhone_17_(cropped).jpg) | Ahmad Ali Karim (Wikimedia Malaysia) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Recorte con alfa; franja inferior tapada por el soporte de la tienda reconstruida espejando la esquina superior. Script: `tools/asset-prep/comparison/lavender_rear.py` |
| `public/products/iphone-17/front-under.svg`, `front-over.svg` | [IPhone 17 Vector.svg](https://commons.wikimedia.org/wiki/File:IPhone_17_Vector.svg) | Rafael Fernandez | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Separado en dos capas (cuerpo / Dynamic Island), pantalla en negro. Script: `tools/asset-prep/comparison/split_front.py` |
| `public/products/iphone-17-pro/back.png`, `camera.png` | [IPhone 17 Pro.png](https://commons.wikimedia.org/wiki/File:IPhone_17_Pro.png) | Eugen Prostakov | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Recorte del módulo de cámaras para la macro |
| `public/products/iphone-17-pro/front-under.svg`, `front-over.svg` | [IPhone 17 Pro Vector.svg](https://commons.wikimedia.org/wiki/File:IPhone_17_Pro_Vector.svg) | Rafael Fernandez | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Separado en dos capas, pantalla en negro |

Texto sugerido para el post:

> Imágenes: "IPhone 17 Vector" y "IPhone 17 Pro Vector" por Rafael Fernandez (CC BY-SA 4.0), "IPhone 17 Pro" por Eugen Prostakov (CC BY 4.0), "Lavender iPhone 17" por Ahmad Ali Karim (CC0), vía Wikimedia Commons, modificadas. Música: "Autofahren" de Mauro Urbina (Mixkit).

Notas:
- El render del 17 Pro figura en Commons como obra propia del autor ("Own work"). Lleva en letra mínima "Designed by Eugen Prostakov", que en el video no se llega a leer.
- **Modelos 3D**: no se encontró ningún GLB/GLTF del iPhone 17 / 17 Pro con licencia comercial verificable (los de CGTrader/TurboSquid son de pago o de uso editorial). El proyecto acepta uno en `assets.model3d` (ver README).
- Lo de CC BY-SA del primer anuncio aplica igual acá: para pauta paga, lo más seguro es usar fotos propias.

## Audio

- **Música**: "Autofahren", Mauro Urbina — [Mixkit Stock Music Free License](https://mixkit.co/license/#musicFree) (uso comercial, sin atribución obligatoria). `https://assets.mixkit.co/music/770/770.mp3`. Tramo 49.318 s → 79.318 s.
- **SFX** (todos CC0, Freesound): `public/audio/comparison/sfx/FREESOUND-CREDITS.md` + `audio-manifest.json`.

## Especificaciones

Verificadas el 2026-11-26 en [apple.com/iphone-17/specs](https://www.apple.com/iphone-17/specs/) y [support.apple.com/125090](https://support.apple.com/125090) (iPhone 17 Pro, tech specs).
La página de especificaciones del 17 Pro en apple.com redirige a la línea actual: Apple ya vende el iPhone 18 Pro.
Los chips de la escena 5 son una **representación conceptual** (así se rotula en pantalla), no fotos del silicio. La cantidad de núcleos de GPU (5 y 6) sale de las specs oficiales.
