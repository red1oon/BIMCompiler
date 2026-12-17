#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-FINAL-BUILD (bim-compiler prompts/RVT_LANE.md §RVT-FINAL-TEST). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: owner decision 2026-12-17: ONE completely edited .rvt, checked once in Revit. This builds that file from the public sample with EVERY supported edit kind, plus two CONTROLS that let Revit's own re-save tell us which half of a
#   column's position it trusts: edits = window Mark x6 (RvtIO edit-parameters) + column plan moves: A, B, C = body AND header cache moved; D = body moved, header cache left OLD; E = header cache moved, body left OLD; F = untouched.
#   Revit's re-save is then read by rvt_final_read.py: A-C body kept => Revit loaded our body position; D cache moved => Revit rebuilt the cache from the body; E cache back to old => same; E cache stays moved => Revit keeps whatever cache it finds (body unproven).
# NOTE vectors avoid |dx| or |dy| = 1 ft: a 2 x 2 ft column's corners sit at centre +- 1 ft, so such a move would put the new centre on an old corner value and fool a value count.
# usage: rvt_final_build.py SOURCE.rvt OUTDIR     (SOURCE = the public 2024 sample; OUTDIR outside every git repo). Writes OUTDIR/final_edited.rvt + expected.json; judged by the FORMAT GATE and the read-back; counts only.
import sys, os, json, shutil, subprocess, re
here = os.path.dirname(os.path.abspath(__file__))
WINDOWS = {20898: "FIN-1", 59416: "FIN-2", 60297: "FIN-3", 61178: "FIN-4", 62059: "FIN-5", 62940: "FIN-6"}
MOVES = [(20381, 2.0, -1.5, "full", "A"), (20386, -3.25, 0.5, "full", "B"), (20392, 0.75, 4.0, "full", "C"), (20393, 1.4, 0.9, "body", "D_body_only"), (20394, -0.9, 1.6, "cache", "E_cache_only")]
def run(cmd, env=None, tag=""):
    p = subprocess.run(cmd, capture_output=True, text=True, env=dict(os.environ, **(env or {}))); return p.returncode, p.stdout + p.stderr
def main():
    if len(sys.argv) < 3: print("usage: rvt_final_build.py SOURCE.rvt OUTDIR"); return 2
    src0, out = sys.argv[1], sys.argv[2]
    if subprocess.run(["git", "-C", out if os.path.isdir(out) else os.path.dirname(out) or ".", "rev-parse", "--show-toplevel"], capture_output=True).returncode == 0: print("§RVT_BUILD_REFUSE OUTDIR inside a git repo"); return 3
    work = os.path.join(out, "work"); shutil.rmtree(work, ignore_errors=True); os.makedirs(work)
    cur = os.path.join(work, "s0.rvt"); shutil.copyfile(src0, cur)
    env = {"PATH": os.path.expanduser("~/.dotnet") + ":" + os.environ["PATH"], "DOTNET_ROOT": os.path.expanduser("~/.dotnet"), "RVTIO_NONET_LOG": os.path.join(out, "marks.strace")}
    # 1. window Marks, one atomic batch (same folder)
    edits = [{"elementId": i, "parameterId": -1001203, "value": v} for i, v in WINDOWS.items()]; json.dump(edits, open(os.path.join(work, "marks.json"), "w"))
    nxt = os.path.join(work, "s1.rvt"); rc, t = run([os.path.join(here, "rvtio_nonet.sh"), "edit-parameters", cur, nxt, os.path.join(work, "marks.json")], env)
    print(f"§RVT_BUILD_MARKS rc={rc} edits={len(edits)} {'ok' if rc == 0 and os.path.exists(nxt) else t.strip().splitlines()[-2][:200]}")
    if rc != 0 or not os.path.exists(nxt): print("§RVT_BUILD_VERDICT FAIL reason=marks_refused"); return 1
    cur = nxt; applied = {"marks": WINDOWS}; moves = {}; refused = []
    # 2. column moves, chained (each tool call writes a new file in its own work folder; the result is copied back next to the chain)
    for k, (eid, dx, dy, mode, label) in enumerate(MOVES):
        dst = os.path.join(work, f"s{k + 2}.rvt")
        rc, t = run([sys.executable, os.path.join(here, "w_rvt_move.py"), cur, str(eid), str(dx), str(dy), os.path.join(out, f"mv_{label}"), "--mode", mode, "--build-only", dst], env)
        line = [l for l in t.splitlines() if "§RVT_MOVE_BUILT" in l or "§RVT_MOVE_VERDICT" in l]
        print(f"§RVT_BUILD_MOVE {label} element#{k} mode={mode} rc={rc} {line[-1][:150] if line else t.strip()[-150:]}")
        if rc == 0 and os.path.exists(dst): cur = dst; moves[str(eid)] = {"label": label, "mode": mode, "dx_ft": dx, "dy_ft": dy}
        else: refused.append(label)
    final = os.path.join(out, "final_edited.rvt"); shutil.copyfile(cur, final)
    json.dump({"source_sha256": __import__("hashlib").sha256(open(src0, "rb").read()).hexdigest(), "marks": {str(i): v for i, v in WINDOWS.items()}, "moves": moves, "refused": refused}, open(os.path.join(out, "expected.json"), "w"), indent=1)
    g = subprocess.run([sys.executable, "-I", os.path.join(here, "w_rvt_format_gate.py"), final, os.path.join(out, "gate")], capture_output=True, text=True, env=dict(os.environ, **env)); gv = re.findall(r"§RVT_GATE_VERDICT (\w+)", g.stdout)
    print(f"§RVT_BUILD_GATE {gv[-1] if gv else None}")
    ok = bool(gv and gv[-1] == "PASS") and not refused
    print(f"§RVT_BUILD_VERDICT {'PASS' if ok else 'FAIL'} marks={len(WINDOWS)} moves_written={len(moves)} refused={refused} gate={gv[-1] if gv else None} file={os.path.basename(final)} revit=not_opened")
    return 0 if ok else 1
if __name__ == "__main__": sys.exit(main())
