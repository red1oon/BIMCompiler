#!/usr/bin/env python3
# Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com>
# SPDX-License-Identifier: MIT
# ⚠ DO NOT REMOVE — W-RVT-MOVE-ORIGIN. SCOPE: bim-ootb prompts/RVT_LANE.md §RVT-MOVE-ORIGIN. Read the log after every run; exit 0 is not evidence.
# ISSUE IT EXPOSES: the instrument's move (tools/rvt-vault src/geom.rs plan_move) moved only the coordinate copies equal to the element's box corners /
#   centre; a family instance's PLACEMENT (9 f64 rotation + 3 f64 origin, rvt-rs RE-87) stayed behind (window 20898: m_filler_opening_x +0 where Revit's
#   own move gave +6 ft). Judged here against REVIT'S OWN move: original_resaved.rvt vs moved_big.rvt (Revit 2026.1, select-all +6 ft X, visit 3).
# Population: every door / window (the reader gives an m_filler_opening_x) and every Column of original_resaved. Each moved ALONE by +6 ft X through
#   `rvt-vault --apply-file` (one change file, the instrument chains the ops). Per element, every float field: Revit's delta vs ours, within 1e-6 ft.
#   MATCH = all fields equal. A hosted element is moved WITHOUT its host here (Revit moved both): a mismatch on a host-derived field is reported apart.
# RED: the same population (or --red-n of it) through the OLD binary must show m_filler_opening_x mismatches, else this witness cannot fail.
# usage: python3 -I w_rvt_move_origin.py --truth DIR --vault NEW --old-vault OLD --nonet rvtio_nonet.sh --rvtmove RVTMOVE [--out DIR] [--limit N] [--red-n N]
import sys, os, json, subprocess, hashlib, argparse, collections, re, shutil
ap = argparse.ArgumentParser()
ap.add_argument("--truth", default=os.path.expanduser("~/.cache/rvt_bridge/revit_truth/visit3_public_sample"))
ap.add_argument("--vault", required=True); ap.add_argument("--old-vault"); ap.add_argument("--nonet", required=True); ap.add_argument("--rvtmove", required=True)
ap.add_argument("--rvt-bin", default=os.path.expanduser("~/.cache/rvt_bridge/src/rvt-rs/target/release"))
ap.add_argument("--out", default=os.path.expanduser("~/.cache/rvt_bridge/runs/move_origin")); ap.add_argument("--limit", type=int, default=0); ap.add_argument("--red-n", type=int, default=12)
ap.add_argument("--all", action="store_true", help="every instance, not one per group")
A = ap.parse_args()
os.makedirs(A.out, exist_ok=True)
D_FT = 6.0; TOL = 1e-6
def say(s): print(s, flush=True)
def elements(f):
    o = subprocess.run([os.path.join(A.rvt_bin, "rvt-elements"), f], capture_output=True, text=True)
    E = json.loads(o.stdout); E = E.get("elements", E) if isinstance(E, dict) else E
    return {e["id"]: e for e in E}
def floats(e): return {f["name"]: f["value"] for f in e.get("fields", []) if f.get("kind") == "float"}
src = os.path.join(A.out, "src.rvt"); shutil.copyfile(os.path.join(A.truth, "original_resaved.rvt"), src)
O, M = elements(src), elements(os.path.join(A.truth, "moved_big.rvt"))
ifc = os.path.join(A.out, "src.ifc"); subprocess.run([os.path.join(A.rvt_bin, "rvt-ifc"), src, "-o", ifc], capture_output=True)
gid = {}
for line in open(ifc, encoding="utf-8", errors="replace"):
    m = re.match(r"#\d+=IFC(DOOR|WINDOW|COLUMN)\('([^']{22})',#\d+,'(?:[^']|'')*',(?:\$|'(?:[^']|'')*'),(?:\$|'(?:[^']|'')*'),#\d+,#\d+,'(\d+)'", line)
    if m: gid[int(m.group(3))] = (m.group(2), "Ifc" + m.group(1).title())
pop = sorted(i for i, e in O.items() if i in M and i in gid and ("m_filler_opening_x" in floats(e) or e["class_name"] == "Column"))
# one element per GROUP (owner 2026-12-19: "why not just move unique items?"): instances of the same class, type, hosted-or-not and facing store their
# placement the same way, so one stands for its group; facing is in the key because the old writer's miss depended on how the instance sits, not its type
def group(e):
    f = {x["name"]: x for x in e["fields"]}
    return (e["class_name"], (f.get("m_type_id") or {}).get("id"), (e.get("typed") or {}).get("host_id") is not None,
            tuple(round(f[n]["value"], 3) for n in ("m_filler_opening_axis_x", "m_filler_opening_axis_y") if n in f))
groups = collections.OrderedDict()
for i in pop: groups.setdefault(group(O[i]), i)
say(f"§W_RVT_MOVE_ORIGIN instances={len(pop)} groups={len(groups)} mode={'all' if A.all else 'one_per_group'}")
if not A.all: pop = sorted(groups.values())
FULL = pop
if A.limit:   # a smoke run: half doors / windows, half columns
    fw, fc = [i for i in pop if "m_filler_opening_x" in floats(O[i])], [i for i in pop if O[i]["class_name"] == "Column"]
    pop = sorted(fw[:(A.limit + 1) // 2] + fc[:A.limit // 2])
say(f"§W_RVT_MOVE_ORIGIN population={len(pop)} doors_windows={sum(1 for i in pop if 'm_filler_opening_x' in floats(O[i]))} columns={sum(1 for i in pop if O[i]['class_name'] == 'Column')} with_gid={len(gid)}")
if not pop: say("§W_RVT_MOVE_ORIGIN_VERDICT INCONCLUSIVE reason=empty_population"); sys.exit(2)
sha = hashlib.sha256(open(src, "rb").read()).hexdigest()
def run(vault, ids, tag):
    delta = {"format": "bimootb.rvtdelta", "version": 2, "source": {"sha256": sha}, "made": {"app": "W-RVT-MOVE-ORIGIN"}, "frame": {"fit": "median_shift", "refs": []},
             "ops": [{"kind": "move", "target": {"element_id": i, "global_id": gid[i][0], "class": gid[i][1]}, "value": {"kind": "vector_ft", "dx": D_FT, "dy": 0.0, "dz": 0.0},
                      "expect": {}, "provenance": {"source": "W-RVT-MOVE-ORIGIN"}} for i in ids], "not_applied_here": []}
    dj, out, rj, lg = (os.path.join(A.out, f"{tag}.{x}") for x in ("delta.json", "rvt", "result.json", "vault.log"))
    json.dump(delta, open(dj, "w"))
    with open(lg, "w") as L:
        subprocess.run([vault, "--apply-file", dj, src, out, rj, "--rvtio-nonet", A.nonet, "--rvtmove", A.rvtmove], stdout=L, stderr=subprocess.STDOUT, cwd=A.out)
    res = json.load(open(rj)) if os.path.exists(rj) else {}
    st = {r["element_id"]: (r["status"], r.get("reason", "")) for r in res.get("ops", [])}
    say(f"§W_RVT_MOVE_ORIGIN run={tag} applied={sum(1 for v in st.values() if v[0] == 'applied')} refused={sum(1 for v in st.values() if v[0] != 'applied')} out={'yes' if os.path.exists(out) else 'NO'}")
    for v in collections.Counter(v[1][:60] for v in st.values() if v[0] != "applied").most_common(5): say(f"  refused_reason n={v[1]} {v[0]}")
    return (elements(out) if os.path.exists(out) else {}), st, out
def judge(W, st, ids, tag, log_each):
    match, bad_fields, host_fields, judged = 0, collections.Counter(), collections.Counter(), 0
    for i in ids:
        if st.get(i, ("",))[0] != "applied" or i not in W: continue
        judged += 1
        o, m, w = floats(O[i]), floats(M[i]), floats(W[i])
        hosted = (O[i].get("typed") or {}).get("host_id") is not None
        diff = [k for k in o if abs((m.get(k, o[k]) - o[k]) - (w.get(k, o[k]) - o[k])) > TOL]
        if not diff: match += 1
        for k in diff: (host_fields if hosted and k not in ("m_locationX", "m_locationY", "m_locationZ", "m_filler_opening_x", "m_filler_opening_y") else bad_fields)[k] += 1
        if diff and log_each: say(f"  {tag} id={i} class={O[i]['class_name']} hosted={hosted} fields_off={[(k, round(m.get(k, 0) - o[k], 4), round(w.get(k, 0) - o[k], 4)) for k in diff][:6]}")
    say(f"§W_RVT_MOVE_ORIGIN judge={tag} judged={judged} match={match} placement_field_mismatch={dict(bad_fields)} host_derived_mismatch={dict(host_fields)}")
    return judged, match, bad_fields
W, st, out = run(A.vault, pop, "new")
judged, match, bad = judge(W, st, pop, "new", True)
g = subprocess.run(["python3", "-I", os.path.join(os.path.dirname(os.path.abspath(__file__)), "w_rvt_format_gate.py"), out, os.path.join(A.out, "gate")], capture_output=True, text=True) if os.path.exists(out) else None
gv = (re.findall(r"§RVT_GATE_VERDICT \w+", g.stdout) or ["§RVT_GATE_VERDICT NONE"])[-1] if g else "§RVT_GATE_VERDICT NONE"
say(f"  {gv}")
ok_new = judged > 0 and not bad and gv.endswith("PASS")
red_ok = None
if A.old_vault:
    rid = [i for i in FULL if "m_filler_opening_x" in floats(O[i])][:A.red_n]
    Wo, so, _ = run(A.old_vault, rid, "old")
    jo, mo, bo = judge(Wo, so, rid, "old", False)
    red_ok = jo > 0 and bo.get("m_filler_opening_x", 0) > 0
    say(f"{'PASS' if red_ok else 'FAIL'} RED OLD-WRITER | the writer before the fix leaves the opening behind | judged={jo} m_filler_opening_x_mismatch={bo.get('m_filler_opening_x', 0)}")
say(f"{'PASS' if ok_new else ('INCONCLUSIVE' if not judged else 'FAIL')} M1 PLACEMENT | every moved door / window / column's placement fields change as Revit's own move changed them | judged={judged} of {len(pop)} match={match}")
v = "INCONCLUSIVE" if not judged else ("PASS" if ok_new and red_ok is not False else "FAIL")
say(f"§W_RVT_MOVE_ORIGIN_VERDICT {v} judged={judged} match={match} red={red_ok}")
sys.exit(0 if v == "PASS" else (2 if v == "INCONCLUSIVE" else 1))
