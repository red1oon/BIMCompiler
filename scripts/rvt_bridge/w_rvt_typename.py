#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — scope: §RVT-READER-COMPARE (prompts/RVT_LANE.md item 7a). Read the log after every run.
# Issue it exposes: the bridge witness scores "type" as exact equality with Revit's IfcTypeObject.Name ("Family:Type").
# A reader that writes only "Type" scores 0 % there even when its value is right. This splits the type column into
#   exact   — the reader's type name equals Revit's (the twin rule: this is the one that counts for "Open .rvt");
#   suffix  — Revit's name is "<family>:<reader name>" (value right, family prefix missing);
#   family  — the family prefix is ALSO present somewhere in the reader's IFC for that element (occurrence ObjectType,
#             type ElementType / Tag / Description), i.e. "Family:Type" is recoverable without guessing;
#   wrong   — none of the above.
# Private inputs: paths are arguments only; prints counts per class, never names or values.
"""usage: w_rvt_typename.py ORACLE.ifc READER.ifc LABEL"""
import sys
from collections import Counter, defaultdict
import ifcopenshell
import ifcopenshell.util.element as ue


def recs(path):
    f = ifcopenshell.open(path)
    out = {}
    for e in f.by_type("IfcElement"):
        if e.is_a("IfcOpeningElement"):
            continue
        t = ue.get_type(e)
        extra = {getattr(e, "ObjectType", None)}
        if t:
            extra |= {getattr(t, a, None) for a in ("ElementType", "Tag", "Description", "ApplicableOccurrence")}
        out[e.GlobalId] = (e.is_a(), t.Name if t else None, {x for x in extra if x})
    return out


def main(o_path, r_path, label):
    O, R = recs(o_path), recs(r_path)
    per = defaultdict(Counter)
    for g, (cls, on, _) in O.items():
        if g not in R:
            continue
        _, rn, rextra = R[g]
        c = per[cls]
        c["n"] += 1
        if (on or "") == (rn or ""):
            c["exact"] += 1
        elif on and rn and on.endswith(":" + rn):
            c["suffix"] += 1
            fam = on[: -len(rn) - 1]
            c["family"] += any(fam == x or x.startswith(fam + ":") or x == on for x in rextra)
        else:
            c["wrong"] += 1
    tot = Counter()
    for cls in sorted(per, key=lambda k: -per[k]["n"]):
        c = per[cls]
        tot.update(c)
        print(f"§RVT_TYPENAME {label} cls={cls} n={c['n']} exact={c['exact']} suffix={c['suffix']} family_recoverable={c['family']} wrong={c['wrong']}")
    v = "INCONCLUSIVE" if not tot["n"] else "OK"
    print(f"§RVT_TYPENAME_TOTAL {label} n={tot['n']} exact={tot['exact']} suffix={tot['suffix']} family_recoverable={tot['family']} wrong={tot['wrong']} verdict={v}")


if __name__ == "__main__":
    main(*sys.argv[1:4])
