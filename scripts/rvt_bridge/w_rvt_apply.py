#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-APPLY (prompts/MODELLER_MASTER.md §RVT-ROUNDTRIP-TOUR T-G5; RVT_LANE REDEMPTION GATE G5). Read the log after every run.
# Issue it exposes: "Save back to Revit" goes through the local instrument (tools/rvt-vault POST /v1/apply). Does the file it hands back
# hold exactly the planned edit and nothing else (W-RVT-WRITE-NUM's five checks, reused), can it never double an edit, does it refuse what
# RvtIO cannot write with RvtIO's own reason, and does a cloud-flagged model come back refused with the source untouched?
# usage: w_rvt_apply.py OUTDIR   env: VAULT_NO_NONET=1 (the RED run), VAULT_BUNDLED=1 / VAULT_RVTIO=<exe> / STRACE_OUT=<file> (T-G1), VAULT_BIN (the built rvt-vault), RVT_FILE (default: the public fixture),
#        RVT_CLOUD_FILE (optional: one cloud-flagged .rvt, a private path given here only; counts / verdicts only are logged)
# Logs stay outside every repo (OUTDIR). Exit 0 only when every judged check is GREEN.
import hashlib, json, os, shutil, socket, struct, subprocess, sys, time, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
NONET = os.path.join(HERE, "rvtio_nonet.sh")
VAULT = os.path.expanduser(os.environ.get("VAULT_BIN", "~/.cache/rvt_bridge/vault-target-rt/release/rvt-vault"))
RVT = os.path.expanduser(os.environ.get("RVT_FILE", "~/.cache/rvt_bridge/public/magnetar/2024_Core_Interior.rvt"))
CLOUD = os.environ.get("RVT_CLOUD_FILE")
WINDOW, GID, NEWV = 20898, "2vrSC4nbr48vzSSOTHS460", "W-01"   # the film's edit, measured on the public file (§RVT-ROUNDTRIP-TOUR M2/M3)
DOOR = 34913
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
        code, res, b = post(port, delta(s0, [mark_op(WINDOW, GID, NEWV, "93")]), edited or b"x")
        check("B SOURCE GUARD", "the same change file applied to the edited file is refused whole (sha256 differs), nothing returned",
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
        # E. a cloud-flagged model (owner 2026-12-16: "You may use on a real rvt"): refused in plain words, source untouched
        if CLOUD and os.path.exists(CLOUD):
            cb = open(CLOUD, "rb").read(); c0 = sha(cb)
            code, res, b = post(port, delta(c0, [mark_op(1, "x" * 22, "W-01")]), cb)
            c1 = sha(open(CLOUD, "rb").read())
            r = (res.get("ops") or [{}])[0]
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
