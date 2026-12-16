#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-RELEASE (prompts/MODELLER_MASTER.md §RVT-ROUNDTRIP-TOUR T-G1; RVT_LANE REDEMPTION GATE G1). Read the log after every run.
# Issue it exposes: a Revit user installs ONLY what the release page gives them. Is that release what we say it is (pre-release, 3 platforms,
# every archive matching SHA256SUMS, RvtIO + its licences inside), and does the DOWNLOADED Linux program, with nothing else installed, open the
# public .rvt and save a Mark back (W-RVT-APPLY in bundled mode), opening no network connection (strace)? A local build proves nothing here.
# usage: w_rvt_release.py TAG OUTDIR   env: RED_TAMPER=1 (flip one byte of the Linux archive after download: (a) must FAIL)
# Logs stay outside the repo (OUTDIR). Exit 0 only when every judged check passes.
import hashlib, json, os, re, shutil, socket, struct, subprocess, sys, tarfile, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = "red1oon/bim-ootb"
RVT = os.path.expanduser(os.environ.get("RVT_FILE", "~/.cache/rvt_bridge/public/magnetar/2024_Core_Interior.rvt"))
fails, judged = [], 0


def log(*a):
    print(*a, flush=True)


def check(name, issue, ok, detail):
    global judged
    judged += 1
    if not ok:
        fails.append(name)
    log(f"{'PASS' if ok else 'FAIL'} {name} | {issue} | {detail}")


def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def main():
    tag, out = sys.argv[1], os.path.abspath(sys.argv[2])
    dl = os.path.join(out, "dl")
    shutil.rmtree(dl, ignore_errors=True); os.makedirs(dl)
    info = json.loads(subprocess.run(["gh", "release", "view", tag, "--repo", REPO, "--json", "isPrerelease,assets,tagName"], capture_output=True, text=True).stdout or "{}")
    names = sorted(a["name"] for a in info.get("assets", []))
    log(f"§RVT_RELEASE tag={tag} prerelease={info.get('isPrerelease')} assets={names}")
    if not names:
        log("§RVT_RELEASE_VERDICT INCONCLUSIVE reason=no_release"); return 2
    subprocess.run(["gh", "release", "download", tag, "--repo", REPO, "--dir", dl], check=True)
    lin = [n for n in names if n.endswith("linux-x64.tar.gz")]
    if os.environ.get("RED_TAMPER") == "1" and lin:
        with open(os.path.join(dl, lin[0]), "r+b") as f:
            f.seek(1000); b = f.read(1); f.seek(1000); f.write(bytes([b[0] ^ 0xFF]))
        log("§RVT_RELEASE RED: one byte of the Linux archive inverted after download")
    sums = {l.split()[1]: l.split()[0] for l in open(os.path.join(dl, "SHA256SUMS")) if l.strip()} if "SHA256SUMS" in names else {}
    plats = [p for p in ("linux-x64.tar.gz", "macos-arm64.tar.gz", "windows-x64.zip") if any(n.endswith(p) for n in names)]
    bad = [n for n in names if n != "SHA256SUMS" and sums.get(n) != sha(os.path.join(dl, n))]
    check("a RELEASE", "a PRE-release with the 3 platform archives, each matching SHA256SUMS", info.get("isPrerelease") is True and len(plats) == 3 and sums and not bad,
          f"prerelease={info.get('isPrerelease')} platforms={len(plats)} sums={len(sums)} mismatched={bad}")
    if not lin:
        log("§RVT_RELEASE_VERDICT RED (no Linux archive)"); return 1
    ex = os.path.join(out, "x"); shutil.rmtree(ex, ignore_errors=True); os.makedirs(ex)
    try:
        with tarfile.open(os.path.join(dl, lin[0])) as t:
            t.extractall(ex, filter="data")
    except Exception as e:
        check("b CONTENTS", "the Linux archive unpacks", False, f"error={e}"); log(f"§RVT_RELEASE_VERDICT RED fail={len(fails)}"); return 1
    root = os.path.join(ex, os.listdir(ex)[0])
    need = ["rvt-vault", "rvtio/RvtIO.Cli", "LICENSES/RvtIO-LICENSE.txt", "LICENSES/RvtIO-THIRD-PARTY-NOTICES.md", "LICENSES/rvt-rs-LICENSE.txt", "LICENSES/rvt-rs-NOTICE.txt", "LICENSES/bim-ootb-MIT.txt", "NOTICE.md", "README.md"]
    miss = [n for n in need if not os.path.isfile(os.path.join(root, n))]
    tp = open(os.path.join(root, "LICENSES/RvtIO-THIRD-PARTY-NOTICES.md")).read() if "LICENSES/RvtIO-THIRD-PARTY-NOTICES.md" not in miss else ""
    selfc = os.path.isfile(os.path.join(root, "rvtio/libcoreclr.so"))
    check("b CONTENTS", "the program, RvtIO self-contained (its own .NET runtime), and every licence file, OpenMcdf MPL-2.0 named",
          not miss and "OpenMcdf" in tp and "MPL-2.0" in tp and selfc, f"missing={miss} openmcdf_mpl={'OpenMcdf' in tp and 'MPL-2.0' in tp} self_contained(libcoreclr)={selfc}")
    vault = os.path.join(root, "rvt-vault")
    # (c) the downloaded program converts the public file, with NO .NET and no lane tools on the path
    env = {k: v for k, v in os.environ.items() if not k.startswith("DOTNET")}
    s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close()
    p = subprocess.Popen([vault, "--port", str(port)], stdout=open(os.path.join(out, "vault_c.log"), "w"), stderr=subprocess.STDOUT, env=env)
    try:
        time.sleep(1.0)
        body = open(RVT, "rb").read()
        req = urllib.request.Request(f"http://127.0.0.1:{port}/v1/convert", data=body, method="POST", headers={"Origin": "http://localhost:8000", "Content-Type": "application/octet-stream"})
        t0 = time.time(); txt = urllib.request.urlopen(req, timeout=600).read().decode("latin1")
        ents, win = len(re.findall(r"^#\d+=", txt, re.M)), len(re.findall(r"=IFCWINDOW\(", txt))
        check("c OPEN", "the downloaded instrument reads the public .rvt (6 windows)", ents > 0 and win == 6, f"entities={ents} IfcWindow={win} secs={time.time() - t0:.1f}")
    finally:
        p.terminate(); p.wait()
    lv = [l.strip() for l in open(os.path.join(out, "vault_c.log")) if l.startswith("§VAULT_LISTEN")]
    log("  " + (lv[0] if lv else "§VAULT_LISTEN (none)"))
    # (d)+(e) W-RVT-APPLY in bundled mode, the whole instrument under strace
    st = os.path.join(out, "apply.strace")
    r = subprocess.run([sys.executable, os.path.join(HERE, "w_rvt_apply.py"), os.path.join(out, "apply")], capture_output=True, text=True,
                       env=dict(env, VAULT_BIN=vault, VAULT_BUNDLED="1", STRACE_OUT=st))
    open(os.path.join(out, "apply.log"), "w").write(r.stdout + r.stderr)
    for l in (r.stdout + r.stderr).splitlines():
        if re.match(r"(PASS|FAIL|INCONCLUSIVE) |§RVT_APPLY_VERDICT|§RVT_WNUM_VERDICT", l):
            log("  apply: " + l[:220])
    v = [l for l in r.stdout.splitlines() if l.startswith("§RVT_APPLY_VERDICT")]
    nline = [l for l in r.stdout.splitlines() if l.startswith(("PASS N ", "FAIL N "))]
    check("d SAVE BACK", "W-RVT-APPLY on the downloaded instrument in bundled mode (two-reader proof included)", bool(v) and "verdict=GREEN" in v[-1], v[-1] if v else "no verdict")
    check("e NO-NETWORK", "traced: one INET socket (127.0.0.1 listener), connect=0, RvtIO opens none", bool(nline) and nline[0].startswith("PASS"), nline[0][:200] if nline else "no N line")
    log(f"§RVT_RELEASE_VERDICT tag={tag} judged={judged} fail={len(fails)} {' '.join(fails)} verdict={'GREEN' if judged and not fails else 'RED'}")
    return 0 if not fails else 1


if __name__ == "__main__":
    sys.exit(main())
