# ⚠ DO NOT REMOVE — §RVT-4D5D-CENSUS: which 4D / 5D Revit built-in parameters does the reader's element dump (rvt-elements) carry, on how many
# elements / classes, with a non-empty value? Counts only (no values, no names printed). usage: rvt_4d5d_census.py DUMP.json LABEL. Read the log.
import json, sys
from collections import Counter, defaultdict
IDS = {-1012100: "PHASE_CREATED (4D)", -1012101: "PHASE_DEMOLISHED (4D)", -1002053: "ELEM_PARTITION_PARAM / workset (4D)",
       -1001205: "ALL_MODEL_COST (5D)", -1002500: "UNIFORMAT_CODE (5D)", -1002501: "UNIFORMAT_DESCRIPTION (5D)", -1002502: "OMNICLASS_CODE (5D)",
       -1140422: "KEYNOTE_PARAM (5D)", -1010108: "ALL_MODEL_MANUFACTURER", -1001203: "ALL_MODEL_MARK",
       -1012805: "HOST_AREA_COMPUTED (5D qty)", -1012806: "HOST_VOLUME_COMPUTED (5D qty)", -1004005: "CURVE_ELEM_LENGTH (5D qty)"}
d = json.load(open(sys.argv[1])); L = d if isinstance(d, list) else d.get("elements", []); label = sys.argv[2]
cnt, nonempty, classes, kinds = Counter(), Counter(), defaultdict(Counter), defaultdict(Counter)
distinct = defaultdict(set)
for e in L:
    for p in e.get("parameters") or []:
        pid = p.get("parameter_id")
        if pid not in IDS: continue
        cnt[pid] += 1; v = p.get("value")
        if v not in (None, "", 0, 0.0, -1): nonempty[pid] += 1; distinct[pid].add(str(v))
        classes[pid][e.get("class_name")] += 1; kinds[pid][p.get("storage_type")] += 1
print(f"§RVT_4D5D {label} elements={len(L)}")
for pid, name in IDS.items():
    print(f"§RVT_4D5D_PARAM {label} {name} id={pid} on={cnt[pid]} nonempty={nonempty[pid]} distinct={len(distinct[pid])} storage={dict(kinds[pid])} classes={dict(classes[pid].most_common(4))}")
