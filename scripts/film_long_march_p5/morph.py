#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART V "Blitzkrieg" (prompts/FILM_REVIT_LONG_MARCH.md PART V STORYBOARD v1, "The arrow" + the match cut; every shape
# computed, nothing drawn by hand). (1) §FILM_ARROW: the advance's direction on the West Point map, from two points PICKED on the printed red arrow (Sedan → Montcornet,
# full-resolution map pixels), each snapped to the nearest red arrow pixel (R > 200, G < 120, B < 110) within 40 px — a pick with no red near it is a FAIL, never used;
# (2) the push: the map view centre travels along that direction at the SAME screen speed as take S's camera track (§FILM_TRACK px_per_s), so the content moves the same
# way and as fast on both sides of the cut; (3) §FILM_MORPH: the arrow's line on screen (tail → head) and take S's target line (the shed's max end → the new bay's place,
# §FILM_MORPH_TARGET axisPx), resampled to the same point count, for compose.py to interpolate while both keep drifting at the track's speed. Read the log.
# usage: python3 morph.py <map.png> <take_S.log> <work dir>  ->  <work>/morph.json
import sys, os, re, json, math
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
MAP, TLOG, W = sys.argv[1], sys.argv[2], sys.argv[3]
VW, VH, N = 1920, 1080, 120
PICK = {'tail': (4420, 4128), 'mid': (3920, 4258), 'head': (3634, 4366)}   # picked ON the printed arrow (map pixels), checked below
im = Image.open(MAP).convert('RGB'); A = np.asarray(im).astype(np.int16)
snap, ok = {}, True
for k, (x, y) in PICK.items():
    r = 40; sub = A[y - r:y + r, x - r:x + r]; m = (sub[..., 0] > 200) & (sub[..., 1] < 120) & (sub[..., 2] < 110); ys, xs = np.nonzero(m)
    if not len(xs): print(f'§FILM_ARROW_FAIL {k} {x},{y}: no red arrow pixel within {r} px'); ok = False; continue
    d = (xs - r) ** 2 + (ys - r) ** 2; i = int(d.argmin()); snap[k] = (int(x - r + xs[i]), int(y - r + ys[i])); print(f'§FILM_ARROW pick {k} ({x},{y}) → red pixel {snap[k]} at {math.sqrt(d[i]):.1f} px ({len(xs)} red px around it)')
if not ok: sys.exit(1)
t, h = np.array(snap['tail'], float), np.array(snap['head'], float); v = h - t; L = float(np.hypot(*v)); u = v / L
ang = math.degrees(math.atan2(v[1], v[0]))
print(f'§FILM_ARROW tail={snap["tail"]} head={snap["head"]} vector=({v[0]:.0f},{v[1]:.0f}) length={L:.0f} map px direction={ang:.1f}° (image axes, y down: {"leftward" if v[0] < 0 else "rightward"}, {"down" if v[1] > 0 else "up"} {abs(math.degrees(math.atan2(v[1], -v[0] if v[0] < 0 else v[0]))):.1f}°)')
TL = open(TLOG, encoding='utf8', errors='replace').read()
mt = re.search(r'§FILM_TRACK world_speed=([\d.]+) m/s.*?px_per_s=\[([-\d.]+),([-\d.]+)\]', TL); mg = re.search(r'§FILM_MORPH_TARGET cam=(\{.*?\}) box=(\[.*?\]) axis=(\[.*?\]\]) axisPx=(\[.*?\]\]) facePx=(\[.*?\]\])', TL)
if not mt or not mg: print('§FILM_MORPH_FAIL no §FILM_TRACK / §FILM_MORPH_TARGET in ' + TLOG); sys.exit(1)
pxs = [float(mt.group(2)), float(mt.group(3))]; S = float(np.hypot(*pxs))   # the take's scene speed on screen (px/s)
# the push: zoom Z (screen px per map px) so the arrow spans ~0.62 of the frame width; the view centre moves along u at S / Z map px per second (the scene then moves at S px/s)
Z = 0.62 * VW / L
axisPx, facePx = json.loads(mg.group(4)), json.loads(mg.group(5))
def resample(P, n):
    P = np.array(P, float); d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; s = np.linspace(0, d[-1], n); return np.c_[np.interp(s, d, P[:, 0]), np.interp(s, d, P[:, 1])]
B = resample(axisPx, N)   # the target: the shed's max end (tail) → the new bay's place (head), as projected by take S at the morph target mark
json.dump({'tail': list(t), 'head': list(h), 'u': list(u), 'L': L, 'Z': Z, 'S': S, 'pxs': pxs, 'B': B.tolist(), 'facePx': facePx, 'axisPx': axisPx, 'map': MAP, 'size': [im.width, im.height], 'N': N}, open(os.path.join(W, 'morph.json'), 'w'))
print(f'§FILM_MORPH arrow {L:.0f} map px at zoom {Z:.3f} → {L * Z:.0f} screen px; push = the take\'s screen speed {S:.1f} px/s along the arrow (content moves opposite, as the take\'s scene does); '
      f'target line {axisPx[0]} → {axisPx[1]} (take S: the max end → the new bay), {N} points each; take dir ({pxs[0]:.1f},{pxs[1]:.1f}) px/s vs the map content dir ({-u[0] * S:.1f},{-u[1] * S:.1f}) px/s: '
      f'angle between them {abs(math.degrees(math.atan2(-u[1], -u[0]) - math.atan2(pxs[1], pxs[0]))):.1f}°')
