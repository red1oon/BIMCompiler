#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-VARIANTS (bim-compiler prompts/RVT_LANE.md §RVT-FINAL-TEST). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: the final Revit visit must be attributable. If the main file is refused, Revit's text alone cannot say WHICH edit it objected to. So each edit family is also written as its OWN file from the untouched sample,
#   every file judged by the FORMAT GATE, then opened once in Revit; the file that is refused names the family.  02 moves A-C only, 03 controls D+E only, 04 window Marks only, 05 column Marks only, 06 one wall moved in x, y (learned layout).
# usage: rvt_variants_build.py SOURCE.rvt OUTDIR   (OUTDIR outside every git repo)
import sys, os, json, shutil, subprocess, re
here = os.path.dirname(os.path.abspath(__file__))
env = dict(os.environ, PATH=os.path.expanduser("~/.dotnet") + ":" + os.environ["PATH"], DOTNET_ROOT=os.path.expanduser("~/.dotnet"))
def sh(cmd, e=None): p = subprocess.run(cmd, capture_output=True, text=True, env=dict(env, **(e or {}))); return p.returncode, p.stdout + p.stderr
def marks(cur, nxt, edits, out, tag):   # RvtIO needs source and output in ONE folder: write next to the source, then copy
    j = os.path.join(out, tag + ".json"); json.dump(edits, open(j, "w")); tmp = os.path.join(os.path.dirname(cur), tag + "_out.rvt")
    ok = sh([os.path.join(here, "rvtio_nonet.sh"), "edit-parameters", cur, tmp, j], {"RVTIO_NONET_LOG": os.path.join(out, tag + ".strace")})[0] == 0 and os.path.exists(tmp)
    if ok: shutil.copyfile(tmp, nxt)
    return ok
def move(cur, nxt, eid, dx, dy, mode, out, tag): return sh([sys.executable, os.path.join(here, "w_rvt_move.py"), cur, str(eid), str(dx), str(dy), os.path.join(out, "mv_" + tag), "--mode", mode, "--build-only", nxt])[0] == 0 and os.path.exists(nxt)
def main():
    src0, out = sys.argv[1], sys.argv[2]; work = os.path.join(out, "vwork"); shutil.rmtree(work, ignore_errors=True); os.makedirs(work); res = {}
    def start(): s = os.path.join(work, "s.rvt"); shutil.copyfile(src0, s); return s
    def step(name, fn):
        d = os.path.join(out, name + ".rvt"); ok = fn(d); res[name] = bool(ok and os.path.exists(d))
        if res[name]:
            g = subprocess.run([sys.executable, "-I", os.path.join(here, "w_rvt_format_gate.py"), d, os.path.join(out, "gate_" + name)], capture_output=True, text=True, env=env); gv = re.findall(r"§RVT_GATE_VERDICT (\w+)", g.stdout); res[name] = (gv[-1] if gv else "NONE")
        print(f"§RVT_VARIANT {name} {res[name]}", flush=True)
    W = {20898: "FIN-1", 59416: "FIN-2", 60297: "FIN-3", 61178: "FIN-4", 62059: "FIN-5", 62940: "FIN-6"}
    def f02(d):
        cur = start(); k = 0
        for eid, dx, dy in ((20381, 2.0, -1.5), (20386, -3.25, 0.5), (20392, 0.75, 4.0)):
            k += 1; nx = os.path.join(work, f"a{k}.rvt")
            if not move(cur, nx, eid, dx, dy, "full", out, f"v2_{k}"): return False
            cur = nx
        shutil.copyfile(cur, d); return True
    def f03(d):
        cur = start(); n1 = os.path.join(work, "c1.rvt")
        if not move(cur, n1, 20393, 1.4, 0.9, "body", out, "v3_1"): return False
        if not move(n1, d, 20394, -0.9, 1.6, "cache", out, "v3_2"): return False
        return True
    def f04(d): return marks(start(), d, [{"elementId": i, "parameterId": -1001203, "value": v} for i, v in W.items()], out, "v4")
    def f05(d): return marks(start(), d, [{"elementId": 20375, "parameterId": -1001203, "value": "COL-1"}, {"elementId": 20376, "parameterId": -1001203, "value": "COL-2"}], out, "v5")
    def f06(d): return sh([sys.executable, os.path.join(here, "w_rvt_move_learn.py"), start(), "20847", "-0.6", "1.3", "0.0", os.path.join(out, "mv_v6"), "--build-only", d])[0] == 0
    only = os.environ.get("VARIANTS_ONLY", "").split(",") if os.environ.get("VARIANTS_ONLY") else None
    def f08(d):   # RvtIO save-as with NO edit, source and output in one folder: isolates the container writer from the edits
        s0 = start(); tmp = os.path.join(work, "rt8.rvt"); ok = sh([os.path.join(here, "rvtio_nonet.sh"), "save-as", s0, tmp], {"RVTIO_NONET_LOG": os.path.join(out, "v8.strace")})[0] == 0 and os.path.exists(tmp)
        if ok: shutil.copyfile(tmp, d)
        return ok
    def f09(d): return sh([sys.executable, os.path.join(here, "w_rvt_move_learn.py"), start(), "20848", "-0.4", "0.9", "0.5", os.path.join(out, "mv_v9"), "--build-only", d])[0] == 0
    def f07(d): return sh([sys.executable, os.path.join(here, "w_rvt_delete.py"), start(), "20395", os.path.join(out, "del_v"), "--build-only", d])[0] == 0
    def f10(d): return sh([sys.executable, os.path.join(here, "w_rvt_retype.py"), start(), "20810", "17331", os.path.join(out, "rt_v10"), "--build-only", d])[0] == 0
    def f11(d): return sh([sys.executable, os.path.join(here, "w_rvt_flip.py"), start(), "20395", os.path.join(out, "flip_v11"), "--build-only", d])[0] == 0
    for name, fn in (("02_moves_A_B_C_only", f02), ("03_controls_D_E_only", f03), ("04_window_marks_only", f04), ("05_column_marks_only", f05), ("06_wall_move_xy", f06), ("07_delete_probe_EXPERIMENTAL", f07), ("08_roundtrip_noedit_RvtIO_only", f08), ("09_wall_move_xyz", f09), ("10_retype_door_EXPERIMENTAL", f10), ("11_flip180_column_EXPERIMENTAL", f11)):
        if only is None or name[:2] in only: step(name, fn)
    json.dump(res, open(os.path.join(out, "variants_" + ("_".join(only) if only else "all") + ".json"), "w"), indent=1); print("§RVT_VARIANTS_VERDICT", "PASS" if all(v == "PASS" for v in res.values()) else "FAIL", json.dumps(res)); return 0 if all(v == "PASS" for v in res.values()) else 1
if __name__ == "__main__": sys.exit(main())
