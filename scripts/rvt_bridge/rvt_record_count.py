#!/usr/bin/env python3
# Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com>
# SPDX-License-Identifier: MIT
# ⚠ DO NOT REMOVE — scope: bim-ootb prompts/RVT_LANE.md §RVT-HANDBACK-ANY (the Save back witness's picker). Read the log after every run.
# ISSUE IT EXPOSES: RvtIO refuses a parameter write on an element that owns MORE THAN ONE project record (RvtIO @14db78c
#   src/RvtIO/Writing/ParameterWriter.cs:234, "unverified-parameter-storage"). Our reader lists one element per id, so it cannot say in
#   advance which elements RvtIO will write. This tool counts, per owner ElementId, the records of every Partitions/* record CHAIN
#   (the chain layout of w_rvt_l2_chain.py), so a caller can tell single-record elements (RvtIO should write) from multi-record ones
#   (RvtIO should refuse). The prediction is a CLAIM the hand-back witness tests both ways, never a rule applied blind.
# Measured 2026-12-19 (counts only): public sample 430 / 607 / 19 elements with 1 / 2 / 3+ records (the Mark RvtIO wrote: 1 record);
#   the team school (Revit 2025) 5,943 / 2,356 / 853, the 8 elements RvtIO refused all 2-3 records.
# usage: python3 rvt_record_count.py FILE.rvt OUTDIR   → OUTDIR/record_count.json {"elements": n, "hist": {...}, "count": {id: records}}
#   plain python3 (the readers' page layer imports numpy); readers run under strace through w_rvt_l2_header.run_readers (0 network syscalls or no verdict).
import sys, os, struct, collections, importlib.util, json, glob
here = os.path.dirname(os.path.abspath(__file__))
def load(name, f):
    s = importlib.util.spec_from_file_location(name, os.path.join(here, f)); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
def main():
    if len(sys.argv) < 3: print("usage: rvt_record_count.py FILE.rvt OUTDIR"); return 2
    rvt, out = sys.argv[1], sys.argv[2]
    L2, CH = load("l2", "w_rvt_l2_header.py"), load("ch", "w_rvt_l2_chain.py")
    els, sd, net_bad, err = L2.run_readers(rvt, out)
    if err or els is None or net_bad:
        print(f"§RVT_RECORD_COUNT_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced err={err} network_syscalls={net_bad}"); return 2
    cnt, streams = collections.Counter(), 0
    for f in sorted(glob.glob(os.path.join(sd, "Partitions_*.decomp"))):
        b = open(f, "rb").read()
        if len(b) < CH.HL: continue
        ch, _ = CH.walk(b, struct.unpack_from("<H", b, 12)[0])   # the first record's own release constant opens the chain
        if not ch: continue
        streams += 1
        for _, _, eid in ch: cnt[eid] += 1
    ids = sorted({e["id"] for e in els})
    hist = collections.Counter(min(cnt[i], 3) for i in ids)
    res = {"elements": len(ids), "streams_with_chain": streams, "hist": {"0": hist[0], "1": hist[1], "2": hist[2], "3+": hist[3]}, "count": {str(i): cnt[i] for i in ids}}
    os.makedirs(out, exist_ok=True)
    json.dump(res, open(os.path.join(out, "record_count.json"), "w"))
    print(f"§RVT_RECORD_COUNT elements={len(ids)} streams_with_chain={streams} records_1={hist[1]} records_2={hist[2]} records_3plus={hist[3]} records_0={hist[0]}")
    # a count of 0 means the element's record sits outside every chain: the prediction says nothing for it (the caller must not pick it)
    print(f"§RVT_RECORD_COUNT_VERDICT {'PASS' if len(ids) and hist[0] < len(ids) else 'INCONCLUSIVE'} judged={len(ids) - hist[0]}")
    return 0
if __name__ == "__main__": sys.exit(main())
