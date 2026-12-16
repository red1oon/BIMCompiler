#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-WRITE-NUM (prompts/MODELLER_MASTER.md §RVT-WRITE-NUMERIC). Read the log after every run.
# Issue it exposes: after RvtIO writes ONE numeric wall parameter into a copy, is the copy (a) accepted by RvtIO's own check,
# (b) valid page by page by OUR independent checker, (c) changed ONLY at the planned element per RvtIO's diff, (d) holding the
# new value per RvtIO, and (e) seen with the new height by the INDEPENDENT reader (rvt-rs), every other element unchanged?
# RED mode: pass the SOURCE as EDITED: (c)(d)(e) must say WRONG, proving the witness can fail.
# Every RvtIO call goes through rvtio_nonet.sh. Counts / ids only; private paths are arguments; logs stay outside the repo.
"""usage: w_rvt_write_num.py SOURCE.rvt EDITED.rvt ELEMENT_ID PARAM_NAME DELTA_MM|=TEXT OUTDIR
   DELTA_MM: a numeric length edit (the body height must move by it); =TEXT: a text edit (the value must read TEXT, no body may move)"""
import json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
NONET = os.path.join(HERE, "rvtio_nonet.sh")
RVTRS = os.path.expanduser(os.environ.get("RVT_BIN", "~/.cache/rvt_bridge/src/rvt-rs/target/release"))
FT_MM = 304.8


def log(*a):
    print(*a, flush=True)


def rvtio(out, tag, *args):
    env = dict(os.environ, RVTIO_NONET_LOG=os.path.join(out, f"wn_{tag}.strace"))
    p = subprocess.run([NONET, *args], capture_output=True, text=True, env=env)
    txt = p.stdout + p.stderr
    nonet = re.findall(r"§RVTIO_NONET .*verdict=(\w+)", txt)
    if not nonet or nonet[-1] != "PASS":
        log(f"§RVT_WNUM_NONET step={tag} verdict={nonet[-1] if nonet else 'NONE'} → step not judged")
        return None, txt
    return p.returncode, txt


def param(out, tag, f, eid, name):
    rc, txt = rvtio(out, tag, f, "--inspect", str(eid))
    m = re.search(rf"\] {name} = (.*?) \((\w+)\)\s*$", txt or "", re.M)
    if not m:
        return None
    return float(m.group(1)) if m.group(2) == "Double" else m.group(1)


def rvtrs_walls(f):
    p = subprocess.run([os.path.join(RVTRS, "rvt-elements"), f], capture_output=True, text=True)
    els = {}
    for e in json.loads(p.stdout):
        fl = {x.get("name"): x.get("value") for x in e.get("fields", [])}
        els[e["id"]] = tuple(round(fl.get(k) or 0.0, 6) for k in
                             ("m_locationX", "m_locationY", "m_locationZ", "m_bboxWidth", "m_bboxDepth", "m_bboxHeight"))
    return els


def main(src, ed, eid, pname, dmm, out):
    eid = int(eid)
    text = dmm[1:] if dmm.startswith("=") else None
    dmm = 0.0 if text is not None else float(dmm)
    os.makedirs(out, exist_ok=True)
    ok = {}
    rc, txt = rvtio(out, "check", "save-as", ed, "--check")
    ok["a_rvtio_check"] = rc == 0 and "save-as: supported" in (txt or "")
    log(f"§RVT_WNUM_A rvtio_check rc={rc} ok={ok['a_rvtio_check']}")

    p = subprocess.run([sys.executable, os.path.join(HERE, "w_rvt_pages_verify.py"), ed], capture_output=True, text=True)
    m = re.search(r"§RVT_PAGES_VERIFY_TOTAL files=1 (\{.*\})", p.stdout)
    states = eval(m.group(1)) if m else {}
    ok["b_pages"] = bool(states) and set(states) == {"valid"}
    log(f"§RVT_WNUM_B pages {states} ok={ok['b_pages']}")

    dj = os.path.join(out, "wn_diff.json")
    rc, txt = rvtio(out, "diff", "diff", src, ed, "--json", dj)
    changed, partial_only = set(), 0
    if rc is not None and os.path.exists(dj):
        d = json.load(open(dj))      # schema rvtio-diff/1: modified[] = {element{elementId}, parameterChanges, geometryChange{changedAspects},
        for m in d.get("modified", []):  #   relationshipChanges, placementChange, unavailableAspects}
            el = (m.get("element") or {}).get("elementId")
            real = bool(m.get("parameterChanges")) or bool((m.get("geometryChange") or {}).get("changedAspects")) \
                or bool(m.get("relationshipChanges")) or bool(m.get("placementChange"))
            if real:
                changed.add(el)
            else:
                partial_only += 1   # listed only because an aspect could not be decoded on either side: not a change
        changed |= {(x.get("element") or x).get("elementId") for x in d.get("added", []) + d.get("removed", []) if isinstance(x, dict)}
        log(f"§RVT_WNUM_C_DIFF relation={d.get('relation')} modified={len(d.get('modified', []))} real={len(changed)} undecodable_only={partial_only} "
            f"added={len(d.get('added', []))} removed={len(d.get('removed', []))}")
    others = sorted(changed - {eid})
    ok["c_diff_only_planned"] = eid in changed and not others
    log(f"§RVT_WNUM_C diff changed={len(changed)} planned_in={eid in changed} others={len(others)} sample={others[:5]} ok={ok['c_diff_only_planned']}")

    v0, v1 = param(out, "p0", src, eid, pname), param(out, "p1", ed, eid, pname)
    if text is not None:
        ok["d_value"] = v1 == text and v0 != text
        log(f"§RVT_WNUM_D rvtio {pname} text before_set={v0 is not None} after_equals_want={v1 == text} ok={ok['d_value']}")
    else:
      dv = None if v0 is None or v1 is None else (v1 - v0) * FT_MM
      ok["d_value"] = dv is not None and abs(dv - dmm) < 0.01
      log(f"§RVT_WNUM_D rvtio {pname} before_mm={v0 and round(v0*FT_MM,3)} after_mm={v1 and round(v1*FT_MM,3)} delta_mm={dv and round(dv,3)} want={dmm} ok={ok['d_value']}")

    A, B = rvtrs_walls(src), rvtrs_walls(ed)
    if eid in A and eid in B:
        dh = (B[eid][5] - A[eid][5]) * FT_MM
        moved = sum(1 for k in A if k != eid and k in B and A[k] != B[k])
        lost = sum(1 for k in A if k not in B)
        ok["e_independent"] = abs(dh - dmm) <= 1.0 and moved == 0 and lost == 0
        log(f"§RVT_WNUM_E rvt-rs height_delta_mm={dh:.3f} want={dmm} other_elements_changed={moved} lost={lost} of={len(A)} ok={ok['e_independent']}")
    else:
        ok["e_independent"] = False
        log(f"§RVT_WNUM_E rvt-rs element_present src={eid in A} edited={eid in B} ok=False")

    v = "GREEN" if all(ok.values()) else "RED"
    log(f"§RVT_WNUM_VERDICT {' '.join(f'{k}={int(b)}' for k, b in ok.items())} verdict={v}")


if __name__ == "__main__":
    main(*sys.argv[1:7])
