"""iPhone 17 Lavender rear cut-out from "Lavender iPhone 17 (cropped).jpg" (CC0, Ahmad Ali Karim).
1. crop to the measured phone outline, 2. rebuild the bottom strip hidden by the store's chrome
stand by mirroring the clean top-right corner (plain glass + rail), 3. anti-aliased rounded-rect alpha.
Usage: python3 lavender_rear.py <src.jpg> <out.png>"""
import sys, cv2, numpy as np
src, out = sys.argv[1], sys.argv[2]
im = cv2.imread(src).astype(np.float32)
x0, x1, y0, y1, R = 102, 1852, 90, 3760, 300          # measured (saturation profile + circle fit)
ph = im[y0:y1, x0:x1].copy(); H, W = ph.shape[:2]
band = 400                                             # bracket covers the last ~380 px
top = ph[0:band].copy()
right = top[:, W // 2:][::-1]                          # top-right corner flipped vertically
left = right[:, ::-1]                                  # mirrored for bottom-left
rebuilt = np.concatenate([left, right], axis=1)[:, :W]
# match brightness/colour to the glass just above the band
ref = ph[H - band - 120:H - band - 20, W // 4:3 * W // 4].reshape(-1, 3).mean(0)
cur = rebuilt[0:100, W // 4:3 * W // 4].reshape(-1, 3).mean(0)
rebuilt *= (ref / cur)
# seam at the band's top: blend over 90 px; centre seam: blend over 60 px
w = np.clip((np.arange(band) - 10) / 90.0, 0, 1)[:, None, None]
ph[H - band:] = ph[H - band:] * (1 - w) + rebuilt * w
cw = W // 2
cs = np.clip((np.abs(np.arange(W) - cw)) / 30.0, 0, 1)[None, :, None]
blur = cv2.GaussianBlur(ph[H - band:], (0, 0), 6)
ph[H - band:] = ph[H - band:] * cs + blur * (1 - cs)
# anti-aliased rounded-rect alpha (4x supersampled)
ss = 4; big = np.zeros((H * ss, W * ss), np.uint8); r = R * ss
cv2.rectangle(big, (r, 0), (W * ss - 1 - r, H * ss - 1), 255, -1)
cv2.rectangle(big, (0, r), (W * ss - 1, H * ss - 1 - r), 255, -1)
for cx, cy in [(r, r), (W * ss - 1 - r, r), (r, H * ss - 1 - r), (W * ss - 1 - r, H * ss - 1 - r)]:
    cv2.circle(big, (cx, cy), r, 255, -1, lineType=cv2.LINE_AA)
a = cv2.resize(big, (W, H), interpolation=cv2.INTER_AREA)
a = cv2.erode(a, np.ones((3, 3), np.uint8), iterations=3)  # stay inside the rail (no background fringe)
# neutralise colour in the outer 12 px ring (kills warm background fringe)
inner = cv2.erode(a, np.ones((3, 3), np.uint8), iterations=4)
ring = ((a > 0) & (inner < 250))[..., None]
grey = ph.mean(2, keepdims=True) * np.array([1.0, 0.98, 1.02])
ph = np.where(ring, grey, ph)
cv2.imwrite(out, np.dstack([np.clip(ph, 0, 255).astype(np.uint8), a]))
print(out, W, H)
