# ⚠ DO NOT REMOVE — PDF2BIM_VECTOR_PROBE.md §70 (R5a slice a): wall rectangles + openings from the catalogue reader's masks. Read the log after every run (§PW lines).
# Implementing §70 — Witness: W-S70 (W1 cover, W2 rooms survive vectorisation, W-F without openings they must not)
# Usage: python3 -P plan_walls.py <masks.npz> [<out.json>]            one plan
#        python3 -P plan_walls.py --batch <harvest dir> <run dir> --style=<entry> [--openings]   read every plan the run judged, trace it, judge W-S70
import sys, os, json, subprocess, statistics
import numpy as np
from concurrent.futures import ThreadPoolExecutor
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
    return [(r, 'H') for r in row_rects(H)] + [((r[1], r[0], r[3], r[2]), 'V') for r in row_rects(V.T)]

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

if __name__ == '__main__':
    if sys.argv[1] != '--batch':
        judge(sys.argv[1], os.path.basename(sys.argv[1]), sys.argv[2] if len(sys.argv) > 2 else None); sys.exit(0)
    src, run = os.path.abspath(sys.argv[2]), os.path.abspath(sys.argv[3]); flags = [a for a in sys.argv[4:]]
    prev = json.load(open(os.path.join(run, 'results.json')))['results']
    plans = sorted({v['plan'] for v in prev if v['verdict'] == 'JUDGED'}); mdir = os.path.join(run, 'walls'); os.makedirs(mdir, exist_ok=True)
    here = os.path.dirname(os.path.abspath(__file__))
    def read(p):
        f = os.path.join(mdir, p + '.npz')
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
