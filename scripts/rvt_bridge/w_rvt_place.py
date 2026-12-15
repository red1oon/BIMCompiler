#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-EXPECT part 2: the element's PLACEMENT origin (IfcLocalPlacement, absolute), reader vs Revit's export, shift-only
# frame (median), per class. Candidate exact key for the add-in's expect (Revit's LocationPoint / curve start). Counts only. Read the log.
import sys, math, statistics
from collections import defaultdict
import ifcopenshell, ifcopenshell.util.placement as up, ifcopenshell.util.unit as uu
o, r, label = sys.argv[1:4]
def load(p):
    f = ifcopenshell.open(p); sc = uu.calculate_unit_scale(f); out = {}
    for e in f.by_type("IfcElement"):
        if e.is_a("IfcOpeningElement") or not e.ObjectPlacement: continue
        m = up.get_local_placement(e.ObjectPlacement); out[e.GlobalId] = (e.is_a(), tuple(m[i][3] * sc for i in range(3)), tuple(m[i][0] for i in range(3)))
    return out
O, R = load(o), load(r)
ks = [k for k in O if k in R]
sh = [statistics.median(O[k][1][i] - R[k][1][i] for k in ks) for i in range(3)]
per = defaultdict(lambda: [0, 0, 0, 0])
allc = [0, 0, 0]
for k in ks:
    d = math.dist([R[k][1][i] + sh[i] for i in range(3)], O[k][1]); ax = math.degrees(math.acos(max(-1, min(1, sum(a * b for a, b in zip(R[k][2], O[k][2]))))))
    p = per[O[k][0]]; p[0] += 1; p[1] += d <= 0.0005; p[2] += d <= 0.005; p[3] += ax <= 0.01
    allc[0] += 1; allc[1] += d <= 0.0005; allc[2] += ax <= 0.01
print(f"§RVT_PLACE_FIT {label} pairs={len(ks)} shift=({sh[0]:.4f},{sh[1]:.4f},{sh[2]:.4f})")
print(f"§RVT_PLACE_ALL {label} origin_within_0.5mm={allc[1]}/{allc[0]} xaxis_within_0.01deg={allc[2]}/{allc[0]}")
for c, p in sorted(per.items(), key=lambda x: -x[1][0]):
    print(f"§RVT_PLACE_CLASS {label} cls={c} n={p[0]} origin_0.5mm={p[1]} origin_5mm={p[2]} xaxis_0.01deg={p[3]}")
