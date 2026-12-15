#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-EXPECT (MODELLER_MASTER §RVT-ROUNDTRIP-B B2 tolerance): how close is the reader's box centre to Revit's own (its IFC
# export as the proxy), after a rigid fit (turn about z + shift) on the matched elements? Sets the add-in's expect tolerance. Read the log.
# usage: w_rvt_expect.py ORACLE.ifc READER.ifc LABEL   (counts only)
import sys, math, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import w_rvt_bridge as B
o, r, label = sys.argv[1:4]
O, _ = B.extract(o); R, _ = B.extract(r)
ft = B.fit_turn(O, R)
if not ft: print(f"§RVT_EXPECT_VACUOUS {label} fewer than 3 pairs → INCONCLUSIVE"); sys.exit(0)
th, tx, ty, tz, n = ft
c, s = math.cos(th), math.sin(th)
cen = lambda b: ((b[0]+b[3])/2, (b[1]+b[4])/2, (b[2]+b[5])/2)
ext = lambda b: (b[3]-b[0], b[4]-b[1], b[5]-b[2])
dc, de = [], []
for k, v in O.items():
    if v["group"] != "element" or not v["bbox"] or k not in R or not R[k]["bbox"]: continue
    p, q = cen(R[k]["bbox"]), cen(O[k]["bbox"])
    pp = (c*p[0]-s*p[1]+tx, s*p[0]+c*p[1]+ty, p[2]+tz)
    dc.append(math.dist(pp, q))
    if abs(th) < 1e-4: de.append(max(abs(a-b) for a, b in zip(ext(R[k]["bbox"]), ext(O[k]["bbox"]))))
import statistics
pairs=[(cen(R[k]["bbox"]),cen(O[k]["bbox"])) for k,v in O.items() if v["group"]=="element" and v["bbox"] and k in R and R[k]["bbox"]]
sh=[statistics.median(q[i]-p[i] for p,q in pairs) for i in range(3)]
dt=[math.dist([p[i]+sh[i] for i in range(3)],q) for p,q in pairs]
def pct(a, ps=(50, 90, 95, 99)):
    a = sorted(a); return " ".join(f"p{p}={a[min(len(a)-1, int(len(a)*p/100))]*1000:.2f}mm" for p in ps) if a else "none"
def under(a, t): return f"{sum(x <= t for x in a)}/{len(a)}"
print(f"§RVT_EXPECT_FIT {label} pairs={n} turn_deg={math.degrees(th):.5f} shift=({tx:.3f},{ty:.3f},{tz:.3f})")
print(f"§RVT_EXPECT_CENTRE {label} n={len(dc)} {pct(dc)} within_0.5mm={under(dc,0.0005)} within_1mm={under(dc,0.001)} within_5mm={under(dc,0.005)} within_10mm={under(dc,0.010)}")
print(f"§RVT_EXPECT_CENTRE_SHIFTONLY {label} n={len(dt)} {pct(dt)} within_0.5mm={under(dt,0.0005)} within_5mm={under(dt,0.005)} within_10mm={under(dt,0.010)} within_50mm={under(dt,0.05)}")
print(f"§RVT_EXPECT_EXTENT {label} n={len(de)} {pct(de)} within_0.5mm={under(de,0.0005)} within_5mm={under(de,0.005)}")
