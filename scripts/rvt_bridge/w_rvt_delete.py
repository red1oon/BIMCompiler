#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-DELETE-PROBE (bim-compiler prompts/RVT_LANE.md §RVT-FINAL-TEST, owner 2026-12-17 "create your other sandbox ops now"). EXPERIMENTAL: Revit's verdict is the only judge. Read the log after EVERY run.
# ISSUE IT EXPOSES: is a DELETE just the removal of the element's row from Global/ElemTable? (A deleted element in a Revit file leaves "discovered" records with no ElemTable row: 578 such non-family records in the public sample.) RvtIO's public API can replace
#   a paged stream (RvtPagedStreamEdit), so the row can be dropped without a fork. Unknown, not provable here: whether Revit also expects the increment table / Global/Latest counts to change. This writes the PROBE file only; it is opened in Revit as its OWN
#   variant so a refusal cannot spoil the main file.
#   D0  identity: rewriting Global/ElemTable with the UNCHANGED payload gives a file whose every stream equals the source (else the payload we hand RvtIO is not what it expects: INCONCLUSIVE)
#   D1  layout: [u16 class][u32 count][count x 40-byte rows (u64 id at row offset 20, strictly increasing)][tail]: else REFUSE     D2 format gate PASS on the probe file
#   D3  rvt-rs reads the probe: the id is gone, count - 1, every other element's parameters unchanged (+ D6: RvtIO reads its ElemTable one row shorter)     D4 refuse to delete an element another element names as its host / owner (hosted elements would dangle)
#   §RVT-ONE-APPLY (bim-ootb prompts/RVT_LANE.md, 2026-12-18): this script NO LONGER WRITES the delete. The writer was ported to the instrument (bim-ootb
#   tools/rvt-vault/src/geom.rs, byte-identical output on the public sample); the write goes through rvt_shipped.apply (rvt-vault --apply-file). Kept here: D0 (the
#   identity rewrite: a test of the payload round trip, not a delete), D1 / D4 as the expectation, the judge D2 / D3, and D5 = the shipped plan removed the row this
#   script's own layout read names. --judge EDITED.rvt judges a file written elsewhere (/v1/apply); --red judges the UNEDITED source: D3 must say the element is still there.
# usage: w_rvt_delete.py SOURCE.rvt ELEMENT_ID OUTDIR [--red] [--judge EDITED.rvt] [--build-only DST.rvt]     (counts / ids only; OUTDIR outside every repo; the Revit-side result is NOT judged here)
import sys, os, struct, glob, json, shutil, subprocess, importlib.util, re
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
    sp = importlib.util.spec_from_file_location(n, os.path.join(here, n + ".py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
L2 = load("w_rvt_l2_header"); MV = load("w_rvt_move")
BIN = os.environ.get("RVTMOVE_BIN", MV.BIN)
def say(s): print(s, flush=True)
def streams(p):
    import olefile
    o = olefile.OleFileIO(p); r = {"/".join(e): o.openstream(e).read() for e in o.listdir()}; o.close(); return r
def write(src, dst, payload_file, work, out, tag):
    json.dump({"edits": [], "streams": [{"path": "Global/ElemTable", "payloadFile": payload_file}]}, open(os.path.join(work, tag + ".json"), "w"))
    return MV.nonet([os.path.join(os.path.expanduser("~/.dotnet"), "dotnet"), os.path.join(BIN, "rvtmove.dll"), src, dst, os.path.join(work, tag + ".json")], tag, out)
def main():
    argv = sys.argv[1:]; build_dst = None; judge = None; red = "--red" in argv
    for i_, x_ in enumerate(argv):
        if x_ == "--build-only": build_dst = argv[i_ + 1]
        if x_ == "--judge": judge = argv[i_ + 1]
    a = [x for i_, x in enumerate(argv) if not x.startswith("--") and not (i_ > 0 and argv[i_ - 1] in ("--build-only", "--judge"))]
    if len(a) < 3: print("usage: w_rvt_delete.py SOURCE.rvt ELEMENT_ID OUTDIR [--build-only DST]"); return 2
    src0, eid, out = a[0], int(a[1]), a[2]
    if subprocess.run(["git", "-C", out if os.path.isdir(out) else os.path.dirname(out) or ".", "rev-parse", "--show-toplevel"], capture_output=True).returncode == 0: say("§RVT_DEL_REFUSE OUTDIR inside a git repo"); return 3
    os.makedirs(out, exist_ok=True); work = os.path.join(out, "work"); shutil.rmtree(work, ignore_errors=True); os.makedirs(work)
    src = os.path.join(work, "src.rvt"); shutil.copyfile(src0, src)
    els, sd, bad, err = L2.run_readers(src, os.path.join(out, "rd0"))
    if els is None or bad: say("§RVT_DEL_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced"); return 2
    d = open(os.path.join(sd, "Global_ElemTable.decomp"), "rb").read()
    cls, cnt = struct.unpack_from("<HI", d, 0); RL = 40; tail = len(d) - 6 - cnt * RL
    ids = [struct.unpack_from("<Q", d, 6 + k * RL + 20)[0] for k in range(cnt)] if tail >= 0 else []
    if tail < 0 or any(ids[i] >= ids[i + 1] for i in range(len(ids) - 1)): say("§RVT_DEL_VERDICT REFUSED reason=ElemTable_layout_not_the_measured_one"); return 5
    if eid not in ids: say("§RVT_DEL_VERDICT REFUSED reason=element_not_in_ElemTable"); return 5
    say(f"§RVT_DEL_D1 ElemTable class={cls} rows={cnt} row_bytes={RL} tail_bytes={tail} target_row={ids.index(eid)}")
    # D4: no other element names the target as host / owner (the reader exposes HOST_ID_PARAM and owner in parameters)
    deps = [e["id"] for e in els if e["id"] != eid and any(p.get("parameter_id") == -1002108 and p.get("value") == eid for p in e.get("parameters", []))]
    say(f"§RVT_DEL_D4 elements_hosted_by_target={len(deps)}")
    if deps: say("§RVT_DEL_VERDICT REFUSED reason=other_elements_are_hosted_by_the_target (they would dangle; delete them first or choose a leaf element)"); return 5
    # D0 identity
    ident = os.path.join(work, "ident.bin"); open(ident, "wb").write(d); i_dst = os.path.join(work, "ident.rvt")
    rc, txt, net = write(src, i_dst, ident, work, out, "ident")
    if rc != 0 or net != 0: say(f"§RVT_DEL_VERDICT INCONCLUSIVE reason=identity_write_failed rc={rc} net={net} {txt.strip()[-160:]}"); return 2
    import zlib; sys.path.insert(0, here); import rvt_pages as RP
    A, B = streams(src), streams(i_dst); diff = [k for k in A if k != "Global/ElemTable" and A[k] != B.get(k)]
    infl = lambda raw: zlib.decompress(RP.strip(raw)[8:], 31)      # a rewritten stream is re-deflated: bytes differ, the INFLATED payload must not
    same_payload = infl(B["Global/ElemTable"]) == d
    say(f"§RVT_DEL_D0 identity rewrite of Global/ElemTable: other_streams_differing={len(diff)} inflated_payload_equal={same_payload}")
    if diff or not same_payload: say("§RVT_DEL_VERDICT INCONCLUSIVE reason=payload_is_not_what_the_writer_round_trips"); return 2
    dst = os.path.join(work, "deleted.rvt"); shipped = None
    if judge: dst = judge; say(f"§RVT_DEL_SHIPPED mode=judge file={os.path.basename(judge)}")
    elif red: dst = src; say("§RVT_DEL_SHIPPED mode=red (the UNEDITED source judged as if written: D3 must say the element is still there)")
    else:   # §RVT-ONE-APPLY: the shipped writer writes
        SH = load("rvt_shipped"); t_ = SH.target(src, eid, out)
        rc, res, txt = SH.apply(src, [{"kind": "delete", "target": t_, "expect": {"exists": True, "location_m": None}, "provenance": {"source": "w_rvt_delete.py"}}], dst, work)
        shipped = (res.get("ops") or [{}])[0]
        say(f"§RVT_DEL_SHIPPED mode=write rc={rc} status={shipped.get('status')} reason={(shipped.get('reason') or '')[:160]!r} detail={json.dumps(shipped.get('detail'))} output_sha256={(res.get('output_sha256') or '-')[:12]}")
        if shipped.get("status") != "applied" or not os.path.exists(dst): say("§RVT_DEL_VERDICT REFUSED reason=shipped_writer_refused"); return 5
    if build_dst: shutil.copyfile(dst, build_dst); say(f"§RVT_DEL_BUILT output={os.path.basename(build_dst)} (judged by the caller; EXPERIMENTAL)"); return 0
    g = subprocess.run([sys.executable, "-I", os.path.join(here, "w_rvt_format_gate.py"), dst, os.path.join(out, "gate")], capture_output=True, text=True); gv = re.findall(r"§RVT_GATE_VERDICT (\w+)", g.stdout); say(f"§RVT_DEL_D2 gate={gv[-1] if gv else None}")
    def els_of(f):
        p = subprocess.run([os.path.join(L2.RVT_BIN, "rvt-elements"), f], capture_output=True, text=True); dd = json.loads(p.stdout); return {e["id"]: json.dumps(e["parameters"], sort_keys=True) for e in (dd["elements"] if isinstance(dd, dict) else dd)}
    E0, E1 = els_of(src), els_of(dst); ok3 = eid in E0 and eid not in E1 and len(E1) == len(E0) - 1 and all(E0[i] == E1[i] for i in E1)
    say(f"§RVT_DEL_D3 element_gone={eid not in E1} count {len(E0)} -> {len(E1)} others_unchanged={all(E0[i] == E1[i] for i in E1)}")
    shutil.rmtree(sd, ignore_errors=True)
    def rvtio_rows(f):   # the second reader: RvtIO's own ElemTable count ("ElemTable: N elements")
        pr = subprocess.run([os.path.join(here, "rvtio_nonet.sh"), f, "--inspect", str(eid)], capture_output=True, text=True, env=dict(os.environ, RVTIO_NONET_LOG=os.path.join(out, "i.strace")))
        m_ = re.search(r"ElemTable: (\d+) elements", pr.stdout + pr.stderr); nn = re.findall(r"§RVTIO_NONET .*verdict=(\w+)", pr.stdout + pr.stderr)
        return int(m_.group(1)) if m_ and nn and nn[-1] == "PASS" else None
    n0, n1 = rvtio_rows(src), rvtio_rows(dst); ok6 = n0 is not None and n1 == n0 - 1
    say(f"§RVT_DEL_D6 RvtIO ElemTable {n0} -> {n1} (one row fewer: {ok6})")
    ok3 = ok3 and ok6
    ok5 = shipped is None or ((shipped.get("detail") or {}).get("row") == ids.index(eid) and (shipped.get("detail") or {}).get("elemtable_rows") == cnt)
    if shipped is not None: say(f"§RVT_DEL_D5 shipped plan removed row {(shipped.get('detail') or {}).get('row')} of {(shipped.get('detail') or {}).get('elemtable_rows')}; this script's read: row {ids.index(eid)} of {cnt} -> {ok5}")
    v = bool(gv and gv[-1] == "PASS" and ok3 and ok5) if not red else (eid in E1 and not ok3)
    say(f"§RVT_DEL_{'RED' if red else 'VERDICT'} {('PASS_AS_PROBE' if not red else 'PASS') if v else 'FAIL'} gate={gv[-1] if gv else None} d3={ok3} EXPERIMENTAL COVERS=element_row_removed NOT_COVERED=revit_acceptance,increment_table_counts revit=not_opened")
    return 0 if v else 1
if __name__ == "__main__": sys.exit(main())
