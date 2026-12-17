#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-H2-ALLREC (bim-compiler prompts/RVT_LANE.md §RVT-PARITY next-work item 3: the placement-source hunt, read-only). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: W-RVT-H2-BODY found that on Revit's own translation pairs (same element, two partition streams, centre shifted) the ELEMENT'S OWN record differs only in its header bbox cache: 22 / 22.
#   So the position Revit changed is stored in some OTHER record. Here: for each stream pair (older SA, newer SB) that holds a translation pair, compare EVERY record present in both (same id) outside the
#   header bbox and list the records that changed: how many, of which class tags, and whether the changed record's body contains the MOVED element's id as an aligned little-endian u32 (an owner / host
#   reference). CONTROL: the same reference count for an id that did NOT move (a changed record that mentions every id is no evidence). A pair is "explained" only when at least one changed record references the
#   moved id and the control id is referenced in fewer. Counts and class tags only; no ids, names or values. Zero translation pairs = INCONCLUSIVE.
# usage: w_rvt_h2_allrec.py FILE.rvt [OUTDIR]
import sys, os, struct, shutil, glob, collections, importlib.util
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
    sp = importlib.util.spec_from_file_location(n, os.path.join(here, n + ".py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
L2 = load("w_rvt_l2_header"); CH = load("w_rvt_l2_chain")
MIN_D = 0.0033
def main():
    if len(sys.argv) < 2: print("usage: w_rvt_h2_allrec.py FILE.rvt [OUTDIR]"); return 2
    rvt = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else os.path.expanduser("~/.cache/rvt_bridge/runs/h2allrec/" + os.path.basename(rvt).replace(" ", "_"))
    els, sd, net_bad, err = L2.run_readers(rvt, out)
    if err == 3: return 3
    if els is None or net_bad: print(f"§RVT_H2A_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced network_syscalls={net_bad}"); return 2
    mk = None
    for e in els:
        br = e["byte_range"]; st = (e.get("provenance") or {}).get("source_stream")
        if st and br["end"] > br["start"]:
            b = open(os.path.join(sd, st.replace("/", "_") + ".decomp"), "rb").read(); mk = b[br["start"] + 0x50:br["start"] + 0x58]; break
    if mk is None or not [y for y, m in L2.MARKERS.items() if m == mk]: print("§RVT_H2A_VERDICT INCONCLUSIVE reason=no_known_release_marker"); return 2
    const = struct.unpack("<H", mk[6:8])[0] - 12
    buf = {}; recs = collections.defaultdict(list)          # id -> [(stream, s, e)]
    for f in sorted(glob.glob(os.path.join(sd, "Partitions_*.decomp"))):
        n = os.path.basename(f); b = open(f, "rb").read(); buf[n] = b; ch, _ = CH.walk(b, const)
        for s, e, eid in ch:
            if eid in (0, 0xffffffff) or eid > 0xffffffff or e - s < 0x88 or b[s + 0x50:s + 0x58] != mk: continue
            recs[eid].append((n, s, e))
    def cen(b, s):
        bb = struct.unpack_from("<6d", b, s + 0x58); return [(bb[i] + bb[i + 3]) / 2 for i in range(3)], [bb[i + 3] - bb[i] for i in range(3)]
    moved = collections.defaultdict(set)                     # (SA, SB) -> moved ids
    for eid, lst in recs.items():
        for i in range(len(lst)):
            for j in range(i + 1, len(lst)):
                (na, sa, ea), (nb, sb, eb) = lst[i], lst[j]
                if na == nb: continue
                ca, xa = cen(buf[na], sa); cb, xb = cen(buf[nb], sb)
                if any(abs(p - q) > 1e-9 for p, q in zip(xa, xb)): continue
                if max(abs(cb[k] - ca[k]) for k in range(3)) < MIN_D: continue
                moved[(na, nb)].add(eid)
    C = collections.Counter(); tags = collections.Counter(); tags_ref = collections.Counter()
    for (na, nb), mids in moved.items():
        A, B = buf[na], buf[nb]
        common = [(eid, [x for x in lst if x[0] == na], [x for x in lst if x[0] == nb]) for eid, lst in recs.items()]
        common = [(eid, a, b) for eid, a, b in common if a and b]
        ctl_ids = [eid for eid, a, b in common if eid not in mids][:50]
        changed = []
        for eid, a, b in common:
            (_, sa, ea), (_, sb, eb) = a[-1], b[-1]
            ra, rb = A[sa:ea], B[sb:eb]
            if len(ra) != len(rb): C["size_differs"] += 1; changed.append((eid, sb, eb, "size")); continue
            diff = sum(1 for q in range(len(ra)) if ra[q] != rb[q] and not (0x58 <= q < 0x88))
            if diff: C["body_differs"] += 1; changed.append((eid, sb, eb, "body"))
            else: C["unchanged_or_bbox_only"] += 1
        C["stream_pairs"] += 1; C["moved_ids"] += len(mids); C["common_ids"] += len(common); C["changed_records"] += len(changed)
        for mid in mids:
            key = struct.pack("<I", mid); refs = 0
            for eid, sb, eb, kind in changed:
                if eid == mid: continue
                if B.find(key, sb, eb) >= 0:
                    refs += 1; tags_ref[struct.unpack_from("<H", B, sb + 0x4a)[0]] += 1
            ctl = [sum(1 for eid, sb, eb, k in changed if B.find(struct.pack("<I", c), sb, eb) >= 0) for c in ctl_ids]
            C["moved_with_a_changed_referrer"] += refs > 0; C["moved_judged"] += 1
            C["control_ids_mean_referrers_x100"] += int(100 * sum(ctl) / max(1, len(ctl))); C["moved_referrers_total"] += refs
            print(f"§RVT_H2A moved_id_referenced_by_changed_records={refs} control_mean_referrers={sum(ctl) / max(1, len(ctl)):.2f} changed_records_in_pair={len(changed)}")
        for eid, sb, eb, kind in changed: tags[struct.unpack_from("<H", B, sb + 0x4a)[0]] += 1
    j = C["moved_judged"]
    print(f"§RVT_H2A stream_pairs={C['stream_pairs']} moved_ids={C['moved_ids']} common_ids={C['common_ids']} unchanged_or_bbox_only={C['unchanged_or_bbox_only']} body_differs={C['body_differs']} size_differs={C['size_differs']}")
    print(f"§RVT_H2A moved_judged={j} moved_with_a_changed_referrer={C['moved_with_a_changed_referrer']} mean_referrers_moved={C['moved_referrers_total'] / max(1, j):.2f} mean_referrers_control={C['control_ids_mean_referrers_x100'] / 100 / max(1, j):.2f}")
    print("§RVT_H2A changed_record_class_tags(top)=" + "; ".join(f"0x{t:x}:{n}" for t, n in tags.most_common(10)))
    print("§RVT_H2A changed_records_referencing_a_moved_id_class_tags(top)=" + "; ".join(f"0x{t:x}:{n}" for t, n in tags_ref.most_common(10)))
    v = "INCONCLUSIVE" if j == 0 else "MEASURED"
    print(f"§RVT_H2A_VERDICT {v} moved_judged={j} revit=not_opened (a measurement of Revit's own saves; no write)")
    if not os.environ.get("RVT_L2_KEEP"): shutil.rmtree(sd, ignore_errors=True)
    return 0 if v == "MEASURED" else 2
if __name__ == "__main__": sys.exit(main())
