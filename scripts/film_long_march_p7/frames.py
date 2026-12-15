#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VII "Inside Man" v1 (prompts/FILM_REVIT_LONG_MARCH.md "PART VII STORYBOARD v1" → FRAMES PICKED). Takes ONE still per beat from the
# owner's screen recording of the official trailer (on this machine only, never committed): upright = ffmpeg transpose=2, then the letterbox + the phone's left notch cropped by the
# measured content box. Never an excluded frame (54.8 / 40.4 / 99.2 / 100.5 s). Prints §FRAME per still (time, sha256 of the PNG) and §FRAMES_VERDICT. READ THE LOG.
# usage: python3 frames.py <trailer.mp4> <out dir>
import sys, os, subprocess, hashlib, json
import numpy as np
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
PICK = {'1': 108.8, '2': 32.8, '3': 35.3, '4': 44.7, '5': 128.2, '6': 64.9, '7': 78.6, '8': 88.9, '9': 101.8, '10': 117.0, '11': 107.3, '12': 121.2, '13': 118.9, '14': 129.6}   # storyboard FRAMES PICKED
EXCL = [54.8, 40.4, 99.2, 100.5]
bad = [(b, t) for b, t in PICK.items() for e in EXCL if abs(t - e) < 0.5]
# the content box, MEASURED on the picked frames (rows / columns whose mean luma is above the bar's), not typed
def box(a, th=14):
    r, c = a.mean(1), a.mean(0); i = 0
    while i < len(r) // 3 and r[i] < th: i += 1
    j = len(r) - 1
    while j > len(r) * 2 // 3 and r[j] < th: j -= 1
    x = 0
    while x < len(c) // 3 and c[x] < th: x += 1
    y = len(c) - 1
    while y > len(c) * 2 // 3 and c[y] < th: y -= 1
    return x, i, y, j
raws = {}
for b, t in PICK.items():
    p = os.path.join(OUT, f'raw_{b}.png'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', SRC, '-frames:v', '1', '-vf', 'transpose=2', p], check=True)
    raws[b] = box(np.asarray(Image.open(p).convert('L'), float))
X0 = max(v[0] for v in raws.values()) + 5; Y0 = max(v[1] for v in raws.values()) + 3; X1 = min(v[2] for v in raws.values()) - 3; Y1 = min(v[3] for v in raws.values()) - 4
print(f'§FRAME_BOX content x {X0}..{X1} y {Y0}..{Y1} = {X1 - X0}x{Y1 - Y0} (per frame boxes: {sorted(set(raws.values()))})')
meta = {}
for b, t in PICK.items():
    im = Image.open(os.path.join(OUT, f'raw_{b}.png')).convert('RGB').crop((X0, Y0, X1, Y1)); p = os.path.join(OUT, f'still_{b}.png'); im.save(p)
    h = hashlib.sha256(open(p, 'rb').read()).hexdigest()[:16]; meta[b] = {'t': t, 'size': im.size, 'sha': h}
    print(f'§FRAME beat={b} t={t}s size={im.size[0]}x{im.size[1]} sha256={h}')
json.dump({'pick': PICK, 'excluded': EXCL, 'meta': meta}, open(os.path.join(OUT, 'frames.json'), 'w'))
print(f'§FRAMES_VERDICT {"FAIL excluded frame used " + str(bad) if bad else "PASS"} stills={len(meta)} excluded_clear={not bad}')
