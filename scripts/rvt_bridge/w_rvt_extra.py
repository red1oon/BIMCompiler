#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — scope: W-RVT-EXTRA, prompts/MODELLER_MASTER.md §RVT-ROUNDTRIP-B B3(b): what are the reader-only elements
# (in the reader's IFC, GlobalId absent from Revit's own export of the same save)? Read the log after every run.
# Private inputs: paths are arguments only; prints counts and classes, never names or values. --local also writes
# LABEL.extra.json (names included) into the CURRENT folder, which must be outside every git repo.
"""usage: w_rvt_extra.py ORACLE.ifc READER.ifc LABEL [--local]"""
import sys, json, subprocess
from collections import Counter
import ifcopenshell, ifcopenshell.guid as G, ifcopenshell.util.element as ue

SPATIAL = ("IfcSpatialElement", "IfcSpatialStructureElement")


def group(e):
    c = e.is_a()
    if c == "IfcOpeningElement": return "opening"
    if c == "IfcDistributionPort": return "port"
    if any(e.is_a(s) for s in SPATIAL): return "spatial"
    return "element"


def g128(g):
    return int(G.expand(g).replace("-", ""), 16)


def main():
    o_path, r_path, label = sys.argv[1:4]
    local = "--local" in sys.argv
    if local and subprocess.run(["git", "rev-parse"], capture_output=True).returncode == 0:
        print("§RVT_EXTRA_REFUSE --local inside a git repo"); return 3
    O = {e.GlobalId: e for e in ifcopenshell.open(o_path).by_type("IfcProduct")}
    R = {e.GlobalId: e for e in ifcopenshell.open(r_path).by_type("IfcProduct")}
    otag = {}
    for g, e in O.items():
        if getattr(e, "Tag", None): otag.setdefault(str(e.Tag), []).append(e)
    extra = [e for g, e in R.items() if group(e) == "element" and g not in O]
    print(f"§RVT_EXTRA_COUNT {label} reader_only={len(extra)} reader_elements={sum(group(e)=='element' for e in R.values())}")
    if not extra:
        print(f"§RVT_EXTRA_VACUOUS {label} nothing to judge → INCONCLUSIVE"); return 0
    cls, why, body, uid, rows = Counter(), Counter(), Counter(), 0, []
    for e in extra:
        ps = ue.get_psets(e)
        geo = ps.get("RvtElementRecordGeometry", {})
        body[geo.get("BodySource", "none")] += 1
        uid += any("uniqueid" in k.lower().replace(" ", "") for v in ps.values() for k in v)
        tag = str(e.Tag) if getattr(e, "Tag", None) else None
        hits = otag.get(tag, []) if tag else []
        same = [o for o in hits if group(o) == "element"]
        if not tag:
            w = "no_elementid"
        elif same:
            x = g128(e.GlobalId) ^ g128(same[0].GlobalId)
            w = ("same_elementid_same_class" if same[0].is_a() == e.is_a() else "same_elementid_other_class") + \
                (":id_part_differs" if x < 2 ** 32 else ":episode_part_differs")
        elif hits:
            w = "same_elementid_exported_as_opening_only"
        else:
            w = "elementid_absent_from_export"
        why[w] += 1
        cls[(e.is_a(), ps.get("Other", {}).get("Category"))] += 1
        rows.append(dict(g=e.GlobalId, tag=tag, cls=e.is_a(), why=w, name=e.Name, type=ps.get("Other", {}).get("Family and Type"),
                         body=geo.get("BodySource"), mesh=geo.get("SavedMeshRefusal", "has_mesh")))
    for (c, cat), n in cls.most_common(): print(f"§RVT_EXTRA_CLASS {label} cls={c} category={cat!s:.40} n={n}")
    for w, n in why.most_common(): print(f"§RVT_EXTRA_WHY {label} {w}={n}")
    for b, n in body.most_common(): print(f"§RVT_EXTRA_BODY {label} {b}={n}")
    print(f"§RVT_EXTRA_UID {label} reader_gives_uniqueid={uid}/{len(extra)}")
    if local:
        json.dump(rows, open(f"{label}.extra.json", "w"), indent=1, default=str)
    return 0


if __name__ == "__main__":
    sys.exit(main())
