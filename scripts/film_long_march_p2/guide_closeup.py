#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — ModellerGuide picture "edit the borrowed type": close-ups of the FILM's own take P frames (owner 2026-12-13: "Just use closeup of those
# snapshots"). Before = the frame at mark type_field, after = the frame at mark type_done (same camera: the take cut to it before typing). Two crops each:
# the canvas corner where the walls' ends show under the roof's overhang, and the Outliner's wall rows (× 0.18 → × 0.23). The labels are the take's own
# §DP-TYPE P line (each wall's thickness before → after, the typed layer) and the history counter of the type_done mark. Read the § lines it prints.
# usage: python3 guide_closeup.py <take P dir> <take_P.log> <out.png>
import sys, json, os, re
from PIL import Image, ImageDraw, ImageFont
D, LOG, OUT = sys.argv[1:4]
T = json.load(open(os.path.join(D, 'take_P.json'))); M = {m['name']: m for m in T['marks']}
fr = lambda t: min(T['frames'], key=lambda f: abs(f['ts'] - t))['file']
fb, fa = fr(M['type_field']['t'] - 0.05), fr(M['type_done']['t'] - 0.05)
L = open(LOG).read(); m = re.search(r'§DP-TYPE P .*?thickness (\[[^\]]*\]) → (\[[^\]]*\]).*? hist (\d+)/\d+[^→]*→(\d+)/\d+.*? L1=(\[[^\]]*\])', L)
t0, t1, h0, h1, L1 = json.loads(m.group(1)), json.loads(m.group(2)), m.group(3), m.group(4), json.loads(m.group(5))
print(f'§CLOSEUP frames before={fb} after={fa} thickness {t0} -> {t1} hist {h0}->{h1} layer1={L1[0]}')
A, B = Image.open(os.path.join(D, 'frames', fb)).convert('RGB'), Image.open(os.path.join(D, 'frames', fa)).convert('RGB')
CORNER, ROWS, K = (1060, 560, 1300, 840), (0, 560, 250, 660), 2
FD = '/usr/share/fonts/truetype/dejavu/'; F1, F2 = ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', 30), ImageFont.truetype(FD + 'DejaVuSans.ttf', 22)
cw, ch = (CORNER[2] - CORNER[0]) * K, (CORNER[3] - CORNER[1]) * K; rw, rh = (ROWS[2] - ROWS[0]) * K, (ROWS[3] - ROWS[1]) * K
pad, lab = 24, 92; colw = max(cw, rw); W, H = colw * 2 + pad * 3, lab + ch + pad + rh + pad
im = Image.new('RGB', (W, H), (11, 15, 23)); d = ImageDraw.Draw(im)
for i, (src, head, sub, col) in enumerate([(A, f'Before: {t0[0]:g} m', 'the film\'s frame, wall selected', (243, 238, 232)),
                                           (B, f'After layer1={L1[0]:g}: {t1[0]:g} m', f'all {len(t1)} walls · history {h0} → {h1}: one row', (143, 211, 255))]):
    x = pad + i * (colw + pad)
    d.text((x, 40), head, font=F1, fill=col, anchor='lm'); d.text((x, 76), sub, font=F2, fill=(138, 148, 166), anchor='lm')
    im.paste(src.crop(CORNER).resize((cw, ch), Image.LANCZOS), (x, lab)); im.paste(src.crop(ROWS).resize((rw, rh), Image.LANCZOS), (x, lab + ch + pad))
im.save(OUT, optimize=True); print(f'§CLOSEUP_OUT {OUT} {os.path.getsize(OUT)} bytes')
ok = len(t0) == 4 and all(abs(v - t0[0]) < 1e-5 for v in t0) and all(abs(v - t1[0]) < 1e-5 for v in t1) and int(h1) == int(h0) + 1
print(f'§CLOSEUP_VERDICT {"PASS" if ok else "FAIL"} (4 walls one thickness before, one after; history +1)')
sys.exit(0 if ok else 1)
