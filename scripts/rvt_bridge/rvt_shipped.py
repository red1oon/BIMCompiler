#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — the door from the lane's Python witnesses to the SHIPPED writer (bim-ootb prompts/RVT_LANE.md §RVT-ONE-APPLY). Read the log after EVERY run.
# ISSUE: the move / delete / retype writers used to live here in Python AND (ported) in the instrument; two writers drift. Now the instrument
#   (bim-ootb tools/rvt-vault, `rvt-vault --apply-file`, the same apply() as POST /v1/apply) is the ONLY writer; w_rvt_move_learn.py --tuples,
#   w_rvt_delete.py and w_rvt_retype.py call it through this module and keep only their judge checks (a second implementation, as the checker).
# env: VAULT_BIN (default ~/.cache/rvt_bridge/vault-target/release/rvt-vault), RVTMOVE_EXE (default ~/.cache/rvt_bridge/rvtmove-bin4/rvtmove: the
#   apphost built from bim-ootb tools/rvt-vault/rvtmove), RVT_BIN (rvt-rs tools). Every .NET child runs through rvtio_nonet.sh (its verdict is required).
import hashlib, json, os, re, subprocess
here = os.path.dirname(os.path.abspath(__file__))
VAULT = os.path.expanduser(os.environ.get("VAULT_BIN", "~/.cache/rvt_bridge/vault-target/release/rvt-vault"))
RVTMOVE = os.path.expanduser(os.environ.get("RVTMOVE_EXE", "~/.cache/rvt_bridge/rvtmove-bin4/rvtmove"))
RVT_BIN = os.environ.get("RVT_BIN", os.path.expanduser("~/.cache/rvt_bridge/src/rvt-rs/target/release"))
NONET = os.path.join(here, "rvtio_nonet.sh")


def sha(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def gids(src, out):
    """Tag (ElementId) -> [GlobalId] from the reader's own scaffold IFC of src (rvt-ifc under strace; any socket -> None)."""
    ifc, tr = os.path.join(out, "shipped_src.ifc"), os.path.join(out, "shipped_ifc.strace")
    p = subprocess.run(["strace", "-f", "-qq", "-e", "trace=network", "-o", tr, os.path.join(RVT_BIN, "rvt-ifc"), src, "-o", ifc, "--mode", "scaffold"], capture_output=True, text=True)
    net = sum(1 for l in open(tr) if re.search(r"\b(socket|connect|socketpair)\(", l)) if os.path.exists(tr) else -1
    if p.returncode != 0 or net != 0 or not os.path.exists(ifc):
        return None
    m = {}
    for l in open(ifc, encoding="utf8", errors="replace"):
        g = re.match(r"#\d+=\s*IFC[A-Z0-9]+\('([0-9A-Za-z_$]{22})',(.*)\);\s*$", l)
        if not g:
            continue
        a, d, q, cur = [], 0, False, ""
        for c in g.group(2):
            if q:
                cur += c; q = c != "'"; continue
            if c == "'": q = True; cur += c
            elif c == "(": d += 1; cur += c
            elif c == ")": d -= 1; cur += c
            elif c == "," and d == 0: a.append(cur); cur = ""
            else: cur += c
        a.append(cur)
        if len(a) >= 7 and re.fullmatch(r"'\d+'", a[6]):
            m.setdefault(int(a[6][1:-1]), []).append(g.group(1))
    os.remove(ifc)
    return m


def apply(src, ops, dst, work):
    """Write ops (change-file v2 op dicts, targets carry element_id + global_id) into dst with the shipped writer. -> (exit code, result json, log text)"""
    d = {"format": "bimootb.rvtdelta", "version": 2, "source": {"sha256": sha(src), "reader": "rvt-rs 0.29.0 @ 4980cbe"}, "made": {"app": "lane witness (rvt_shipped.py)"},
         "frame": {"fit": "median_shift", "refs": []}, "ops": ops, "not_applied_here": []}
    dj, rj = os.path.join(work, "shipped_delta.json"), os.path.join(work, "shipped_result.json")
    json.dump(d, open(dj, "w"))
    env = dict(os.environ, DOTNET_ROOT=os.environ.get("DOTNET_ROOT", os.path.expanduser("~/.dotnet")))
    p = subprocess.run([VAULT, "--apply-file", dj, src, dst, rj, "--rvtio-nonet", NONET, "--rvtmove", RVTMOVE], capture_output=True, text=True, env=env)
    res = json.load(open(rj)) if os.path.exists(rj) else {}
    return p.returncode, res, p.stdout + p.stderr


def target(src, eid, out):
    """{element_id, global_id} for an op, the GlobalId read from src's own IFC (the instrument cross-checks it)."""
    m = gids(src, out)
    g = (m or {}).get(eid) or [None]
    return {"element_id": eid, "global_id": g[0]}
