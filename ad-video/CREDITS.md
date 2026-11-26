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
