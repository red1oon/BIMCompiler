#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — scope: W-RVT-BRIDGE (prompts/MODELLER_MASTER.md §RVT-BRIDGE). Read the log after every run.
# Sums the per-file witness JSONs into one go / no-go row per IFC class (anonymous totals: no file names printed).
# usage: aggregate.py LABEL run1.json [run2.json ...]
import sys, json
from collections import defaultdict

F = ("oracle", "matched", "compat", "cls", "type", "storey", "judged", "g_exact", "g_close", "area_ok", "boxlike",
     "ports_ok", "port_hosts", "open_ok", "open_hosts")


def pct(a, b):
    return f"{a}/{b} ({100 * a / b:.0f}%)" if b else "—"


def main(label, paths):
    agg = defaultdict(lambda: dict.fromkeys(F, 0))
    files = 0
    for p in paths:
        d = json.load(open(p))
        res = d.get("result") or {}
        files += 1
        for c, v in (res.get("classes") or {}).items():
            for k in F:
                agg[c][k] += v.get(k, 0) or 0
    print(f"§RVT_BRIDGE_TABLE {label} files={files} classes={len(agg)}")
    print("| class | oracle | matched by id | compatible class | type name | storey | body within 100 mm | surface area within 2 % | ports per host | verdict |")
    print("|---|---|---|---|---|---|---|---|---|---|")
    for c in sorted(agg, key=lambda c: -agg[c]["oracle"]):
        a = agg[c]
        n, j = a["matched"], a["judged"]
        ok = lambda x, t: n and x / n >= t
        if n == 0:
            v = "NO-GO (not read)"
        elif n / a["oracle"] >= .95 and ok(a["compat"], .95) and ok(a["type"], .95) and ok(a["storey"], .95):
            v = ("GO (no oracle body)" if j == 0 else
                 "GO" if ((a["g_exact"] + a["g_close"]) / j >= .9 and a["area_ok"] / j >= .9 and a["boxlike"] / j < .1)
                 else "PARTIAL (shape)")
        else:
            miss = [k for k, t in (("id", n / a["oracle"]), ("class", a["compat"] / n), ("type", a["type"] / n),
                                   ("storey", a["storey"] / n)) if t < .95]
            v = "NO-GO (" + ", ".join(miss) + ")"
        print(f"| {c} | {a['oracle']} | {pct(n, a['oracle'])} | {pct(a['compat'], n)} | {pct(a['type'], n)} | "
              f"{pct(a['storey'], n)} | {pct(a['g_exact'] + a['g_close'], j)} | {pct(a['area_ok'], j)} | "
              f"{pct(a['ports_ok'], a['port_hosts'])} | {v} |")
        print(f"§RVT_BRIDGE_ROW {label} cls={c} oracle={a['oracle']} matched={n} verdict={v}", file=sys.stderr)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2:])
