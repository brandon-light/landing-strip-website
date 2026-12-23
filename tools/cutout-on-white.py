#!/usr/bin/env python3
"""Turn a product picture shot on white into a true cut-out (transparent WebP).

  python tools/cutout-on-white.py <source> <output.webp> [panel hex, default F1E8D2]

The objects come out solid, so nothing behind them (such as the grid on the deals panel)
shows through glass. Clear glass is tinted with the panel colour instead. The soft shadow
on the white floor is kept as a transparent shadow. Needs Pillow, numpy and scipy.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

src, out = sys.argv[1], sys.argv[2]
panel = sys.argv[3] if len(sys.argv) > 3 else 'F1E8D2'
panel = np.array([int(panel[i:i + 2], 16) for i in (0, 2, 4)], np.float32)

a = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
h, w = a.shape[:2]
lum, sat = a.mean(axis=2), a.max(axis=2) - a.min(axis=2)

# 1. flatten the studio background to pure white
rough = ndi.binary_dilation((sat > 16) | (lum < 205), iterations=15)
free = (~rough).astype(np.float32)
S = 70
bg = ndi.gaussian_filter(lum * free, S) / np.maximum(ndi.gaussian_filter(free, S), 1e-3)
bg = np.where(ndi.gaussian_filter(free, S) > 0.02, bg, np.median(lum[~rough]))
a = np.clip(a / ndi.gaussian_filter(bg, 25)[..., None] * 255 * 1.012, 0, 255)
lum, sat = a.mean(axis=2), a.max(axis=2) - a.min(axis=2)

# 2. the solid objects: anything that is not white, clear glass included (a finer test above
#    the floor, where there is no shadow to mistake for glass). The darkest part of the contact
#    shadow joins the object; the faint rest stays a shadow.
rough = (sat > 12) | (lum < 236)
ys0 = np.where(rough.any(axis=1))[0]
floor = int(ys0.max() - 0.17 * (ys0.max() - ys0.min()))     # where the objects stand
obj = np.where(np.arange(h)[:, None] < floor, (sat > 9) | (lum < 244), rough)
obj = ndi.binary_closing(np.pad(obj, 12), iterations=4)[12:-12, 12:-12]
# clear glass under a cap (a bottle neck) has no outline to close on: join it where it is closed in both
# from above and below and from side to side
tall = ndi.binary_closing(np.pad(obj, 130), structure=np.ones((int(0.2 * h), 1), bool))[130:-130, 130:-130]
wide = ndi.binary_closing(np.pad(obj, 130), structure=np.ones((1, int(0.075 * w)), bool))[130:-130, 130:-130]
obj |= tall & wide & (np.arange(h)[:, None] < floor)
obj = ndi.binary_fill_holes(obj)
obj = ndi.binary_opening(obj, iterations=2)
lab, n = ndi.label(obj)
if n:
    sizes = ndi.sum(obj, lab, range(1, n + 1))
    obj = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 400])
m = ndi.gaussian_filter(obj.astype(np.float32), 1.2)

# 3. objects solid and tinted by the panel colour; the floor shadow as transparent black
shadow = np.clip(1 - lum / 255, 0, 1)
shadow = np.where(shadow < 0.02, 0, shadow)
alpha = m + (1 - m) * shadow
col = a * panel / 255
rgb = np.where(alpha[..., None] > 1e-4, col * (m / np.maximum(alpha, 1e-4))[..., None], 0)

ys, xs = np.where(alpha > 0.03)
pad = 10
box = (max(0, xs.min() - pad), max(0, ys.min() - pad), min(w, xs.max() + pad), min(h, ys.max() + pad))
im = Image.fromarray(np.dstack([rgb, alpha * 255]).clip(0, 255).astype('uint8'), 'RGBA').crop(box)
im.save(out, quality=90, method=6)
print(out, im.size, 'solid', round(float(obj.mean()) * 100, 1), '% of the frame')
