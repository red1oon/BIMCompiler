#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-MOVE-TUPLES (bim-compiler prompts/RVT_LANE.md §SESSION CLOSE 2026-12-17 task 3 "stale column box"). Read the log after EVERY run; exit 0 is not evidence.
# SPEC. ISSUE IT EXPOSES: the column write measured in Revit (01_MAIN) patched only the 5 x-copies of the small record and left 4 copies in the larger record OLD; Revit's own move changes ALL (9 on that layout, dozens on larger ones).
#   w_rvt_move_learn.py only finds copies by constancy across >= 3 same-layout elements and REFUSES when axes are ambiguous (column 20391: no_x_coordinate_copies_learned).
#   RULE (element-intrinsic, no group needed): a placement copy is a run of consecutive float64 (x, y[, z]) where x equals one of the element's own header-box x references and y one of its y references (min / max / centre each, so box CORNERS count; first version required the same kind and explained only 49 % of Revit's changes). find_tuples() returns them.
#   WITNESS (pure code, no Revit): on Revit's own +DX file (moved_big.rvt: every column moved +6 ft in x) vs the file before it, for every Column and every same-size channel-102 record:
#     T1 COVER  every double that Revit changed by exactly +DX in that record sits at the x of a detected tuple            -> unexplained_changed == 0
#     T2 CHANGE every detected tuple's x in Revit's file = old + DX (tuples Revit dropped while pruning are counted, not failed)
#     T3 HELDOUT the same rule applied to columns of a layout signature never used to design it (signature split) gives the same T1/T2
#     RED   a rule that only accepts x == bbox-min must FAIL T1 (proves T1 can fail).     INCONCLUSIVE when no column was judged.
# usage: w_rvt_move_tuples.py ORIG_STREAMS_DIR ORACLE_STREAMS_DIR ELEMENTS_JSON DX_FT [--red]   (stream dirs = rvt-dump output; counts only)
import sys, os, json, struct, glob, collections, importlib.util
import numpy as np
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
    sp = importlib.util.spec_from_file_location(n, os.path.join(here, n + ".py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
MV = load("w_rvt_move")
KINDS = ("min", "max", "ctr")
def refs(bb):
    return {"min": (bb[0], bb[1], bb[2]), "max": (bb[3], bb[4], bb[5]), "ctr": tuple((bb[i] + bb[i + 3]) / 2 for i in range(3))}
MARGIN = float(os.environ.get("MT_MARGIN", "20")); ZWIN = float(os.environ.get("MT_ZWIN", "0")); ZSTACK = float(os.environ.get("MT_ZSTACK", "5"))   # feet around the element's box within which a z-level triple counts as one of its solid's vertices (calibrated on the sample; the witness fails if it over-matches)
def find_tuples(body, bb, kinds=KINDS, tol=1e-9, vertices=True):
    """[(offset, (kx, ky), has_z)] of consecutive doubles (x, y[, z]) where x equals one of the element's x references and y one of its y references (any kind each: min / max / centre, so box corners count)"""
    out = []; R = refs(bb)
    for ph in range(8):
        n = (len(body) - ph) // 8
        if n < 3: continue
        v = np.frombuffer(body[ph:ph + n * 8], dtype="<f8")
        with np.errstate(invalid="ignore"):
            for kx in kinds:
                mx = np.abs(v[:-2] - R[kx][0]) < tol
                for ky in kinds:
                    m = mx & (np.abs(v[1:-1] - R[ky][1]) < tol)
                    for i in np.nonzero(m)[0]: out.append((ph + 8 * int(i), (kx, ky), bool(any(abs(v[i + 2] - R[kz][2]) < tol for kz in kinds))))
            if vertices and len(kinds) == 3:   # solid vertices: z on a box z-level, x and y near the element
                cx, cy = R["ctr"][0], R["ctr"][1]; hx, hy = (bb[3] - bb[0]) / 2 + MARGIN, (bb[4] - bb[1]) / 2 + MARGIN
                near = (np.abs(v[:-2] - cx) <= hx) & (np.abs(v[1:-1] - cy) <= hy)
                for kz in kinds:
                    for i in np.nonzero(near & (np.abs(v[2:] - R[kz][2]) < tol))[0]: out.append((ph + 8 * int(i), ("v", "v"), True))
                if ZWIN > 0:   # any z inside the element's height band (+/- ZWIN ft)
                    for i in np.nonzero(near & (v[2:] >= bb[2] - ZWIN) & (v[2:] <= bb[5] + ZWIN))[0]: out.append((ph + 8 * int(i), ("v", "v"), True))
    if vertices and len(kinds) == 3 and ZSTACK > 0 and out:   # the same corner at another height: exact (x, y) of an already detected tuple, z inside the element's band (+/- ZSTACK ft)
        anchors = sorted({(round(float(np.frombuffer(body[o:o + 8], "<f8")[0]), 9), round(float(np.frombuffer(body[o + 8:o + 16], "<f8")[0]), 9)) for o, kk, hz in out if o + 16 <= len(body)})
        for ph in range(8):
            n = (len(body) - ph) // 8
            if n < 3: continue
            v = np.frombuffer(body[ph:ph + n * 8], dtype="<f8"); zin = (v[2:] >= bb[2] - ZSTACK) & (v[2:] <= bb[5] + ZSTACK)
            with np.errstate(invalid="ignore"):
                for ax_, ay_ in anchors:
                    for i in np.nonzero((np.abs(v[:-2] - ax_) < tol) & (np.abs(v[1:-1] - ay_) < tol) & zin)[0]: out.append((ph + 8 * int(i), ("s", "s"), True))
    return sorted(set(out))
def frames_of(bufs, mk, eid):
    bb, recs = None, []
    for n, b in bufs.items():
        for ch, p, s in MV.frames(b, eid):
            if ch == 101 and b[p + 0x50:p + 0x58] == mk: bb = struct.unpack_from("<6d", b, p + 0x58)
            elif ch == 102 and s > 200: recs.append((n, p, s))
    return bb, sorted(recs, key=lambda r: (r[2], r[0], r[1]))
def locate(orig, p, new):
    """offset in the NEW record of the double that sat at p in the OLD one (same size: p; size changed: the 12 bytes after the (x, y) pair searched near p)"""
    if len(orig) == len(new): return p
    ctx = orig[p + 16:p + 28]; lo = max(0, p - 400); hit = new.find(ctx, lo, p + 40)
    return -1 if hit < 0 or new.find(ctx, hit + 1, p + 40) >= 0 else hit - 16
def main():
    a = [x for x in sys.argv[1:] if not x.startswith("--")]; red = "--red" in sys.argv
    if len(a) < 4: print("usage: w_rvt_move_tuples.py ORIG_STREAMS ORACLE_STREAMS ELEMENTS_JSON DX_FT [--red]"); return 2
    sdA, sdB, ej, dx = a[0], a[1], a[2], float(a[3]); kinds = ("min",) if red else KINDS
    rd = lambda sd: {os.path.basename(f): open(f, "rb").read() for f in sorted(glob.glob(os.path.join(sd, "Partitions_*.decomp")))}
    A, B = rd(sdA), rd(sdB); els = json.load(open(ej)); els = els["elements"] if isinstance(els, dict) else els; cols = [e["id"] for e in els if e["class_name"] == "Column"]
    mk = None
    for e in els:
        br = e["byte_range"]; st = (e.get("provenance") or {}).get("source_stream")
        if st and br["end"] > br["start"]:
            b = open(os.path.join(sdA, st.replace("/", "_") + ".decomp"), "rb").read(); mk = b[br["start"] + 0x50:br["start"] + 0x58]; break
    C = collections.Counter(); sig_stat = collections.defaultdict(collections.Counter)
    for eid in cols:
        bbA, rA = frames_of(A, mk, eid); bbB, rB = frames_of(B, mk, eid)
        if bbA is None or len(rA) != len(rB) or not rA: C["skipped_no_pair"] += 1; continue
        sig = tuple(s for n, p, s in rA); C["columns_judged"] += 1
        for (na, pa, sa), (nb, pb, sb) in zip(rA, rB):
            oa = A[na][pa + 16:pa + 16 + sa]; ob = B[nb][pb + 16:pb + 16 + sb]; T = find_tuples(oa, bbA, kinds); same = (sa == sb)
            xs = set()
            for off, k, hz in T:
                loc = locate(oa, off, ob)
                if loc < 0: C["tuple_dropped_or_ambiguous"] += 1; sig_stat[sig]["dropped"] += 1; continue
                vo = struct.unpack_from("<d", oa, off)[0]; vn = struct.unpack_from("<d", ob, loc)[0]; xs.add(off)
                ok = abs(vn - (vo + dx)) < 1e-9; C["t2_ok" if ok else "t2_FAIL"] += 1; sig_stat[sig]["ok" if ok else "fail"] += 1
            C["tuples_total"] += len(T)
            if same:   # T1: every +DX change in a same-size record is at a detected tuple x
                for p in range(0, sa - 7):
                    if oa[p:p + 8] != ob[p:p + 8]:
                        vo = struct.unpack_from("<d", oa, p)[0]; vn = struct.unpack_from("<d", ob, p)[0]
                        if vo == vo and vn == vn and abs(vn - vo - dx) < 1e-9 and abs(vo) < 1e5:
                            C["changed_by_dx"] += 1
                            if p not in {o for o, k, h in T}: C["unexplained_changed"] += 1; sig_stat[sig]["unexplained"] += 1
    sigs = sorted(sig_stat); half = set(sigs[::2])   # T3: signatures split in two; the rule has no per-signature state, so both halves are judged separately
    for nm, S in (("design", [s for s in sigs if s in half]), ("heldout", [s for s in sigs if s not in half])):
        tot = sum(sum(sig_stat[s].values()) for s in S); bad = sum(sig_stat[s]["fail"] + sig_stat[s]["unexplained"] for s in S)
        print(f"§RVT_MT_T3 {nm} signatures={len(S)} judged_events={tot} bad={bad}")
    print(f"§RVT_MT columns_judged={C['columns_judged']} skipped={C['skipped_no_pair']} tuples={C['tuples_total']} t2_ok={C['t2_ok']} t2_FAIL={C['t2_FAIL']} dropped_by_revit_prune={C['tuple_dropped_or_ambiguous']} changed_by_dx={C['changed_by_dx']} unexplained_changed={C['unexplained_changed']} signatures={len(sigs)} dx={dx} kinds={kinds}")
    if not C["columns_judged"] or not C["changed_by_dx"]: print("§RVT_MT_VERDICT INCONCLUSIVE reason=nothing_judged"); return 2
    good = C["t2_FAIL"] == 0 and C["unexplained_changed"] == 0
    print(f"§RVT_MT_{'RED' if red else 'VERDICT'} {('PASS' if good else 'FAIL') if not red else ('PASS' if not good else 'FAIL')} (RED expects the min-only rule to FAIL T1)")
    return 0 if (good != red) else 1
if __name__ == "__main__": sys.exit(main())
