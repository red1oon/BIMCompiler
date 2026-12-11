# ⚠ DO NOT REMOVE — PDF2BIM_VECTOR_PROBE.md §70 (R5a slice a): wall rectangles + openings from the catalogue reader's masks. Read the log after every run (§PW lines).
# Implementing §70 — Witness: W-S70 (W1 cover, W2 rooms survive vectorisation, W-F without openings they must not)
# §80.0: env PW_PASS_DIAG=1 prints §PW_PASS_PIECES / §PW_PASS_CANDIDATES (diagnostic, no behaviour).
# §72 (--s72 <run> ...): the combined opening set, each entry named by its rule — Witness: W-S72
# Usage: python3 -P plan_walls.py <masks.npz> [<out.json>]            one plan
#        python3 -P plan_walls.py --batch <harvest dir> <run dir> --style=<entry> [--openings]   read every plan the run judged, trace it, judge W-S70
import sys, os, json, subprocess, statistics
import numpy as np
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hartl_common import runlen, components

JOIN_PX, MIN_ACROSS_M, MIN_ALONG_M = 2, 0.1, 0.5

def row_rects(M):
    """consecutive rows whose run ends differ by <= JOIN_PX merge into one rectangle -> [(x0, y0, x1, y1)] half-open px"""
    out, live = [], []
    for y in range(M.shape[0] + 1):
        runs = []
        if y < M.shape[0] and M[y].any():
            d = np.diff(np.concatenate(([0], M[y].astype(np.int8), [0]))); runs = list(zip(np.where(d == 1)[0], np.where(d == -1)[0]))
        nxt = []
        for a, b in runs:
            m = next((r for r in live if abs(r[0] - a) <= JOIN_PX and abs(r[2] - b) <= JOIN_PX), None)
            if m: live.remove(m); m[4].append((a, b)); nxt.append(m)
            else: nxt.append([a, y, b, None, [(a, b)]])
        for r in live:   # ended: its ends are the medians of the merged runs
            out.append((int(np.median([p[0] for p in r[4]])), r[1], int(np.median([p[1] for p in r[4]])), y))
        live = nxt
    return out

def rects_of(M):
    hr, vr = runlen(M, 1), runlen(M, 0)
    H = M & (hr > vr); V = M & ~H
    return [(r, 'H') for r in joined(row_rects(H))] + [((r[1], r[0], r[3], r[2]), 'V') for r in joined(row_rects(V.T))]

def joined(R):
    """§71.1: strips of one wall become one rectangle. Each R is (along0, across0, along1, across1). First: both faces agree within 3 px and the break along is <= 3 px
    (a line of another colour crossing the wall). Then: strips that touch across (<= 1 px) AND whose both ends agree within 3 px (so the union paints no floor)"""
    R = [list(r) for r in R]; changed = True; across_too = False
    while changed or not across_too:
        if not changed: across_too = True
        changed = False; R.sort(key=lambda r: (r[0], r[1])); i = 0
        while i < len(R):
            a = R[i]; j = i + 1
            while j < len(R):
                b = R[j]
                if b[0] > a[2] + 3: break   # sorted by start: nothing further can reach a
                over = min(a[2], b[2]) - max(a[0], b[0])
                touch = across_too and max(a[1], b[1]) - min(a[3], b[3]) <= 1 and abs(a[0] - b[0]) <= 3 and abs(a[2] - b[2]) <= 3
                split = abs(a[1] - b[1]) <= 3 and abs(a[3] - b[3]) <= 3 and -3 <= over <= 0
                if touch or split:
                    a[0], a[1], a[2], a[3] = min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3]); del R[j]; changed = True
                else: j += 1
            i += 1
    return [tuple(int(v) for v in r) for r in R]

def paint(shape, rects):
    P = np.zeros(shape, bool)
    for (x0, y0, x1, y1), _ in rects: P[y0:y1, x0:x1] = True
    return P

def trace(npz):
    z = np.load(npz); walls, bridged, box = z['walls'], z['bridged'], z['box']; sx, sy = z['K']; K = (sx + sy) / 2
    W = rects_of(walls)
    O, dropped = [], 0
    for (x0, y0, x1, y1), ax in rects_of(bridged & ~walls):
        along, across = ((x1 - x0), (y1 - y0)) if ax == 'H' else ((y1 - y0), (x1 - x0))
        if across / K >= MIN_ACROSS_M and along / K >= MIN_ALONG_M: O.append(((x0, y0, x1, y1), ax))
        else: dropped += 1
    return z, W, O, dropped, K

def rooms_again(z, solid):
    """the reader's own footprint rule on a vector-only wall raster -> area px of the region at each of the reader's room seeds (0 = on a wall or outdoors)"""
    X0, Y0, X1, Y1 = z['box']
    lab, info = components(~solid)
    inside = {c['n']: c for c in info if not (c['box'][0] <= X0 or c['box'][1] <= Y0 or c['box'][2] >= X1 or c['box'][3] >= Y1)}
    out = []
    for y, x, px in z['seeds']:
        n = int(lab[y, x]); out.append(inside[n]['px'] if n in inside else 0)
    return out

def judge(npz, name, out=None):
    z, W, O, dropped, K = trace(npz); walls = z['walls']
    pw, po = paint(walls.shape, W), paint(walls.shape, O)
    held = float((pw & walls).sum() / max(1, walls.sum())); excess = float((pw & ~walls).sum() / max(1, pw.sum()))
    again, bare = rooms_again(z, pw | po), rooms_again(z, pw)
    want = [int(px) for _, _, px in z['seeds']]
    ok = [abs(a - w) / w <= 0.03 for a, w in zip(again, want)]; ok0 = [abs(a - w) / w <= 0.03 for a, w in zip(bare, want)]
    v = dict(plan=name, walls=len(W), openings=len(O), bridges_dropped=dropped, held=round(held, 4), excess=round(excess, 4), rooms=len(want), reproduced=sum(ok), without_openings=sum(ok0))
    print(f"§PW {name} walls={len(W)} openings={len(O)} thin_bridges_dropped={dropped} ink_held={held:.1%} excess={excess:.1%} rooms={len(want)} reproduced={sum(ok)} without_openings={sum(ok0)}")
    if out:
        m = lambda r: [round(float(c) / K, 3) for c in r]
        json.dump(dict(spec='PDF2BIM_VECTOR_PROBE.md §70', plan=name, px_per_m=round(float(K), 3), walls=[m(r) + [ax] for r, ax in W], openings=[m(r) + [ax] for r, ax in O],
                       rooms=[dict(labels=json.loads(str(l)), seed_m=[round(float(x) / K, 3), round(float(y) / K, 3)]) for l, (y, x, _) in zip(z['labels'], z['seeds'])]), open(out, 'w'))
    return v

# ---- §71: the scanned house's closing rules (raster_rooms.py §43.3 / §43.4, ported to these rectangles) — Witness: W-S71 ----
FACE_TOL_PX, MIN_PIECE_M, MAX_GAP_M = 3, 0.1, 4.0

def pieces_of(W, K):
    return [(r, ax) for r, ax in W if ((r[3] - r[1]) if ax == 'H' else (r[2] - r[0])) / K >= MIN_PIECE_M]

def collinear(P, box, K):
    """-> (closures [(rect, ax)], widest outer gap m, gaps skipped as wider than it)"""
    X0, Y0, X1, Y1 = box; gaps = []
    for ax in 'HV':
        # (face0, face1, start, end) in the wall's own frame
        Q = [((r[1], r[3], r[0], r[2]) if ax == 'H' else (r[0], r[2], r[1], r[3])) for r, a in P if a == ax]
        lo, hi = (Y0, Y1 + 1) if ax == 'H' else (X0, X1 + 1)
        for f0, f1, s, e in Q:
            after = [q for q in Q if abs(q[0] - f0) <= FACE_TOL_PX and abs(q[1] - f1) <= FACE_TOL_PX and q[2] > e]
            if not after: continue
            q = min(after, key=lambda q: q[2])
            if any(abs(m[0] - f0) <= FACE_TOL_PX and m[2] < q[2] and m[3] > e for m in Q if m is not q and m != (f0, f1, s, e)): continue
            a0, a1 = min(f0, q[0]), max(f1, q[1]); outer = a0 <= lo + FACE_TOL_PX or a1 >= hi - FACE_TOL_PX
            rect = (e, a0, q[2], a1) if ax == 'H' else (a0, e, a1, q[2])
            gaps.append(((q[2] - e) / K, outer, (rect, ax)))
    ext = [g[0] for g in gaps if g[1] and g[0] <= MAX_GAP_M]
    limit = max(ext) if ext else 0.0
    return [g[2] for g in gaps if g[0] <= limit + 1e-9], limit, sum(g[0] > limit + 1e-9 for g in gaps)

def label_regions(z, solid):
    X0, Y0, X1, Y1 = z['box']; lab, info = components(~solid)
    inside = {c['n']: c for c in info if not (c['box'][0] <= X0 or c['box'][1] <= Y0 or c['box'][2] >= X1 or c['box'][3] >= Y1)}
    def region(x, y):   # the reader's own rule: the nearest region within 12 px of the label's centre
        cx, cy = int(x), int(y)
        for r in range(12):
            v = lab[max(0, cy - r):cy + r + 1, max(0, cx - r):cx + r + 1]; v = v[v > 0]
            if len(v): n = int(np.bincount(v).argmax()); return n if n in inside else 0
        return 0
    return lab, inside, [region(x, y) for _, x, y in z['at']]

def separates(z, region, ids, origin, partial=False):
    """region = bool mask (bbox crop at origin) -> True when every label of ids sits in its own piece of it; partial (§75.1): when they fall into at least two pieces"""
    x0, y0 = origin; sub, _i = components(region); got = []
    for i in ids:
        _, x, y = z['at'][i]; cx, cy = int(x) - x0, int(y) - y0; m = 0
        for r in range(12):
            v = sub[max(0, cy - r):max(0, cy + r + 1), max(0, cx - r):max(0, cx + r + 1)]; v = v[v > 0]
            if len(v): m = int(np.bincount(v).argmax()); break
        got.append(m)
    return 0 not in got and (len(set(got)) >= 2 if partial else len(set(got)) == len(got))

def piece_areas(z, region, ids, origin, sxy):
    """§82: region = bool mask (bbox crop at origin) -> [(printed m2 of each label, m2 of the piece that holds it)] (the piece found as separates() finds it)"""
    x0, y0 = origin; sub, _i = components(region); out = []
    for i in ids:
        a, x, y = z['at'][i]; cx, cy = int(x) - x0, int(y) - y0; m = 0
        for r in range(12):
            v = sub[max(0, cy - r):max(0, cy + r + 1), max(0, cx - r):max(0, cx + r + 1)]; v = v[v > 0]
            if len(v): m = int(np.bincount(v).argmax()); break
        out.append((round(float(a), 2), m, round(float((sub == m).sum()) / sxy, 2) if m else 0.0))
    return out

def area_score(pieces):
    """§82.3: pieces = piece_areas() -> the largest |piece m2 - the sum of its labels| / that sum (each piece once)"""
    by = {}
    for a, m, got in pieces: by.setdefault(m, [0.0, got])[0] += a
    return max((abs(got - want) / want if m and want else float('inf')) for m, (want, got) in by.items())

def dashed(v, K):
    """§82.3 amendment 1: a line's ink along a strip is dashed when it breaks into >= 8 runs whose median length and median gap are each <= 0.15 m"""
    d = np.diff(np.concatenate(([0], v.astype(np.int8), [0]))); st = np.where(d == 1)[0]; en = np.where(d == -1)[0]
    if len(st) < 8: return False
    return float(np.median(en - st)) <= 0.15 * K and float(np.median(st[1:] - en[:-1])) <= 0.15 * K

def drawn_pairs(lab, solid, drawn, n, box, K):
    """§82.3 rule 1: in region n, two drawn lines (rows, resp. columns, each >= 30 % drawn across the region box; touching rows = one line, its outer row
    facing the gap) whose gap is a wall thickness (0.115-0.50 m, §57.2): the strip between them, solid to solid -> [(length px, (x0, y0, x1, y1), ax)]"""
    x0, y0, x1, y1 = box; out = []; lo, hi = int(round(0.115 * K)), int(round(0.50 * K))
    for ax in ('H', 'V'):
        M, S_, D = (lab, solid, drawn) if ax == 'H' else (lab.T, solid.T, drawn.T)
        a_lo, a_hi, s_lo, s_hi = (y0, y1, x0, x1) if ax == 'H' else (x0, x1, y0, y1)
        Mn = M[a_lo:a_hi + 1, s_lo:s_hi + 1] == n; Dd = D[a_lo:a_hi + 1, s_lo:s_hi + 1]
        hit = Mn.any(axis=1) & (Dd.mean(axis=1) >= 0.3); lines = []; r = 0
        while r < len(hit):
            if not hit[r]: r += 1; continue
            e = r
            while e + 1 < len(hit) and hit[e + 1]: e += 1
            lines.append((a_lo + r, a_lo + e)); r = e + 1
        for i, (_ta, ra) in enumerate(lines):          # ra = the last row of the upper line, rb = the first row of the lower one: the gap between the faces
            for rb, _tb in lines[i + 1:]:
                if rb - ra < lo: continue
                if rb - ra > hi: break
                ok = (M[ra:rb + 1, s_lo:s_hi + 1] == n).any(axis=0) & ~S_[ra:rb + 1, s_lo:s_hi + 1].any(axis=0)
                d = np.diff(np.concatenate(([0], ok.astype(np.int8), [0]))); st = np.where(d == 1)[0]; en = np.where(d == -1)[0]
                for s0, s1 in zip(st, en):
                    b0, b1 = s_lo + int(s0), s_lo + int(s1)
                    if not (dashed(D[ra, b0:b1], K) and dashed(D[rb, b0:b1], K)): continue   # §82.3 amendment 1: an open boundary is drawn DASHED; a solid pair is furniture (a counter)
                    out.append((b1 - b0, (b0, ra, b1, rb + 1) if ax == 'H' else (ra, b0, rb + 1, b1), ax))
    return out

def shared_regions(z, solid, stuck):
    lab, inside, reg = label_regions(z, solid); shared = {}
    for i, n in enumerate(reg):
        if n: shared.setdefault(n, []).append(i)
    return lab, inside, [(n, ids) for n, ids in shared.items() if len(ids) >= 2 and tuple(ids) not in stuck]

def pass_through(z, P, solid, partial=False, drawn=None, seen=None):
    """§43.4.1: only a region holding >= 2 labels is cut, by the shortest wall-band strip that separates them -> (solid, [widths px], unseparated, [cuts]);
    seen (ROOM_INJECTION_HYBRID §R1): a list that receives every drawn separator §82.3 rule 1 finds, chosen or not (evidence for the room walker; no behaviour)"""
    solid = solid.copy(); done, stuck, cuts = [], set(), []
    for _ in range(len(z['at'])):
        lab, inside, todo = shared_regions(z, solid, stuck)
        if not todo: break
        n, ids = todo[0]; x0, y0, x1, y1 = inside[n]['box']; reg_m = lab[y0:y1 + 1, x0:x1 + 1] == n
        C = []
        for (px0, py0, px1, py1), ax in P:
            M, S_, a0, a1, s, e = (lab, solid, py0, py1, px0, px1) if ax == 'H' else (lab.T, solid.T, px0, px1, py0, py1)
            for start, step in ((s - 1, -1), (e, 1)):
                x = start; L = 0
                if not (0 <= x < M.shape[1]) or not (M[a0:a1, x] == n).any(): continue
                while 0 <= x < M.shape[1] and not S_[a0:a1, x].any(): x += step; L += 1
                if 0 <= x < M.shape[1] and L:
                    b0, b1 = min(start, x - step), max(start, x - step) + 1
                    C.append((L, (b0, a0, b1, a1) if ax == 'H' else (a0, b0, a1, b1), ax))
        pick = drawn is not None and os.environ.get('CE_AREA_PICK') != '0'   # §82.3 (rooms pass only); CE_AREA_PICK=0: §75 behaviour (the falsifier)
        if pick:
            dp = drawn_pairs(lab, solid, drawn, n, inside[n]['box'], float(sum(z['K']) / 2)); C += dp
            if seen is not None: seen.extend(dp)
        def bare(c):   # §75.2: False when both faces of the strip are drawn on the plan (a dashed open boundary)
            _L, (x0_, y0_, x1_, y1_), ax_ = c
            I = drawn if ax_ == 'H' else drawn.T; a0_, a1_, s_, e_ = (y0_, y1_, x0_, x1_) if ax_ == 'H' else (x0_, x1_, y0_, y1_)
            face = lambda f: max((I[v, s_:e_].mean() for v in range(max(0, f - 2), min(I.shape[0], f + 3))), default=0.0)
            return not (e_ > s_ and face(a0_) >= 0.3 and face(a1_ - 1) >= 0.3)
        if os.environ.get('PW_PASS_DIAG'):   # §80.0 diagnostic (no behaviour): the wall pieces in this region and every candidate strip that separates its labels, in the order tried
            print(f"§PW_PASS_PIECES {[(tuple(int(v) for v in r), a) for r, a in P if r[2] >= x0 and r[0] <= x1 and r[3] >= y0 and r[1] <= y1]}", file=sys.stderr, flush=True)
            sep = [(L, b, a, None if drawn is None else bare((L, b, a))) for L, b, a in sorted(C, key=None if drawn is None else lambda c: (bare(c), c))
                   if separates(z, (lambda t: (t.__setitem__((slice(max(0, b[1] - y0), max(0, b[3] - y0)), slice(max(0, b[0] - x0), max(0, b[2] - x0))), False), t)[1])(reg_m.copy()), ids, (x0, y0), partial)]
            print(f"§PW_PASS_CANDIDATES region_box={inside[n]['box']} labels={[round(float(z['at'][i][0]), 2) for i in ids]} separating(L px, box, ax, bare)={sep[:8]}", file=sys.stderr, flush=True)
            sxy = float(z['K'][0]) * float(z['K'][1])
            for L, b, a, br in sep:   # §82.0 diagnostic: the room areas each separating strip leaves (label printed m2 -> the m2 of the piece that holds it)
                t = reg_m.copy(); t[max(0, b[1] - y0):max(0, b[3] - y0), max(0, b[0] - x0):max(0, b[2] - x0)] = False
                print(f"§PW_PASS_AREAS strip={b} ax={a} bare={br} pieces={piece_areas(z, t, ids, (x0, y0), sxy)}", file=sys.stderr, flush=True)
        if pick:   # §82.3 rule 2 (amendment 2): every strip that separates competes on how well its pieces match the printed areas; a drawn one wins within 0.05 of the best
            sxy = float(z['K'][0]) * float(z['K'][1]); groups = {}
            for c in sorted(set(C)):
                b = c[1]; t = reg_m.copy(); t[max(0, b[1] - y0):max(0, b[3] - y0), max(0, b[0] - x0):max(0, b[2] - x0)] = False
                if separates(z, t, ids, (x0, y0), partial): groups.setdefault(bare(c), []).append((area_score(piece_areas(z, t, ids, (x0, y0), sxy)), c[0], c))
            g = [(q[0], q[1], q[2], b) for b in (False, True) for q in groups.get(b, [])]   # §82.3 amendment 2: every separating strip competes on area; a drawn one wins within 0.05 of the best fit
            if g:
                best = min(q[0] for q in g); g.sort(key=lambda q: (not (not q[3] and q[0] <= best + 0.05), q[0], q[1]))
                sc, L, (_L, (cx0, cy0, cx1, cy1), cax), isbare = g[0]; how = 'bare' if isbare else ('area' if len(g) > 1 else 'drawn')
                print(f"§PW_PASS_PICK labels={[round(float(z['at'][i][0]), 2) for i in ids]} how={how} of={len(g)} strip={(int(cx0), int(cy0), int(cx1), int(cy1))} ax={cax} score={sc:.3f} next={round(g[1][0], 3) if len(g) > 1 else None}", file=sys.stderr, flush=True)
                solid[cy0:cy1, cx0:cx1] = True; done.append(L); cuts.append(((cx0, cy0, cx1, cy1), cax, how))
            else: stuck.add(tuple(ids))
            continue
        for L, (cx0, cy0, cx1, cy1), cax in sorted(C, key=None if drawn is None else lambda c: (bare(c), c)):
            t = reg_m.copy(); t[max(0, cy0 - y0):max(0, cy1 - y0), max(0, cx0 - x0):max(0, cx1 - x0)] = False
            if separates(z, t, ids, (x0, y0), partial):
                solid[cy0:cy1, cx0:cx1] = True; done.append(L); cuts.append(((cx0, cy0, cx1, cy1), cax, None)); break
        else: stuck.add(tuple(ids))
    return solid, done, len(stuck), cuts

def score(z, solid):
    """-> (reproduced bools vs the reader's rooms, abs errors of labels alone in a region vs the printed area)"""
    want = [int(px) for _, _, px in z['seeds']]
    rep = [abs(a - w) / w <= 0.03 for a, w in zip(rooms_again(z, solid), want)]
    lab, inside, reg = label_regions(z, solid); sx, sy = z['K']
    err = [abs(inside[n]['px'] / (sx * sy) - z['at'][i][0]) / z['at'][i][0] for i, n in enumerate(reg) if n and reg.count(n) == 1]
    return rep, err

def batch71(runs):
    for name, run in runs:
        rows = {k: ([], []) for k in ('none', 'collinear', 'collinear+pass')}; reader_err = []; n_pass = n_stuck = n_skip = 0
        prev = json.load(open(os.path.join(run, 'results.json')))['results']; seen = set()
        for v in prev:
            if v['verdict'] != 'JUDGED' or v['plan'] in seen: continue
            seen.add(v['plan']); z = np.load(os.path.join(run, 'walls', v['plan'] + '.npz'))
            reader_err += [abs(r['err']) for r in v['rooms'] if len(r['labels']) == 1]
            K = float(sum(z['K']) / 2); P = pieces_of(rects_of(z['walls']), K); base = paint(z['walls'].shape, rects_of(z['walls']))
            cl, limit, skipped = collinear(P, z['box'], K); solid = base | paint(base.shape, cl)
            solid2, widths, stuck, _c = pass_through(z, P, solid); n_pass += len(widths); n_stuck += stuck; n_skip += skipped
            for k, s_ in (('none', base), ('collinear', solid), ('collinear+pass', solid2)):
                rep, err = score(z, s_); rows[k][0].extend(rep); rows[k][1].extend(err)
            print(f"§S71 {name} {v['plan']} closures={len(cl)} limit={limit:.2f}m wider_skipped={skipped} pass_cuts={[round(w / K, 3) for w in widths]} unseparated={stuck}")
        w5 = lambda e: sum(x <= 0.05 for x in e); med = lambda e: statistics.median(e) if e else float('nan')
        n = len(rows['none'][0]); print(f"§S71_READER {name} plans={len(seen)} rooms={n} labels_alone={len(reader_err)} within5={w5(reader_err)} median={med(reader_err):.4f}")
        f = sum(rows['none'][0]) / n
        for k in ('none', 'collinear', 'collinear+pass'):
            rep, err = rows[k]; r = sum(rep) / n
            line = f"§S71_W {name} {k}: W2 reproduced={r:.1%} W3 labels_alone={len(err)} within5={w5(err)} median={med(err):.4f}"
            if k != 'none': line += f" -> W2 {'PASS' if r >= 0.9 else 'FAIL'} | W3 {'PASS' if w5(err) >= w5(reader_err) and med(err) <= med(reader_err) else 'FAIL'} | W-F {'PASS' if f <= r / 2 else 'FAIL'}"
            print(line)
        print(f"§S71_N {name} pass_cuts={n_pass} unseparated={n_stuck} wider_gaps_skipped={n_skip}")

# ---- §72: the combined opening set — Witness: W-S72 ----
STEPS = ('none', 'collinear', '+bridge', '+hairline', '+pass')

def hairline_split(z, solid, thin, partial=False):
    """§72 rule 3: inside a region with >= 2 labels, all its thin bridges, then remove longest first while the labels stay apart -> (solid, [used])"""
    solid = solid.copy(); used, stuck = [], set()
    for _ in range(len(z['at'])):
        lab, inside, todo = shared_regions(z, solid, stuck)
        if not todo: break
        n, ids = todo[0]; x0, y0, x1, y1 = inside[n]['box']; reg = lab[y0:y1 + 1, x0:x1 + 1] == n
        C = [(r, ax) for r, ax in thin if (lab[r[1]:r[3], r[0]:r[2]] == n).any()]
        def cut(S):
            t = reg.copy()
            for (a0, b0, a1, b1), _ax in S: t[max(0, b0 - y0):max(0, b1 - y0), max(0, a0 - x0):max(0, a1 - x0)] = False
            return separates(z, t, ids, (x0, y0), partial)
        if not C or not cut(C): stuck.add(tuple(ids)); continue
        for c in sorted(C, key=lambda c: (-max(c[0][2] - c[0][0], c[0][3] - c[0][1]), c[0])):
            rest = [d for d in C if d != c]
            if cut(rest): C = rest
        for (a0, b0, a1, b1), _ax in C: solid[b0:b1, a0:a1] = True
        used += C
    return solid, used

def combined(z, partial=False, drawn=None):
    """-> (solid raster per step, [(rect, ax, kind)] openings of the full set)"""
    walls = z['walls']; K = float(sum(z['K']) / 2); W = rects_of(walls); P = pieces_of(W, K); base = paint(walls.shape, W)
    O = []; S = {'none': base}
    cl, _limit, _skipped = collinear(P, z['box'], K); cm = paint(walls.shape, cl)
    O += [(r, ax, 'collinear') for r, ax in cl]; S['collinear'] = base | cm
    thin, kept = [], []
    for (x0, y0, x1, y1), ax in rects_of(z['bridged'] & ~walls):
        along, across = ((x1 - x0), (y1 - y0)) if ax == 'H' else ((y1 - y0), (x1 - x0))
        if across / K >= MIN_ACROSS_M and along / K >= MIN_ALONG_M:
            if cm[y0:y1, x0:x1].mean() < 0.5: kept.append(((x0, y0, x1, y1), ax))
        else: thin.append(((x0, y0, x1, y1), ax))
    O += [(r, ax, 'bridge') for r, ax in kept]; S['+bridge'] = S['collinear'] | paint(walls.shape, kept)
    S['+hairline'], used = hairline_split(z, S['+bridge'], thin, partial); O += [(r, ax, 'separator-hairline') for r, ax in used]
    seen = []
    S['+pass'], _w, _stuck, cuts = pass_through(z, P, S['+hairline'], partial, drawn, seen); O += [(r, ax, 'separator-pass') for r, ax, _h in cuts]
    S['drawn_seps'] = sorted({(tuple(int(v) for v in b), ax) for _L, b, ax in seen})   # §R1 E3: every drawn separator found, deduplicated (box px, axis)
    S['pass_how'] = cuts   # §82.3 each rooms-pass cut and how it was chosen (drawn / area / bare; None outside the rooms pass)
    return S, O

def plan72(job):
    run, plan = job; f = os.path.join(run, 'walls', plan + '.npz'); z = dict(np.load(f)); K = float(sum(z['K']) / 2)
    S, O = combined(z)
    wrong = dict(z); at = z['at'].copy(); at[:, 0] = np.roll(at[:, 0], 1); wrong['at'] = at   # W-F2: another label's printed area
    out = {k: score(z, S[k]) for k in STEPS}
    json.dump(dict(spec='PDF2BIM_VECTOR_PROBE.md §72', plan=plan, px_per_m=round(K, 3), openings=[dict(rect_m=[round(float(c) / K, 3) for c in r], axis=ax, kind=k) for r, ax, k in O]),
              open(os.path.join(run, 'walls', plan + '.s72.json'), 'w'))
    return plan, out, score(wrong, S['+pass'])[1], {k: sum(o[2] == k for o in O) for k in ('collinear', 'bridge', 'separator-hairline', 'separator-pass')}

def batch72(runs):
    w5 = lambda e: sum(x <= 0.05 for x in e); med = lambda e: statistics.median(e) if e else float('nan')
    for name, run in runs:
        prev = json.load(open(os.path.join(run, 'results.json')))['results']; first = {}
        for v in prev:
            if v['verdict'] == 'JUDGED': first.setdefault(v['plan'], v)
        reader_err = [abs(r['err']) for v in first.values() for r in v['rooms'] if len(r['labels']) == 1]
        with ProcessPoolExecutor(8) as ex: got = list(ex.map(plan72, [(run, p) for p in first]))
        rows = {k: ([], []) for k in STEPS}; wrong = []; kinds = {}
        for plan, out, werr, n in got:
            for k in STEPS: rows[k][0].extend(out[k][0]); rows[k][1].extend(out[k][1])
            wrong += werr
            for k, c in n.items(): kinds[k] = kinds.get(k, 0) + c
            print(f"§S72 {name} {plan} " + ' '.join(f"{k}={c}" for k, c in n.items()) + f" within5={w5(out['+pass'][1])}/{len(out['+pass'][1])}")
        print(f"§S72_READER {name} plans={len(got)} labels_alone={len(reader_err)} within5={w5(reader_err)} median={med(reader_err):.4f}")
        for k in STEPS:
            rep, err = rows[k]
            print(f"§S72_STEP {name} {k}: labels_alone={len(err)} within5={w5(err)} median={med(err):.4f} (info W2 reproduced={sum(rep) / max(1, len(rep)):.1%})")
        err = rows['+pass'][1]
        if not err: print(f"§S72_W {name} VACUOUS no label alone"); continue
        f0, f2 = w5(rows['none'][1]), w5(wrong)
        print(f"§S72_W {name} W3 within5 {w5(err)} vs reader {w5(reader_err)}, median {med(err):.4f} vs {med(reader_err):.4f} -> {'PASS' if w5(err) >= w5(reader_err) and med(err) <= med(reader_err) else 'FAIL'}"
              f" | W-F no closures {f0} -> {'PASS' if f0 <= w5(err) / 2 else 'FAIL'} | W-F2 wrong areas {f2} -> {'PASS' if f2 <= w5(err) / 4 else 'FAIL'}")
        print(f"§S72_N {name} " + ' '.join(f"{k}={c}" for k, c in kinds.items()))

if __name__ == '__main__':
    if sys.argv[1] in ('--s72', '--s71'):
        runs = [(os.path.basename(os.path.dirname(os.path.dirname(os.path.abspath(r)))), os.path.abspath(r)) for r in sys.argv[2:]]
        (batch72 if sys.argv[1] == '--s72' else batch71)(runs); sys.exit(0)
    if sys.argv[1] != '--batch':
        judge(sys.argv[1], os.path.basename(sys.argv[1]), sys.argv[2] if len(sys.argv) > 2 else None); sys.exit(0)
    src, run = os.path.abspath(sys.argv[2]), os.path.abspath(sys.argv[3]); flags = [a for a in sys.argv[4:]]
    prev = json.load(open(os.path.join(run, 'results.json')))['results']
    plans = sorted({v['plan'] for v in prev if v['verdict'] == 'JUDGED'}); mdir = os.path.join(run, 'walls'); os.makedirs(mdir, exist_ok=True)
    here = os.path.dirname(os.path.abspath(__file__))
    cached = '--cached' in flags; flags = [a for a in flags if a != '--cached']   # the masks of an earlier read: the reader (OCR) is not run again
    def read(p):
        f = os.path.join(mdir, p + '.npz')
        if cached and os.path.exists(f): return p, f
        subprocess.run([sys.executable, '-P', os.path.join(here, 'hartl_rosetta.py'), os.path.join(src, 'plans', p), '--masks=' + f] + flags, capture_output=True, text=True, timeout=900)
        return p, f if os.path.exists(f) else None
    with ThreadPoolExecutor(4) as ex: got = list(ex.map(read, plans))
    V = [judge(f, p, os.path.join(mdir, p + '.json')) for p, f in got if f]
    n = sum(v['rooms'] for v in V)
    if not n: print(f'§PW_W-S70 VACUOUS plans={len(V)} rooms=0'); sys.exit(0)
    h, e = statistics.median(v['held'] for v in V), statistics.median(v['excess'] for v in V)
    r, r0 = sum(v['reproduced'] for v in V) / n, sum(v['without_openings'] for v in V) / n
    print(f"§PW_W-S70 plans={len(V)} of {len(plans)} judged W1 ink_held_median={h:.1%} excess_median={e:.1%} -> {'PASS' if h >= 0.95 and e <= 0.10 else 'FAIL'} (>= 95 %, <= 10 %)")
    print(f"§PW_W-S70 W2 rooms={n} reproduced={r:.1%} -> {'PASS' if r >= 0.90 else 'FAIL'} (>= 90 %) | W-F without openings reproduced={r0:.1%} -> {'PASS' if r0 <= r / 2 else 'FAIL'} (<= half)")
