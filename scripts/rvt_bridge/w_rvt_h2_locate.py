#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-H2-LOCATE (bim-compiler prompts/RVT_LANE.md §RVT-PARITY §6 step 4, body level, part 2). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: W-RVT-H2-BODY (first run) found that on Revit's own pure-translation pairs the chain record differs ONLY in its header bbox (all bytes that differ lie in +0x58..+0x88); the record's body is identical.
#   So the header bbox is a CACHE and the real placement lives elsewhere. Here: where? For each translation pair (same element, same extent, centre shifted by d >= 1 mm along an axis, copies in two
#   different partition streams SA (old) / SB (new)), take the bbox coordinates that CHANGED (min / max of the shifted axis), and count the occurrences of their exact f64 bit patterns in the WHOLE inflated
#   partition stream, excluding the header's own bbox slots: old values in SA, new values in SB. A pattern that occurs once on each side (same relative role) is a candidate placement field.
#   Reported: per-pair hit counts, and for single-hit pairs the position relative to the chain end (inside the leading chain / in the payload after it) and whether old and new sit at the same distance from the
#   record. Counts and distances only; no ids, names or values. CONTROL: the same count for coordinates that did NOT change (e.g. min_x when only y moved) is reported beside it, because a value like 0.0 or a round
#   number occurs everywhere; and a pair is called "located" only when the changed coordinate has FEWER than 20 hits (a common value proves nothing). Zero judged pairs = INCONCLUSIVE.
# usage: w_rvt_h2_locate.py FILE.rvt [OUTDIR]
import sys, os, struct, shutil, glob, collections, importlib.util
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
    sp = importlib.util.spec_from_file_location(n, os.path.join(here, n + ".py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
L2 = load("w_rvt_l2_header"); CH = load("w_rvt_l2_chain")
MIN_D = 0.0033; MAXHITS = 20
def occurrences(buf, pat, skip):
    out, p = [], buf.find(pat)
    while p >= 0 and len(out) <= 1000:
        if p not in skip: out.append(p)
        p = buf.find(pat, p + 1)
    return out
def main():
    if len(sys.argv) < 2: print("usage: w_rvt_h2_locate.py FILE.rvt [OUTDIR]"); return 2
    rvt = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else os.path.expanduser("~/.cache/rvt_bridge/runs/h2loc/" + os.path.basename(rvt).replace(" ", "_"))
    els, sd, net_bad, err = L2.run_readers(rvt, out)
    if err == 3: return 3
    if els is None or net_bad: print(f"§RVT_H2L_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced network_syscalls={net_bad}"); return 2
    mk = None
    for e in els:
        br = e["byte_range"]; st = (e.get("provenance") or {}).get("source_stream")
        if st and br["end"] > br["start"]:
            b = open(os.path.join(sd, st.replace("/", "_") + ".decomp"), "rb").read(); mk = b[br["start"] + 0x50:br["start"] + 0x58]; break
    if mk is None or not [y for y, m in L2.MARKERS.items() if m == mk]: print("§RVT_H2L_VERDICT INCONCLUSIVE reason=no_known_release_marker"); return 2
    const = struct.unpack("<H", mk[6:8])[0] - 12
    recs = collections.defaultdict(list); chain_end = {}
    for f in sorted(glob.glob(os.path.join(sd, "Partitions_*.decomp"))):
        b = open(f, "rb").read(); ch, at = CH.walk(b, const); chain_end[os.path.basename(f)] = at
        for s, e, eid in ch:
            if eid in (0, 0xffffffff) or eid > 0xffffffff or e - s < 0x88 or b[s + 0x50:s + 0x58] != mk: continue
            recs[eid].append((os.path.basename(f), s, e))
    C = collections.Counter(); rows = []
    cache = {}
    def stream(n):
        if n not in cache: cache.clear(); cache[n] = open(os.path.join(sd, n), "rb").read()
        return cache[n]
    for eid, lst in recs.items():
        for i in range(len(lst)):
            for j in range(i + 1, len(lst)):
                (na, sa, ea), (nb, sb, eb) = lst[i], lst[j]
                if na == nb: continue
                A = open(os.path.join(sd, na), "rb").read() if na not in cache else cache[na]
                B = open(os.path.join(sd, nb), "rb").read() if nb not in cache else cache[nb]
                bba = struct.unpack_from("<6d", A, sa + 0x58); bbb = struct.unpack_from("<6d", B, sb + 0x58)
                ext_a = [bba[k + 3] - bba[k] for k in range(3)]; ext_b = [bbb[k + 3] - bbb[k] for k in range(3)]
                if any(abs(x - y) > 1e-9 for x, y in zip(ext_a, ext_b)): continue
                d = [(bbb[k] + bbb[k + 3]) / 2 - (bba[k] + bba[k + 3]) / 2 for k in range(3)]
                axes = [k for k in range(3) if abs(d[k]) >= MIN_D]
                if not axes: continue
                C["translation_pairs"] += 1
                skipA = {sa + 0x58 + 8 * k for k in range(6)}; skipB = {sb + 0x58 + 8 * k for k in range(6)}
                for k in axes[:1]:   # one shifted axis per pair is enough to locate a placement field
                    hold = [len(occurrences(A, struct.pack("<d", bba[k + o]), skipA)) for o in (0, 3)]
                    hnew = [len(occurrences(B, struct.pack("<d", bbb[k + o]), skipB)) for o in (0, 3)]
                    other = [kk for kk in range(3) if kk not in axes]
                    ctl = [len(occurrences(A, struct.pack("<d", bba[other[0] + o]), skipA)) for o in (0, 3)] if other else None
                    C["judged"] += 1
                    located = max(hold + hnew) < MAXHITS and min(hold) >= 1 and min(hnew) >= 1
                    C["located_both_sides" if located else "not_located"] += 1
                    uniq = hold == [1, 1] and hnew == [1, 1]
                    if uniq:
                        C["unique_on_both_sides"] += 1
                        pa = [occurrences(A, struct.pack("<d", bba[k + o]), skipA)[0] for o in (0, 3)]; pb = [occurrences(B, struct.pack("<d", bbb[k + o]), skipB)[0] for o in (0, 3)]
                        rows.append((("in_chain" if pa[0] < chain_end[na] else "payload_after_chain"), ("in_chain" if pb[0] < chain_end[nb] else "payload_after_chain"), pa[0] - sa, pb[0] - sb, pa[1] - pa[0], pb[1] - pb[0]))
                    print(f"§RVT_H2L pair old_hits(min,max)={hold} new_hits={hnew} control_unshifted_axis_hits={ctl} located={located} unique={uniq}")
    j = C["judged"]
    print(f"§RVT_H2L translation_pairs={C['translation_pairs']} judged={j} located_both_sides={C['located_both_sides']} unique_on_both_sides={C['unique_on_both_sides']} not_located={C['not_located']}")
    for r in rows[:12]: print(f"§RVT_H2L_UNIQUE old_in={r[0]} new_in={r[1]} offset_from_record_start(old,new)=({r[2]},{r[3]}) min_to_max_gap(old,new)=({r[4]},{r[5]})")
    v = "INCONCLUSIVE" if j == 0 else "MEASURED"
    print(f"§RVT_H2L_VERDICT {v} judged={j} revit=not_opened (a measurement of Revit's own saves; no write)")
    if not os.environ.get("RVT_L2_KEEP"): shutil.rmtree(sd, ignore_errors=True)
    return 0 if v == "MEASURED" else 2
if __name__ == "__main__": sys.exit(main())
