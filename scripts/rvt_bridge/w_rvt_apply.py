#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-APPLY (prompts/MODELLER_MASTER.md §RVT-ROUNDTRIP-TOUR T-G5; RVT_LANE REDEMPTION GATE G5). Read the log after every run.
# Issue it exposes: "Save back to Revit" goes through the local instrument (tools/rvt-vault POST /v1/apply). Does the file it hands back
# hold exactly the planned edit and nothing else (W-RVT-WRITE-NUM's five checks, reused), can it never double an edit, does it refuse what
# RvtIO cannot write with RvtIO's own reason, and does a cloud-flagged model come back refused with the source untouched?
# usage: w_rvt_apply.py OUTDIR   env: VAULT_NO_NONET=1 (the RED run), VAULT_BUNDLED=1 / VAULT_RVTIO=<exe> / STRACE_OUT=<file> (T-G1), VAULT_BIN (the built rvt-vault), RVT_FILE (default: the public fixture),
#        RVT_CLOUD_FILE (optional: one cloud-flagged .rvt, a private path given here only; counts / verdicts only are logged)
# §RVT-ONE-APPLY (bim-ootb prompts/RVT_LANE.md, 2026-12-18): section G = move / retype / delete through the SAME /v1/apply, end to end on the public file:
#   G0 GOLDEN (the shipped move reproduces the POC bundle file byte for byte; RVT_GOLDEN_BASE = Revit's re-save of the sample, INCONCLUSIVE without it),
#   G1 MOVE (column) / G1b MOVE (a wall hosting nothing) / G2 RETYPE / G3 DELETE (each: applied row, then the op's own judge script reopens the handed-back file with rvt-rs AND RvtIO: format gate incl.
#   RvtIO save-as --check, the effect read back, every other element unchanged), G4 ALL KINDS in one change file (chained), REDs: G5 wrong expect,
#   G6 a type of another class, G7 a forged GlobalId, G8 deleting a hosting wall, G9 moving a hosting wall; S = the source file's SHA-256 unchanged by the whole run.
#   env VAULT_RVTMOVE (default ~/.cache/rvt_bridge/rvtmove-bin4/rvtmove) is passed to the instrument as --rvtmove.
# Logs stay outside every repo (OUTDIR). Exit 0 only when every judged check is GREEN.
import hashlib, json, os, shutil, socket, struct, subprocess, sys, time, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
NONET = os.path.join(HERE, "rvtio_nonet.sh")
VAULT = os.path.expanduser(os.environ.get("VAULT_BIN", "~/.cache/rvt_bridge/vault-target-rt/release/rvt-vault"))
RVT = os.path.expanduser(os.environ.get("RVT_FILE", "~/.cache/rvt_bridge/public/magnetar/2024_Core_Interior.rvt"))
CLOUD = os.environ.get("RVT_CLOUD_FILE")
WINDOW, GID, NEWV = 20898, "2vrSC4nbr48vzSSOTHS460", "W-01"   # the film's edit, measured on the public file (§RVT-ROUNDTRIP-TOUR M2/M3)
DOOR = 34913
COL_MOVE, COL_MOVE_GID, MOVE_M = 20381, "2vrSC4nbr48vzSSOTHS5_$", (0.6096, -0.4572, 0.0)     # (2, -1.5, 0) ft, exact in metres
DOOR_RT, DOOR_RT_GID, T_OLD, T_NEW, T_COLUMN = 20810, "2vrSC4nbr48vzSSOTHS45e", 17333, 17331, 5755   # visit 3: door 20810 '3 x 8' -> '3 x 8 2 Hour'
COL_DEL, COL_DEL_GID = 20395, "2vrSC4nbr48vzSSOTHS5_9"
WALL_MOVE, WALL_M = 20847, (-0.18288, 0.39624, 0.0)   # (-0.6, 1.3, 0) ft = visit 3's wall move; a wall that hosts nothing
HOST_WALL = 20798                                      # hosts 3 doors (rvt-rs HOST_ID_PARAM)
GOLD_BASE = os.path.expanduser(os.environ.get("RVT_GOLDEN_BASE", "~/.cache/rvt_bridge/runs/oneapply/base/original_resaved.rvt"))
GOLD_ID, GOLD_GID, GOLD_M, GOLD_SHA = 20391, "2vrSC4nbr48vzSSOTHS5_5", (1.8288, 0.4572, 0.1524), "6691c2b98cbc174bb813c0e28088237a692f9156d82a649b864c8916e57a55d3"
RVTMOVE = os.path.expanduser(os.environ.get("VAULT_RVTMOVE", "~/.cache/rvt_bridge/rvtmove-bin4/rvtmove"))
fails, judged = [], 0


def log(*a):
    print(*a, flush=True)


def check(name, issue, ok, detail):
    global judged
    judged += 1
    if not ok:
        fails.append(name)
    log(f"{'PASS' if ok else 'FAIL'} {name} | {issue} | {detail}")


def sha(b):
    return hashlib.sha256(b).hexdigest()


def delta(src_sha, ops):
    return {"format": "bimootb.rvtdelta", "version": 1, "source": {"sha256": src_sha, "reader": "rvt-rs 0.29.0 @ 4980cbe"}, "made": {"app": "W-RVT-APPLY"},
            "frame": {"fit": "median_shift", "refs": []}, "ops": ops, "not_applied_here": []}


def mark_op(eid, gid, text, expect=None):
    return {"kind": "set_param", "target": {"element_id": eid, "global_id": gid, "category": None, "class": None}, "param": {"name": "ALL_MODEL_MARK", "id": -1001203},
            "value": {"kind": "text", "text": text}, "expect": {"text": expect}, "provenance": {"source": "rvt_saved_parameter", "user_action": "witness"}}


def move_op(eid, gid, v, loc=None):
    return {"kind": "move", "target": {"element_id": eid, "global_id": gid, "category": None, "class": None}, "value": {"kind": "vector_m", "dx": v[0], "dy": v[1], "dz": v[2]},
            "expect": {"location_m": loc, "tolerance_m": 0.1, "check": "sanity"}, "provenance": {"source": "rvt_element_record", "user_action": "witness"}}


def retype_op(eid, gid, new, old):
    return {"kind": "retype", "target": {"element_id": eid, "global_id": gid, "category": None, "class": None}, "value": {"kind": "type_id", "type_id": new, "name": None},
            "expect": {"type_id": old, "name": None}, "provenance": {"source": "rvt_type", "user_action": "witness"}}


def delete_op(eid, gid):
    return {"kind": "delete", "target": {"element_id": eid, "global_id": gid, "category": None, "class": None}, "expect": {"exists": True, "location_m": None},
            "provenance": {"source": "rvt_element_record", "user_action": "witness"}}


def header_centre_m(rvt, eid, out):
    """the element's header-box centre in metres, read by THIS witness (rvt-dump + the framed-record walk of w_rvt_move.py), for a true expect.location_m"""
    import importlib.util, glob
    def load(n):
        sp = importlib.util.spec_from_file_location(n, os.path.join(HERE, n + ".py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
    L2, MV = load("w_rvt_l2_header"), load("w_rvt_move")
    els, sd, bad, err = L2.run_readers(rvt, os.path.join(out, "hc"))
    if els is None or bad:
        return None
    mk = None
    for e in els:
        br = e["byte_range"]; st = (e.get("provenance") or {}).get("source_stream")
        if st and br["end"] > br["start"]:
            b = open(os.path.join(sd, st.replace("/", "_") + ".decomp"), "rb").read(); mk = b[br["start"] + 0x50:br["start"] + 0x58]; break
    bb = None
    for f in sorted(glob.glob(os.path.join(sd, "Partitions_*.decomp"))):
        b = open(f, "rb").read()
        for ch, p_, s_ in MV.frames(b, eid):
            if ch == 101 and b[p_ + 0x50:p_ + 0x58] == mk:
                bb = struct.unpack_from("<6d", b, p_ + 0x58)
    shutil.rmtree(sd, ignore_errors=True)
    return [round((bb[i] + bb[i + 3]) / 2 * 0.3048, 6) for i in range(3)] if bb else None


def judge(script, args, out, tag):
    """run one op's own judge (w_rvt_move_learn.py --tuples / w_rvt_retype.py / w_rvt_delete.py with --judge EDITED): its last verdict line"""
    import re
    p = subprocess.run([sys.executable, os.path.join(HERE, script)] + args, capture_output=True, text=True)
    open(os.path.join(out, tag + ".log"), "w").write(p.stdout + p.stderr)
    v = [l for l in (p.stdout + p.stderr).splitlines() if re.match(r"§RVT_(ML|RT|DEL)_(VERDICT|RED)", l)]
    return v[-1] if v else "(no verdict line)"


def post(port, d, rvt_bytes, origin="http://localhost:8000"):
    j = json.dumps(d).encode()
    body = struct.pack(">I", len(j)) + j + rvt_bytes
    req = urllib.request.Request(f"http://127.0.0.1:{port}/v1/apply", data=body, method="POST", headers={"Content-Type": "application/octet-stream", "Origin": origin})
    try:
        with urllib.request.urlopen(req, timeout=900) as r:
            code, raw = r.status, r.read()
    except urllib.error.HTTPError as e:
        code, raw = e.code, e.read()
    if len(raw) < 4:
        return code, {"raw": raw[:200].decode("latin1")}, b""
    try:
        n = struct.unpack(">I", raw[:4])[0]
        return code, json.loads(raw[4:4 + n]), raw[4 + n:]
    except (ValueError, struct.error):   # a plain-text refusal (403 / 404 / 413) is not framed
        return code, {"raw": raw[:200].decode("latin1")}, b""


def main():
    out = os.path.abspath(sys.argv[1])
    os.makedirs(out, exist_ok=True)
    if not (os.path.exists(RVT) and os.path.exists(VAULT)):
        log(f"§RVT_APPLY_VERDICT INCONCLUSIVE reason=missing rvt={os.path.exists(RVT)} vault={os.path.exists(VAULT)}")
        return 2
    s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close()
    vlog = open(os.path.join(out, "vault.log"), "w")
    red = os.environ.get("VAULT_NO_NONET") == "1"   # RED run: the instrument without the RvtIO contract must hand back nothing (A1/A2 FAIL)
    # T-G1 (W-RVT-RELEASE): VAULT_BUNDLED=1 = the release layout (RvtIO in rvtio/ beside the binary, no flag); VAULT_RVTIO=<exe> = direct mode;
    # STRACE_OUT=<file> = the whole instrument tree under strace (the Linux no-network proof, judged in check N)
    bundled, direct = os.environ.get("VAULT_BUNDLED") == "1", os.environ.get("VAULT_RVTIO")
    eng = [] if (red or bundled) else (["--rvtio", direct] if direct else ["--rvtio-nonet", NONET])
    if not (red or bundled) and os.path.exists(RVTMOVE): eng += ["--rvtmove", RVTMOVE]
    st = os.environ.get("STRACE_OUT")
    pre = ["strace", "-f", "-qq", "-o", st, "-e", "trace=socket,socketpair,connect,bind"] if st else []
    p = subprocess.Popen(pre + [VAULT, "--port", str(port)] + eng, stdout=vlog, stderr=subprocess.STDOUT)
    try:
        for _ in range(50):
            try:
                urllib.request.urlopen(urllib.request.Request(f"http://127.0.0.1:{port}/v1/hello", headers={"Origin": "http://localhost:8000"}), timeout=1); break
            except Exception:
                time.sleep(0.2)
        src = open(RVT, "rb").read(); s0 = sha(src)
        log(f"§RVT_APPLY_INPUT file={os.path.basename(RVT)} sha256={s0[:12]} bytes={len(src)} port={port}")
        # A. the film's edit
        t0 = time.time()
        code, res, edited = post(port, delta(s0, [mark_op(WINDOW, GID, NEWV, "93")]), src)
        log(f"§RVT_APPLY_A code={code} secs={time.time() - t0:.1f} result={json.dumps({k: res.get(k) for k in ('nonet', 'output_sha256')})} ops={json.dumps(res.get('ops'))}")
        ok_a = code == 200 and res.get("nonet") in ("PASS", "SELF") and [o["status"] for o in res.get("ops", [])] == ["applied"] and edited and sha(edited) == res.get("output_sha256")
        check("A1 APPLIED", "the instrument writes the set_param op and hands back the bytes it names", bool(ok_a), f"code={code} bytes={len(edited)} output_sha256_matches={bool(edited) and sha(edited) == res.get('output_sha256')}")
        wdir = os.path.join(out, "wn"); os.makedirs(wdir, exist_ok=True)
        shutil.copyfile(RVT, os.path.join(wdir, "src.rvt"))
        if edited:
            open(os.path.join(wdir, "edited.rvt"), "wb").write(edited)
            wn = subprocess.run([sys.executable, os.path.join(HERE, "w_rvt_write_num.py"), os.path.join(wdir, "src.rvt"), os.path.join(wdir, "edited.rvt"), str(WINDOW), "DOOR_NUMBER", "=" + NEWV, wdir],
                                capture_output=True, text=True)
            open(os.path.join(out, "wn.log"), "w").write(wn.stdout + wn.stderr)
            v = [l for l in (wn.stdout + wn.stderr).splitlines() if l.startswith("§RVT_WNUM_VERDICT")]
            log(v[-1] if v else "§RVT_WNUM_VERDICT (none)")
            check("A2 TWO-READER PROOF", "W-RVT-WRITE-NUM on the handed-back file: RvtIO check, our pages, diff = only the window, value read back, rvt-rs nothing else moved",
                  bool(v) and "verdict=GREEN" in v[-1], v[-1] if v else "no verdict line")
        else:
            check("A2 TWO-READER PROOF", "W-RVT-WRITE-NUM on the handed-back file", False, "no bytes came back")
        # B. the same change file onto the EDITED file: never doubled
        code, res, b = post(port, delta(s0, [mark_op(WINDOW, GID, NEWV, "93"), move_op(COL_MOVE, COL_MOVE_GID, MOVE_M)]), edited or b"x")
        check("B SOURCE GUARD", "the same change file (a Mark and a move) applied to the edited file is refused whole (sha256 differs), nothing returned",
              code == 409 and not b and all(o["status"] == "refused" and o["reason"].startswith("source_mismatch") for o in res.get("ops", [])), f"code={code} bytes={len(b)} reason={(res.get('ops') or [{}])[0].get('reason', '')[:60]}")
        # C. a door RvtIO does not write: refused with RvtIO's own reason
        code, res, b = post(port, delta(s0, [mark_op(DOOR, "x" * 22, "D-01")]), src)
        r = (res.get("ops") or [{}])[0]
        check("C REFUSED WITH REASON", "an edit RvtIO cannot write comes back refused with RvtIO's words and no file", code == 200 and r.get("status") == "refused" and "error" in r.get("reason", "").lower() and not b,
              f"code={code} status={r.get('status')} reason={r.get('reason', '')[:110]!r} bytes={len(b)}")
        # D. a foreign Origin
        # (a small body: the instrument answers 403 before reading any body, so a 33 MB upload would see its socket closed mid-send)
        code, res, b = post(port, delta(s0, [mark_op(WINDOW, GID, NEWV)]), b"x" * 16, origin="https://evil.example")
        check("D ORIGIN", "a page from another origin cannot make the instrument write", code == 403 and not b, f"code={code}")
        # G. §RVT-ONE-APPLY: move / retype / delete through the same /v1/apply (skipped in the RED run: no RvtIO, nothing can be written)
        if not red:
            gdir = os.path.join(out, "g"); os.makedirs(gdir, exist_ok=True)
            def one(tag, ops, rvt_bytes=src):
                t0 = time.time(); code, res, b = post(port, delta(sha(rvt_bytes), ops), rvt_bytes)
                log(f"§RVT_APPLY_{tag} code={code} secs={time.time() - t0:.1f} nonet={res.get('nonet')} output_sha256={(res.get('output_sha256') or '-')[:12]} ops={json.dumps([{k: o.get(k) for k in ('kind', 'element_id', 'status', 'reason', 'writer', 'detail')} for o in res.get('ops', [])])[:900]}")
                return code, res, b
            if os.path.exists(GOLD_BASE):
                gb = open(GOLD_BASE, "rb").read()
                code, res, b = one("G0", [move_op(GOLD_ID, GOLD_GID, GOLD_M)], gb)
                check("G0 GOLDEN", "the shipped move reproduces the POC bundle file (written by the Python writer it replaces) byte for byte", bool(b) and sha(b) == GOLD_SHA, f"got={sha(b)[:12] if b else '-'} want={GOLD_SHA[:12]}")
            else:
                log("INCONCLUSIVE G0 GOLDEN | no RVT_GOLDEN_BASE (Revit's re-save of the public sample)")
            shm = None
            try:
                import importlib.util as _iu
                _sp = _iu.spec_from_file_location("rvt_shipped", os.path.join(HERE, "rvt_shipped.py")); shm = _iu.module_from_spec(_sp); _sp.loader.exec_module(shm)
                gmap = shm.gids(RVT, gdir)
            except Exception as e:
                gmap = None; log(f"§RVT_APPLY_GIDS error={e}")
            WALL_MOVE_GID = ((gmap or {}).get(WALL_MOVE) or [None])[0]
            loc = header_centre_m(RVT, COL_MOVE, gdir)
            log(f"§RVT_APPLY_G1_EXPECT element={COL_MOVE} header_centre_m={loc}")
            wloc = header_centre_m(RVT, WALL_MOVE, gdir); log(f"§RVT_APPLY_G1b_EXPECT element={WALL_MOVE} header_centre_m={wloc}")
            edits = {}
            for tag, ops, script, jargs in (
                    ("G1", [move_op(COL_MOVE, COL_MOVE_GID, MOVE_M, loc)], "w_rvt_move_learn.py", [str(COL_MOVE), "2", "-1.5", "0", None, "--tuples"]),
                    ("G1b", [move_op(WALL_MOVE, WALL_MOVE_GID, WALL_M, wloc)], "w_rvt_move_learn.py", [str(WALL_MOVE), "-0.6", "1.3", "0", None, "--tuples"]),
                    ("G2", [retype_op(DOOR_RT, DOOR_RT_GID, T_NEW, T_OLD)], "w_rvt_retype.py", [str(DOOR_RT), str(T_NEW), None]),
                    ("G3", [delete_op(COL_DEL, COL_DEL_GID)], "w_rvt_delete.py", [str(COL_DEL), None])):
                code, res, b = one(tag, ops)
                o = (res.get("ops") or [{}])[0]
                if b:
                    f = os.path.join(gdir, tag + ".edited.rvt"); open(f, "wb").write(b); edits[tag] = b
                    jd = os.path.join(gdir, tag + "_judge"); a_ = [RVT] + [jd if x is None else x for x in jargs] + ["--judge", f]
                    v = judge(script, a_, gdir, tag + "_judge")
                else:
                    v = "(no bytes)"
                kind = ops[0]["kind"]
                check(f"{tag} {kind.upper()}", f"/v1/apply writes the {kind} and the op's own judge reopens the file (rvt-rs + RvtIO save-as --check / --inspect): effect read back, nothing else changed",
                      code == 200 and o.get("status") == "applied" and bool(b) and sha(b) == res.get("output_sha256") and " PASS" in v, f"status={o.get('status')} reason={(o.get('reason') or '')[:80]!r} judge={v[:240]}")
            # G4: all four kinds in ONE change file, chained (set_param first, then move, retype, delete)
            code, res, b = one("G4", [delete_op(COL_DEL, COL_DEL_GID), retype_op(DOOR_RT, DOOR_RT_GID, T_NEW, T_OLD), mark_op(WINDOW, GID, NEWV, "93"), move_op(COL_MOVE, COL_MOVE_GID, MOVE_M, loc)])
            st4 = [o.get("status") for o in res.get("ops", [])]
            g4 = None
            if b:
                f4 = os.path.join(gdir, "G4.edited.rvt"); open(f4, "wb").write(b)
                def elements(fp):
                    q = subprocess.run([os.path.join(os.path.expanduser(os.environ.get("RVT_BIN", "~/.cache/rvt_bridge/src/rvt-rs/target/release")), "rvt-elements"), fp], capture_output=True, text=True)
                    dd = json.loads(q.stdout); return {e["id"]: json.dumps(e["parameters"], sort_keys=True) for e in (dd["elements"] if isinstance(dd, dict) else dd)}
                E0, E1 = elements(RVT), elements(f4)
                changed = sorted(i for i in E1 if i in E0 and E0[i] != E1[i]); gone = sorted(set(E0) - set(E1)); new = sorted(set(E1) - set(E0))
                gp = subprocess.run([sys.executable, "-I", os.path.join(HERE, "w_rvt_format_gate.py"), f4, os.path.join(gdir, "gate4")], capture_output=True, text=True)
                import re
                gv = re.findall(r"§RVT_GATE_VERDICT (\w+)", gp.stdout)
                g4 = dict(changed=changed, gone=gone, new=new, gate=gv[-1] if gv else None, elements=f"{len(E0)}->{len(E1)}")
                log(f"§RVT_APPLY_G4_READBACK {json.dumps(g4)}")
            check("G4 ALL KINDS", "one change file with a Mark, a move, a retype and a delete: 4 rows applied (chained); the reopened file passes the gate, ONLY the window and the door changed parameters, ONLY the deleted column is gone",
                  st4 == ["applied"] * 4 and bool(g4) and g4["gate"] == "PASS" and g4["changed"] == sorted([WINDOW, DOOR_RT]) and g4["gone"] == [COL_DEL] and not g4["new"], f"statuses={st4} readback={json.dumps(g4)}")
            # REDs: the guards must refuse, with the reason, and hand back nothing
            bad_loc = [v + 1.0 for v in loc] if loc else [0.0, 0.0, 0.0]
            for tag, ops, want, issue in (
                    ("G5 RED EXPECT", [move_op(COL_MOVE, COL_MOVE_GID, MOVE_M, bad_loc)], "expect_mismatch:location", "a move whose expected location is 1 m off is refused (the change file does not describe this file)"),
                    ("G6 RED CLASS", [retype_op(DOOR_RT, DOOR_RT_GID, T_COLUMN, T_OLD)], "new_type_is_not_a_type_of_that_class", "a door retyped to a COLUMN type is refused (no dangling type, no creation)"),
                    ("G7 RED GID", [delete_op(COL_DEL, "x" * 22)], "global_id_mismatch", "a delete whose GlobalId does not match the reader's IFC of this file is refused")):
                code, res, b = one(tag.split()[0], ops)
                o = (res.get("ops") or [{}])[0]
                check(tag, issue, code == 200 and o.get("status") == "refused" and (o.get("reason") or "").startswith(want) and not b, f"status={o.get('status')} reason={(o.get('reason') or '')[:90]!r} bytes={len(b)}")
            # G8: delete a wall that hosts doors (the door 20810 names its host): refused, the hosted elements would dangle
            host = HOST_WALL; hg = ((gmap or {}).get(host) or [None])[0]
            if hg:
                code, res, b = one("G8", [delete_op(host, hg)])
                o = (res.get("ops") or [{}])[0]
                check("G8 RED HOST", "deleting a wall that hosts doors is refused (they would dangle), nothing handed back", o.get("status") == "refused" and (o.get("reason") or "").startswith("hosted_by_target:") and not b,
                      f"status={o.get('status')} reason={(o.get('reason') or '')[:90]!r} bytes={len(b)}")
            else:
                log("INCONCLUSIVE G8 RED HOST | the host wall's GlobalId was not read")
            # G9: MOVE a wall that hosts doors: refused (the doors would stay behind: the writer moves one element)
            if hg:
                hloc = header_centre_m(RVT, HOST_WALL, gdir)
                code, res, b = one("G9", [move_op(HOST_WALL, hg, (0.3048, 0.0, 0.0), hloc)])
                o = (res.get("ops") or [{}])[0]
                check("G9 RED HOSTS", "moving a wall that hosts doors is refused (they would stay behind), nothing handed back", o.get("status") == "refused" and (o.get("reason") or "").startswith("hosts_others:") and not b,
                      f"status={o.get('status')} reason={(o.get('reason') or '')[:90]!r} bytes={len(b)}")
            check("S SOURCE UNCHANGED", "the source .rvt is never written by any of the runs above", sha(open(RVT, "rb").read()) == s0, f"sha256={s0[:12]}")
        # E. a cloud-flagged model (owner 2026-12-16: "You may use on a real rvt"): refused in plain words, source untouched
        if CLOUD and os.path.exists(CLOUD):
            cb = open(CLOUD, "rb").read(); c0 = sha(cb)
            code, res, b = post(port, delta(c0, [mark_op(1, "x" * 22, "W-01"), move_op(1, "x" * 22, (1.0, 0.0, 0.0))]), cb)
            c1 = sha(open(CLOUD, "rb").read())
            r = (res.get("ops") or [{}])[0]
            rg = (res.get("ops") or [{}, {}])[1] if len(res.get("ops") or []) > 1 else {}
            check("E2 CLOUD GEOMETRY", "a move into a cloud / workshared .rvt is refused before any write (decision 7), in plain words", rg.get("status") == "refused" and (rg.get("reason") or "").startswith("cloud_or_workshared") and not b,
                  f"status={rg.get('status')} reason_head={(rg.get('reason') or '')[:40]!r} (team file: name and path not logged)")
            check("E CLOUD", "a cloud-flagged .rvt: per-op 'refused: cloud-model — save a standalone local copy in Revit first', no file, source unchanged",
                  code == 200 and r.get("status") == "refused" and r.get("reason", "").startswith("cloud-model — save a standalone local copy in Revit first") and not b and c0 == c1,
                  f"code={code} status={r.get('status')} reason_head={r.get('reason', '')[:60]!r} bytes={len(b)} source_sha_unchanged={c0 == c1} (team file: name and path not logged)")
        else:
            log("INCONCLUSIVE E CLOUD | no RVT_CLOUD_FILE given")
    finally:
        if st:   # strace forwards nothing on SIGTERM: stop the traced instrument itself (found by its unique port), then strace exits
            subprocess.run(["pkill", "-f", f"rvt-vault --port {port}( |$)"])
        p.terminate(); p.wait(); vlog.close()
    for l in open(os.path.join(out, "vault.log")):
        if l.startswith("§VAULT"):
            log("  vault: " + l.rstrip())
    if st:
        import re
        tr = open(st).read().splitlines()
        inet = [l for l in tr if re.search(r"socket\(AF_INET6?,", l)]
        binds = [l for l in tr if " bind(" in l]
        conn = [l for l in tr if " connect(" in l]
        other = [l for l in tr if re.search(r"socket(pair)?\(AF_(UNIX|LOCAL|NETLINK)", l)]
        ok_n = len(inet) == 1 and conn == [] and all("127.0.0.1" in b for b in binds) and len(binds) == 1
        check("N NO-NETWORK (traced)", "the instrument + its RvtIO child: one INET socket (the 127.0.0.1 listener), no connect, no other bind",
              ok_n, f"inet_sockets={len(inet)} binds={len(binds)} bind_127={all('127.0.0.1' in b for b in binds)} connect={len(conn)} unix_or_netlink={len(other)}")
    left = [d for d in os.listdir(os.environ.get("TMPDIR", "/tmp")) if d.startswith("rvt-vault-apply-")]
    check("F CLEAN", "the instrument keeps nothing: no temp folder left", not left, f"left={len(left)}")
    v = "GREEN" if judged and not fails else ("RED" if fails else "INCONCLUSIVE")
    log(f"§RVT_APPLY_VERDICT judged={judged} fail={len(fails)} {' '.join(fails)} verdict={v}")
    return 0 if v == "GREEN" else 1


if __name__ == "__main__":
    sys.exit(main())
