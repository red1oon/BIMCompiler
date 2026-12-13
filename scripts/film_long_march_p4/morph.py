#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART IV (prompts/FILM_REVIT_LONG_MARCH.md PART IV STORYBOARD v1, "The morph": every shape computed, nothing
# hand-drawn; copied from Part III). From the parade still 2 (commons.py) fitted to the 1920x1080 frame: (1) an EDGE MAP (Sobel magnitude of the blurred grey
# still, threshold = a fixed percentile, logged); (2) the RANK LINE = the strongest long left-to-right edge where the image turns dark below bright (dynamic
# programming over columns: Σ vertical-gradient strength − a smoothness cost, logged); (3) the END shape = take C's railing: its TOP-RAIL line on screen and its
# near-face outline, projected by the take itself from its own camera + the railing's box (§FILM_MORPH_TARGET in take_C.log). Both lines are resampled to the
# SAME point count; compose.py interpolates them. One §FILM_MORPH line: edge threshold, point count, both lines' bounding boxes. Read the log.
# usage: python3 morph.py <still> <take_C.log> <work dir>  ->  <work>/morph.json + <work>/morph_edges.png
import sys, os, re, json
import numpy as np
from PIL import Image, ImageFilter
STILL, TLOG, W = sys.argv[1], sys.argv[2], sys.argv[3]
VW, VH, N, PCT, LAM, STEP = 1920, 1080, 160, 90.0, 0.9, 4
im = Image.open(STILL).convert('L'); k = max(VW / im.width, VH / im.height)
big = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); oy = (big.height - VH) // 2; ox = (big.width - VW) // 2
fit = big.crop((ox, oy, ox + VW, oy + VH)); fit.save(os.path.join(W, 'morph_still.png'))
a = np.asarray(fit.filter(ImageFilter.GaussianBlur(2.2)), dtype=np.float32)
gx = np.zeros_like(a); gy = np.zeros_like(a)
gx[:, 1:-1] = (a[:, 2:] - a[:, :-2]) / 2; gy[1:-1, :] = (a[2:, :] - a[:-2, :]) / 2   # gy > 0: brighter below
mag = np.hypot(gx, gy); thr = float(np.percentile(mag, PCT)); edges = (mag >= thr)
Image.fromarray((edges * 255).astype(np.uint8)).save(os.path.join(W, 'morph_edges.png'))
# the crest: dark BELOW bright (sky over the ridge + the wall) -> strength s = max(0, -gy); DP over columns every STEP px, rows in the upper 70 %
s = np.maximum(0.0, -gy); s = s / (s.max() or 1.0)
cols = list(range(0, VW, STEP)); Y = int(VH * 0.70); R = 10
score = s[:Y, cols[0]].copy(); back = []
for c in cols[1:]:
    best = np.full(Y, -1e9, np.float32); arg = np.zeros(Y, np.int32)
    for d in range(-R, R + 1):
        sh = np.roll(score, d);
        if d > 0: sh[:d] = -1e9
        elif d < 0: sh[d:] = -1e9
        cand = sh - LAM * abs(d) / R
        upd = cand > best; best[upd] = cand[upd]; arg[upd] = (np.arange(Y) - d)[upd]
    score = best + s[:Y, c]; back.append(arg)
y = int(np.argmax(score)); path = [y]
for arg in reversed(back): y = int(arg[y]); path.append(y)
path = path[::-1]; crest = np.array([[c, path[i]] for i, c in enumerate(cols)], np.float64)
strength = float(np.mean([s[int(p[1]), int(p[0])] for p in crest]))
def resample(P, n):
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; t = np.linspace(0, d[-1], n)
    return np.c_[np.interp(t, d, P[:, 0]), np.interp(t, d, P[:, 1])]
A = resample(crest, N)
# the end shape, from the take's own § line
L = open(TLOG, encoding='utf8', errors='replace').read(); m = re.search(r'§FILM_MORPH_TARGET cam=(\{.*?\}) box=(\[.*?\]) axis=(\[.*?\]\]) axisPx=(\[.*?\]\]) facePx=(\[.*?\]\])', L)
if not m: print('§FILM_MORPH_FAIL no §FILM_MORPH_TARGET line in ' + TLOG); sys.exit(1)
cam, box, axis, axisPx, facePx = (json.loads(m.group(i)) for i in range(1, 6))
top = sorted(axisPx, key=lambda p: p[0]); B = resample(np.array(top, np.float64), N)   # the railing's top-rail line (its box's near top edge, projected by take C)
bb = lambda P: [round(float(P[:, 0].min()), 1), round(float(P[:, 1].min()), 1), round(float(P[:, 0].max()), 1), round(float(P[:, 1].max()), 1)]
json.dump({'threshold': thr, 'pct': PCT, 'N': N, 'crest': A.tolist(), 'target': B.tolist(), 'facePx': facePx, 'axisPx': axisPx, 'cam': cam, 'box': box,
           'still': os.path.join(W, 'morph_still.png'), 'edges': os.path.join(W, 'morph_edges.png'), 'fit': {'k': k, 'ox': ox, 'oy': oy}}, open(os.path.join(W, 'morph.json'), 'w'))
print(f'§FILM_MORPH threshold={thr:.2f} (Sobel magnitude, {PCT:g}th percentile of the fitted still; {edges.mean() * 100:.1f} % of pixels are edges) points={N} '
      f'rank_line_strength={strength:.3f} (mean normalised dark-below-bright gradient along the DP path, λ={LAM}, step {STEP} px) boxA={bb(A)} boxB={bb(B)} '
      f'target=the railing\'s top line, box {box} cam pos={[round(v, 3) for v in cam["pos"]]} tgt={[round(v, 3) for v in cam["tgt"]]} fov={cam["fov"]}')
