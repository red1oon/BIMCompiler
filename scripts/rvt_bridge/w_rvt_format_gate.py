#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-FORMAT-GATE (bim-compiler prompts/RVT_LANE.md §RVT-FORMAT-GATE). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: whether a .rvt we wrote is well-formed in FORMAT (pages, header, chain, engine check, no-edit rewrite parity, readers) without opening Revit. It does NOT judge whether Revit accepts a record BODY.
# usage: w_rvt_format_gate.py FILE.rvt [OUTDIR]      (--red: self-test, a copy with one flipped byte must FAIL)      env: RVT_BIN, DOTNET_ROOT (RvtIO)
import sys, os, subprocess, shutil, re, json, importlib.util, hashlib
here = os.path.dirname(os.path.abspath(__file__))
NONET = os.path.join(here, "rvtio_nonet.sh")
def run_py(script, *args, iso=True):   # anything importing rvt_pages needs numpy: plain python3 (RVT_LANE Environment note)
    p = subprocess.run([sys.executable] + (["-I"] if iso else []) + [os.path.join(here, script), *args], capture_output=True, text=True); return p.returncode, p.stdout + p.stderr
def verdict(txt, tag):
    m = re.findall(rf"§{tag}_VERDICT (\w+)", txt); return m[-1] if m else None
def streams(p):
    import olefile
    o = olefile.OleFileIO(p); r = {"/".join(e): o.openstream(e).read() for e in o.listdir()}; o.close(); return r
def gate(rvt, out):
    res = {}
    os.makedirs(out, exist_ok=True)
    rc, t = run_py("w_rvt_pages_verify.py", rvt, iso=False); res["G1_pages"] = verdict(t, "RVT_PAGES"); open(os.path.join(out, "g1.log"), "w").write(t)
    rc, t = run_py("w_rvt_l2_header.py", rvt, os.path.join(out, "l2")); res["G2_header"] = verdict(t, "RVT_L2"); open(os.path.join(out, "g2.log"), "w").write(t)
    rc, t = run_py("w_rvt_l2_chain.py", rvt, os.path.join(out, "l2c")); res["G3_chain"] = verdict(t, "RVT_L2CHAIN"); open(os.path.join(out, "g3.log"), "w").write(t)
    env = dict(os.environ, RVTIO_NONET_LOG=os.path.join(out, "g4.strace"))
    p = subprocess.run([NONET, "save-as", rvt, "--check"], capture_output=True, text=True, env=env); t = p.stdout + p.stderr
    nn = re.findall(r"§RVTIO_NONET .*verdict=(\w+)", t)
    res["G4_engine"] = "PASS" if (p.returncode == 0 and nn and nn[-1] == "PASS" and "save-as: supported" in t) else ("INCONCLUSIVE" if not nn or nn[-1] != "PASS" else "FAIL")
    # G5 parity: no-edit save-as in the SAME folder as a COPY of the source (the cross-folder refusal is a different rule)
    wd = os.path.join(out, "g5"); shutil.rmtree(wd, ignore_errors=True); os.makedirs(wd)
    src = os.path.join(wd, "src.rvt"); shutil.copyfile(rvt, src); dst = os.path.join(wd, "rt.rvt")
    env = dict(os.environ, RVTIO_NONET_LOG=os.path.join(out, "g5.strace"))
    p = subprocess.run([NONET, "save-as", src, dst], capture_output=True, text=True, env=env); t = p.stdout + p.stderr
    nn = re.findall(r"§RVTIO_NONET .*verdict=(\w+)", t)
    if not nn or nn[-1] != "PASS": res["G5_parity"] = "INCONCLUSIVE"
    elif p.returncode != 0 or not os.path.exists(dst): res["G5_parity"] = "FAIL"
    else:
        a, b = streams(src), streams(dst); d = [k for k in a if a[k] != b.get(k)] + [k for k in b if k not in a]
        res["G5_parity"] = "PASS" if (not d and len(a) > 0) else "FAIL"; print(f"§RVT_GATE_G5 streams={len(a)} identical={len(a) - len(d)} differ={len(d)}")
    shutil.rmtree(wd, ignore_errors=True)
    # G6 readers: the file reads, ids > 0, and the round-trip copy reads the same (checked by G5 stream equality); count only
    p = subprocess.run([os.path.join(os.environ.get("RVT_BIN", os.path.expanduser("~/.cache/rvt_bridge/src/rvt-rs/target/release")), "rvt-elements"), "--counts", rvt], capture_output=True, text=True)
    try: n = json.loads(p.stdout)["total"]
    except Exception: n = 0
    res["G6_readers"] = "PASS" if n > 0 else "INCONCLUSIVE"; print(f"§RVT_GATE_G6 elements={n}")
    return res
def overall(res):
    v = list(res.values())
    if any(x == "FAIL" for x in v): return "FAIL"
    if any(x != "PASS" for x in v): return "INCONCLUSIVE"
    return "PASS"
def main():
    a = [x for x in sys.argv[1:] if not x.startswith("--")]
    if not a: print("usage: w_rvt_format_gate.py FILE.rvt [OUTDIR] [--red]"); return 2
    rvt = a[0]; out = a[1] if len(a) > 1 else os.path.expanduser("~/.cache/rvt_bridge/runs/gate/" + os.path.basename(rvt).replace(" ", "_"))
    if subprocess.run(["git", "-C", out if os.path.isdir(out) else os.path.dirname(out) or ".", "rev-parse", "--show-toplevel"], capture_output=True).returncode == 0: print("§RVT_GATE_REFUSE OUTDIR is inside a git repo"); return 3
    if "--red" in sys.argv:
        import olefile
        cp = os.path.join(out, "red.rvt"); os.makedirs(out, exist_ok=True); shutil.copyfile(rvt, cp)
        o = olefile.OleFileIO(cp, write_mode=True); big = max((e for e in o.listdir() if e[0] == "Partitions"), key=lambda e: o.get_size("/".join(e))); nm = "/".join(big)
        data = bytearray(o.openstream(big).read()); data[len(data) // 2] ^= 0x01; o.write_stream(big, bytes(data)); o.close()
        res = gate(cp, os.path.join(out, "red")); v = overall(res)
        print(f"§RVT_GATE_RED layers={json.dumps(res)} flipped_one_byte_in_a_paged_stream verdict_must_not_be_PASS={v != 'PASS'} G1_must_be_FAIL={res['G1_pages'] == 'FAIL'}")
        return 0 if (v != "PASS" and res["G1_pages"] == "FAIL") else 1
    res = gate(rvt, out); v = overall(res)
    print(f"§RVT_GATE_VERDICT {v} layers={json.dumps(res)} sha256={hashlib.sha256(open(rvt, 'rb').read()).hexdigest()[:12]} COVERS=format NOT_COVERED=revit_acceptance_of_record_bodies revit_calibration=see modeller/rvt_write_capability.json")
    return 0 if v == "PASS" else 1
if __name__ == "__main__": sys.exit(main())
