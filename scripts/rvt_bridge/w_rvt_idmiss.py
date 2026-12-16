#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — scope: §RVT-READER-COMPARE (prompts/RVT_LANE.md item 7a). Read the log after every run.
# Issue it exposes: an oracle element "not matched by GlobalId" is either NOT READ, or READ UNDER ANOTHER GlobalId (same Revit
# ElementId in Tag). The change file needs to know which, per reader, to name an element. Counts only.
"""usage: w_rvt_idmiss.py ORACLE.ifc READER_A.ifc LABEL_A READER_B.ifc LABEL_B"""
import sys
from collections import Counter
import ifcopenshell

def load(p):
    f = ifcopenshell.open(p)
    by_g, by_tag = {}, {}
    for e in f.by_type("IfcElement"):
        if e.is_a("IfcOpeningElement"): continue
        by_g[e.GlobalId] = e
        t = getattr(e, "Tag", None)
        if t: by_tag[str(t)] = e
    return by_g, by_tag

o_g, _ = load(sys.argv[1])
readers = [(load(sys.argv[2]), sys.argv[3]), (load(sys.argv[4]), sys.argv[5])]
miss = {}
for (g, tag), lab in readers:
    c, s = Counter(), set()
    for gid, e in o_g.items():
        if e.is_a("IfcDistributionPort") or gid in g: continue
        s.add(gid)
        c[(e.is_a(), "same_tag" if str(getattr(e, "Tag", "")) in tag else "not_read")] += 1
    miss[lab] = s
    for (cls, why), n in sorted(c.items(), key=lambda x: -x[1]):
        print(f"§RVT_IDMISS {lab} cls={cls} {why}={n}")
    print(f"§RVT_IDMISS_TOTAL {lab} missed={len(s)} same_tag={sum(n for (k, w), n in c.items() if w == 'same_tag')}")
a, b = readers[0][1], readers[1][1]
print(f"§RVT_IDMISS_OVERLAP both={len(miss[a] & miss[b])} only_{a}={len(miss[a] - miss[b])} only_{b}={len(miss[b] - miss[a])}")
