#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-CREATE-REFS (bim-ootb prompts/RVT_LANE.md §RVT-CREATE-REFS). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: a cloned element (rvtclone) that our two readers accept may still be absent from lists Revit keeps for every instance.
#   The oracle is the files Revit itself saved: (census) which other records / Global/Latest id sets name an instance; (clone) the written
#   clone sits in exactly the sets its template sits in and no other record names it. Counts only: no id, name or path of a team file is printed.
# usage:
#   w_rvt_create_refs.py census LABEL FILE.rvt OUTDIR [CATEGORY]   → §CREATE_REFS / §CREATE_TRACK_VERDICT / §CREATE_TEMPLATES (+ OUTDIR/usable_<CATEGORY>.txt, private)
#   w_rvt_create_refs.py clone  LABEL SRC.rvt CLONE.rvt TEMPLATE_ID OUTDIR [--red CLONE_NO_LATEST.rvt]   → §W_RVT_CREATE_REFS_VERDICT
# env: RVTREFS_BIN (the built tools/rvt-vault/rvtrefs, AssemblyName RvtIO.RootProbe), RVT_BIN (rvt-rs release dir), DOTNET_ROOT
import sys, os, json, subprocess, re, hashlib, collections as C
here = os.path.dirname(os.path.abspath(__file__)); NONET = os.path.join(here, "rvtio_nonet.sh")
REFS = os.environ.get("RVTREFS_BIN", os.path.expanduser("~/.cache/rvt_bridge/rvtrefs-bin/RvtIO.RootProbe"))
RVT_BIN = os.environ.get("RVT_BIN", os.path.expanduser("~/.cache/rvt_bridge/src/rvt-rs/target/release"))
def nonet(args, trace, binary=None, out=None):
    env = dict(os.environ, RVTIO_NONET_LOG=trace); 
    if binary: env["RVTIO_BIN"] = binary
    else: env.pop("RVTIO_BIN", None)
    p = subprocess.run([NONET, *args], stdout=open(out, "w") if out else subprocess.PIPE, stderr=subprocess.PIPE, text=True, env=env)
    ok = re.findall(r"§RVTIO_NONET .*verdict=(\w+)", p.stderr)
    return (p.returncode == 0 and ok and ok[-1] == "PASS"), (p.stdout or "") if not out else "", p.stderr
def read_all(rvt, out):   # the three reads of one file: reference edges, Latest captures, RvtIO class names
    os.makedirs(out, exist_ok=True); j, c, n = (os.path.join(out, x) for x in ("refs.jsonl", "latest_caps.jsonl", "rvtio.json"))
    ok1, _, e1 = nonet([rvt], os.path.join(out, "refs.trace"), REFS, j)
    ok2, o2, e2 = nonet([rvt, "1000", "--latest", "--captures", c], os.path.join(out, "lat.trace"), REFS)
    ok3, _, e3 = nonet([rvt, "--compact-json", n], os.path.join(out, "cj.trace"))
    exact = "walk exact=True" in o2
    m = re.search(r"§RVTREFS done records=(\d+) body_bytes=(\d+) ref_edges=(\d+) control_edges=(\d+)", e1); t = re.search(r"targets=(\d+) control=(\d+)", e1)
    return dict(ok=bool(ok1 and ok2 and ok3 and exact), exact=exact, done=m.groups() if m else None, pop=t.groups() if t else None, j=j, c=c, n=n)
def load(r):
    name, cat, rows, refs, own = {}, {}, {}, C.defaultdict(set), C.defaultdict(list)
    for x in json.load(open(r["n"]))["data"]["collection"]:
        if "object" in x:
            i = int(x["object"]); name[i] = x["name"]
            for q in x.get("properties", []):
                if isinstance(q, dict) and "Category" in q: cat[i] = q["Category"]
    for l in open(r["j"]):
        d = json.loads(l); t = d["t"]
        if t == "row": rows[d["id"]] = d
        elif t == "rec":
            if d["block"] == 0: own[d["owner"]].append(d["ch"])
        elif t == "ref": refs[d["target"]].add(d["holder"])
    sets, cur, lastcat = [], None, None      # the id sets of Global/Latest, in walk order
    for l in open(r["c"]):
        d = json.loads(l); k = d["k"].replace("all:", "")
        if k == "ElementTrackingDataItem.m_categoryId": lastcat = d["v"]
        if k.endswith("#"): cur = dict(key=k[:-1], n=d["v"], ids=[], cat=lastcat if k.startswith("ElementTrackingDataItem.") else None); sets.append(cur)
        elif "@" in k and cur and k.split("@")[0] == cur["key"] and len(cur["ids"]) < cur["n"]: cur["ids"].append(d["v"])
    return name, cat, rows, refs, own, sets
def census(lab, rvt, out, want_cat=None):
    r = read_all(rvt, out)
    if not r["ok"]: print(f"§CREATE_REFS {lab} INCONCLUSIVE reads_ok=False latest_walk_exact={r['exact']}"); return 2
    name, cat, rows, refs, own, sets = load(r)
    inst = [i for i, n in name.items() if n == "FamilyInstance" and i in rows and i >= 1000]
    print(f"§CREATE_REFS_SCAN {lab} targets={r['pop'][0]} control_ids={r['pop'][1]} records={r['done'][0]} ref_edges={r['done'][2]} control_edges={r['done'][3]} (control = ids NOT in the table: the false-positive rate)")
    if not inst: print(f"§CREATE_REFS {lab} INCONCLUSIVE instances=0"); return 2
    alone = [i for i in inst if not refs.get(i)]; hold = C.Counter(name.get(h, "no_row" if h not in rows else "?") for i in inst for h in refs.get(i, ()))
    print(f"§CREATE_REFS {lab} family_instances={len(inst)} alone={len(alone)} named_by_another_record={len(inst)-len(alone)} holders_by_class={dict(hold.most_common(8))}")
    bycat = C.defaultdict(set)
    for i in inst: bycat[cat.get(i, "?")].add(i)
    judged = tot = miss = missown = 0
    for s in sets:
        if s["cat"] is None: continue
        ids = set(s["ids"]); fi = [i for i in ids if name.get(i) == "FamilyInstance"]
        if not fi: continue                                    # a TYPE tracking set
        maj = C.Counter(cat.get(i, "?") for i in fi).most_common(1)[0][0]; m = [i for i in bycat[maj] if i not in ids]
        judged += 1; tot += len(bycat[maj]); miss += len(m); missown += sum(1 for i in m if rows[i]["owner"] != -1)
    v = "INCONCLUSIVE" if not judged else ("PASS" if miss == missown else "FAIL")
    print(f"§CREATE_TRACK_VERDICT {lab} {v} instance_tracked_categories={judged} family_instances={tot} missing_from_their_set={miss} owned_by_another_element={missown} top_level_missing={miss-missown}")
    if want_cat:
        T = bycat.get(want_cat, set()); u = sorted(i for i in T if not refs.get(i) and sorted(own[i]) == [101, 102, 103] and rows[i]["owner"] == -1)
        open(os.path.join(out, f"usable_{want_cat}.txt"), "w").write("\n".join(map(str, u)))
        open(os.path.join(out, f"named_{want_cat}.txt"), "w").write("\n".join(map(str, sorted(i for i in T if refs.get(i) and rows[i]["owner"] == -1))))   # the RED templates of W-RVT-CREATE-INSERT
        print(f"§CREATE_TEMPLATES {lab} {want_cat} n={len(T)} alone={sum(1 for i in T if not refs.get(i))} top_level={sum(1 for i in T if rows[i]['owner']==-1)} usable(alone, top-level, one 101/102/103 set)={len(u)}" + (" INCONCLUSIVE" if not T else ""))
    return 0 if v == "PASS" else 1 if v == "FAIL" else 2
def memberships(sets, i): return sorted((k, s["key"]) for k, s in enumerate(sets) if i in s["ids"])
def judge_clone(lab, src, clone, tpl, out, tmap=None):   # tmap: new id -> its template (several templates in one file); default every new id -> tpl
    a = read_all(src, os.path.join(out, "src")); b = read_all(clone, os.path.join(out, "clone"))
    if not (a["ok"] and b["ok"]): return dict(v="INCONCLUSIVE", why=f"reads_ok src={a['ok']} clone={b['ok']}")
    n0, c0, r0, f0, o0, s0 = load(a); n1, c1, r1, f1, o1, s1 = load(b)
    new = sorted(set(r1) - set(r0)); lost = len(set(r0) - set(r1))
    if not new: return dict(v="INCONCLUSIVE", why="no new ElemTable id (nothing was cloned)")
    tof = lambda i: (tmap or {}).get(i, tpl)
    mt = memberships(s1, tpl); res = dict(new=len(new), lost=lost, template_sets=len(mt), sets_equal=0, named=0, own_ok=0, class_ok=0)
    for i in new:
        t = tof(i); res["sets_equal"] += memberships(s1, i) == memberships(s1, t)
        res["named"] += bool(f1.get(i)); res["own_ok"] += sorted(o1[i]) == sorted(o0[t]); res["class_ok"] += (n1.get(i), c1.get(i)) == (n0.get(t), c0.get(t))
    res["rvtio_elements"] = (len(n0), len(n1)); res["sets_sorted"] = all(s["ids"] == sorted(s["ids"]) for s in s1 if set(s["ids"]) & set(new))
    res["other_sets_unchanged"] = sum(1 for x, y in zip(s0, s1) if x["ids"] != [i for i in y["ids"] if i not in new])
    ok = (lost == 0 and res["sets_equal"] == len(new) and res["named"] == 0 and res["own_ok"] == len(new) and res["class_ok"] == len(new)
          and len(n1) == len(n0) + len(new) and res["sets_sorted"] and res["other_sets_unchanged"] == 0 and len(s0) == len(s1))
    res["v"] = "PASS" if ok else "FAIL"; return res
def rvt_rs_count(p):
    q = subprocess.run([os.path.join(RVT_BIN, "rvt-elements"), "--counts", p], capture_output=True, text=True)
    try: return json.loads(q.stdout)["total"]
    except Exception: return None
def clone(lab, src, cl, tpl, out, red=None):
    sha0 = hashlib.sha256(open(src, "rb").read()).hexdigest()
    res = judge_clone(lab, src, cl, tpl, os.path.join(out, "judge"))
    print(f"§W_RVT_CREATE_REFS {lab} clone " + " ".join(f"{k}={v}" for k, v in res.items() if k != "v"))
    g = subprocess.run([sys.executable, os.path.join(here, "w_rvt_format_gate.py"), cl, os.path.join(out, "gate")], capture_output=True, text=True)
    gv = re.findall(r"§RVT_GATE_VERDICT (\w+)", g.stdout + g.stderr); gate = gv[-1] if gv else "INCONCLUSIVE"
    e0, e1 = rvt_rs_count(src), rvt_rs_count(cl)
    print(f"§W_RVT_CREATE_REFS {lab} format_gate={gate} rvt_rs_elements {e0}->{e1} source_sha_unchanged={hashlib.sha256(open(src,'rb').read()).hexdigest()==sha0}")
    redv = "NOT_RUN"
    if red:
        rr = judge_clone(lab, src, red, tpl, os.path.join(out, "judge_red")); redv = "PASS" if rr["v"] == "FAIL" and rr.get("sets_equal") == 0 else "FAIL"
        print(f"§W_RVT_CREATE_REFS {lab} RED no-latest clone judged={rr['v']} sets_equal={rr.get('sets_equal')} of new={rr.get('new')} → red={redv} (the judge must reject a clone missing from its template's sets)")
    final = "INCONCLUSIVE" if res["v"] == "INCONCLUSIVE" or gate == "INCONCLUSIVE" or e0 is None or e1 is None else ("PASS" if res["v"] == "PASS" and gate == "PASS" and e1 == e0 + res["new"] and redv == "PASS" else "FAIL")
    print(f"§W_RVT_CREATE_REFS_VERDICT {lab} {final} clone={res['v']} gate={gate} readers_plus_n={e1 is not None and e0 is not None and e1==e0+res.get('new',0)} red={redv} NOT_CLAIMED=revit_opens_it(decision 11)")
    return 0 if final == "PASS" else 1
if __name__ == "__main__":
    a = sys.argv[1:]
    if a and a[0] == "census": sys.exit(census(a[1], a[2], a[3], a[4] if len(a) > 4 else None))
    if a and a[0] == "clone":
        red = a[a.index("--red") + 1] if "--red" in a else None
        sys.exit(clone(a[1], a[2], a[3], int(a[4]), a[5], red))
    print(__doc__ or "usage: see the header"); sys.exit(2)
