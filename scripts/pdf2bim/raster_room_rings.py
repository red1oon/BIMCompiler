# ⚠ DO NOT REMOVE — PDF2BIM_VECTOR_PROBE.md §83 + §84: the scanned plan's ROOMS (DE-1). Read the log after every run.
# Implementing PDF2BIM_VECTOR_PROBE.md §84 — Witness: W-S84a (rooms + names per storey), W-S84b (falsifiers: no fixtures / no stair), W-S75c (the walk places into them)
# Usage: python3 -P raster_room_rings.py <plan work dir (chains.json + walls_all.json [+ fixtures.json])> <bim-ootb root> <upper|ground> [<stair.json>] [<type.json>]
#   -> <work>/rooms.json
# The room outlines = the §43.3 flood of the traced walls (raster_roomflood.py, the one owner). A room's NAME, first rule that applies (§84 rule 2):
#   (a) words OCR reads inside it that are in the walker's own room vocabulary (§75: room_words / region_tokens / name_tokens) -> STATED (A-AREA);
#   (b) the drawn sanitary symbols in it (fixtures.json, §52.5) -> the type's room_conventions wet / dry_sanitary name;
#   (c) upper storey, the stair outline lies in it (the dictionary stair, §50) -> the stair name;  (d) upper storey, any other region -> the upper_closed name;
#   (e) otherwise unnamed (no room is written). (b)-(d) are inferences -> 'inferred' = the emit writes them on A-AREA-DFLT (yellow, the user renames).
# The printed stamps (F, U) are NOT read: at 200 dpi they are not machine-readable (§43.3), so no area is used and nothing is chosen by area here.
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
import raster_roomflood as RF
from catalogue_emit import room_words, region_tokens, name_tokens, trace_mask


def log(*a): print(*a, flush=True)


work, root, storey = sys.argv[1], sys.argv[2], sys.argv[3]
stair_p = sys.argv[4] if len(sys.argv) > 4 and sys.argv[4] else None
TPL = sys.argv[5] if len(sys.argv) > 5 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'types', 'german_werkplan_efh.json')
out_p = os.path.join(work, 'rooms.json')
if os.path.exists(out_p): os.remove(out_p)
if storey not in ('upper', 'ground'): sys.exit(log(f"§RASTER_ROOMS83 verdict=REFUSED storey must be upper|ground, got {storey!r}"))
if not os.path.exists(os.path.join(work, 'walls_all.json')):
    log("§RASTER_ROOMS83 verdict=VACUOUS (walls_all.json absent)"); sys.exit(0)
RC = json.load(open(TPL)).get('room_conventions') or {}
B = RF.body(work); wall, _R = RF.mask(B, log); lab, comps = RF.flood(wall, B)
KH, KV, X0, Y0, Hpx, Wpx = B['KH'], B['KV'], B['X0'], B['Y0'], B['Hpx'], B['Wpx']
page = np.asarray(Image.open(B['C']['page']).convert('L')).astype(int)
labp = np.zeros(page.shape, np.int32); hh, ww = min(Hpx, page.shape[0] - Y0), min(Wpx, page.shape[1] - X0)
labp[Y0:Y0 + hh, X0:X0 + ww] = lab[:hh, :ww]


def region_at(x_mm, y_mm):
    """the flood label under a body-mm point (0 = wall / outside)"""
    px, py = int(round(x_mm / 1000 * KH)), int(round(y_mm / 1000 * KV))
    return int(lab[py, px]) if 0 <= py < Hpx and 0 <= px < Wpx else 0


# (b) the drawn fixtures, by region (fixtures.json: centre_mm in the same body frame, raster_body = the flood's corner, §84 measured)
FX = {}
fxp = os.path.join(work, 'fixtures.json')
for f_ in (json.load(open(fxp))['fixtures'] if os.path.exists(fxp) else []):
    n = region_at(*f_['centre_mm']); FX.setdefault(n, []).append(f_['kind'])
    log(f"§RASTER_ROOMS84_FIXTURE kind={f_['kind']} centre_mm=({f_['centre_mm'][0]:.0f},{f_['centre_mm'][1]:.0f}) region={n or '(none: on a wall)'}")
# (c) the stair: the region under its outline's centre (the dictionary stair is in the registered frame both plans share, §50)
ST = None
if stair_p and os.path.exists(stair_p):
    o = json.load(open(stair_p)).get('outline_mm')
    if o: ST = region_at((o[0] + o[2]) / 2, (o[1] + o[3]) / 2); log(f"§RASTER_ROOMS84_STAIR outline_mm={o} centre region={ST or '(none: on a wall)'}")
log(f"§RASTER_ROOMS84_INPUT storey={storey} fixtures={sum(len(v) for v in FX.values())} stair={'yes' if ST else 'no'} conventions={'yes' if RC else 'NO (only read words name a room)'}")


def convention(n):
    """(name, basis) of rules (b)-(d), or (None, None)"""
    kinds = FX.get(n, [])
    if RC and set(kinds) & set(RC.get('wet_kinds', [])): return RC['wet']['name'], 'fixtures:' + '+'.join(sorted(kinds))
    if RC and set(kinds) & set(RC.get('dry_sanitary_kinds', [])): return RC['dry_sanitary']['name'], 'fixtures:' + '+'.join(sorted(kinds))
    if RC and ST and n == ST and storey == 'upper': return RC['stair']['name'], 'stair'   # the stair ARRIVES on the upper storey's landing; on the ground floor it rises from whatever region holds it (DE-1: the 115 m2 open plan, §84 amendment 1)
    if RC and storey == 'upper': return RC['upper_closed']['name'], 'convention:upper-storey'
    return None, None


words = room_words(root); out = []
for c in sorted([c for c in comps if c['area'] >= 1.0], key=lambda c: (c['bbox_mm'][1], c['bbox_mm'][0])):
    ys, xs = np.where(labp == c['n'])
    box = (int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max()))
    toks = region_tokens(page, labp, c['n'], box)
    names = name_tokens(toks, words); names.sort(key=lambda q: (q[2], q[1]))
    name = '/'.join(dict.fromkeys(q[0] for q in names)) or None
    ring = [(round(x / KH * 1000, 1), round(y / KV * 1000, 1)) for x, y in trace_mask(lab == c['n'])]   # body mm, y down (the walls' frame)
    if name:
        at, basis, inferred = (round((names[0][1] - X0) / KH * 1000, 1), round((names[0][2] - Y0) / KV * 1000, 1)), 'read', False
    else:
        name, basis = convention(c['n']); inferred = bool(name)
        by, bx = np.where(lab == c['n']); cx, cy = (bx.min() + bx.max()) / 2, (by.min() + by.max()) / 2
        k = int(np.argmin((bx - cx) ** 2 + (by - cy) ** 2))   # the region's own pixel nearest its box centre (an L-shaped room keeps its name inside)
        at = (round(bx[k] / KH * 1000, 1), round(by[k] / KV * 1000, 1)) if name else None
    seen = sorted({t[0] for t in toks if t[0].strip()}, key=len, reverse=True)[:12]
    out.append(dict(name=name, inferred=inferred, basis=basis, area_m2=round(c['area'], 2), ring_mm=ring, name_at_mm=at, bbox_mm=c['bbox_mm'],
                    fixtures=sorted(FX.get(c['n'], []))))
    log(f"§RASTER_ROOMS83 room={name or '(unnamed: no room is written)'} basis={basis} inferred={inferred} area={c['area']:.2f}m2 bbox_mm={c['bbox_mm']} corners={len(ring)} words_read={seen}")
json.dump(dict(spec='PDF2BIM_VECTOR_PROBE.md §83 + §84', storey=storey,
               source='raster_roomflood (traced walls); names: OCR words in the walker vocabulary, else the type room_conventions (fixtures / stair / upper storey)',
               rooms=out), open(out_p, 'w'), indent=1)
log(f"§RASTER_ROOMS83 rooms={len(out)} named={sum(1 for r in out if r['name'])} read={sum(1 for r in out if r['name'] and not r['inferred'])} "
    f"inferred={sum(1 for r in out if r['inferred'])} -> {os.path.join(os.path.basename(work), 'rooms.json')}")
