#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-H2-BODY (bim-compiler prompts/RVT_LANE.md §RVT-PARITY §6 step 4, body level). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: whoever writes the container, a MOVE needs to know WHICH BYTES of a record body are the element's placement. Revit's own earlier copies give before / after pairs (W-RVT-H1-COPIES):
#   the pairs whose header bbox is a PURE TRANSLATION (same extent, centre shifted by d >= 1 mm) are Revit moving an element. Here: for each such pair, which f64 values in the record (bytes after the 16-byte
#   chain header, same record offset in both copies) differ by exactly dx, dy or dz (|error| < 1e-9 ft)? If the same record offsets recur across pairs, those offsets ARE placement fields of that layout.
#   Counts and record-relative offsets only (layout facts): no ids, names, values or paths leave this script.
#   VALIDITY: pairs are judged only if the two records have the same size (an offset comparison across different sizes means nothing: counted as `size_differs`, never mixed in).
#   CONTROL: the same search with a WRONG shift (d + 0.5 ft) must find nothing: if it finds as much, the search is chance and the verdict is INCONCLUSIVE. Zero judged pairs = INCONCLUSIVE.
#   revit=not_opened throughout; this reads Revit's saves, it writes nothing.
# usage: w_rvt_h2_body.py FILE.rvt [OUTDIR]
import sys, os, struct, shutil, glob, collections, importlib.util
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
    sp = importlib.util.spec_from_file_location(n, os.path.join(here, n + ".py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
L2 = load("w_rvt_l2_header"); CH = load("w_rvt_l2_chain")
MIN_D = 0.0033   # 1 mm in feet
STEP = int(os.environ.get('H2B_STEP', '8'))   # byte step of the search (8 = f64-aligned to the record start; 1 = every offset)
DUMP = int(os.environ.get('H2B_DUMP', '0'))   # exploratory: print the changed f64 deltas of the first N judged pairs (private log only, never in a report)
TOL = 1e-9
def centre_extent(h):
    bb = struct.unpack_from("<6d", h, 0x58)
    return [(bb[i] + bb[i + 3]) / 2 for i in range(3)], [bb[i + 3] - bb[i] for i in range(3)]
def finds(a, b, d, lo=0x88):
    """offsets p >= lo (8-byte steps relative to the record start) where f64 b[p] - a[p] equals one of d's axes (|error| < TOL); returns {axis: [p...]}"""
    out = collections.defaultdict(list); n = min(len(a), len(b)) - 8
    for p in range(lo, n, STEP):
        va = struct.unpack_from("<d", a, p)[0]; vb = struct.unpack_from("<d", b, p)[0]
        if va != va or vb != vb: continue
        for ax in range(3):
            if abs((vb - va) - d[ax]) < TOL and abs(d[ax]) >= MIN_D: out[ax].append(p)
    return out
def main():
    if len(sys.argv) < 2: print("usage: w_rvt_h2_body.py FILE.rvt [OUTDIR]"); return 2
    rvt = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else os.path.expanduser("~/.cache/rvt_bridge/runs/h2body/" + os.path.basename(rvt).replace(" ", "_"))
    els, sd, net_bad, err = L2.run_readers(rvt, out)
    if err == 3: return 3
    if els is None or net_bad: print(f"§RVT_H2B_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced network_syscalls={net_bad}"); return 2
    mk = None
    for e in els:
        br = e["byte_range"]; st = (e.get("provenance") or {}).get("source_stream")
        if st and br["end"] > br["start"]:
            b = open(os.path.join(sd, st.replace("/", "_") + ".decomp"), "rb").read(); mk = b[br["start"] + 0x50:br["start"] + 0x58]; break
    if mk is None or not [y for y, m in L2.MARKERS.items() if m == mk]: print("§RVT_H2B_VERDICT INCONCLUSIVE reason=no_known_release_marker"); return 2
    const = struct.unpack("<H", mk[6:8])[0] - 12
    recs = collections.defaultdict(list)   # id -> [(stream, record bytes)]
    for f in sorted(glob.glob(os.path.join(sd, "Partitions_*.decomp"))):
        b = open(f, "rb").read(); ch, _ = CH.walk(b, const)
        for s, e, eid in ch:
            if eid in (0, 0xffffffff) or eid > 0xffffffff or e - s < 0x88: continue
            if b[s + 0x50:s + 0x58] != mk: continue   # a first-prologue frame at the record start (the header is the record header)
            recs[eid].append((os.path.basename(f), b[s:e]))
    C = collections.Counter(); offs = collections.Counter(); offs_ctl = collections.Counter(); per_pair = []
    for eid, lst in recs.items():
        for i in range(len(lst)):
            for j in range(i + 1, len(lst)):
                (sa, a), (sb, bb_) = lst[i], lst[j]
                if sa == sb: continue
                ca, ea = centre_extent(a); cb, eb = centre_extent(bb_)
                if any(abs(x - y) > 1e-9 for x, y in zip(ea, eb)): continue
                d = [cb[k] - ca[k] for k in range(3)]
                if max(abs(x) for x in d) < MIN_D: continue
                C["translation_pairs"] += 1
                if len(a) != len(bb_): C["size_differs"] += 1; continue
                C["judged"] += 1
                # THE count that decides it: does anything OUTSIDE the header bbox (+0x58..+0x88) differ between the two copies?
                outside = sum(1 for q in range(len(a)) if a[q] != bb_[q] and not (0x58 <= q < 0x88)); C["only_header_bbox_differs" if outside == 0 else "bytes_outside_header_bbox_differ"] += 1
                f = finds(a, bb_, d); fc = finds(a, bb_, [x + 0.5 for x in d])
                if DUMP and C["judged"] <= DUMP:
                    ch = []
                    for q in range(0, len(a) - 8, 8):
                        va = struct.unpack_from("<d", a, q)[0]; vb = struct.unpack_from("<d", bb_, q)[0]
                        if va == va and vb == vb and abs(vb - va) > 1e-12 and abs(va) < 1e7 and abs(vb) < 1e7: ch.append((q, round(vb - va, 6)))
                    diffbytes = sum(1 for q in range(min(len(a), len(bb_))) if a[q] != bb_[q])
                    print(f"§RVT_H2B_DUMP size={len(a)} bbox_shift_ft={[round(x, 6) for x in d]} bytes_that_differ={diffbytes} changed_f64(offset,delta)={ch[:14]}")
                hit = sum(len(v) for v in f.values()); ctl = sum(len(v) for v in fc.values()); C["body_f64_shifts_found"] += hit; C["control_found"] += ctl
                C["pairs_with_a_body_shift" if hit else "pairs_with_NO_body_shift"] += 1
                for ax, v in f.items():
                    for p in v: offs[(ax, p)] += 1
                for ax, v in fc.items():
                    for p in v: offs_ctl[(ax, p)] += 1
                per_pair.append(hit)
    top = offs.most_common(8)
    print(f"§RVT_H2B file_records_grouped={sum(len(v) for v in recs.values())} ids={len(recs)} translation_pairs_cross_stream={C['translation_pairs']} size_differs(not judged)={C['size_differs']} judged={C['judged']}")
    print(f"§RVT_H2B pairs_where_ONLY_the_header_bbox_differs={C['only_header_bbox_differs']}/{C['judged']} pairs_with_other_bytes_differing={C['bytes_outside_header_bbox_differ']}")
    print(f"§RVT_H2B pairs_with_a_body_f64_shifted_by_exactly_the_bbox_vector={C['pairs_with_a_body_shift']}/{C['judged']} total_matches={C['body_f64_shifts_found']} control(wrong shift +0.5ft)_matches={C['control_found']}")
    print(f"§RVT_H2B most_common_record_offsets(axis,offset): count = " + "; ".join(f"axis{a}@0x{p:x}: {n}" for (a, p), n in top))
    ok = C["judged"] > 0 and C["control_found"] == 0
    v = "INCONCLUSIVE" if C["judged"] == 0 or C["control_found"] > 0 else "MEASURED"
    print(f"§RVT_H2B_VERDICT {v} judged={C['judged']} control_clean={C['control_found'] == 0} revit=not_opened (a measurement of Revit's own saves; no write)")
    if not os.environ.get("RVT_L2_KEEP"): shutil.rmtree(sd, ignore_errors=True)
    return 0 if v == "MEASURED" else 2
if __name__ == "__main__": sys.exit(main())
