#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy" (prompts/FILM_REVIT_LONG_MARCH.md PART VI STORYBOARD v1, "The map" + the morph; every shape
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
# Part VI: the blue dashed Force line in the middle of the five converging on the beaches (Force G, from the Channel to the beach), picked ON the printed line
# (map pixels of the 1265 x 966 West Point map), each snapped to the nearest printed-blue pixel (B > 110, R < 90, G < 120) within 15 px; the take is still (take V's
# Viewer camera holds), so the push speed is a fixed screen speed PUSH (px/s), logged, and the zoom ZOOM (screen px per map px) is fixed so the soft 1265-px map is not
# blown up past twice its size; the target line = take V's model axis (§FILM_MORPH_TARGET: top centre → base centre), the Force line's head lands on the model's base
PICK = {'tail': (560, 300), 'mid': (571, 380), 'head': (582, 445)}
PUSH, ZOOM = 40.0, 2.0
im = Image.open(MAP).convert('RGB'); A = np.asarray(im).astype(np.int16)
snap, ok = {}, True
for k, (x, y) in PICK.items():
    r = 15; sub = A[y - r:y + r, x - r:x + r]; m = (sub[..., 2] > 110) & (sub[..., 0] < 90) & (sub[..., 1] < 120); ys, xs = np.nonzero(m)
    if not len(xs): print(f'§FILM_ARROW_FAIL {k} {x},{y}: no printed-blue pixel within {r} px'); ok = False; continue
    d = (xs - r) ** 2 + (ys - r) ** 2; i = int(d.argmin()); snap[k] = (int(x - r + xs[i]), int(y - r + ys[i])); print(f'§FILM_ARROW pick {k} ({x},{y}) → blue pixel {snap[k]} at {math.sqrt(d[i]):.1f} px ({len(xs)} blue px around it)')
if not ok: sys.exit(1)
t, h = np.array(snap['tail'], float), np.array(snap['head'], float); v = h - t; L = float(np.hypot(*v)); u = v / L
ang = math.degrees(math.atan2(v[1], v[0]))
print(f'§FILM_ARROW tail={snap["tail"]} head={snap["head"]} vector=({v[0]:.0f},{v[1]:.0f}) length={L:.0f} map px direction={ang:.1f}° (image axes, y down: {"leftward" if v[0] < 0 else "rightward"}, {"down" if v[1] > 0 else "up"} {abs(math.degrees(math.atan2(v[1], -v[0] if v[0] < 0 else v[0]))):.1f}°)')
TL = open(TLOG, encoding='utf8', errors='replace').read()
mg = re.search(r'§FILM_MORPH_TARGET axisPx=(\[\[.*?\]\])', TL)
if not mg: print('§FILM_MORPH_FAIL no §FILM_MORPH_TARGET in ' + TLOG); sys.exit(1)
pxs = [0.0, 0.0]; S = PUSH; Z = ZOOM; axisPx = json.loads(mg.group(1)); facePx = []
def resample(P, n):
    P = np.array(P, float); d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; s = np.linspace(0, d[-1], n); return np.c_[np.interp(s, d, P[:, 0]), np.interp(s, d, P[:, 1])]
B = resample(axisPx, N)   # the target: take V's model axis, top centre (tail) → base centre (head)
# v2: the Force-line blue (the step bar's dashed arrow is drawn in it): the median RGB of the printed-blue pixels within 15 px of the snapped tail / mid / head
bl = []
for k in snap:
    x, y = snap[k]; sub = A[y - 15:y + 15, x - 15:x + 15]; mk = (sub[..., 2] > 110) & (sub[..., 0] < 90) & (sub[..., 1] < 120); bl.append(sub[mk])
blue = [int(v) for v in np.median(np.concatenate(bl), axis=0)]; print(f'§FILM_BLUE rgb={blue} (median of {sum(len(b) for b in bl)} printed-blue pixels around the picks)')
json.dump({'blue': blue, 'tail': list(t), 'head': list(h), 'u': list(u), 'L': L, 'Z': Z, 'S': S, 'pxs': pxs, 'B': B.tolist(), 'facePx': facePx, 'axisPx': axisPx, 'map': MAP, 'size': [im.width, im.height], 'N': N}, open(os.path.join(W, 'morph.json'), 'w'))
print(f'§FILM_MORPH Force line {L:.0f} map px at zoom {Z:.2f} → {L * Z:.0f} screen px; push {S:.0f} px/s along it (fixed: take V\'s camera is still); target = take V\'s model axis {axisPx[0]} → {axisPx[1]}, {N} points each')
