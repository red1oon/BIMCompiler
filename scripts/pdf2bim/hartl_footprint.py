# ⚠ DO NOT REMOVE — PDF2BIM_VECTOR_PROBE.md §64.2: the footprint class (RECT / L / U / T / Z / OTHER) of a published house plan, scale-free. Read the log after every run (§HF lines).
# Implementing PDF2BIM_VECTOR_PROBE.md §64.2 — Witness: W-S64d (synthetic shapes + every plan rotated 90° + notch size 4 t vs 6 t), W-S64e (counts per class, class x roof form)
# Usage: python3 -P hartl_footprint.py --selftest                          -> W-S64d instrument test on drawn shapes
#        python3 -P hartl_footprint.py <plan.png>                          -> one '§HF_JSON {...}' line
#        python3 -P hartl_footprint.py --batch <harvest dir> <out dir>    -> <out dir>/footprints.json, the set's § lines (needs index.json, pages_index.json)
#   MEASURED (no OCR, no scale), §64.2 as amended after the first W-S64d runs (a cell grid rounded a 0.9 m bay up to a notch; the closed-wall silhouette leaked
#   through every window gap): footprint = the house walls with openings bridged (limits in wall thicknesses t: band <= 2 t, gap <= 16 t), minus what reaches the page
#   edge; notches = regions of (bbox - footprint) that survive an opening by a 4 t square (~1 m) and touch the bbox edge. The class follows from the notches.
import sys, os, json
import numpy as np
from collections import Counter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))   # -P drops the script's own folder; the helpers live beside it
from hartl_common import house_walls, wall_thickness_px, components, WALL_CUT

def log(*a): print(*a, flush=True)

def bridge_gaps(M, tmax, gmax, ink=None):
    """TEMP copy of hartl_rosetta.bridge with its limits as arguments (moved to hartl_common once the r6/r7 runs end): a gap in ONE wall line is closed when
    both ends lie in a wall band thinner than tmax across the line and the gap is <= gmax, or (ink given) the gap is drawn as glazing: >= 90 % of its pixels are ink"""
    from hartl_common import runlen
    out = M.copy(); vr = runlen(M, 0); hr = runlen(M, 1); nb = 0
    for y in range(M.shape[0]):
        xs = np.where(M[y])[0]
        for a_, b_ in zip(xs[:-1], xs[1:]):
            if 1 < b_ - a_ and vr[y, a_] <= tmax and vr[y, b_] <= tmax and (b_ - a_ <= gmax or (ink is not None and ink[y, a_:b_].mean() >= 0.9)): out[y, a_:b_] = True; nb += 1
    for x in range(M.shape[1]):
        ys = np.where(M[:, x])[0]
        for a_, b_ in zip(ys[:-1], ys[1:]):
            if 1 < b_ - a_ and hr[a_, x] <= tmax and hr[b_, x] <= tmax and (b_ - a_ <= gmax or (ink is not None and ink[a_:b_, x].mean() >= 0.9)): out[a_:b_, x] = True; nb += 1
    return out, nb

def footprint_of(g):
    """grey page -> ((footprint cropped to its bbox, wall px t), '') or (None, why). Scale-free: the opening limits are in wall thicknesses (t ~ 0.25 m):
    a band <= 2 t is a wall line, a gap <= 16 t (~4 m) or one drawn as glazing is an opening (the §57 bridge in t units). Outside = what reaches the page edge;
    the footprint = the largest remaining piece."""
    walls, lab, info, big_c, hw, box = house_walls(g, WALL_CUT)
    if not info: return None, 'no wall ink'
    t = wall_thickness_px(hw)
    if t < 2: return None, f'wall thickness {t:.1f} px'
    X0, Y0, X1, Y1 = box; M = np.zeros_like(hw); M[Y0:Y1 + 1, X0:X1 + 1] = hw[Y0:Y1 + 1, X0:X1 + 1]
    wr, nb = bridge_gaps(M, 2 * t, 16 * t, ink=g < 200)   # a glazed facade longer than 16 t is closed by its own glazing lines (Ambition 100 P, measured)
    P = np.pad(wr, 1)                                  # a 1 px frame: everything outside the walls is one region touching the edge
    olab, oinfo = components(~P); out = np.zeros_like(P)
    for c in oinfo:
        if c['edge']: out |= olab == c['n']
    fp = ~out[1:-1, 1:-1]; flab, finfo = components(fp)
    if finfo: fp = flab == max(finfo, key=lambda c: c['px'])['n']
    ys, xs = np.where(fp)
    if not len(xs): return None, 'no footprint'
    return (fp[ys.min():ys.max() + 1, xs.min():xs.max() + 1], t, nb), ''

def classify(F, t, k=4.0):
    """cropped footprint, wall px t -> (class, notches [dict(edges, w, h, contact) px], holes, area share of the bbox). A notch = a region of (bbox - footprint) that
    survives a morphological opening by a k t square (narrower than k t ~ 1 m on either side = a recess, not a notch) and touches the bbox edge.
    Self-check (§64.2, after run f1): a notch must lie on the bbox edge along >= 80 % of each side it touches; less = the outside flood leaked into a room
    through an unbridged opening -> class LEAK (the plan is INCONCLUSIVE, never classed)."""
    from hartl_common import morph
    O = ~F; s = max(3, int(round(k * t)))
    # padded with 'not notch' (morph's erosion treats the off-array as set): a recess is measured by its depth INSIDE the bbox, not as part of the open air beyond
    # an exact opening: hartl_common.morph's line is asymmetric for even s, so the dilation uses the REFLECTED line (flip, dilate, flip), else the result shifts 1 px off the edge
    O = np.pad(O, s); E = morph(morph(O, s, 0, 'erode'), s, 1, 'erode')
    O = morph(morph(E[::-1, ::-1], s, 0, 'dilate'), s, 1, 'dilate')[::-1, ::-1][s:-s, s:-s] & ~F
    gh, gw = F.shape
    lab, info = components(O)
    notches, holes = [], 0
    for c in info:
        x0, y0, x1, y1 = c['box']
        e = {k_ for k_, on in (('top', y0 == 0), ('bottom', y1 == gh - 1), ('left', x0 == 0), ('right', x1 == gw - 1)) if on}
        if not e: holes += 1; continue
        R = lab == c['n']   # contact: the share of the notch's side that lies ON the bbox edge (open air between wings: ~1; a room flooded through one gap: small)
        side = {'top': (R[0, :].sum(), x1 - x0 + 1), 'bottom': (R[-1, :].sum(), x1 - x0 + 1), 'left': (R[:, 0].sum(), y1 - y0 + 1), 'right': (R[:, -1].sum(), y1 - y0 + 1)}
        contact = round(float(min(side[k_][0] / side[k_][1] for k_ in e)), 3)
        notches.append(dict(edges=sorted(e), w=int(x1 - x0 + 1), h=int(y1 - y0 + 1), contact=contact))
    corner = lambda n: len(n['edges']) == 2 and not ({'top', 'bottom'} <= set(n['edges']) or {'left', 'right'} <= set(n['edges']))
    if any(n['contact'] < 0.8 for n in notches): kls = 'LEAK'
    elif not notches: kls = 'RECT'
    elif len(notches) == 1 and corner(notches[0]): kls = 'L'
    elif len(notches) == 1 and len(notches[0]['edges']) == 1: kls = 'U'
    elif len(notches) == 2 and all(corner(n) for n in notches):
        kls = 'T' if set(notches[0]['edges']) & set(notches[1]['edges']) else 'Z'
    else: kls = 'OTHER'
    return kls, notches, holes, round(float(F.mean()), 3)

def judge(g, name):
    """one plan: class at k = 4 t, at 6 t (1.5x) and on the page rotated 90°; -> dict"""
    r, why = footprint_of(g)
    if r is None:
        log(f"§HF {name} verdict=INCONCLUSIVE {why}"); return dict(plan=name, verdict='INCONCLUSIVE', why=why)
    F, t, nb = r; k, notches, holes, fill = classify(F, t)
    k15 = classify(F, t, 6.0)[0]
    rr, _ = footprint_of(np.rot90(g).copy()); kr = classify(rr[0], rr[1])[0] if rr else None
    verdict = 'INCONCLUSIVE' if k == 'LEAK' else ('ROTATION_MISMATCH' if kr != k else ('UNSTABLE' if k15 != k else 'CLASSED'))
    log(f"§HF {name} class={k} footprint={F.shape[1]}x{F.shape[0]} px fill={fill} wall={t:.1f} px bridged={nb} notches={notches} holes={holes} | at 6t={k15} rotated={kr} -> {verdict}")
    return dict(plan=name, verdict=verdict, cls=k, cls_6t=k15, cls_rot=kr, notches=notches, holes=holes, fill=fill, size_px=[int(F.shape[1]), int(F.shape[0])], wall_px=t)

def draw(cells, wall=12, cell=40, pad=60, glaze=None):
    """a synthetic plan: the outline of a union of unit cells drawn as solid black walls, white inside (the catalogue's style); glaze = (x0, x1) cells of the
    bottom wall cut out and drawn as two thin grey glazing lines (a facade longer than 16 t)"""
    cells = set(cells); W_ = max(x for x, y in cells) + 1; H_ = max(y for x, y in cells) + 1
    g = np.full((H_ * cell + 2 * pad, W_ * cell + 2 * pad), 255, int)
    inside = np.zeros_like(g, bool)
    for x, y in cells: inside[pad + y * cell:pad + (y + 1) * cell, pad + x * cell:pad + (x + 1) * cell] = True
    er = inside.copy()   # wall = the inside band within `wall` px of the outside
    for dy in range(-wall, wall + 1, 3):
        for dx in range(-wall, wall + 1, 3): er &= np.roll(np.roll(inside, dy, 0), dx, 1)
    g[inside & ~er] = 30
    g[pad + H_ * cell // 2, pad + 5:pad + W_ * cell - 5] = np.where(inside[pad + H_ * cell // 2, pad + 5:pad + W_ * cell - 5], 30, 255)   # one interior wall line (thin: removed like a leader)
    if glaze:
        yb = pad + H_ * cell; xa, xb = pad + glaze[0] * cell, pad + glaze[1] * cell
        g[yb - wall:yb, xa:xb] = 255; g[yb - wall + 3, xa:xb] = 150; g[yb - 4, xa:xb] = 150
    return g

SHAPES = {   # cells of 40 px, walls 12 px: a 1-cell bay's side recesses (40 px) are < 4 t (48 px) -> not notches; the shapes' notches are >= 2 cells (80 px)
    'RECT': [(x, y) for x in range(8) for y in range(6)],
    'L': [(x, y) for x in range(8) for y in range(6) if not (x >= 5 and y < 3)],
    'U': [(x, y) for x in range(8) for y in range(6) if not (3 <= x < 6 and y < 3)],
    'T': [(x, y) for x in range(9) for y in range(6) if not (y >= 3 and (x < 3 or x >= 6))],
    'Z': [(x, y) for x in range(9) for y in range(6) if not ((x < 3 and y < 3) or (x >= 6 and y >= 3))],
}
SHAPES['U wide'] = [(x, y) for x in range(12) for y in range(6) if not (3 <= x < 9 and y < 3)]   # mouth 6 cells = 240 px > 16 t (192 px), no ink across it
SHAPES['RECT+bump'] = [(x, y + 1) for x in range(8) for y in range(6)] + [(3, 0)]   # a one-cell bay: its side recesses are < 4 t deep
SHAPES['RECT glazed'] = SHAPES['RECT']   # drawn with a 6-cell (240 px > 16 t) glazed bottom facade

if __name__ == '__main__':
    if sys.argv[1] == '--selftest':
        bad = 0
        for want, cells in SHAPES.items():
            exp = {'RECT+bump': 'RECT', 'RECT glazed': 'RECT', 'U wide': 'U'}.get(want, want)
            for rot in (0, 1):
                g = np.rot90(draw(cells, glaze=(1, 7) if want == 'RECT glazed' else None), rot).copy(); r, why = footprint_of(g)
                k = classify(r[0], r[1])[0] if r else f'INCONCLUSIVE {why}'
                ok = k == exp; bad += not ok
                log(f"§HF_SELFTEST shape={want} rot={rot * 90} expected={exp} got={k} -> {'PASS' if ok else 'FAIL'}")
        log(f"§HF_W-S64d_SELFTEST shapes={len(SHAPES)} x 2 rotations, failures={bad} -> {'PASS' if not bad else 'FAIL'}")
        sys.exit(1 if bad else 0)
    if sys.argv[1] == '--batch':
        from PIL import Image
        from concurrent.futures import ProcessPoolExecutor
        src, out = os.path.abspath(sys.argv[2]), os.path.abspath(sys.argv[3]); os.makedirs(out, exist_ok=True)
        idx = json.load(open(os.path.join(src, 'index.json'))); pages = {p['slug']: p for p in json.load(open(os.path.join(src, 'pages_index.json')))}
        plans = []
        for h in idx['houses']:
            for p in h['plans']:
                if p['file'] not in [q[1] for q in plans]: plans.append((h['slug'], p['file'], p['storey']))
        def one(f): return judge(np.asarray(Image.open(os.path.join(src, 'plans', f)).convert('L')).astype(int), f)
        with ProcessPoolExecutor(4) as ex: res = list(ex.map(one, [f for _, f, _ in plans]))
        for (slug, f, st), v in zip(plans, res):
            pg = pages.get(slug, {}); v.update(house=slug, storey=st, roof=(pg.get('forms') or [None])[0], pitch=pg.get('pitch'))
        C = [v for v in res if v['verdict'] == 'CLASSED']
        log(f"§HF_W-S64d plans={len(res)} verdicts={dict(Counter(v['verdict'] for v in res))} rotation mismatches={[v['plan'] for v in res if v['verdict'] == 'ROTATION_MISMATCH']} unstable={[v['plan'] for v in res if v['verdict'] == 'UNSTABLE']}")
        cnt = Counter(v['cls'] for v in C)
        log(f"§HF_W-S64e classed={len(C)} per class {dict(cnt)} -> {'VACUOUS (all OTHER)' if not C or set(cnt) == {'OTHER'} else 'READ'}")
        # one row per HOUSE for the roof question: the house's ground-floor / only plan (storey EG or None), classed
        seen = {}
        for v in C:
            if v['storey'] in (None, 'EG') and v['house'] not in seen: seen[v['house']] = v
        log(f"§HF_W-S64e houses with a classed ground plan={len(seen)}; class x roof form {sorted(Counter((v['cls'], v['roof']) for v in seen.values()).items(), key=lambda x: -x[1])}")
        json.dump(dict(spec='PDF2BIM_VECTOR_PROBE.md §64.2', results=res), open(os.path.join(out, 'footprints.json'), 'w'), indent=1)
        sys.exit(0)
    from PIL import Image
    v = judge(np.asarray(Image.open(sys.argv[1]).convert('L')).astype(int), os.path.basename(sys.argv[1]))
    print('§HF_JSON ' + json.dumps(v))
