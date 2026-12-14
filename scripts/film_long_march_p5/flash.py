#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART V "Blitzkrieg" (copied from Part IV): §FLASH, a finding check on a take's screencast (not a film gate). A FLASH frame differs strongly from
# BOTH neighbours (> 5) while the neighbours agree with each other (< 0.35 of that) (mean abs difference of 64x36 grey thumbnails, 0..255): the canvas showed a part-built scene for
# one paint (seen in take D around commits). Prints every flash with its time from the take's first frame and the nearest take mark. Read the log.
# usage: python3 flash.py <take dir> <tag>
import sys, os, json
import numpy as np
from PIL import Image
D, TAG = sys.argv[1], sys.argv[2]; T = json.load(open(os.path.join(D, 'take_' + TAG + '.json'))); Fr = T['frames']; M = T['marks']
th = [np.asarray(Image.open(os.path.join(D, 'frames', f['file'])).convert('L').resize((64, 36)), dtype=np.float32) for f in Fr]
d = lambda a, b: float(np.abs(th[a] - th[b]).mean()); out = []
fl = set()
for k in (1, 2, 3, 4, 5, 6):   # a run of 1..6 paints (at ~43 paints/s: shorter than three film frames) that all differ from the frames around the run, which agree with each other
    for i in range(1, len(th) - k):
        p_, n_ = i - 1, i + k
        dd = [min(d(j, p_), d(j, n_)) for j in range(i, i + k)]
        if min(dd) > 5 and d(p_, n_) < 0.35 * min(dd): fl.update(range(i, i + k))   # v2 thresholds: take D's post-commit dips measured 7.7-9.0 against agreeing neighbours (v1's 12 missed them)
out = sorted(fl)
t0 = Fr[0]['ts']
for i in out:
    ts = Fr[i]['ts']; m = min(M, key=lambda m: abs(m['t'] - ts))
    print(f'§FLASH {TAG} frame={Fr[i]["file"]} t={ts - t0:.2f}s diff_prev={d(i, i - 1):.1f} diff_next={d(i, i + 1):.1f}  near mark {m["name"]} ({ts - m["t"]:+.2f}s)')
json.dump([Fr[i]['file'] for i in out], open(os.path.join(D, 'flash_' + TAG + '.json'), 'w'))
print(f'§FLASH_SUMMARY {TAG} frames={len(Fr)} flashes={len(out)}')
