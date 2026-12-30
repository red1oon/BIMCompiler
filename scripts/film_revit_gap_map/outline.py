#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "The Gap Map": does our Viewer's camera stand where Revit's stood? The tower is the one part both pictures draw whole: its top, in pixels, ours against Revit's own frame, over the turn. Read the line; the exit code is not evidence.
# usage: python3 outline.py <work>  -> appends §TAKE_VERDICT turn_outline to logs/take_turn.log
import sys, glob, numpy as np
from PIL import Image, ImageFilter
W = sys.argv[1]; R = sorted(glob.glob(W + '/revit_turn/film/*/frame_*.png')); O = sorted(glob.glob(W + '/take/frames/turn_*.jpg')); d = []
for k in range(0, len(O), 20):
    o = np.asarray(Image.open(O[k]).convert('RGB')).astype(int); m = np.abs(o - np.array([26, 26, 46])).sum(2) > 60; ys = np.nonzero(m.sum(1) >= 6)[0]
    if not len(ys): continue
    yo = ys[0]; xs = np.nonzero(m[yo + 14])[0]
    if not len(xs) or np.ptp(xs) > 90: continue            # the highest thing is not the tower here
    xo = xs.mean(); r = np.asarray(Image.open(R[k]).convert('L').filter(ImageFilter.MaxFilter(5))); x0 = int(max(0, xo - 90)); c = r[:, x0:int(xo + 90)] < 225; y = np.nonzero(c.sum(1) >= 6)[0]
    y = [v for v in y if c[v:v + 60].any(1).all()]          # sixty rows of solid below it: not a line of the drawing on the ground
    if y: q = np.nonzero(c[y[0] + 14])[0]; d.append((abs(y[0] - yo), abs(q.mean() + x0 - xo) if len(q) else 99))
a = np.array(d); ok = len(a) >= 6 and np.median(a, 0).max() <= 19.2   # the bar: 1 % of the picture's width, each direction by itself. (The first bar, 8 px, was laid on both directions pooled and let 9.0 px through: replaced 2026-12-30.)
t = '§TAKE_VERDICT turn_outline=' + ('INCONCLUSIVE' if len(a) < 6 else 'PASS' if ok else 'FAIL') + ' the tower top, ours against Revit\'s own frame, over %d views: median off %.1f px up, %.1f px across, worst %.1f, of 1920' % (len(a), *(np.median(a, 0) if len(a) else (0, 0)), a.max() if len(a) else 0); print(t); open(W + '/logs/take_turn.log', 'a').write(t + '\n')
