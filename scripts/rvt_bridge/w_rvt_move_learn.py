#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-MOVE-LEARN (bim-compiler prompts/RVT_LANE.md §RVT-PLACEMENT, owner 2026-12-17 "create your other sandbox ops now"). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: w_rvt_move.py knows ONE layout (the 1115-byte column). The position of every other class / layout is stored as absolute coordinate copies too (RVT_LANE §RVT-PLACEMENT-FOUND), but at different body offsets.
#   This op LEARNS the offsets from the FILE ITSELF: elements of the same class with the same record-size signature (all their framed records, by size) form a layout group; a body offset is a coordinate of axis a when
#   f64[p] - ref_a (ref = the element's header-bbox min / max / centre on that axis) is the SAME constant for >= 80 % of the group (and the target), and f64[p] varies across the group. Then the move patches every learned offset of
#   every record of the target by (dx, dy, dz) plus the header bbox cache, through RvtIO's public RvtWriter.Rewrite (rvtmove). Nothing is hand-coded per class.
#   L1 group size >= 3 and the target satisfies the learned offsets (else REFUSE: a layout nobody else shares cannot be learned)    L2 x and y copies found for an xy move, z copies for a dz != 0 (else REFUSE with the missing axis: e.g. host-relative doors)
#   L3 the written file passes the FORMAT GATE   L4 every learned offset of every record of the target now equals old + d (all records of the owner)   L5 header bbox cache = old + d   L6 no other element's parameters changed
#   RED  patch only the header cache: L4 must be False.     No network syscall (strace) else INCONCLUSIVE.
#   §RVT-ONE-APPLY (bim-ootb prompts/RVT_LANE.md, 2026-12-18): with --tuples this script NO LONGER WRITES. The tuple writer was ported to the instrument
#   (bim-ootb tools/rvt-vault/src/geom.rs; golden: byte-identical output on both POC bundle files); the write goes through rvt_shipped.apply (rvt-vault --apply-file),
#   and this script keeps only the JUDGE (L3-L6) with its OWN find_tuples offsets as the expectation (the second implementation). --judge EDITED.rvt judges a file
#   written elsewhere (W-RVT-APPLY's /v1/apply answer); --red (tuples) judges the UNEDITED source as if written: L4 must be False. Without --tuples the
#   group-learning mode is a research tool and still writes through rvtmove itself (never shipped).
# usage: w_rvt_move_learn.py SOURCE.rvt ELEMENT_ID DX_FT DY_FT DZ_FT OUTDIR [--red] [--tuples] [--judge EDITED.rvt] [--build-only DST.rvt]   (counts / ids only; OUTDIR outside every repo)
import sys, os, struct, glob, json, shutil, subprocess, importlib.util, re, collections
import numpy as np
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
    sp = importlib.util.spec_from_file_location(n, os.path.join(here, n + ".py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
L2 = load("w_rvt_l2_header"); CH = load("w_rvt_l2_chain"); MV = load("w_rvt_move")
BIN = os.environ.get("RVTMOVE_BIN", MV.BIN); RVT_BIN = L2.RVT_BIN
def say(s): print(s, flush=True)
def f64_views(bd):
    """all (offset, value) float64 candidates of a body, any alignment, as numpy: dict phase -> array"""
    out = {}
    for ph in range(8):
        n = (len(bd) - ph) // 8
        if n > 0: out[ph] = np.frombuffer(bd[ph:ph + n * 8], dtype="<f8")
    return out
def learn(group, tidx, sizes):
    """group: list of dict(id, bbox, recs=[bytes per record index]); returns {rec_index: [(offset, axis)]}"""
    n = len(group); need = max(3, int(np.ceil(0.8 * n))); res = {}
    for ri in range(len(sizes)):
        found = {}
        views = [f64_views(g["recs"][ri]) for g in group]
        for ph in range(8):
            if any(ph not in v for v in views): continue
            V = np.stack([v[ph] for v in views])                       # n x m
            ok = np.isfinite(V).all(0) & (np.abs(V).max(0) < 1e7) & ((V.max(0) - V.min(0)) > 1e-6)
            for ax in range(3):
                for kind in ("min", "max", "ctr"):
                    ref = np.array([ (g["bbox"][ax] if kind == "min" else g["bbox"][ax + 3] if kind == "max" else (g["bbox"][ax] + g["bbox"][ax + 3]) / 2) for g in group])
                    D = V - ref[:, None]; same = (np.abs(D - D[tidx][None, :]) < 1e-6).sum(0)
                    for k in np.nonzero(ok & (same >= need))[0]: found.setdefault(ph + 8 * int(k), set()).add(ax)
        # an offset claimed by two axes is ambiguous: keep it only when one axis claims it
        res[ri] = sorted((p, next(iter(a))) for p, a in found.items() if len(a) == 1)
    return res
def main():
    argv = sys.argv[1:]; red = "--red" in argv; tup = "--tuples" in argv; build_dst = None; judge = None
    for i_, x_ in enumerate(argv):
        if x_ == "--build-only": build_dst = argv[i_ + 1]
        if x_ == "--judge": judge = argv[i_ + 1]
    a = [x for i_, x in enumerate(argv) if not x.startswith("--") and not (i_ > 0 and argv[i_ - 1] in ("--build-only", "--judge"))]
    if len(a) < 6: print("usage: w_rvt_move_learn.py SOURCE.rvt ELEMENT_ID DX_FT DY_FT DZ_FT OUTDIR [--red] [--tuples] [--build-only DST]"); return 2
    src0, eid, d, out = a[0], int(a[1]), [float(a[2]), float(a[3]), float(a[4])], a[5]
    if subprocess.run(["git", "-C", out if os.path.isdir(out) else os.path.dirname(out) or ".", "rev-parse", "--show-toplevel"], capture_output=True).returncode == 0: say("§RVT_ML_REFUSE OUTDIR inside a git repo"); return 3
    os.makedirs(out, exist_ok=True); work = os.path.join(out, "work"); shutil.rmtree(work, ignore_errors=True); os.makedirs(work)
    src = os.path.join(work, "src.rvt"); shutil.copyfile(src0, src); dst = os.path.join(work, "moved.rvt")
    els, sd, bad, err = L2.run_readers(src, os.path.join(out, "rd0"))
    if els is None or bad: say("§RVT_ML_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced"); return 2
    cls = {e["id"]: e["class_name"] for e in els}; tcls = cls.get(eid)
    if tcls is None: say("§RVT_ML_VERDICT REFUSED reason=unknown_element"); return 5
    mk = None
    for e in els:
        br = e["byte_range"]; st = (e.get("provenance") or {}).get("source_stream")
        if st and br["end"] > br["start"]:
            b = open(os.path.join(sd, st.replace("/", "_") + ".decomp"), "rb").read(); mk = b[br["start"] + 0x50:br["start"] + 0x58]; break
    ids = [i for i, c in cls.items() if c == tcls]; bufs = {}; bbox = {}; recs = collections.defaultdict(list); chain = {}
    for f in sorted(glob.glob(os.path.join(sd, "Partitions_*.decomp"))):
        n = os.path.basename(f); b = open(f, "rb").read(); bufs[n] = b
        for i in ids:
            for ch, p, size in MV.frames(b, i):
                if ch == 101 and b[p + 0x50:p + 0x58] == mk: bbox[i] = struct.unpack_from("<6d", b, p + 0x58); chain[i] = (n, p, size)
                elif ch == 102 and size > 200: recs[i].append((n, p, size))
    sig = lambda i: tuple(sorted(s for n_, p_, s in recs[i]))
    if eid not in bbox or not recs[eid]: say("§RVT_ML_VERDICT REFUSED reason=target_records_not_found"); return 5
    ts = sig(eid); group_ids = [i for i in ids if i in bbox and sig(i) == ts]
    say(f"§RVT_ML_GROUP class={tcls} signature={list(ts)} group_size={len(group_ids)} class_size={len(ids)}")
    if len(group_ids) < 3 and not tup: say("§RVT_ML_VERDICT REFUSED reason=layout_shared_by_fewer_than_3_elements_cannot_be_learned"); return 5
    def ordered(i): return sorted(recs[i], key=lambda r: (r[2], r[0], r[1]))
    G = [dict(id=i, bbox=bbox[i], recs=[bufs[n][p + 16:p + 16 + s] for n, p, s in ordered(i)]) for i in group_ids]; tidx = group_ids.index(eid)
    if tup:   # W-RVT-MOVE-TUPLES: element-intrinsic copies, no group needed (x, y[, z] consecutive doubles equal to the element's own box references, corners included)
        TW = load("w_rvt_move_tuples"); L = {}; claim = collections.defaultdict(set)
        for k_, (n_, p_, s_) in enumerate(ordered(eid)):
            body_ = bufs[n_][p_ + 16:p_ + 16 + s_]; items = collections.defaultdict(set)
            for off_, kk_, hz_ in TW.find_tuples(body_, bbox[eid]):
                items[off_].add(0); items[off_ + 8].add(1)
                if hz_: items[off_ + 16].add(2)
            bad_ = [o_ for o_, ax_ in items.items() if len(ax_) > 1 and len({d[a_] for a_ in ax_}) > 1]
            if bad_: say(f"§RVT_ML_VERDICT REFUSED reason=ambiguous_offset_claimed_by_two_axes_with_different_shifts n={len(bad_)}"); return 5
            L[k_] = sorted((o_, min(ax_)) for o_, ax_ in items.items())
        say(f"§RVT_ML_TUPLES mode=element_intrinsic offsets_per_record={[len(L[r_]) for r_ in sorted(L)]}")
    else:
        L = learn(G, tidx, ts)
    cnt = {ax: sum(1 for ri in L for p, a_ in L[ri] if a_ == ax) for ax in range(3)}
    say(f"§RVT_ML_LEARNED records={len(ts)} offsets_per_record={[len(L[r]) for r in sorted(L)]} copies(x,y,z)={[cnt[0], cnt[1], cnt[2]]}")
    miss = [ "xyz"[ax] for ax in range(3) if d[ax] != 0 and cnt[ax] == 0 ]
    if miss: say(f"§RVT_ML_VERDICT REFUSED reason=no_{'_'.join(miss)}_coordinate_copies_learned (position on that axis is not an absolute copy in the body: host-relative or parametric)"); return 5
    tr = ordered(eid); part = int(re.search(r"Partitions_(\d+)", tr[0][0]).group(1))
    if any(int(re.search(r"Partitions_(\d+)", n_).group(1)) != part for n_, p_, s_ in tr): say("§RVT_ML_VERDICT REFUSED reason=records_in_different_partitions"); return 5
    cn, cp, cs = chain[eid]; bb = list(struct.unpack_from("<6d", bufs[cn], cp + 0x58))
    if tup:   # §RVT-ONE-APPLY: the shipped writer writes; this script only judges
        if judge: dst = judge; say(f"§RVT_ML_SHIPPED mode=judge file={os.path.basename(judge)}")
        elif red: dst = src; say("§RVT_ML_SHIPPED mode=red (the UNEDITED source judged as if written: L4 must be False)")
        else:
            SH = load("rvt_shipped"); t_ = SH.target(src, eid, out)
            rc, res, txt = SH.apply(src, [{"kind": "move", "target": t_, "value": {"kind": "vector_ft", "dx": d[0], "dy": d[1], "dz": d[2]}, "expect": {"location_m": None}, "provenance": {"source": "w_rvt_move_learn.py --tuples"}}], dst, work)
            r_ = (res.get("ops") or [{}])[0]
            say(f"§RVT_ML_SHIPPED mode=write rc={rc} status={r_.get('status')} reason={(r_.get('reason') or '')[:160]!r} detail={json.dumps(r_.get('detail'))} output_sha256={(res.get('output_sha256') or '-')[:12]}")
            for l_ in txt.splitlines():
                if l_.startswith("§VAULT_GEOM_TRY"): say("  " + l_[:220])
            if r_.get("status") != "applied" or not os.path.exists(dst): say("§RVT_ML_VERDICT REFUSED reason=shipped_writer_refused"); return 5
    else:
        # patch
        tr = ordered(eid); part = int(re.search(r"Partitions_(\d+)", tr[0][0]).group(1))
        if any(int(re.search(r"Partitions_(\d+)", n_).group(1)) != part for n_, p_, s_ in tr): say("§RVT_ML_VERDICT REFUSED reason=records_in_different_partitions"); return 5
        new = []
        for k, (n_, p_, s_) in enumerate(tr):
            bd = bytearray(bufs[n_][p_ + 16:p_ + 16 + s_])
            if not red:
                for off, ax in L[k]: struct.pack_into("<d", bd, off, struct.unpack_from("<d", bd, off)[0] + d[ax])
            fn = os.path.join(work, f"r{k}.bin"); open(fn, "wb").write(bd); new.append((fn, s_))
        cn, cp, cs = chain[eid]; h = bytearray(bufs[cn][cp:cp + 12 + cs]); body101 = bytearray(h[12:]); bb = list(struct.unpack_from("<6d", h, 0x58))
        for k in range(6): struct.pack_into("<d", body101, 0x58 - 12 + 8 * k, bb[k] + d[k % 3])
        open(os.path.join(work, "b101.bin"), "wb").write(body101)
        # channel of each record: RvtIO's trace names the 102 FamilyInstance-like record; everything else is tried as 103 first
        env = dict(os.environ, RVTIO_NONET_LOG=os.path.join(out, "trace.strace")); tp = subprocess.run([os.path.join(here, "rvtio_nonet.sh"), "coverage", src, "--trace", str(eid), "--trace-max", "20", "--trace-bytes", "0"], capture_output=True, text=True, env=env)
        traced = {int(f_): int(b_) for a_, b_, o_, c_, t_, f_ in re.findall(r"=== Partitions/(\d+) channel (\d+) owner (\d+) class (\S+) \((\d+)\) body (\d+) bytes", tp.stdout + tp.stderr) if int(o_) == eid}
        say(f"§RVT_ML_TRACE channels_of_records(size:channel)={traced}")
        rc = 5
        for guess in (103, 102):
            edits = [{"partition": part, "channel": 101, "owner": eid, "block": 0, "bodyFile": os.path.join(work, "b101.bin")}] + [{"partition": part, "channel": traced.get(s_, guess), "owner": eid, "block": 0, "bodyFile": fn} for fn, s_ in new]
            json.dump({"edits": edits}, open(os.path.join(work, "spec.json"), "w"))
            rc, txt, net = MV.nonet([os.path.join(os.path.expanduser("~/.dotnet"), "dotnet"), os.path.join(BIN, "rvtmove.dll"), src, dst, os.path.join(work, "spec.json")], "write", out)
            say(f"§RVT_ML_WRITE untraced_records_as_channel={guess} rc={rc} network_syscalls={net} {txt.strip().splitlines()[-1][:150] if txt.strip() else ''}")
            if rc == 0 or all(s_ in traced for fn, s_ in new): break
        if rc != 0 or net != 0 or not os.path.exists(dst): say("§RVT_ML_VERDICT " + ("INCONCLUSIVE reason=network_or_tool" if net != 0 else "REFUSED reason=writer_refused")); return 5
    if build_dst: shutil.copyfile(dst, build_dst); say(f"§RVT_ML_BUILT output={os.path.basename(build_dst)} (judged by the caller)"); return 0
    ok = {}
    g = subprocess.run([sys.executable, "-I", os.path.join(here, "w_rvt_format_gate.py"), dst, os.path.join(out, "gate")], capture_output=True, text=True); gv = re.findall(r"§RVT_GATE_VERDICT (\w+)", g.stdout); ok["L3_gate"] = bool(gv and gv[-1] == "PASS"); say(f"§RVT_ML_L3 gate={gv[-1] if gv else None}")
    els2, sd2, _, _ = L2.run_readers(dst, os.path.join(out, "rd1")); B2 = {os.path.basename(f): open(f, "rb").read() for f in sorted(glob.glob(os.path.join(sd2, "Partitions_*.decomp")))}
    new_recs = []
    for n, b in B2.items():
        for ch, p, s in MV.frames(b, eid):
            if ch == 102 and s > 200: new_recs.append((n, p, s))
            if ch == 101 and b[p + 0x50:p + 0x58] == mk: nbb = struct.unpack_from("<6d", b, p + 0x58)
    ordn = sorted(new_recs, key=lambda r: (r[2], r[0], r[1])); l4 = len(ordn) == len(tr)
    for k, (n_, p_, s_) in enumerate(tr):
        if k >= len(ordn): l4 = False; break
        old = bufs[n_][p_ + 16:p_ + 16 + s_]; nw = B2[ordn[k][0]][ordn[k][1] + 16:ordn[k][1] + 16 + ordn[k][2]]
        for off, ax in L[k]:
            vo, vn = struct.unpack_from("<d", old, off)[0], struct.unpack_from("<d", nw, off)[0]
            if abs(vn - (vo + d[ax])) > 1e-9: l4 = False
    ok["L4_all_learned_offsets_moved"] = l4; say(f"§RVT_ML_L4 every learned offset of every record = old + d: {l4} (RED expects False)")
    ok["L5_header_cache"] = all(abs(nbb[k] - (bb[k] + d[k % 3])) < 1e-6 for k in range(6)); say(f"§RVT_ML_L5 header bbox = old + d: {ok['L5_header_cache']}")
    def pars(f):
        p = subprocess.run([os.path.join(RVT_BIN, "rvt-elements"), f], capture_output=True, text=True); dd = json.loads(p.stdout); return {e["id"]: json.dumps(e["parameters"], sort_keys=True) for e in (dd["elements"] if isinstance(dd, dict) else dd)}
    P0, P1 = pars(src), pars(dst); ok["L6_others_unchanged"] = all(P0[i] == P1.get(i) for i in P0 if i != eid) and set(P0) == set(P1); say(f"§RVT_ML_L6 others_with_changed_parameters={sum(1 for i in P0 if i != eid and P0[i] != P1.get(i))}")
    if tup:   # §RVT-ONE-APPLY: the second reader's own view of the element (RvtIO --inspect BBox, feet; it reads the header cache: honest limit, W-RVT-MOVE)
        def rbox(f):
            pr = subprocess.run([os.path.join(here, "rvtio_nonet.sh"), f, "--inspect", str(eid)], capture_output=True, text=True, env=dict(os.environ, RVTIO_NONET_LOG=os.path.join(out, "i.strace")))
            m_ = re.search(r"BBox: ([-\d.]+), ([-\d.]+), ([-\d.]+), ([-\d.]+), ([-\d.]+), ([-\d.]+)", pr.stdout + pr.stderr); return [float(x) for x in m_.groups()] if m_ else None
        r0, r1 = rbox(src), rbox(dst)
        ok["L7_rvtio_box_moved_by_d"] = bool(r0 and r1 and all(abs(r1[k] - r0[k] - d[k % 3]) < 1e-3 for k in range(6))); say(f"§RVT_ML_L7 rvtio_bbox_before={r0} after={r1} moved_by_d={ok['L7_rvtio_box_moved_by_d']}")
    shutil.rmtree(sd, ignore_errors=True); shutil.rmtree(sd2, ignore_errors=True)
    expect = all(ok.values()) if not red else not ok["L4_all_learned_offsets_moved"]
    say(f"§RVT_ML_{'RED' if red else 'VERDICT'} {'PASS' if expect else 'FAIL'} class={tcls} group={len(group_ids)} d_ft={d} copies(x,y,z)={[cnt[0], cnt[1], cnt[2]]} checks={json.dumps(ok)} COVERS=position_of_learned_layout NOT_COVERED=revit_acceptance revit=not_opened")
    return 0 if expect else 1
if __name__ == "__main__": sys.exit(main())
