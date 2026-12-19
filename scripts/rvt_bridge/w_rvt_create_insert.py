#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-CREATE-INSERT (bim-ootb prompts/RVT_LANE.md §RVT-CREATE-INSERT). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: whether ONE Save back (rvt-vault --apply-file, the SAME apply() the page calls) writes N new elements at asked points:
#   every `insert` op applied, both readers + N, each new element displaced from its template by exactly the planned vector (reader 1: rvt-rs
#   location fields, 1e-6 ft; reader 2: RvtIO's scene transform, 1e-3 m), in plan within TOL of the asked point, nothing else changed, and the
#   output passes W-RVT-CREATE-REFS (the clone sits where Revit's own files keep an instance). RED: a hosted / named template and a target on
#   another storey must be refused by name. Counts only: no id, name or path of a team file is printed.
# usage: w_rvt_create_insert.py LABEL SRC.rvt USABLE.txt NAMED.txt OUTDIR --vault V --nonet rvtio_nonet.sh --rvtclone C [--templates 2] [--per 3]
#        w_rvt_create_insert.py LABEL SRC.rvt - - OUTDIR --delta PAGE_DELTA.json --vault V --rvtclone C     (the walk's own change file, end to end)
import sys, os, json, subprocess, re, hashlib, argparse, importlib.util, time
here = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser(); ap.add_argument("lab"); ap.add_argument("src"); ap.add_argument("usable"); ap.add_argument("named"); ap.add_argument("out")
ap.add_argument("--vault", required=True); ap.add_argument("--nonet", default=os.path.join(here, "rvtio_nonet.sh")); ap.add_argument("--rvtclone", required=True)
ap.add_argument("--rvtmove", default=os.path.expanduser("~/.cache/rvt_bridge/rvtmove-bin4/rvtmove"))
ap.add_argument("--rvt-bin", default=os.environ.get("RVT_BIN", os.path.expanduser("~/.cache/rvt_bridge/src/rvt-rs/target/release")))
ap.add_argument("--delta", help="a change file the PAGE's chain built (bim-ootb modeller/tools/rvt_walk_delta.js): its insert ops are applied and judged as they are; USABLE / NAMED are then unused ('-')")
ap.add_argument("--templates", type=int, default=2); ap.add_argument("--per", type=int, default=3); A = ap.parse_args()
spec = importlib.util.spec_from_file_location("refs", os.path.join(here, "w_rvt_create_refs.py")); refs = importlib.util.module_from_spec(spec); spec.loader.exec_module(refs)
def say(s): print(s, flush=True)
os.makedirs(A.out, exist_ok=True); lab = A.lab; FT = 0.3048; TOL_M = 1e-3   # plan distance between the asked vector (from the template) and the written displacement
def elements(f):
    o = subprocess.run([os.path.join(A.rvt_bin, "rvt-elements"), f], capture_output=True, text=True); E = json.loads(o.stdout); E = E.get("elements", E) if isinstance(E, dict) else E
    return {e["id"]: e for e in E}
def loc(e): f = {x["name"]: x.get("value") for x in e["fields"]}; return [f.get("m_locationX"), f.get("m_locationY"), f.get("m_locationZ")]
def gids(f, out):
    subprocess.run([os.path.join(A.rvt_bin, "rvt-ifc"), f, "-o", out], capture_output=True); g = {}
    for line in open(out, encoding="utf-8", errors="replace"):
        m = re.match(r"#\d+=IFC(\w+)\('([^']{22})',#\d+,'(?:[^']|'')*',(?:\$|'(?:[^']|'')*'),(?:\$|'(?:[^']|'')*'),#\d+,#\d+,'(\d+)'", line)
        if m: g[int(m.group(3))] = (m.group(2), "Ifc" + m.group(1).title())
    return g
ids = lambda p: [int(x) for x in open(p).read().split()]
usable, named = ([], []) if A.delta else (ids(A.usable), ids(A.named))
O = elements(A.src); G = {} if A.delta else gids(A.src, os.path.join(A.out, "src.ifc"))
if not A.delta:
    T = [i for i in usable if i in O and i in G and None not in loc(O[i])][:A.templates]
    RN = [i for i in named if i in O and i in G and None not in loc(O[i])][:1]
    say(f"§W_RVT_CREATE_INSERT {lab} usable_templates={len(usable)} readable_with_gid={len(T)} named_templates_for_red={len(RN)} per_template={A.per}")
    if not T: say(f"§W_RVT_CREATE_INSERT_VERDICT {lab} INCONCLUSIVE reason=no_usable_template_readable"); sys.exit(2)
    OFF = [(1.0, 0.5), (-0.8, 1.2), (2.0, -1.5), (0.4, -2.2), (-1.7, -0.6)]
    RULES = ("template_named_by_others", "template_records", "template_owned", "template_in_latest_outside_a_set")   # R1 / R2: a template the rules exclude
    def cand(t, v): return {"element_id": t, "global_id": G[t][0], "class": G[t][1], "dx": v[0], "dy": v[1], "dz": v[2]}
    def op(cs, why): return {"kind": "insert", "target": {k: cs[0][k] for k in ("element_id", "global_id", "class")}, "candidates": cs, "value": {"kind": "vector_m", "dx": cs[0]["dx"], "dy": cs[0]["dy"], "dz": cs[0]["dz"]}, "expect": {}, "provenance": {"source": "W-RVT-CREATE-INSERT", "case": why}}
    ops, want = [], []   # want: (expected status / reason prefixes, the template that must be used, the vector in metres)
    for t in T:
        for k in range(A.per): v = [OFF[k % 5][0], OFF[k % 5][1], 0.0]; ops.append(op([cand(t, v)], "place")); want.append(("applied", t, v))
    if RN:   # the page's first proposal is a template the rules exclude: the instrument must fall through to the next
        ops.append(op([cand(RN[0], [9.0, 9.0, 0.0]), cand(T[0], [-2.5, 2.5, 0.0])], "fallthrough")); want.append(("applied", T[0], [-2.5, 2.5, 0.0]))
    ops.append(op([cand(T[0], [1.0, 0.0, 4.0])], "red_other_storey")); want.append((("insert_other_storey",), T[0], None))
    for t in RN: ops.append(op([cand(t, [1.0, 0.0, 0.0])], "red_excluded_template")); want.append((RULES, t, None))
else:
    DL = json.load(open(A.delta)); ops = [o for o in DL["ops"] if o["kind"] == "insert"]; want = [("any", None, None)] * len(ops); T = []; RN = []
    say(f"§W_RVT_CREATE_INSERT {lab} page_change_file insert_ops={len(ops)} candidates={sum(len(o.get('candidates', [])) for o in ops)} listed_not_applied={len(DL.get('not_applied_here', []))}")
    if not ops: say(f"§W_RVT_CREATE_INSERT_VERDICT {lab} INCONCLUSIVE reason=the_change_file_has_no_insert_op"); sys.exit(2)
sha = hashlib.sha256(open(A.src, "rb").read()).hexdigest()
delta = dict(DL, ops=ops) if A.delta else {"format": "bimootb.rvtdelta", "version": 2, "source": {"sha256": sha}, "made": {"app": "W-RVT-CREATE-INSERT"}, "frame": {"fit": "median_shift", "refs": []}, "ops": ops, "not_applied_here": []}
dj, out, rj, lg = (os.path.join(A.out, x) for x in ("delta.json", "out.rvt", "result.json", "vault.log"))
json.dump(delta, open(dj, "w")); [os.remove(p) for p in (out, rj) if os.path.exists(p)]
t0 = time.time()
with open(lg, "w") as L: subprocess.run([A.vault, "--apply-file", dj, A.src, out, rj, "--rvtio-nonet", A.nonet, "--rvtmove", A.rvtmove, "--rvtclone", A.rvtclone], stdout=L, stderr=subprocess.STDOUT, cwd=A.out)
secs = time.time() - t0; vl = open(lg).read()
for l in vl.splitlines():
    if l.startswith("§VAULT_INSERT ") or l.startswith("§VAULT_INSERT_CHECK") or l.startswith("§VAULT_APPLY "): say("  " + re.sub(r"\d{6,}", "N", l))
res = json.load(open(rj)).get("ops", []) if os.path.exists(rj) else []
n_place = sum(1 for w in want if w[0] == "applied"); st_ok = red_ok = 0; reds = sum(1 for w in want if w[0] != "applied")
why = {}
if A.delta:   # every op answered: applied (with a template that is one of ITS candidates), or refused with a reason; the vector judged = that candidate's
    want = []
    for r, o in zip(res, ops):
        if r.get("status") == "applied":
            c = [c for c in o["candidates"] if c["element_id"] == r["detail"].get("template")]
            want.append(("applied", c[0]["element_id"], [c[0]["dx"], c[0]["dy"], 0.0]) if c else ("applied", None, None))
        else: want.append(("refused", None, None)); k = str(r.get("reason", ""))[:40].split(":")[0].split(" (")[0]; why[k] = why.get(k, 0) + 1
    n_place = sum(1 for r in res if r.get("status") == "applied"); reds = 0
for r, w in zip(res, want):
    if w[0] == "applied": st_ok += r.get("status") == "applied" and w[1] is not None
    elif w[0] == "refused": pass
    else: red_ok += r.get("status") == "refused" and str(r.get("reason", "")).startswith(w[0])
fell = sum(1 for r in res if r.get("status") == "applied" and r.get("candidates_tried", 1) > 1)
if A.delta: say(f"§W_RVT_CREATE_INSERT {lab} H1 page ops: applied={n_place} refused={len(res)-n_place} refused_by_reason={why} unanswered={len(ops)-len(res)} unexplained_refusals={sum(1 for r in res if r.get('status') != 'applied' and not r.get('reason'))}")
say(f"§W_RVT_CREATE_INSERT {lab} H1 ops={len(ops)} result_rows={len(res)} place_applied={st_ok}/{n_place} fell_through_to_a_later_candidate={fell} red_refused_by_name={red_ok}/{reds} secs={secs:.1f}")
if st_ok == 0 or not os.path.exists(out): say(f"§W_RVT_CREATE_INSERT_VERDICT {lab} {'FAIL' if res else 'INCONCLUSIVE'} reason=nothing_written"); sys.exit(1)
# H2 reader 1: location fields
N = elements(out); new = sorted(set(N) - set(O)); tmap = {}; d_ok = near = cls_ok = 0; worst = 0.0
for r, w in zip(res, want):
    if r.get("status") != "applied": continue
    nid, t, d = r["detail"]["new_element_id"], w[1], r["detail"]["d_ft"]; tmap[nid] = t
    if nid not in N or r["detail"].get("template") != t: continue
    a, b = loc(O[t]), loc(N[nid]); d_ok += all(abs((b[k] - a[k]) - d[k]) <= 1e-6 for k in range(3)); cls_ok += N[nid]["class_name"] == O[t]["class_name"]
    dist = (((b[0] - a[0]) * FT - w[2][0]) ** 2 + ((b[1] - a[1]) * FT - w[2][1]) ** 2) ** 0.5; worst = max(worst, dist); near += dist <= TOL_M and abs(b[2] - a[2]) <= 1e-6
others = sum(1 for i in O if i in N and {f["name"]: f.get("value") for f in O[i]["fields"] if f["name"] != "m_source_offset"} != {f["name"]: f.get("value") for f in N[i]["fields"] if f["name"] != "m_source_offset"})
say(f"§W_RVT_CREATE_INSERT {lab} H2 rvt-rs elements {len(O)}->{len(N)} new={len(new)} class_ok={cls_ok}/{st_ok} moved_by_planned_vector={d_ok}/{st_ok} at_asked_vector(plan <= {TOL_M} m, z = template)={near}/{st_ok} worst_plan_m={worst:.3f} others_changed={others} lost={len(set(O)-set(N))}")
# H3 reader 2: RvtIO's scene transform of each clone vs its template
sc = os.path.join(A.out, "out.scene.json"); env = dict(os.environ, RVTIO_NONET_LOG=os.path.join(A.out, "scene.trace")); env.pop("RVTIO_BIN", None)
subprocess.run([A.nonet, out, "--scene", sc], capture_output=True, text=True, env=env); t_ok = 0; t_seen = 0
try:
    S = json.load(open(sc)); tr = {}
    for x in S["Instances"]: tr.setdefault(x["ElementId"], x["Transform"])
    for r, w in zip(res, want):
        if r.get("status") != "applied": continue
        nid, t, d = r["detail"]["new_element_id"], w[1], r["detail"]["d_ft"]
        if nid in tr and t in tr: t_seen += 1; t_ok += all(abs((tr[nid][9 + k] - tr[t][9 + k]) - d[k] * FT) <= 1e-3 for k in range(3)) and tr[nid][:9] == tr[t][:9]
except Exception as e: say(f"§W_RVT_CREATE_INSERT {lab} H3 scene_unreadable {type(e).__name__}")
say(f"§W_RVT_CREATE_INSERT {lab} H3 RvtIO scene: clones_with_a_transform={t_seen}/{st_ok} displaced_by_planned_vector_same_rotation={t_ok}/{t_seen}")
# H4 the refs judge (sets, no other record names it, RvtIO + N, format gate)
j = refs.judge_clone(lab, A.src, out, (T[0] if T else next(iter(tmap.values()))), os.path.join(A.out, "judge"), tmap)
say(f"§W_RVT_CREATE_INSERT {lab} H4 refs " + " ".join(f"{k}={v}" for k, v in j.items()))
g = subprocess.run([sys.executable, os.path.join(here, "w_rvt_format_gate.py"), out, os.path.join(A.out, "gate")], capture_output=True, text=True)
gv = re.findall(r"§RVT_GATE_VERDICT (\w+)", g.stdout + g.stderr); gate = gv[-1] if gv else "INCONCLUSIVE"
src_same = hashlib.sha256(open(A.src, "rb").read()).hexdigest() == sha
h1 = st_ok == n_place and red_ok == reds and len(res) == len(ops) and (fell >= 1 or not RN) and all(r.get('status') == 'applied' or r.get('reason') for r in res); h2 = len(new) == st_ok and d_ok == st_ok and near == st_ok and cls_ok == st_ok and others == 0 and len(N) == len(O) + st_ok
h3 = "INCONCLUSIVE" if t_seen == 0 else ("PASS" if t_ok == t_seen == st_ok else "FAIL")
final = "PASS" if h1 and h2 and h3 == "PASS" and j["v"] == "PASS" and gate == "PASS" and src_same and (reds >= 2 or A.delta) else ("INCONCLUSIVE" if (h3 == "INCONCLUSIVE" or j["v"] == "INCONCLUSIVE" or gate == "INCONCLUSIVE" or (reds < 2 and not A.delta)) and h1 and h2 else "FAIL")
say(f"§W_RVT_CREATE_INSERT_VERDICT {lab} {final} H1_ops={'PASS' if h1 else 'FAIL'} H2_reader1={'PASS' if h2 else 'FAIL'} H3_reader2={h3} H4_refs={j['v']} gate={gate} reds={"see the synthetic run" if A.delta else f"{red_ok}/{reds}"} source_sha_unchanged={src_same} inserted={st_ok} secs={secs:.1f} NOT_CLAIMED=revit_opens_it(decision 11)")
sys.exit(0 if final == "PASS" else 1)
