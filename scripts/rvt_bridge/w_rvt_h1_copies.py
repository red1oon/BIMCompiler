#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-H1-COPIES (bim-compiler prompts/RVT_LANE.md §RVT-PARITY §6 step 4: the increment-history study, H1 + the header part of H2). Read the log after EVERY run.
# ISSUE IT EXPOSES: a file saved in increments holds EARLIER COPIES of an element's record next to the current one (RvtIO refuses to write such elements: "more than one project record"). Those copies
#   are Revit's OWN before / after pairs. Before we write a move we need to know what Revit itself changes between two saves of the same element. H1: how many elements have > 1 record copy.
#   H2 (header level): between copies of one element, WHICH header fields differ: bbox (and is it a pure translation: same extent, shifted centre), flags, category, container, placement kind,
#   class tag, or only the opaque bytes. Counts only: no ids, names, values or paths leave this script.
#   VALIDITY (a scan that finds nothing means nothing): the scan must find EVERY record offset the reader itself decoded (completeness) or the verdict is INCONCLUSIVE; RED: the scan with a
#   wrong release marker must find none of them (so the completeness check can fail). Copies are grouped by the header ElementId; a record whose id slot is the 0xffffffff sentinel (a nested second-prologue frame: its id is the ENCLOSING record's, W-RVT-L2-CHAIN L2f) cannot be grouped and is COUNTED, not judged.
#   Order of two copies: the later offset inside one stream is taken as the newer; across streams the order is NOT known and such pairs are counted separately, never mixed in.
# usage: w_rvt_h1_copies.py FILE.rvt [OUTDIR]      (RVT_L2_KEEP=1 keeps the inflated streams)
import sys, os, struct, math, shutil, collections, importlib.util
here = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("l2", os.path.join(here, "w_rvt_l2_header.py")); L2 = importlib.util.module_from_spec(spec); spec.loader.exec_module(L2)
FIELDS = ("size_or_flags", "category", "container", "placement_kind", "class_tag", "bbox")
def scan(buf, marker):
    out, p = [], buf.find(marker)
    while p >= 0:
        o = p - 0x50
        if o >= 0 and o + L2.HDR <= len(buf): out.append(o)
        p = buf.find(marker, p + 1)
    return out
def extent(bb): return (bb[3] - bb[0], bb[4] - bb[1], bb[5] - bb[2])
def main():
    if len(sys.argv) < 2: print("usage: w_rvt_h1_copies.py FILE.rvt [OUTDIR]"); return 2
    rvt = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else os.path.expanduser("~/.cache/rvt_bridge/runs/h1/" + os.path.basename(rvt).replace(" ", "_"))
    els, sd, net_bad, err = L2.run_readers(rvt, out)
    if err == 3: return 3
    if els is None: print("§RVT_H1_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced"); return 2
    reader = collections.defaultdict(set)
    for e in els:
        st = (e.get("provenance") or {}).get("source_stream"); br = e["byte_range"]
        if st and br["end"] > br["start"]: reader[st].add(br["start"])
    streams = {}; C = collections.Counter(); rel_seen = collections.Counter()
    for st in sorted(reader):
        buf = open(os.path.join(sd, st.replace("/", "_") + ".decomp"), "rb").read()
        # the release = the marker the reader's first record carries
        first = min(reader[st]); mk = buf[first + 0x50:first + 0x58]; rel = [y for y, m in L2.MARKERS.items() if m == mk]
        if not rel: C["stream_unknown_marker"] += 1; continue
        rel_seen[rel[0]] += 1; offs = scan(buf, mk); streams[st] = (buf, offs)
        C["reader_offsets"] += len(reader[st]); C["reader_offsets_found_by_scan"] += len(reader[st] & set(offs)); C["scan_records"] += len(offs)
        wrong = [m for y, m in L2.MARKERS.items() if y != rel[0]][0]; C["red_wrong_marker_found"] += len(reader[st] & set(scan(buf, wrong)))
    complete = C["reader_offsets"] > 0 and C["reader_offsets_found_by_scan"] == C["reader_offsets"]
    red_ok = C["red_wrong_marker_found"] == 0 and C["reader_offsets"] > 0
    print(f"§RVT_H1_SCAN release={dict(rel_seen)} streams_scanned={len(streams)} reader_records={C['reader_offsets']} found_by_scan={C['reader_offsets_found_by_scan']} scan_total={C['scan_records']} "
          f"(scan finds {C['scan_records'] - C['reader_offsets_found_by_scan']} further headers the reader did not decode: earlier copies, type / symbol envelopes) wrong_marker_finds_reader_records={C['red_wrong_marker_found']} network_syscalls={net_bad}")
    if not complete or not red_ok or net_bad:
        print(f"§RVT_H1_VERDICT INCONCLUSIVE complete={complete} red_ok={red_ok} network_syscalls={net_bad} revit=not_opened"); return 2
    by_id = collections.defaultdict(list)
    for st, (buf, offs) in streams.items():
        for o in offs:
            v = L2.parse(buf[o:o + L2.HDR]); raw = buf[o:o + L2.HDR]
            if v["element_id"] in (0xffffffff, 0): C["id_sentinel_ungrouped"] += 1; continue
            by_id[v["element_id"]].append((st, o, v, raw))
    multi = {k: v for k, v in by_id.items() if len(v) > 1}
    copies = sum(len(v) for v in multi.values())
    pairs = collections.Counter(); combos = collections.Counter(); trans = collections.Counter(); xcombo = collections.Counter(); xtrans = collections.Counter(); xdist = collections.Counter(); xtransothers = collections.Counter()
    opaque_mask = [i for i in range(L2.HDR) if not L2.documented_mask()[i]]
    for k, lst in multi.items():
        lst.sort(key=lambda t: (t[0], t[1]))
        for a, b in zip(lst, lst[1:]):
            if a[0] != b[0]:   # order unknown: counted on its own, which fields differ (order-agnostic), never mixed into the same-stream result
                pairs["cross_stream_order_unknown"] += 1
                dx = [f for f in FIELDS if a[2][f] != b[2][f]]
                if any(a[3][i] != b[3][i] for i in opaque_mask): dx.append("opaque_bytes")
                xcombo[tuple(dx) if dx else ("none: header identical",)] += 1
                if "bbox" in dx:   # a real before / after of Revit's own: is it a pure translation (same extent, shifted) or a resize? how far (feet; 1 mm = 0.0033 ft)?
                    ea, eb = extent(a[2]["bbox"]), extent(b[2]["bbox"]); same_ext = all(abs(x - y) < 1e-9 for x, y in zip(ea, eb))
                    ca = [(a[2]["bbox"][i] + a[2]["bbox"][i + 3]) / 2 for i in range(3)]; cb = [(b[2]["bbox"][i] + b[2]["bbox"][i + 3]) / 2 for i in range(3)]
                    dist = math.sqrt(sum((x - y) ** 2 for x, y in zip(ca, cb))); bucket = "<1mm" if dist < 0.0033 else "<10cm" if dist < 0.328 else "<1m" if dist < 3.28 else ">=1m"
                    kind = "translation" if same_ext else "resize"; xtrans[kind] += 1; xdist[(kind, bucket)] += 1
                    others = tuple(f for f in dx if f != "bbox"); xtransothers[(kind, others)] += 1
                continue
            pairs["same_stream"] += 1
            d = [f for f in FIELDS if a[2][f] != b[2][f]]
            if any(a[3][i] != b[3][i] for i in opaque_mask): d.append("opaque_bytes")
            combos[tuple(d) if d else ("none: header identical",)] += 1
            if "bbox" in d:
                ea, eb = extent(a[2]["bbox"]), extent(b[2]["bbox"])
                same_ext = all(abs(x - y) < 1e-9 for x, y in zip(ea, eb)); trans["bbox_pure_translation" if same_ext else "bbox_extent_changed"] += 1
    print(f"§RVT_H1 elements_with_a_header={len(by_id)} elements_with_more_than_one_copy={len(multi)} total_copies_of_those={copies} id_sentinel_records_not_grouped={C['id_sentinel_ungrouped']}")
    print(f"§RVT_H2 pairs={dict(pairs)} header_fields_that_differ_between_copies(newer_vs_older, same stream)=" + "; ".join(f"{'+'.join(k)}: {n}" for k, n in combos.most_common()))
    print(f"§RVT_H2 cross_stream_pairs_fields_that_differ(order unknown)=" + "; ".join(f"{'+'.join(k)}: {n}" for k, n in xcombo.most_common()))
    print(f"§RVT_H2 cross_stream_bbox_changes={dict(xtrans)} distance_buckets={ {f'{k}:{b}': n for (k, b), n in sorted(xdist.items())} } other_header_fields_that_change_WITH_it={ {k + ':' + ('+'.join(o) or 'nothing else'): n for (k, o), n in sorted(xtransothers.items())} }")
    print(f"§RVT_H2 same_stream_bbox_changes={dict(trans)}")
    print(f"§RVT_H1_VERDICT PASS measurement_valid=true (scan complete against the reader, wrong-marker RED finds none) revit=not_opened")
    if not os.environ.get("RVT_L2_KEEP"): shutil.rmtree(sd, ignore_errors=True)
    return 0
sys.exit(main())
