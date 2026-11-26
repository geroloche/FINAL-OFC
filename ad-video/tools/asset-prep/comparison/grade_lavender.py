"""Grade the iPhone 17 Lavender photo so it sits next to the Pro render without looking inferior:
slight contrast + saturation (the Lavender glass reads lilac, not grey) and an unsharp mask.
Usage: python3 grade_lavender.py <lav_rear.png> <out_dir>"""
import sys
from PIL import Image, ImageEnhance, ImageFilter
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGBA')
rgb, a = im.convert('RGB'), im.getchannel('A')
rgb = ImageEnhance.Contrast(rgb).enhance(1.14)
rgb = ImageEnhance.Color(rgb).enhance(1.35)
rgb = ImageEnhance.Brightness(rgb).enhance(1.03)
rgb = rgb.filter(ImageFilter.UnsharpMask(radius=2.2, percent=90, threshold=2))
g = Image.merge('RGBA', (*rgb.split(), a))
g.resize((1400, round(1400 * g.height / g.width)), Image.LANCZOS).save(f'{out}/back.png', optimize=True)
g.crop((0, 0, 1000, 1450)).filter(ImageFilter.UnsharpMask(radius=1.6, percent=60, threshold=2)).save(f'{out}/camera.png', optimize=True)
print('ok')
