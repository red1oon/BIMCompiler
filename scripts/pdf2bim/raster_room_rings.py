# ⚠ DO NOT REMOVE — PDF2BIM_VECTOR_PROBE.md §83: the scanned plan's ROOMS (DE-1). Read the log after every run.
# Implementing PDF2BIM_VECTOR_PROBE.md §83 — Witness: W-S83a (rooms named from words the plan prints), W-S83c (the walk places into them)
# Usage: python3 -P raster_room_rings.py <plan work dir (chains.json + walls_all.json)> <bim-ootb root>  -> <work>/rooms.json
# The room outlines = the §43.3 flood of the traced walls (raster_roomflood.py, the one owner); a room's NAME = the words OCR reads inside it that are in
# the walker's own room vocabulary (catalogue_emit.py §75: room_words / region_tokens / name_tokens). The printed stamps (F, U) are NOT read: at 200 dpi
# they are not machine-readable (§43.3 measured), so no area is used and nothing is chosen by area here. No vocabulary word = the ring is kept unnamed.
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
import raster_roomflood as RF
from catalogue_emit import room_words, region_tokens, name_tokens, trace_mask


def log(*a): print(*a, flush=True)


work, root = sys.argv[1], sys.argv[2]
if not os.path.exists(os.path.join(work, 'walls_all.json')):
    log("§RASTER_ROOMS83 verdict=VACUOUS (walls_all.json absent)"); sys.exit(0)
B = RF.body(work); wall, _R = RF.mask(B, log); lab, comps = RF.flood(wall, B)
KH, KV, X0, Y0, Hpx, Wpx = B['KH'], B['KV'], B['X0'], B['Y0'], B['Hpx'], B['Wpx']
page = np.asarray(Image.open(B['C']['page']).convert('L')).astype(int)
labp = np.zeros(page.shape, np.int32); hh, ww = min(Hpx, page.shape[0] - Y0), min(Wpx, page.shape[1] - X0)
labp[Y0:Y0 + hh, X0:X0 + ww] = lab[:hh, :ww]
words = room_words(root); out = []
for c in sorted([c for c in comps if c['area'] >= 1.0], key=lambda c: (c['bbox_mm'][1], c['bbox_mm'][0])):
    ys, xs = np.where(labp == c['n'])
    box = (int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max()))
    toks = region_tokens(page, labp, c['n'], box)
    names = name_tokens(toks, words); names.sort(key=lambda q: (q[2], q[1]))
    name = '/'.join(dict.fromkeys(q[0] for q in names)) or None
    ring = [(round(x / KH * 1000, 1), round(y / KV * 1000, 1)) for x, y in trace_mask(lab == c['n'])]   # body mm, y down (the walls' frame)
    at = (round((names[0][1] - X0) / KH * 1000, 1), round((names[0][2] - Y0) / KV * 1000, 1)) if names else None
    seen = sorted({t[0] for t in toks if t[0].strip()}, key=len, reverse=True)[:12]
    out.append(dict(name=name, area_m2=round(c['area'], 2), ring_mm=ring, name_at_mm=at, bbox_mm=c['bbox_mm']))
    log(f"§RASTER_ROOMS83 room={name or '(unnamed: no vocabulary word read)'} area={c['area']:.2f}m2 bbox_mm={c['bbox_mm']} corners={len(ring)} words_read={seen}")
json.dump(dict(spec='PDF2BIM_VECTOR_PROBE.md §83', source='raster_roomflood (traced walls) + OCR names in the walker vocabulary', rooms=out),
          open(os.path.join(work, 'rooms.json'), 'w'), indent=1)
log(f"§RASTER_ROOMS83 rooms={len(out)} named={sum(1 for r in out if r['name'])} -> {os.path.join(os.path.basename(work), 'rooms.json')}")
