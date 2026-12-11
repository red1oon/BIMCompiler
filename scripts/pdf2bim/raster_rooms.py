# Implementing PDF2BIM_VECTOR_PROBE.md §43.3 — Witness: W-S10 (room area F + perimeter U per room)
# Usage: python3 -P raster_rooms.py <workdir with chains.json + walls_all.json> <stamps.json>  > raster_rooms.log
# Floods the rooms bounded by the §43.2 wall network (door gaps closed between collinear same-thickness pieces)
# and compares each room with its printed F / U. No tolerance is assumed: deltas are printed, a shared factor
# is REPORTED (never applied), outliers are named as wall-defect candidates.
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from collections import deque
import numpy as np

def log(*a): print(*a, flush=True)

work, stamps_path = sys.argv[1], sys.argv[2]
if not os.path.exists(os.path.join(work, 'walls_all.json')):
    log("§RASTER_W-S10 verdict=VACUOUS (walls_all.json absent: the previous stage had nothing to anchor on)"); sys.exit(0)
import raster_roomflood as RF   # §83 the mask, door gaps and flood have one owner (logs unchanged)
B = RF.body(work); C, WA = B['C'], B['WA']
ST = json.load(open(stamps_path))
KH, KV, X0, Y0, Wpx, Hpx = B['KH'], B['KV'], B['X0'], B['Y0'], B['Wpx'], B['Hpx']
log(f"§RASTER_ROOMS_IN walls={len(WA)} stamps={len(ST['rooms'])} source={ST['_source'][:40]}...")
wall, R = RF.mask(B, log)
def flood(m): return RF.flood(m, B)

def stamp_label(lab, r):
    x, y = r['at'][0] - X0, r['at'][1] - Y0
    return lab[y, x] if 0 <= y < Hpx and 0 <= x < Wpx else 0

lab, comps = flood(wall)
# pass-through closure (§43.4.1): only for a component holding >= 2 stamps
for _round in range(len(ST['rooms'])):
    shared = {}
    for r in ST['rooms']:
        n = stamp_label(lab, r)
        if n: shared.setdefault(n, []).append(r)
    merged = [(n, rs) for n, rs in shared.items() if len(rs) >= 2]
    if not merged: break
    n, rs = merged[0]
    cands = []
    for q in R:
        x0, x1, y0, y1 = q['r']
        if q['w']['axis'] == 'V':
            for y, step in ((y0 - 1, -1), (y1 + 1, 1)):
                L = 0; yy = y; xa, xb = max(0, x0), min(Wpx - 1, x1)
                if not (0 <= yy < Hpx) or lab[yy, xa:xb + 1].max() != n: continue
                while 0 <= yy < Hpx and not wall[yy, xa:xb + 1].any(): yy += step; L += 1
                if 0 <= yy < Hpx and L > 0:
                    cands.append((L / KV, 'V', (xa, xb, min(y, yy - step), max(y, yy - step))))
        else:
            for x, step in ((x0 - 1, -1), (x1 + 1, 1)):
                L = 0; xx = x; ya, yb = max(0, y0), min(Hpx - 1, y1)
                if not (0 <= xx < Wpx) or lab[ya:yb + 1, xx].max() != n: continue
                while 0 <= xx < Wpx and not wall[ya:yb + 1, xx].any(): xx += step; L += 1
                if 0 <= xx < Wpx and L > 0:
                    cands.append((L / KH, 'H', (min(x, xx - step), max(x, xx - step), ya, yb)))
    cands.sort()
    done = False
    for Lm, o, (a0, a1, b0, b1) in cands:
        trial = wall.copy()
        if o == 'V': trial[b0:b1 + 1, a0:a1 + 1] = True
        else: trial[b0:b1 + 1, a0:a1 + 1] = True
        lab2, comps2 = flood(trial)
        if len({stamp_label(lab2, r) for r in rs}) == len(rs):
            wall = trial; lab, comps = lab2, comps2; done = True
            log(f"§RASTER_ROOMS_PASS separates={[r['name'] for r in rs]} width={Lm:.3f}m axis={o} "
                f"at x={a0/KH*1000:.0f}..{a1/KH*1000:.0f} y={b0/KV*1000:.0f}..{b1/KV*1000:.0f} (shortest of {len(cands)} candidates)")
            break
    if not done:
        log(f"§RASTER_ROOMS_PASS separates={[r['name'] for r in rs]} verdict=NONE_FOUND candidates={len(cands)}"); break
big = [c for c in comps if c['area'] >= 1.0]
log(f"§RASTER_ROOMS_COMPONENTS all={len(comps)} >=1m2={len(big)} areas=" + ','.join(f"{c['area']:.2f}" for c in sorted(big, key=lambda c: -c['area'])))

# W-S10 per stamped room
rows = []
for r in ST['rooms']:
    x, y = r['at'][0] - X0, r['at'][1] - Y0
    n = lab[y, x] if 0 <= y < Hpx and 0 <= x < Wpx else 0
    if not n:
        log(f"§RASTER_W-S10 room={r['name']} verdict=YELLOW reason=stamp_point_on_wall_or_outside"); continue
    c = comps[n - 1]
    sharing = [s['name'] for s in ST['rooms'] if s is not r and 0 <= s['at'][1] - Y0 < Hpx and 0 <= s['at'][0] - X0 < Wpx
               and lab[s['at'][1] - Y0, s['at'][0] - X0] == n]
    fmid = sum(r['F']) / 2; umid = sum(r['U']) / 2
    rows.append(dict(name=r['name'], F=fmid, A=c['area'], U=umid, P=c['per'], share=sharing))
    log(f"§RASTER_W-S10 room={r['name']} printed_F={r['F']} computed={c['area']:.2f} ratio={c['area']/fmid:.4f} "
        f"printed_U={r['U']} computed={c['per']:.2f} ratio={c['per']/umid:.4f} shares_component_with={sharing or '-'} bbox_mm={c['bbox_mm']} rect_fill={c['fill']:.3f}")
solo = [q for q in rows if not q['share']]
if not solo:
    log("§RASTER_W-S10 verdict=VACUOUS no room has its own component"); sys.exit(0)
ra = np.array([q['A'] / q['F'] for q in solo]); ru = np.array([q['P'] / q['U'] for q in solo])
med = float(np.median(ra)); mad = float(np.median(np.abs(ra - med)))
log(f"§RASTER_W-S10_FACTOR area_ratio median={med:.4f} MAD={mad:.4f} min={ra.min():.4f} max={ra.max():.4f} "
    f"| perimeter_ratio median={np.median(ru):.4f} min={ru.min():.4f} max={ru.max():.4f} (REPORTED, not applied)")
for q in solo:
    out = abs(q['A'] / q['F'] - med) > max(3 * mad, 0.01)
    log(f"§RASTER_W-S10_ROOM {q['name']} area_ratio={q['A']/q['F']:.4f} {'OUTLIER -> wall defect candidate' if out else 'within shared spread'}")
merged = [q for q in rows if q['share']]
log(f"§RASTER_W-S10 judged={len(solo)} merged_rooms={len(merged)} (a missing wall or an open plan) "
    f"verdict={'PASS' if all(abs(q['A']/q['F'] - med) <= max(3*mad, 0.01) for q in solo) and not merged else 'PARTIAL'}")
