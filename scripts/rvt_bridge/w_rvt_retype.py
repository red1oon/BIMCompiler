#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-RETYPE (bim-compiler prompts/RVT_LANE.md §RVT-FINAL-TEST, owner 2026-12-17 "exhaust every op here without Revit"). EXPERIMENTAL. Read the log after EVERY run.
# ISSUE IT EXPOSES: GEOM_RETYPE / GEOM_TYPE (change an instance's type). Unlike a position, the TYPE of an instance is read from the record BODY by both independent readers (rvt-rs ELEM_TYPE_PARAM, RvtIO TypeId), so this op has a REAL body-level read-back:
#   T1 the old type id occurs as an 8-byte id in the owner's framed records (count reported)   T2 after the write rvt-rs reads ELEM_TYPE_PARAM = the new type and RvtIO --inspect reads TypeId = the new type   T3 format gate PASS
#   T4 no other element's parameters changed   RED: write with NO patched bytes: T2 must say the type is unchanged.   Refuses: new type not used by any element of the same class (a type id that is not a type of that class would dangle), no occurrence found, network.
#   §RVT-ONE-APPLY (bim-ootb prompts/RVT_LANE.md, 2026-12-18): this script NO LONGER WRITES. The writer was ported to the instrument (bim-ootb tools/rvt-vault/src/geom.rs,
#   byte-identical output on the public sample); the write goes through rvt_shipped.apply (rvt-vault --apply-file) and this script keeps the JUDGE (T2-T4) plus
#   T5 = the shipped plan holds the records / occurrences this script's own scan found. --judge EDITED.rvt judges a file written elsewhere (/v1/apply);
#   --red judges the UNEDITED source as if written: T2 must read the old type.
# usage: w_rvt_retype.py SOURCE.rvt ELEMENT_ID NEW_TYPE_ID OUTDIR [--red] [--judge EDITED.rvt] [--build-only DST.rvt]     (counts / ids only; OUTDIR outside every repo)
import sys, os, struct, glob, json, shutil, subprocess, importlib.util, re
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
    sp = importlib.util.spec_from_file_location(n, os.path.join(here, n + ".py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
L2 = load("w_rvt_l2_header"); MV = load("w_rvt_move")
BIN = os.environ.get("RVTMOVE_BIN", MV.BIN); RVT_BIN = L2.RVT_BIN
def say(s): print(s, flush=True)
def tparam(e): return next((p["value"] for p in e.get("parameters", []) if p.get("parameter_id") == -1002050), None)
def main():
    argv = sys.argv[1:]; red = "--red" in argv; build_dst = None; judge = None
    for i_, x_ in enumerate(argv):
        if x_ == "--build-only": build_dst = argv[i_ + 1]
        if x_ == "--judge": judge = argv[i_ + 1]
    a = [x for i_, x in enumerate(argv) if not x.startswith("--") and not (i_ > 0 and argv[i_ - 1] in ("--build-only", "--judge"))]
    if len(a) < 4: print("usage: w_rvt_retype.py SOURCE.rvt ELEMENT_ID NEW_TYPE_ID OUTDIR [--red] [--build-only DST]"); return 2
    src0, eid, newt, out = a[0], int(a[1]), int(a[2]), a[3]
    if subprocess.run(["git", "-C", out if os.path.isdir(out) else os.path.dirname(out) or ".", "rev-parse", "--show-toplevel"], capture_output=True).returncode == 0: say("§RVT_RT_REFUSE OUTDIR inside a git repo"); return 3
    os.makedirs(out, exist_ok=True); work = os.path.join(out, "work"); shutil.rmtree(work, ignore_errors=True); os.makedirs(work)
    src = os.path.join(work, "src.rvt"); shutil.copyfile(src0, src); dst = os.path.join(work, "retyped.rvt")
    els, sd, bad, err = L2.run_readers(src, os.path.join(out, "rd0"))
    if els is None or bad: say("§RVT_RT_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced"); return 2
    E = {e["id"]: e for e in els}; t = E.get(eid); oldt = tparam(t) if t else None
    if oldt is None: say("§RVT_RT_VERDICT REFUSED reason=element_or_type_not_read"); return 5
    same_class_types = {tparam(e) for e in els if e["class_name"] == t["class_name"]}
    say(f"§RVT_RT_PRE class={t['class_name']} old_type={oldt} new_type={newt} types_used_by_class={sorted(x for x in same_class_types if x is not None)[:6]}")
    if newt not in same_class_types: say("§RVT_RT_VERDICT REFUSED reason=new_type_is_not_a_type_of_that_class"); return 5
    frames = []; bufs = {}
    for f in sorted(glob.glob(os.path.join(sd, "Partitions_*.decomp"))):
        n = os.path.basename(f); b = open(f, "rb").read(); bufs[n] = b
        for ch, p, s in MV.frames(b, eid):
            if ch == 102 and s > 200: frames.append((n, p, s))
    key = struct.pack("<Q", oldt); edits = []; tot = 0
    for k, (n, p, s) in enumerate(frames):
        bd = bytearray(bufs[n][p + 16:p + 16 + s]); hits = [q for q in range(0, len(bd) - 8) if bytes(bd[q:q + 8]) == key]
        if not hits: continue
        tot += len(hits)
        if not red:
            for q in hits: struct.pack_into("<Q", bd, q, newt)
        fn = os.path.join(work, f"r{k}.bin"); open(fn, "wb").write(bd); edits.append((int(re.search(r"Partitions_(\d+)", n).group(1)), s, fn))
    say(f"§RVT_RT_T1 framed_records_of_owner={len(frames)} records_holding_the_old_type_id={len(edits)} occurrences={tot}")
    if not edits: say("§RVT_RT_VERDICT REFUSED reason=old_type_id_not_found_in_the_body"); return 5
    shipped = None
    if judge: dst = judge; say(f"§RVT_RT_SHIPPED mode=judge file={os.path.basename(judge)}")
    elif red: dst = src; say("§RVT_RT_SHIPPED mode=red (the UNEDITED source judged as if written: T2 must read the old type)")
    else:   # §RVT-ONE-APPLY: the shipped writer writes
        SH = load("rvt_shipped"); t_ = SH.target(src, eid, out)
        rc, res, txt = SH.apply(src, [{"kind": "retype", "target": t_, "value": {"kind": "type_id", "type_id": newt, "name": None}, "expect": {"type_id": oldt, "name": None}, "provenance": {"source": "w_rvt_retype.py"}}], dst, work)
        shipped = (res.get("ops") or [{}])[0]
        say(f"§RVT_RT_SHIPPED mode=write rc={rc} status={shipped.get('status')} reason={(shipped.get('reason') or '')[:160]!r} detail={json.dumps(shipped.get('detail'))} output_sha256={(res.get('output_sha256') or '-')[:12]}")
        if shipped.get("status") != "applied" or not os.path.exists(dst): say("§RVT_RT_VERDICT REFUSED reason=shipped_writer_refused"); return 5
    if build_dst: shutil.copyfile(dst, build_dst); say(f"§RVT_RT_BUILT output={os.path.basename(build_dst)}"); return 0
    ok = {}
    g = subprocess.run([sys.executable, "-I", os.path.join(here, "w_rvt_format_gate.py"), dst, os.path.join(out, "gate")], capture_output=True, text=True); gv = re.findall(r"§RVT_GATE_VERDICT (\w+)", g.stdout); ok["T3_gate"] = bool(gv and gv[-1] == "PASS")
    def els_of(f): p = subprocess.run([os.path.join(RVT_BIN, "rvt-elements"), f], capture_output=True, text=True); d = json.loads(p.stdout); return {e["id"]: e for e in (d["elements"] if isinstance(d, dict) else d)}
    E1 = els_of(dst); t1 = tparam(E1[eid]) if eid in E1 else None
    r = subprocess.run([os.path.join(here, "rvtio_nonet.sh"), dst, "--inspect", str(eid)], capture_output=True, text=True, env=dict(os.environ, RVTIO_NONET_LOG=os.path.join(out, "i.strace"))); m = re.search(r"TypeId: (\d+)", r.stdout + r.stderr); rt = int(m.group(1)) if m else None
    ok["T2_rvtrs_type_is_new"] = t1 == newt; ok["T2_rvtio_type_is_new"] = rt == newt
    if shipped is not None: ok["T5_shipped_plan_matches_this_scan"] = (shipped.get("detail") or {}).get("records_holding_the_old_type_id") == len(edits) and (shipped.get("detail") or {}).get("occurrences") == tot
    ok["T4_others_unchanged"] = all(json.dumps(E[i]["parameters"], sort_keys=True) == json.dumps(E1[i]["parameters"], sort_keys=True) for i in E if i != eid and i in E1) and set(E) == set(E1)
    say(f"§RVT_RT_T2 rvt-rs type {oldt} -> {t1}, RvtIO TypeId -> {rt} (expected {newt}; RED expects {oldt})"); shutil.rmtree(sd, ignore_errors=True)
    v = (all(ok.values()) if not red else (not ok["T2_rvtrs_type_is_new"] and not ok["T2_rvtio_type_is_new"]))
    say(f"§RVT_RT_{'RED' if red else 'VERDICT'} {'PASS' if v else 'FAIL'} checks={json.dumps(ok)} EXPERIMENTAL COVERS=type_id_in_body NOT_COVERED=revit_acceptance,regenerated_geometry revit=not_opened")
    return 0 if v else 1
if __name__ == "__main__": sys.exit(main())
