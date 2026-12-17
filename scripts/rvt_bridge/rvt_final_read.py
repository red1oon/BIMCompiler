#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-FINAL-READ (bim-compiler prompts/RVT_LANE.md §RVT-FINAL-TEST). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: what does Revit's own re-save of OUR final file say about each edit? Per column: the header-cache centre and how many body doubles equal the OLD / NEW position (layout independent: the 2026 re-save may lay the body out differently);
#   per window: the Mark read by rvt-rs. Verdict words per edit: ACCEPTED (value / position kept), REVERTED (old value back), REBUILT_CACHE (cache follows the body, not our header), KEPT_CACHE (cache kept as found), ABSENT (record not found: INCONCLUSIVE, never a pass).
# usage: rvt_final_read.py FILE.rvt ORIGINAL.rvt expected.json OUTDIR      (FILE = our final file, or Revit's re-save of it; counts only; OUTDIR outside every repo)
import sys, os, json, struct, glob, subprocess, importlib.util, shutil
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
    sp = importlib.util.spec_from_file_location(n, os.path.join(here, n + ".py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
L2 = load("w_rvt_l2_header")
TOL = 1e-9
def read(path, out, ids):
    els, sd, bad, err = L2.run_readers(path, out)
    if els is None or bad: return None
    mk = None; C = {}; B = {i: [] for i in ids}
    for e in els:
        br = e["byte_range"]; st = (e.get("provenance") or {}).get("source_stream")
        if st and br["end"] > br["start"]:
            b = open(os.path.join(sd, st.replace("/", "_") + ".decomp"), "rb").read(); mk = b[br["start"] + 0x50:br["start"] + 0x58]; break
    marks = {e["id"]: next((p["value"] for p in e.get("parameters", []) if p.get("parameter_id") == -1001203), None) for e in els if e["class_name"] == "Window"}
    for f in sorted(glob.glob(os.path.join(sd, "Partitions_*.decomp"))):
        b = open(f, "rb").read()
        for i in ids:
            key = struct.pack("<Q", i); p = b.find(key)
            while p >= 0:
                if p + 16 <= len(b):
                    ex, sz = struct.unpack_from("<II", b, p + 8)
                    if 200 < sz < 8000 and p + 16 + sz + 4 <= len(b) and struct.unpack_from("<I", b, p + 16 + sz)[0] == sz: B[i].append(b[p + 16:p + 16 + sz])
                    s1 = struct.unpack_from("<I", b, p + 8)[0]
                    if 0x70 < s1 < 3000 and mk and b[p + 0x50:p + 0x58] == mk and p + 12 + s1 + 4 <= len(b) and struct.unpack_from("<I", b, p + 12 + s1)[0] == s1:
                        bb = struct.unpack_from("<6d", b, p + 0x58); C[i] = ((bb[0] + bb[3]) / 2, (bb[1] + bb[4]) / 2)
                p = b.find(key, p + 1)
    shutil.rmtree(sd, ignore_errors=True); return C, B, marks
def count(bodies, v):
    return sum(sum(1 for q in range(0, len(bd) - 8) if abs(struct.unpack_from("<d", bd, q)[0] - v) < TOL) for bd in bodies)   # every framed record of the owner
def main():
    if len(sys.argv) < 5: print("usage: rvt_final_read.py FILE.rvt ORIGINAL.rvt expected.json OUTDIR"); return 2
    f, orig, ex, out = sys.argv[1:5]; E = json.load(open(ex)); ids = [int(i) for i in E["moves"]]
    if subprocess.run(["git", "-C", out if os.path.isdir(out) else os.path.dirname(out) or ".", "rev-parse", "--show-toplevel"], capture_output=True).returncode == 0: print("§RVT_FREAD_REFUSE OUTDIR inside a git repo"); return 3
    o = read(orig, os.path.join(out, "orig"), ids); n = read(f, os.path.join(out, "file"), ids)
    if o is None or n is None: print("§RVT_FREAD_VERDICT INCONCLUSIVE reason=reader_failed"); return 2
    (Co, Bo, Mo), (Cn, Bn, Mn) = o, n; res = {}; bad = 0
    for i in ids:
        m = E["moves"][str(i)]; ox, oy = Co.get(i, (None, None)); nx, ny = Cn.get(i, (None, None))
        if ox is None or nx is None or not Bn[i]: res[i] = "ABSENT"; bad += 1; print(f"§RVT_FREAD {m['label']} ABSENT (cache or body record not found)"); continue
        tx, ty = ox + m["dx_ft"], oy + m["dy_ft"]
        cache = "NEW" if abs(nx - tx) < 1e-6 and abs(ny - ty) < 1e-6 else "OLD" if abs(nx - ox) < 1e-6 and abs(ny - oy) < 1e-6 else "OTHER"
        bo_x, bn_x = count(Bn[i], ox), count(Bn[i], tx); body = "NEW" if bn_x > 0 and bo_x == 0 else "OLD" if bo_x > 0 and bn_x == 0 else "MIXED" if bo_x and bn_x else "NONE"
        if m["mode"] == "full": v = "ACCEPTED" if cache == "NEW" and body == "NEW" else "REVERTED" if cache == "OLD" and body == "OLD" else "PARTIAL"
        elif m["mode"] == "body": v = "REBUILT_CACHE" if body == "NEW" and cache == "NEW" else "KEPT_CACHE" if body == "NEW" and cache == "OLD" else "BODY_" + body + "_CACHE_" + cache
        else: v = "REBUILT_CACHE" if body == "OLD" and cache == "OLD" else "KEPT_CACHE" if body == "OLD" and cache == "NEW" else "BODY_" + body + "_CACHE_" + cache
        res[i] = v; print(f"§RVT_FREAD {m['label']} mode={m['mode']} header_cache={cache} body_copies={body} (old={bo_x} new={bn_x}) => {v}")
    mk_ok = sum(1 for i, v in E["marks"].items() if Mn.get(int(i)) == v); print(f"§RVT_FREAD marks kept={mk_ok}/{len(E['marks'])}")
    print(f"§RVT_FREAD_VERDICT {'INCONCLUSIVE' if bad else 'MEASURED'} edits={len(res)} results={json.dumps(sorted(set(res.values())))} marks_kept={mk_ok}/{len(E['marks'])} file={os.path.basename(f)}")
    return 2 if bad else 0
if __name__ == "__main__": sys.exit(main())
