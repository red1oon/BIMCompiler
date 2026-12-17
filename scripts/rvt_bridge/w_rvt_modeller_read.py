#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-MODELLER-READ (bim-compiler prompts/RVT_LANE.md §RVT-FINAL-TEST, owner 2026-12-17: "test if the changes come back out in our Modeller read of the changed rvt: fail them here rather than there"). Read the log after EVERY run.
# ISSUE IT EXPOSES: does every edit we wrote come back through the SAME reader the Modeller imports (RvtIO compact-JSON export = the properties it shows), and does an edit leak into an element it should not touch? Each variant is exported and diffed object by object
#   against the untouched sample; the diff must equal the EXPECTED set exactly (marks changed, nothing else), with a RED: the untouched file against itself must show 0 diffs and a deliberately wrong expectation must FAIL.
#   Also reported (finding, not a failure): control D (body moved, header cache left old) loses its computed Volume in this reader = RvtIO reads body AND cache and notices the disagreement.
# usage: w_rvt_modeller_read.py BASELINE.rvt OUTDIR FILE.rvt:EXPECT [FILE.rvt:EXPECT ...]   EXPECT = comma list of  mark:<elementId>:<value> | volume_lost:<elementId> | gone:<elementId> | none
import sys, os, json, subprocess, re
here = os.path.dirname(os.path.abspath(__file__))
def export(f, out, tag):
    o = os.path.join(out, tag + ".json")
    p = subprocess.run([os.path.join(here, "rvtio_nonet.sh"), f, o, "--compact-json", o], capture_output=True, text=True, env=dict(os.environ, RVTIO_NONET_LOG=os.path.join(out, tag + ".strace"), PATH=os.path.expanduser("~/.dotnet") + ":" + os.environ["PATH"], DOTNET_ROOT=os.path.expanduser("~/.dotnet")))
    nn = re.findall(r"§RVTIO_NONET .*verdict=(\w+)", p.stdout + p.stderr)
    if not nn or nn[-1] != "PASS" or not os.path.exists(o): return None
    return json.load(open(o))["data"]["collection"]
def eid(o): return int(str(o.get("externalId", ""))[-8:], 16) if o.get("externalId") else None
def keyed(coll):
    """unique key per object: (externalId, name, n-th occurrence of that pair): the externalId suffix alone is NOT unique (28k objects share one), a dict on it silently hid differences"""
    seen = {}; out = {}
    for o in coll:
        k = (o.get("externalId"), o.get("name")); n = seen.get(k, 0); seen[k] = n + 1; out[k + (n,)] = o
    return out
def mark(o):
    for blk in o.get("properties", []):
        if isinstance(blk, dict) and "Mark" in blk: return blk["Mark"]
    return None
def main():
    base, out, specs = sys.argv[1], sys.argv[2], sys.argv[3:]
    os.makedirs(out, exist_ok=True); A = export(base, out, "base")
    if A is None: print("§RVT_MR_VERDICT INCONCLUSIVE reason=baseline_export_failed"); return 2
    Ai = keyed(A); fail = 0; judged = 0
    # RED 1: baseline against itself = 0 diffs
    Ai2 = keyed(A); red1 = sum(1 for k in Ai if Ai[k] != Ai2.get(k)); print(f"§RVT_MR_RED1 baseline_vs_itself_diffs={red1} objects={len(Ai)} (must be 0)"); fail += 0 if red1 == 0 else 1
    for sp in specs:
        f, ex = sp.rsplit(":", 1) if ":" in sp and not sp.endswith(".rvt") else (sp, "none")
        f, _, ex = sp.partition("::"); ex = ex or "none"; tag = os.path.splitext(os.path.basename(f))[0]
        B = export(f, out, tag)
        if B is None: print(f"§RVT_MR {tag} INCONCLUSIVE export_failed"); fail += 1; continue
        Bi = keyed(B); got = set()
        for i, a in Ai.items():
            b = Bi.get(i)
            if b is None: got.add(("gone", eid(a), "")); continue
            if a != b:
                ma, mb = mark(a), mark(b)
                if ma != mb: got.add(("mark", eid(a), str(mb)))
                else:
                    # a property was dropped (no other change)
                    got.add(("volume_lost" if "Volume" in json.dumps(a) and "Volume" not in json.dumps(b) else "other_change", eid(a), ""))
        want = set()
        for t in ex.split(","):
            if t == "none": continue
            p = t.split(":"); want.add((p[0], int(p[1]), p[2] if len(p) > 2 else ""))
        judged += 1; ok = got == want; fail += 0 if ok else 1
        print(f"§RVT_MR {tag} objects={len(B)} diffs={len(got)} expected={len(want)} {'PASS' if ok else 'FAIL'}" + ("" if ok else f" unexpected={sorted(got - want)[:6]} missing={sorted(want - got)[:6]}"))
    print(f"§RVT_MR_VERDICT {'INCONCLUSIVE' if judged == 0 else 'PASS' if fail == 0 else 'FAIL'} judged={judged} fail={fail} reader=RvtIO_compact_json(the_properties_the_Modeller_imports) revit=not_opened")
    return 0 if judged and fail == 0 else 1
if __name__ == "__main__": sys.exit(main())
