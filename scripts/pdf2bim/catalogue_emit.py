# ⚠ DO NOT REMOVE — PDF2BIM_VECTOR_PROBE.md §73 (R5a slice b): one single-storey catalogue plan -> STD sheets (plan, 4 elevations, roof). Read the log after every run (§CE lines).
# Implementing §88 — Witness: W-S88a-d (an unlabelled door: no height, no tag; the roof names building.style; work/parts_doors_default.json for the staging)
# Implementing §90 — Witness: W-S90a/b (every reading choice from plan_styles.json: _reader + the office entry; §CE_READER)
# Implementing §89 — Witness: W-S89a-c (§CE_HEAD: a tie of printed full heights is broken by a door, then the lowest; never by read order)
# Implementing §73 — Witness: W-S73a (openings vs the answer key), W-S73b (arc test falsifier), W-S73c (entities read back)
# Implementing §79 (b) — Witness: the §79 bars (§CE_JAMB_TRIM). Implementing §78 — Witness: W-S78a/b/c/d (an opening takes the faces of the traced wall it sits in; §CE_BAND_HOST, §CE_FACE_STEPS)
# Usage: python3 -P catalogue_emit.py <harvest dir> <plan file> <out dir> --style=<plan_styles entry> [--key=<answer key json>]
#   Output holds the maker's geometry: private, never committed. BIM_OOTB = the checkout whose room words are read (no registry value is read: PDF2BIM §82.1).
import sys, os, json, math, subprocess, collections, re, sqlite3
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import plan_walls as pw
from hartl_common import load_plan, morph, ocr
from std_sheet import lw, tx, rect, write, log

PLAN_STYLES = json.load(open(os.path.join(HERE, 'types', 'plan_styles.json')))   # §90 every reading choice is data: `_reader` (generic) + the office entry (overrides)
READER = {k: v for k, v in PLAN_STYLES['_reader'].items() if not k.startswith('_') and not k.endswith('_basis')}; READER_FROM = {k: '_reader' for k in READER}
def reader_choices(style):
    """§90 the office entry overrides any _reader key; sets the module values every function reads"""
    global ARC_BAR, DARK, FULL_CM, HEAD_TIE
    for k in READER:
        if k in PLAN_STYLES[style]: READER[k] = PLAN_STYLES[style][k]; READER_FROM[k] = style
    ARC_BAR, DARK, FULL_CM, HEAD_TIE = READER['arc_bar'], READER['dark'], READER['full_height_cm'], list(READER['head_tie'])
ARC_BAR, DARK, FULL_CM, HEAD_TIE = READER['arc_bar'], READER['dark'], READER['full_height_cm'], list(READER['head_tie'])

def split_at_piers(c, walls, K):
    """§73.1: cut the opening wherever wall ink fills >= half of its band; keep the runs of at least MIN_ALONG_M"""
    band = walls[c['a0']:c['a1'], c['s']:c['e']] if c['ax'] == 'H' else walls[c['s']:c['e'], c['a0']:c['a1']].T
    free = (band.mean(axis=0) < 0.5).astype(np.int8); d = np.diff(np.concatenate(([0], free, [0])))
    return [dict(c, s=c['s'] + int(a), e=c['s'] + int(b)) for a, b in zip(np.where(d == 1)[0], np.where(d == -1)[0]) if (b - a) / K >= pw.MIN_ALONG_M]

def candidates(O, W, walls, K):
    """§72 collinear + bridge entries of one wall merged -> [dict(ax, s, e, a0, a1, kinds)] (px, along s..e, across a0..a1)"""
    C = []
    for (x0, y0, x1, y1), ax, kind in O:
        if kind.startswith('separator'): continue
        c = dict(ax=ax, s=x0 if ax == 'H' else y0, e=x1 if ax == 'H' else y1, a0=y0 if ax == 'H' else x0, a1=y1 if ax == 'H' else x1, kinds={kind})
        C.append(c)
    merged = True
    while merged:
        merged = False
        for i, a in enumerate(C):
            for j in range(i + 1, len(C)):
                b = C[j]
                if a['ax'] != b['ax'] or min(a['a1'], b['a1']) <= max(a['a0'], b['a0']) or min(a['e'], b['e']) <= max(a['s'], b['s']): continue
                best = a if 'collinear' in a['kinds'] else b if 'collinear' in b['kinds'] else None
                band = (best['a0'], best['a1']) if best else (min(a['a0'], b['a0']), max(a['a1'], b['a1']))
                a.update(s=min(a['s'], b['s']), e=max(a['e'], b['e']), a0=band[0], a1=band[1], kinds=a['kinds'] | b['kinds']); del C[j]; merged = True; break
            if merged: break
    for c in C:   # the band of the wall pieces that end at the gap
        host = [r for r, ax in W if ax == c['ax'] and (abs((r[2] if ax == 'H' else r[3]) - c['s']) <= 4 or abs((r[0] if ax == 'H' else r[1]) - c['e']) <= 4)
                and min(c['a1'], r[3] if ax == 'H' else r[2]) > max(c['a0'], r[1] if ax == 'H' else r[0])]
        if host: c['a0'] = min(r[1] if c['ax'] == 'H' else r[0] for r in host); c['a1'] = max(r[3] if c['ax'] == 'H' else r[2] for r in host)
    out = []
    for c in C:
        for p in split_at_piers(c, walls, K):
            if not any(q['ax'] == p['ax'] and min(q['a1'], p['a1']) > max(q['a0'], p['a0']) and min(q['e'], p['e']) > max(q['s'], p['s']) for q in out): out.append(p)
    return out

def outdoors(c, solid, lab, inside, K):
    """-> [-1 and / or +1]: the sides of the wall (across) on which the opening looks outdoors"""
    out = []; m = int((c['s'] + c['e']) / 2); H, W = solid.shape
    for side, start in ((-1, c['a0'] - 1), (1, c['a1'])):
        p = start
        for _ in range(int(0.4 * K)):
            q = (p, m) if c['ax'] == 'H' else (m, p)
            if not (0 <= q[0] < H and 0 <= q[1] < W) or not solid[q]: break
            p += side
        q = (p, m) if c['ax'] == 'H' else (m, p)
        if not (0 <= q[0] < H and 0 <= q[1] < W) or (lab[q] and int(lab[q]) not in inside): out.append(side)
    return out

def arc_score(ink, ax, jamb, face, direction, side, r_lo, r_hi, K):
    """best share of a quarter circle (10..80 deg) that lies on ink, over hinge offsets (0..0.12 m inward, +-0.08 m off the face) and radii r_lo..r_hi px"""
    H, W = ink.shape
    th = np.radians(np.arange(10, 81, 2)); rs = np.arange(max(8, r_lo), max(9, r_hi) + 1)
    dx = np.outer(rs, np.cos(th)); dy = np.outer(rs, np.sin(th))
    best = (0.0, 0, 0, 0)
    for off in range(0, int(0.12 * K) + 1, 2):
        for d in range(-int(0.08 * K), int(0.08 * K) + 1, 2):
            along = np.rint(jamb + direction * (off + dx)).astype(int); across = np.rint(face + d + side * dy).astype(int)
            y, x = (across, along) if ax == 'H' else (along, across)
            ok = (y >= 0) & (y < H) & (x >= 0) & (x < W)
            hit = np.zeros(ok.shape, bool); hit[ok] = ink[y[ok], x[ok]]
            sc = hit.mean(axis=1); i = int(sc.argmax())
            if sc[i] > best[0]: best = (float(sc[i]), int(rs[i]), off, d)
    return best

def swing(ink, c, K):
    """-> (score, hinge 'a'|'b', side -1|+1, leaves 1|2)"""
    w = c['e'] - c['s']; one = (0.0, 'a', -1, 1); two = []
    for side, face in ((-1, c['a0']), (1, c['a1'])):
        pair = []
        for hinge, jamb, direction in (('a', c['s'], 1), ('b', c['e'], -1)):
            sc = arc_score(ink, c['ax'], jamb, face, direction, side, int(0.7 * w), int(1.05 * w), K)[0]
            if sc > one[0]: one = (sc, hinge, side, 1)
            pair.append(arc_score(ink, c['ax'], jamb, face, direction, side, int(0.4 * w), int(0.55 * w), K)[0])
        two.append((min(pair), 'a', side, 2))
    if one[0] >= ARC_BAR: return one
    return max([one] + two)

def snap_faces(walls_mm, C, tol=40.0):
    """§73.2: faces of one direction within tol of one another take the cluster's median (walls and opening bands alike)"""
    for ax, k0, k1 in (('H', 'y0', 'y1'), ('V', 'x0', 'x1')):
        vals = sorted([w[k] for w in walls_mm if w['axis'] == ax for k in (k0, k1)] + [c[k] for c in C if c['ax'] == ax for k in ('b0', 'b1')])
        groups = []
        for v in vals:
            if groups and v - groups[-1][0] <= tol: groups[-1].append(v)
            else: groups.append([v])
        to = {v: float(np.median(g)) for g in groups for v in g}
        for w in walls_mm:
            if w['axis'] == ax: w[k0], w[k1] = to[w[k0]], to[w[k1]]
        for c in C:
            if c['ax'] == ax: c['b0'], c['b1'] = to[c['b0']], to[c['b1']]

def face_steps(walls_mm, C, reach=150.0):
    """§78.0 diagnostic (no behaviour): touching, collinear neighbours (wall pieces and openings, along gap <= reach, bands overlapping across) whose faces still differ after snap_faces"""
    it = [(w['axis'], *( (w['x0'], w['x1'], w['y0'], w['y1']) if w['axis'] == 'H' else (w['y0'], w['y1'], w['x0'], w['x1']) ), 'W') for w in walls_mm] + [(c['ax'], c['ea'], c['eb'], c['b0'], c['b1'], 'O') for c in C if c['kind'] != 'passage']
    steps = []
    for i in range(len(it)):
        for j in range(i + 1, len(it)):
            a, b = it[i], it[j]
            if a[0] != b[0] or max(a[1], b[1]) - min(a[2], b[2]) > reach or min(a[4], b[4]) <= max(a[3], b[3]): continue
            for k in (3, 4):
                d = abs(a[k] - b[k])
                if d > 0.5: steps.append((round(d, 1), a[5] + b[5], a[0], 'b0' if k == 3 else 'b1', round(min(a[3], b[3])), round(max(a[4], b[4]))))
    steps.sort()
    log(f"§CE_FACE_STEPS n={len(steps)} le40={sum(s[0] <= 40 for s in steps)} 40-80={sum(40 < s[0] <= 80 for s in steps)} 80-150={sum(80 < s[0] <= 150 for s in steps)} gt150={sum(s[0] > 150 for s in steps)} | {steps[:40]}")

def band_host(walls_mm, C):
    """§78.1 / §78.2 (§73.2 as written): each door / window takes the faces of its wall LINE = each face's length-weighted median over every TRACED piece of its direction whose
    two faces each lie within half the opening's thickness of the opening's (a short outlier pier does not decide). No such piece -> its own band, logged."""
    def wmed(vals):
        vals = sorted(vals); tot = sum(w for _, w in vals); acc = 0.0
        for v, w in vals:
            acc += w
            if acc >= tot / 2: return v
    moved = []
    for i, c in enumerate(C):
        if c['kind'] == 'passage': continue
        k0, k1, q0, q1 = ('x0', 'x1', 'y0', 'y1') if c['ax'] == 'H' else ('y0', 'y1', 'x0', 'x1'); t = c['b1'] - c['b0']
        P = [w for w in walls_mm if w['axis'] == c['ax'] and abs(w[q0] - c['b0']) <= t / 2 and abs(w[q1] - c['b1']) <= t / 2]   # §78.2: both faces within half its thickness
        if not P: log(f"§CE_BAND_HOST #{i} none (own band kept {c['b0']:.1f}..{c['b1']:.1f})"); continue
        b0 = wmed([(w[q0], w[k1] - w[k0]) for w in P]); b1 = wmed([(w[q1], w[k1] - w[k0]) for w in P]); m = max(abs(b0 - c['b0']), abs(b1 - c['b1']))
        if m > 0.5: log(f"§CE_BAND_HOST #{i} moved={m:.1f} half_thickness={t / 2:.1f} line_pieces={len(P)} {c['b0']:.1f}..{c['b1']:.1f} -> {b0:.1f}..{b1:.1f}"); moved.append((m, t / 2))
        c['b0'], c['b1'] = b0, b1
    log(f"§CE_BAND_HOST moved={len(moved)} wrong_host(moved > half thickness)={sum(m > t for m, t in moved)}")

def fuse(walls_mm, min_t=100.0):
    """§73.3: pieces end to end with the same faces, or side by side with the same ends, are one; what stays thinner than min_t is left out"""
    W = [dict(w) for w in walls_mm]; same = lambda a, b: abs(a - b) < 1.0
    changed = True
    while changed:
        changed = False
        for i, a in enumerate(W):
            for j in range(i + 1, len(W)):
                b = W[j]
                x = same(a['x0'], b['x0']) and same(a['x1'], b['x1']) and min(a['y1'], b['y1']) >= max(a['y0'], b['y0']) - 1
                y = same(a['y0'], b['y0']) and same(a['y1'], b['y1']) and min(a['x1'], b['x1']) >= max(a['x0'], b['x0']) - 1
                if not (x or y): continue
                a.update(x0=min(a['x0'], b['x0']), y0=min(a['y0'], b['y0']), x1=max(a['x1'], b['x1']), y1=max(a['y1'], b['y1'])); del W[j]; changed = True; break
            if changed: break
    for w in W: w['axis'] = 'H' if w['x1'] - w['x0'] >= w['y1'] - w['y0'] else 'V'
    keep = [w for w in W if min(w['x1'] - w['x0'], w['y1'] - w['y0']) >= min_t]
    log(f"§CE_WALLS pieces {len(walls_mm)} -> fused {len(W)} -> kept {len(keep)} (thinner than {min_t:.0f} mm left out: {len(W) - len(keep)})")
    return keep

def host_pieces(walls_mm, C, ink_at, reach=150.0):
    """§73.2: each end of each opening gets a wall piece of exactly the opening's band"""
    added = failed = 0; trims = [0]
    for i, c in enumerate(C):
        if c['kind'] == 'passage': continue
        k0, k1, q0, q1 = ('x0', 'x1', 'y0', 'y1') if c['ax'] == 'H' else ('y0', 'y1', 'x0', 'x1'); t = c['b1'] - c['b0']
        for end, edge in ((k1, c['ea']), (k0, c['eb'])):
            for w in walls_mm:   # §79 (b): every piece of the opening's wall line ending within reach of this jamb, from outside the opening, ends exactly at it
                if w['axis'] == c['ax'] and abs(w[q0] - c['b0']) <= t / 2 and abs(w[q1] - c['b1']) <= t / 2 and abs(w[end] - edge) <= reach and 0.05 < abs(w[end] - edge) \
                        and (w[k0] < edge if end == k1 else w[k1] > edge):
                    w[end] = edge; trims[0] += 1
            exact = [w for w in walls_mm if abs(w[end] - edge) <= reach and abs(w[q0] - c['b0']) < 1 and abs(w[q1] - c['b1']) < 1]
            long_ = t + 50   # the importer counts a door's host only when it is longer than it is thick (doorStrip)
            if exact:
                w = min(exact, key=lambda w: abs(w[end] - edge)); w[end] = edge
                if w[k1] - w[k0] >= long_: continue
            lo, hi = (edge - long_, edge) if end == k1 else (edge, edge + long_)
            for d in C:   # never into a neighbouring opening of the same wall: a pier is only as long as what lies between the two
                if d is c or d['kind'] == 'passage' or d['ax'] != c['ax'] or min(d['b1'], c['b1']) <= max(d['b0'], c['b0']): continue
                if end == k1 and d['eb'] <= edge + 1: lo = max(lo, d['eb'])
                if end == k0 and d['ea'] >= edge - 1: hi = min(hi, d['ea'])
            share = ink_at(c['ax'], lo, hi, c['b0'], c['b1'])
            if share >= 0.5 or exact:
                walls_mm.append({'axis': c['ax'], k0: lo, k1: hi, q0: c['b0'], q1: c['b1']}); added += 1
            else: failed += 1; log(f"§CE_HOST #{i} no wall at the {'start' if end == k1 else 'end'} of the opening (ink {share:.0%})")
    log(f"§CE_HOST jamb pieces added={added} ends without a wall={failed}")
    log(f"§CE_JAMB_TRIM n={trims[0]} (line pieces cut or extended to a jamb, §79 b)")

def footprint_ring(walls_mm, mask, to_px):
    """§74.2: cells of the wall-face grid that the footprint mask fills -> the outline loop(s) as mm points, collinear points dropped"""
    xs = sorted({round(w[k], 1) for w in walls_mm for k in ('x0', 'x1')}); ys = sorted({round(w[k], 1) for w in walls_mm for k in ('y0', 'y1')})
    full = set()
    for i in range(len(xs) - 1):
        for j in range(len(ys) - 1):
            (px0, py0), (px1, py1) = to_px(xs[i], ys[j]), to_px(xs[i + 1], ys[j + 1])
            v = mask[py0:max(py0 + 1, py1), px0:max(px0 + 1, px1)]
            if v.size and v.mean() > 0.5: full.add((i, j))
    E = {}   # directed boundary edges, inside on one side
    for i, j in full:
        for a, b, nb in (((i, j), (i + 1, j), (i, j - 1)), ((i + 1, j), (i + 1, j + 1), (i + 1, j)), ((i + 1, j + 1), (i, j + 1), (i, j + 1)), ((i, j + 1), (i, j), (i - 1, j))):
            if nb not in full: E.setdefault(a, []).append(b)
    loops = []
    while E:
        start = next(iter(E)); cur = start; loop = []
        while True:
            nxt = E[cur].pop()
            if not E[cur]: del E[cur]
            loop.append(cur); cur = nxt
            if cur == start: break
        pts = [(xs[i], ys[j]) for i, j in loop]
        pts = [p for k, p in enumerate(pts) if not (pts[k - 1][0] == p[0] == pts[(k + 1) % len(pts)][0] or pts[k - 1][1] == p[1] == pts[(k + 1) % len(pts)][1])]
        loops.append(pts)
    return loops

# ---- §75 rooms: names read on the plan, outlines from the traced regions — Witness: W-S75a ----
def room_words(root):
    """the walker's own room vocabulary: rule_space_alias of duplex_rules.db with its patch applied"""
    src = sqlite3.connect(f"file:{os.path.join(root, 'modeller', 'duplex_rules.db')}?mode=ro", uri=True); db = sqlite3.connect(':memory:'); src.backup(db)
    db.executescript(open(os.path.join(root, 'modeller', 'patches', 'duplex_rules.db.sql'), encoding='utf-8').read())
    return {a for (a,) in db.execute('SELECT alias FROM rule_space_alias') if len(a) >= 3 or a == 'WC'}

def region_tokens(page, lab, n, box):
    """OCR of the crop of one region's box, plain AND with other pixels whited out (each read loses words the other keeps), upright and both turns;
    words whose centre lies in the region -> [(text, x0, y0, x1, y1) in page px]"""
    x0, y0, x1, y1 = box; plain = page[y0:y1 + 1, x0:x1 + 1]; H_, W_ = plain.shape; out = []
    for src_, rot in [(a, r_) for a in (plain, np.where(lab[y0:y1 + 1, x0:x1 + 1] == n, plain, 255)) for r_ in (0, -90, 90)]:
        im = Image.fromarray(src_.astype(np.uint8)); r = im.rotate(rot, expand=True) if rot else im
        back = {0: lambda a, b: (a, b), -90: lambda a, b: (b, H_ - 1 - a), 90: lambda a, b: (W_ - 1 - b, a)}[rot]
        for cut, psm in [(c_, p_) for c_ in (None, 90, 130, 200) for p_ in ('11', '6')]:
            for t, a0, b0, a1, b1 in ocr(r, psm=psm, cut=cut):
                (px, py), (qx, qy) = back(a0, b0), back(a1, b1)
                bx = (int(x0 + min(px, qx)), int(y0 + min(py, qy)), int(x0 + max(px, qx)), int(y0 + max(py, qy)))
                cx, cy = min((bx[0] + bx[2]) // 2, lab.shape[1] - 1), min((bx[1] + bx[3]) // 2, lab.shape[0] - 1)
                if lab[cy, cx] == n: out.append((t,) + bx)
    return out

def name_tokens(tokens, words):
    """tokens that carry a vocabulary word; of the reads of one place the longest wins -> [(text, cx, cy)]"""
    hits = []
    for t, x0, y0, x1, y1 in tokens:
        u = t.upper().strip('.,:;|-_ ()[]'); parts = [q for q in u.split('/') if q]
        if parts and ('_'.join(parts) in words or any(q in words for q in parts)): hits.append(('/'.join(parts), x0, y0, x1, y1))
    hits.sort(key=lambda h: -len(h[0])); kept = []
    for h in hits:
        if not any(min(h[3], k[3]) > max(h[1], k[1]) and min(h[4], k[4]) > max(h[2], k[2]) for k in kept): kept.append(h)
    return [(k[0], (k[1] + k[3]) / 2, (k[2] + k[4]) / 2) for k in kept]

def trace_mask(m):
    """pixel outline of a bool mask -> the longest loop as [(x, y)] corners (pixel edges), collinear points dropped"""
    P = np.pad(m, 1); E = {}
    for y, x in zip(*np.where(P)):
        x, y = int(x), int(y)
        for a, b, out in (((x, y), (x + 1, y), P[y - 1, x]), ((x + 1, y), (x + 1, y + 1), P[y, x + 1]), ((x + 1, y + 1), (x, y + 1), P[y + 1, x]), ((x, y + 1), (x, y), P[y, x - 1])):
            if not out: E.setdefault(a, []).append(b)
    loops = []
    while E:
        start = next(iter(E)); cur = start; loop = []
        while True:
            nxt = E[cur].pop()
            if not E[cur]: del E[cur]
            loop.append(cur); cur = nxt
            if cur == start: break
        loops.append(loop)
    L = max(loops, key=len)
    return [(p[0] - 1, p[1] - 1) for k, p in enumerate(L) if not (L[k - 1][0] == p[0] == L[(k + 1) % len(L)][0] or L[k - 1][1] == p[1] == L[(k + 1) % len(L)][1])]

def rooms(z, page, STYLE, words, K, sx, sy):
    """§75: pass 1 OCRs each region and adds the area labels it finds; §72's separators run again; pass 2 names each region -> [(ring px, name or None, text point px, m2)]"""
    def regions(Z, partial=False):
        S, _O = pw.combined(Z, partial, page < DARK if partial else None); lab, inside, _r = pw.label_regions(Z, S['+pass'])
        return lab, {n: c for n, c in inside.items() if c['px'] / (sx * sy) >= 1.0}, S
    lab, R, _S = regions(z); tokens = []; added = []
    for n, c in R.items(): tokens += region_tokens(page, lab, n, c['box'])
    for t, x0, y0, x1, y1 in tokens:
        mm_ = re.match(STYLE['area_label'], t)
        if not mm_: continue
        a = float(f'{mm_.group(1)}.{mm_.group(2)}'); c = ((x0 + x1) / 2, (y0 + y1) / 2)
        if not any(abs(c[0] - q[1]) <= 20 and abs(c[1] - q[2]) <= 12 for q in list(z['at']) + added): added.append((a, c[0], c[1]))
    z2 = dict(z); z2['at'] = np.array(list(z['at']) + added, float).reshape(-1, 3)
    log(f"§CE_ROOMS pass 1: regions={len(R)} area labels the reader had={len(z['at'])} added={[a for a, _x, _y in added]}")
    lab2, R2, S2 = regions(z2, True); out = []; seen_names = {}
    infcuts = [(b, h) for b, _ax, h in S2.get('pass_how', []) if h in ('area', 'bare')]   # §82.3 rule 3: the writer's inferred boundaries
    for n, c in sorted(R2.items(), key=lambda kv: (kv[1]['box'][1], kv[1]['box'][0])):
        inside_ = [t for t in tokens if lab2[min((t[2] + t[4]) // 2, lab2.shape[0] - 1), min((t[1] + t[3]) // 2, lab2.shape[1] - 1)] == n]
        names = name_tokens(inside_ + region_tokens(page, lab2, n, c['box']), words)
        names.sort(key=lambda q: (q[2], q[1])); name = '/'.join(dict.fromkeys(q[0] for q in names)) or None
        for q in names: seen_names.setdefault((q[0], int(round(q[1])), int(round(q[2]))), q)   # §R1 E1: each name word at its printed position
        if os.environ.get('CE_NAME_DIAG'):   # §81.0 diagnostic (no behaviour): each name word kept, its distance to the nearest area label IN THIS REGION (px), and the region's area labels
            labs = [(round(float(a), 2), float(x), float(y)) for a, x, y in z2['at'] if lab2[min(int(y), lab2.shape[0] - 1), min(int(x), lab2.shape[1] - 1)] == n]
            log(f"§CE_NAME_DIAG region m2={c['px'] / (sx * sy):.2f} labels={[(a, round(x), round(y)) for a, x, y in labs]} words={[(t, round(x), round(y), round(min((((x - lx) ** 2 + (y - ly) ** 2) ** 0.5 for _a, lx, ly in labs), default=-1))) for t, x, y in names]}")
        x0, y0, x1, y1 = c['box']; ring = [(x + x0, y + y0) for x, y in trace_mask(lab2[y0:y1 + 1, x0:x1 + 1] == n)]
        hows = sorted({h for (bx0, by0, bx1, by1), h in infcuts if (lab2[max(0, by0 - 2):by1 + 2, max(0, bx0 - 2):bx1 + 2] == n).any()})   # a cut that touches this ring
        out.append((ring, name, (names[0][1], names[0][2]) if names else None, c['px'] / (sx * sy), '+'.join(hows) or None))
    # §R1 (ROOM_INJECTION_HYBRID): the evidence the room walker reads, as found on the page (px): name words, printed areas, drawn separators
    EVIDENCE.update(labels=[(t, float(x), float(y)) for (t, _xi, _yi), (_t, x, y, *_r) in sorted(seen_names.items(), key=lambda kv: (kv[0][2], kv[0][1]))],
                    areas=[(float(a), float(x), float(y)) for a, x, y in z2['at']], separators=list(S2.get('drawn_seps', [])))
    return out
EVIDENCE = {}

def judge_rooms(key, R):
    """W-S75a: named rings against the page's areas; falsifier = the areas rotated among the names"""
    def right(k): return [n for _r, n, _p, a, *_x in R if n in k and abs(a - k[n]) / k[n] <= 0.05]
    names = list(key); rot = {n: key[names[(i + 1) % len(names)]] for i, n in enumerate(names)}
    got = right(key); wrong = [n for _r, n, _p, _a, *_x in R if n and n not in key]; off = [(n, round(a, 2), key[n]) for _r, n, _p, a, *_x in R if n in key and n not in got]
    log(f"§CE_W-S75a rooms right={len(got)} of {len(key)} wrong_names={wrong} area_off={off} missing={[n for n in key if n not in got]} | falsifier (areas rotated) right={len(right(rot))} -> {'PASS' if len(got) >= 6 and not wrong and len(right(rot)) <= 2 else 'FAIL'}")

def label_pairs(Z, C):
    """each printed label -> the nearest opening of its wall direction whose span contains the leader line"""
    got = {}; lost = []
    for w, h, horiz, along, perp, *_ in Z:
        ax = 'H' if horiz else 'V'
        hit = [(min(abs(perp - c['a0']), abs(perp - c['a1'])), i) for i, c in enumerate(C) if c['ax'] == ax and c['s'] - 3 <= along <= c['e'] + 3 and c.get('out')]
        if hit: got[min(hit)[1]] = (float(w), float(h))
        else: lost.append((float(w), float(h), ax, round(float(along)), round(float(perp))))
    return got, lost

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]; opt = dict(a[2:].split('=', 1) for a in sys.argv[1:] if a.startswith('--') and '=' in a)
    src, plan, out = os.path.abspath(args[0]), args[1], os.path.abspath(args[2]); style = opt.get('style', 'hartl')
    os.makedirs(os.path.join(out, 'std'), exist_ok=True); os.makedirs(os.path.join(out, 'work'), exist_ok=True)
    STYLE = PLAN_STYLES[style]; reader_choices(style)
    log('§CE_READER ' + ' '.join(f'{k}={READER[k]} ({READER_FROM[k]})' for k in sorted(READER)) + f" building_type={STYLE.get('building_type')} building_style={STYLE.get('building_style')} ({style})")
    npz = os.path.join(out, 'work', 'masks.npz'); path = os.path.join(src, 'plans', plan)
    r = subprocess.run([sys.executable, '-P', os.path.join(HERE, 'hartl_rosetta.py'), path, '--style=' + style, '--openings', '--masks=' + npz], capture_output=True, text=True, timeout=900)
    open(os.path.join(out, 'work', 'reader.log'), 'w').write(r.stdout + r.stderr)
    if not os.path.exists(npz): sys.exit(log(f"§CE verdict=VACUOUS the reader wrote no masks (see work/reader.log)"))
    # the house page: roof form + pitch (READ)
    house = next(h for h in json.load(open(os.path.join(src, 'index.json')))['houses'] if any(p['file'] == plan for p in h['plans']))
    PI = json.load(open(os.path.join(src, 'pages_index.json'))); PI = PI if isinstance(PI, list) else PI['houses']
    page = next(p for p in PI if p['slug'] == house['slug'])
    if len(house['plans']) != 1: sys.exit(log(f"§CE verdict=REFUSED {house['slug']} has {len(house['plans'])} plans: single storey only (R4 not built)"))
    if page.get('forms') != ['Satteldach'] or not page.get('pitch'): sys.exit(log(f"§CE verdict=REFUSED roof form {page.get('forms')} pitch {page.get('pitch')}: the importer builds gable roofs only"))
    # PDF2BIM §82.1 (§D117 R3): this writer states only what the plan / page prints or what it measured. Every height the catalogue does not print (walls, ridge, slab,
    # overhang, an unlabelled window's sill / height) is left to the Modeller's plan-only path (DXF2BIM §L55): yellow, from the Modeller's one resolver, with the building type named below.
    TYPE = STYLE.get('building_type'); PITCH = float(page['pitch'])   # §90 the office entry names the type; none -> no type line
    if not TYPE: log(f'§CE_TYPE none: plan style {style} names no building_type, no @DEFAULT=building.type written')
    STATED = ([['building.type', TYPE]] if TYPE else []) + ([['building.style', STYLE['building_style']]] if STYLE.get('building_style') else [])   # §88 the writer NAMES its maker (a §D118 facet), never a value

    z = dict(np.load(npz)); sx, sy = (float(v) for v in z['K']); K = (sx + sy) / 2
    S, O = pw.combined(z); solid = S['+pass']
    walls = z['walls']; W = pw.pieces_of(pw.rects_of(walls), K); thin = len(pw.rects_of(walls)) - len(W)
    lab, inside, _reg = pw.label_regions(z, solid)
    grey = np.asarray(load_plan(path, STYLE)[0]).astype(int)
    near_wall = morph(morph(walls, 3, 0, 'dilate'), 3, 1, 'dilate')
    ink = morph(morph((grey < DARK) & ~near_wall, 3, 0, 'dilate'), 3, 1, 'dilate')
    C = candidates(O, W, walls, K)
    for c in C: c['out'] = outdoors(c, solid, lab, inside, K)
    got, lost = label_pairs(z['openlabels'], C)
    for l in lost: log(f"§CE_LABEL_UNPAIRED {l[0]}/{l[1]} wall={l[2]} along={l[3]} perp={l[4]}")

    for i, c in enumerate(C):
        sc, hinge, side, leaves = swing(ink, c, K); arc = sc >= ARC_BAR; L = got.get(i); ext = bool(c['out'])
        K_ = sx if c['ax'] == 'H' else sy; meas = (c['e'] - c['s']) / K_ * 1000
        if L and L[1] >= FULL_CM: kind = 'door' if arc else ('window' if ext else 'passage')
        elif L: kind = 'window'
        elif ext: kind = 'door' if arc else 'window'
        else: kind = 'door' if arc else 'passage'
        width = meas; wsrc = 'MEASURED'
        if L:
            if abs(L[0] * 10 - meas) <= 0.05 * L[0] * 10: width = L[0] * 10; wsrc = 'READ'
            else: wsrc = f'MEASURED (printed {L[0] * 10:.0f} differs > 5 %)'
        c.update(kind=kind, label=L, arc_score=sc, hinge=hinge, side=side, leaves=leaves, ext=ext, meas=meas, width=width, wsrc=wsrc)
    # §89 the head line: the most common printed full height; a tie -> the tied value printed on a door, then the lowest (never the order the labels were read in)
    full = [got[i][1] for i in sorted(got) if got[i][1] >= FULL_CM]; cnt = collections.Counter(full); head = None; head_from = 'none'; tie = []
    if full:
        top = max(cnt.values()); tie = sorted(v for v, n in cnt.items() if n == top)
        if len(tie) == 1: head, head_from = tie[0], 'mode'
        else:
            left = tie; head_from = None
            for how in HEAD_TIE:   # §90 the order is data (_reader.head_tie); each step narrows the tie, the first that leaves one value decides
                if how == 'door': nxt = sorted({v for v in left for c in C if c.get('label') and c['kind'] == 'door' and c['label'][1] == v}) or left
                elif how == 'lowest': nxt = [min(left)]
                else: raise SystemExit(f'§CE_HEAD unknown head_tie step {how!r} in plan_styles.json')
                if len(nxt) == 1: head_from = how; left = nxt; break
                left = nxt
            if head_from is None: raise SystemExit(f'§CE_HEAD tie {left} not decided by head_tie {HEAD_TIE}: add a step')
            head = left[0]
        head *= 10
    log(f"§CE_HEAD head={head if head is None else round(head)} from={head_from} tie={[round(v * 10) for v in tie] if len(tie) > 1 else []}")
    head_src = 'the most common printed full height of this plan (§89: a tie -> the one printed on a door, then the lowest); a LABELLED window\'s sill only (§88: an unlabelled door takes door.height from the Modeller, yellow)' if full else 'none printed'
    for i, c in enumerate(C):
        kind, L, sc, hinge, side, leaves, ext, meas, width, wsrc = (c[k] for k in ('kind', 'label', 'arc_score', 'hinge', 'side', 'leaves', 'ext', 'meas', 'width', 'wsrc'))
        height = L[1] * 10 if L else None                                # None: not printed, the Modeller's default (yellow): window.sill / window.height (§82.1), door.height (§88)
        sill = 0 if kind == 'door' else (max(0, head - height) if L and head is not None else None)
        c.update(kind=kind, arc=round(sc, 2), hinge=hinge, side=side, leaves=leaves, exterior=ext, label=L, meas=meas, width=width, wsrc=wsrc, height=height, sill=sill)
        log(f"§CE_OPENING #{i} {kind:7s} {'exterior' if ext else 'interior'} ax={c['ax']} along={c['s']}..{c['e']} band={c['a0']}..{c['a1']} label={L} arc={sc:.2f} leaves={leaves} width={width:.0f} {wsrc} (measured {meas:.0f}) height={height if height is None else round(height)} sill={sill if sill is None else round(sill)} rules={sorted(c['kinds'])}")

    # W-S73b: the arc test on solid wall stretches of the plan's own opening widths must not fire
    widths = sorted(c['e'] - c['s'] for c in C if c['kind'] != 'passage'); fake = []
    for (x0, y0, x1, y1), ax in W:
        s, e, a0, a1 = (x0, x1, y0, y1) if ax == 'H' else (y0, y1, x0, x1)
        fit = [w for w in widths if w <= e - s]
        if fit: w = fit[len(fit) // 2]; m = (s + e) // 2; fake.append(dict(ax=ax, s=m - w // 2, e=m - w // 2 + w, a0=a0, a1=a1))
    fired = sum(swing(ink, f, K)[0] >= ARC_BAR for f in fake)
    log(f"§CE_W-S73b arc test on solid wall: fired={fired} of {len(fake)} -> {'VACUOUS' if not fake else 'PASS' if fired * 20 <= len(fake) else 'FAIL'} (<= 1 in 20)")

    # ---- geometry in mm from the walls' outer envelope; sheet y down ----
    ox = min(r[0] for r, _ in W); oy = min(r[1] for r, _ in W)
    mx = lambda v: (v - ox) / sx * 1000; my = lambda v: (v - oy) / sy * 1000
    walls_mm = [dict(axis=ax, x0=mx(r[0]), y0=my(r[1]), x1=mx(r[2]), y1=my(r[3])) for r, ax in W]
    def ink_at(ax, lo, hi, b0, b1):
        a0_, a1_ = (int(round(lo / 1000 * (sx if ax == 'H' else sy) + (ox if ax == 'H' else oy))), int(round(hi / 1000 * (sx if ax == 'H' else sy) + (ox if ax == 'H' else oy))))
        c0_, c1_ = (int(round(b0 / 1000 * (sy if ax == 'H' else sx) + (oy if ax == 'H' else ox))), int(round(b1 / 1000 * (sy if ax == 'H' else sx) + (oy if ax == 'H' else ox))))
        v = walls[c0_:c1_, a0_:a1_] if ax == 'H' else walls[a0_:a1_, c0_:c1_]
        return float(v.mean()) if v.size else 0.0
    for c in C:
        f = (mx, my) if c['ax'] == 'H' else (my, mx)
        centre = (f[0](c['s']) + f[0](c['e'])) / 2; w = c['width']
        ea, eb = centre - w / 2, centre + w / 2; c.update(ea=ea, eb=eb, b0=f[1](c['a0']), b1=f[1](c['a1']))
    snap_faces(walls_mm, C); face_steps(walls_mm, C); walls_mm = fuse(walls_mm); band_host(walls_mm, C); host_pieces(walls_mm, C, ink_at)
    walls_mm = list({tuple(round(w[k], 1) for k in ('x0', 'y0', 'x1', 'y1')): w for w in walls_mm}.values())   # two openings sharing a pier ask for the same piece once
    BW = max(w['x1'] for w in walls_mm); BD = max(w['y1'] for w in walls_mm)
    log(f"§CE_VALUES READ pitch={PITCH} roof={page['forms'][0]} | head={head if head is None else round(head)} ({head_src}) | NOT STATED (the Modeller's plan-only defaults, yellow, building type {TYPE}): wall.height, ridge, slab thickness, overhang, unlabelled window sill / height, unlabelled door height (n={sum(c['kind'] == 'door' and c['height'] is None for c in C)}) | style={dict(STATED).get('building.style', 'none')} | level=0 north=sheet_top | MEASURED envelope={BW:.0f}x{BD:.0f} walls={len(walls_mm)} (slivers < 0.1 m left out: {thin}) scale={sx:.2f}/{sy:.2f} px/m")
    doors = [c for c in C if c['kind'] == 'door']; wins = [c for c in C if c['kind'] == 'window']
    mark = lambda x, y, t: tx(x, y, t, by='')
    sheets_ok = []
    # ---- plan ----
    body = []
    for w in walls_mm: body += lw('A-WALL-FULL', rect(w['x0'], w['y0'], w['x1'], w['y1']))
    for c in wins:
        r_ = (c['ea'], c['b0'], c['eb'], c['b1']) if c['ax'] == 'H' else (c['b0'], c['ea'], c['b1'], c['eb']); body += lw('A-GLAZ', rect(*r_))
    ANG = {('H', 'a', -1): (0, 90), ('H', 'a', 1): (270, 360), ('H', 'b', -1): (90, 180), ('H', 'b', 1): (180, 270),
           ('V', 'a', -1): (180, 270), ('V', 'a', 1): (270, 360), ('V', 'b', -1): (90, 180), ('V', 'b', 1): (0, 90)}   # as raster_emit.py
    for c in doors:
        al = c['ea'] if c['hinge'] == 'a' else c['eb']; ac = c['b0'] if c['side'] == -1 else c['b1']
        hx, hy = (al, -ac) if c['ax'] == 'H' else (ac, -al); a0, a1 = ANG[(c['ax'], c['hinge'], c['side'])]
        body += ['0', 'ARC', '8', 'A-DOOR', '10', f'{hx:.1f}', '20', f'{hy:.1f}', '30', '0', '40', f"{c['width']:.1f}", '50', f'{a0:g}', '51', f'{a1:g}']
    fams = {}; tags = []
    for c in doors + wins:
        if c['height'] is None: continue   # §82.1 nothing printed: no tag, no schedule row; the Modeller gives it window.sill / window.height (yellow) and binds a library part by size
        t = int(round((c['b1'] - c['b0']) / 5) * 5); w_, h_ = int(round(c['width'])), int(round(c['height']))
        fam = 'DEWP_%s%d%s_%dx%d' % ('D' if c['kind'] == 'door' else 'W', w_, '' if t == 365 else 'd%d' % t, w_, h_)
        fams[fam] = f"@SCHEDULE={fam},door,{w_},{h_}" if c['kind'] == 'door' else (f"@SCHEDULE={fam},window,{w_},{h_},{int(round(c['sill']))}" if c['sill'] is not None else f"@SCHEDULE={fam},window,{w_},{h_}")
        mid = (c['ea'] + c['eb']) / 2; across = (c['b0'] + c['b1']) / 2
        if c['kind'] == 'door':   # the tag sits inside the swing box, the window's on the window
            across = (c['b0'] if c['side'] == -1 else c['b1']) + c['side'] * c['width'] / 2
        tags.append(((mid, -across) if c['ax'] == 'H' else (across, -mid)) + (f"@TAG={c['kind']},{fam}",))
    log(f"§CE_SIZES {len(fams)} part sizes: " + ' '.join(sorted(fams)))
    # §74.1 the same sizes for the family generators (gen_werkplan_door_families.py: one file per height; gen_werkplan_window_families.py: one file)
    SRC = 'printed catalogue opening label where read, else measured on the plan'
    size_of = lambda c: dict(nominal_mm=int(round(c['width'])), thk_m=int(round((c['b1'] - c['b0']) / 5) * 5) / 1000)
    for f_ in os.listdir(os.path.join(out, 'work')):   # a door file of an earlier run (another height) would generate families nobody asked for
        if f_.startswith('parts_doors_') and f_.endswith('.json'): os.remove(os.path.join(out, 'work', f_))
    for h_ in sorted({int(round(c['height'])) for c in doors if c['height'] is not None}):
        json.dump(dict(width_source=SRC, doors=[size_of(c) for c in doors if c['height'] is not None and int(round(c['height'])) == h_]), open(os.path.join(out, 'work', f'parts_doors_{h_}.json'), 'w'))
    # §88 the unlabelled doors: no height here; the staging asks the Modeller's ONE resolver (registry_value.js) under the @DEFAULT pairs this writer states, nothing else
    dflt = [c for c in doors if c['height'] is None]
    if dflt: json.dump(dict(width_source=SRC, stated=STATED, height_source="the Modeller registry's door.height under the stated building type / style (not printed, yellow)", doors=[size_of(c) for c in dflt]), open(os.path.join(out, 'work', 'parts_doors_default.json'), 'w'))
    json.dump(dict(width_source=SRC, openings=[dict(size_of(c), **({'height_mm': int(round(c['height']))} if c['height'] is not None else {})) for c in wins]), open(os.path.join(out, 'work', 'parts_windows.json'), 'w'))
    for x_, y_, t_ in tags: body += mark(x_, y_, t_)
    marks = ['@UNITS=mm', '@SET=STD', '@VIEW=PLAN', '@NAME=EG (catalogue plan)', '@LEVEL=0'] + [fams[f] for f in sorted(fams)] + ['@HEADFRAME=0']
    GX = {'X1': 0, 'X2': BW}; GY = {'Y1': 0, 'Y2': BD}
    for k, v in GX.items(): body += mark(v, 600, f'@GRIDX={k}')
    for k, v in GY.items(): body += mark(-600, -v, f'@GRIDY={k}')
    # §74.2 the ground slab along the footprint: walls + rooms, strips under 0.5 m wide removed
    outdoor = np.isin(lab, [n for n in np.unique(lab[~solid]) if int(n) not in inside])
    bbm = np.zeros_like(solid); X0, Y0, X1, Y1 = z['box']; bbm[Y0:Y1 + 1, X0:X1 + 1] = True
    k = int(0.5 * K) | 1; m = bbm & ~outdoor
    for op in ('erode', 'dilate'): m = morph(morph(m, k, 0, op), k, 1, op)
    loops = footprint_ring(walls_mm, m, lambda x, y: (int(round(x / 1000 * sx + ox)), int(round(y / 1000 * sy + oy))))
    area = lambda P: abs(sum(P[i - 1][0] * P[i][1] - P[i][0] * P[i - 1][1] for i in range(len(P)))) / 2e6
    for P in loops:
        e = lw('A-FLOR-OTLN', [(x, -y) for x, y in P]); e[6:6] = ['38', '0.0']; body += e   # §82.1 top 0 (the plan's level); the thickness is not printed: the Modeller's synth.slab.thickness (yellow)
    log(f"§CE_SLAB outline loops={len(loops)} areas_m2={[round(area(P), 2) for P in loops]} top=0 thickness NOT STATED (synth.slab.thickness, yellow in the Modeller); wall envelope {BW * BD / 1e6:.2f} m2")
    if 'accept' in opt:   # §74 (a): an acceptance is a person's; it comes from the caller's file, never from the emitter
        A = json.load(open(opt['accept']))
        marks += [f"@ACCEPT={c},{A['who']},{A['date']},{A['reason']}" for c in A['codes']]
        log(f"§CE_ACCEPT {len(A['codes'])} codes in the name of {A['who']} ({A['date']}) from {os.path.basename(opt['accept'])}: {A['codes']}")
    for n, m_ in enumerate(marks): body += tx(-3000, -2500 - 300 * n, m_, by='user' if m_.startswith('@ACCEPT') else '')
    # §75 named rooms on A-AREA (§L52): the importer makes an ifc_spaces row of each named ring
    R = rooms(z, np.asarray(load_plan(path, STYLE)[0]), STYLE, room_words(os.environ.get('BIM_OOTB', '/home/red1/bim-ootb')), K, sx, sy)
    nt = 0
    nd = 0
    for ring, name, at, a, how in R:
        ly = 'A-AREA-DFLT' if how else 'A-AREA'   # §82.3 a boundary the writer inferred (chosen by the printed areas, or no line drawn): yellow in the Modeller
        body += lw(ly, [(mx(x), -my(y)) for x, y in ring]); nd += 1 if how else 0
        if how: log(f"§CE_ROOM_INFERRED ring={name or '(unnamed)'} m2={a:.2f} cut={how} (A-AREA-DFLT)")
        if name:
            enc = ''.join(ch if ord(ch) < 128 else '\\U+%04X' % ord(ch) for ch in name)
            body += ['0', 'TEXT', '8', ly, '10', f'{mx(at[0]):.1f}', '20', f'{-my(at[1]):.1f}', '30', '0', '40', '150', '1', enc]; nt += 1; nd += 1 if how else 0
        log(f"§CE_ROOM {name or '(unnamed: no room is made)'} {a:.2f} m2 corners={len(ring)}")
    # §R1 evidence for the room walker (ROOM_INJECTION_HYBRID §R1): E1 name words + E2 printed areas on A-AREA-IDEN, E3 drawn separators on A-AREA-LINE (open
    # polyline along the strip's centre line). Written after every other geometry entity, so no earlier entity moves (index handles keep their entity).
    enc_ = lambda t: ''.join(ch if ord(ch) < 128 else '\\U+%04X' % ord(ch) for ch in t)
    ev_txt = [(t, x, y) for t, x, y in EVIDENCE.get('labels', [])] + [(f'{a:.2f} M2', x, y) for a, x, y in EVIDENCE.get('areas', [])]
    for t, x, y in ev_txt: body += ['0', 'TEXT', '8', 'A-AREA-IDEN', '10', f'{mx(x):.1f}', '20', f'{-my(y):.1f}', '30', '0', '40', '150', '1', enc_(t)]
    for (x0, y0, x1, y1), ax in EVIDENCE.get('separators', []):
        a_, b_ = (((x0, (y0 + y1) / 2), (x1, (y0 + y1) / 2)) if ax == 'H' else (((x0 + x1) / 2, y0), ((x0 + x1) / 2, y1)))
        e = lw('A-AREA-LINE', [(mx(a_[0]), -my(a_[1])), (mx(b_[0]), -my(b_[1]))]); e[e.index('70') + 1] = '0'; body += e   # open: a line, not a ring
        log(f"§CE_EVIDENCE separator ax={ax} mm=({mx(a_[0]):.0f},{my(a_[1]):.0f})-({mx(b_[0]):.0f},{my(b_[1]):.0f}) (drawn: both faces dashed, §82.3 rule 1)")
    log(f"§CE_EVIDENCE labels={len(EVIDENCE.get('labels', []))} {[t for t, _x, _y in EVIDENCE.get('labels', [])]} areas={len(EVIDENCE.get('areas', []))} "
        f"{[round(a, 2) for a, _x, _y in EVIDENCE.get('areas', [])]} separators={len(EVIDENCE.get('separators', []))} (A-AREA-IDEN / A-AREA-LINE, §R1)")
    if 'rooms-key' in opt: judge_rooms(json.load(open(opt['rooms-key'])), R)
    std = os.path.join(out, 'std')
    stale = sorted(f for f in (os.listdir(std) if os.path.isdir(std) else []) if f.endswith('.dxf'))   # §82.1 the set is plan + roof now: sheets of an earlier run (elevations) must not ride along
    for f in stale: os.remove(os.path.join(std, f))
    if stale: log(f"§CE_STALE removed {len(stale)} sheet(s) of an earlier run from std/: {stale}")
    want = {'A-WALL-FULL': len(walls_mm), 'DXF2BIM-MARK': len(marks) + 4 + len(tags)}
    if wins: want['A-GLAZ'] = len(wins)
    if doors: want['A-DOOR'] = len(doors)
    if loops: want['A-FLOR-OTLN'] = len(loops)
    if R and len(R) + nt - nd: want['A-AREA'] = len(R) + nt - nd
    if nd: want['A-AREA-DFLT'] = nd
    if ev_txt: want['A-AREA-IDEN'] = len(ev_txt)
    if EVIDENCE.get('separators'): want['A-AREA-LINE'] = len(EVIDENCE['separators'])
    sheets_ok.append(write(std, 'plan_eg.dxf', body, want))
    # ---- elevations: none (§82.1): the catalogue prints no elevation; the Modeller's plan-only path (DXF2BIM §L55) gives the heights, yellow ----
    # ---- roof: one gable roof over the envelope, ridge along the longer side ----
    along_y = BD >= BW; r4 = (0, 0, BW, BD)   # §82.1 the outline ON the wall envelope: the overhang is not printed (the Modeller's synth.roof.overhang, yellow)
    b = lw('A-ROOF', rect(*r4)) + lw('A-ROOF-GABLE', rect(*r4))
    ends = []
    for edge, lim in (('lo', 0), ('hi', BD if along_y else BW)):
        k = ('y0' if edge == 'lo' else 'y1') if along_y else ('x0' if edge == 'lo' else 'x1')
        ws = [w for w in walls_mm if w['axis'] == ('H' if along_y else 'V') and abs(w[k] - lim) <= 3000 / K]
        if not ws: log(f"§CE_GABLE_WALL {edge}: no wall on the envelope end, none raised"); continue
        g = (min(w['x0'] for w in ws), min(w['y0'] for w in ws), max(w['x1'] for w in ws), max(w['y1'] for w in ws)); b += lw('A-WALL-GABLE', rect(*g)); ends.append(g)
    cx, cy = BW / 2, BD / 2
    p0, p1 = ((cx, -BD), (cx, 0)) if along_y else ((0, -cy), (BW, -cy))
    b += ['0', 'LINE', '8', 'A-ROOF-RIDGE', '10', f'{p0[0]:.1f}', '20', f'{p0[1]:.1f}', '30', '0.0', '11', f'{p1[0]:.1f}', '21', f'{p1[1]:.1f}', '31', '0.0']   # §82.1 no height: derived in the Modeller (wall.height + tan(pitch) x half span)
    mk = ['@UNITS=mm', '@SET=STD', '@VIEW=ROOF', '@NAME=ROOF PLAN', f'@PITCH={PITCH}'] + [f'@DEFAULT={k},{v}' for k, v in STATED]
    for i, m in enumerate(mk): b += mark(-3000, -2500 - 300 * i, m)
    for k, v in GX.items(): b += mark(v, 600, f'@GRIDX={k}')
    for k, v in GY.items(): b += mark(-600, -v, f'@GRIDY={k}')
    want = {'A-ROOF': 1, 'A-ROOF-GABLE': 1, 'A-ROOF-RIDGE': 1, 'DXF2BIM-MARK': len(mk) + 4}
    if ends: want['A-WALL-GABLE'] = len(ends)
    sheets_ok.append(write(std, 'roof.dxf', b, want))
    log(f"§CE_ROOF ridge along {'y' if along_y else 'x'} (DEFAULT: the longer side) ridge height NOT STATED (derived in the Modeller from wall.height, yellow)")
    log(f"§CE_W-S73c sheets read back {sum(sheets_ok)} of {len(sheets_ok)} -> {'PASS' if all(sheets_ok) else 'FAIL'}")
    json.dump(dict(spec='PDF2BIM_VECTOR_PROBE.md §73', plan=plan, openings=[{k: c[k] for k in ('kind', 'exterior', 'label', 'arc', 'width', 'height', 'sill', 'ax')} for c in C]),
              open(os.path.join(out, 'work', 'openings.json'), 'w'), indent=1)
    log(f"§CE_COUNTS doors exterior={sum(c['exterior'] for c in doors)} interior={sum(not c['exterior'] for c in doors)} windows labelled={sum(bool(c['label']) for c in wins)} unlabelled={sum(not c['label'] for c in wins)} passages={sum(c['kind'] == 'passage' for c in C)}")
    if 'key' in opt: judge(json.load(open(opt['key'])), C)

def judge(key, C):
    """W-S73a: the answer key {labelled:[[w,h,kind],..], interior_doors:n} against the emitted openings, every miss and extra listed"""
    left = [tuple(k) for k in key['labelled']]; wrong = []
    for c in C:
        if not c['label']: continue
        k = next((q for q in left if abs(q[0] - c['label'][0]) < 1 and abs(q[1] - c['label'][1]) < 1 and q[2] == c['kind']), None)
        if k: left.remove(k)
        else: wrong.append((c['label'], c['kind']))
    right = len(key['labelled']) - len(left); idoor = sum(c['kind'] == 'door' and not c['exterior'] and not c['label'] for c in C)
    log(f"§CE_W-S73a labelled openings right={right} of {len(key['labelled'])} missed={left} wrong_kind={wrong}")
    ed = sum(c['kind'] == 'door' and c['exterior'] for c in C); xw = sum(c['kind'] == 'window' and not c['label'] for c in C)
    log(f"§CE_W-S73a doors: exterior {ed} (key {key['exterior_doors']}) interior {idoor} (key {key['interior_doors']}); unlabelled windows {xw} (key {key['unlabelled_windows']})")
    ok = right >= 10 and key['interior_doors'] - 1 <= idoor <= key['interior_doors']
    log(f"§CE_W-S73a -> {'PASS' if ok else 'FAIL'} (>= 10 labelled right, >= {key['interior_doors'] - 1} interior doors, no extra interior door)")

if __name__ == '__main__': main()
