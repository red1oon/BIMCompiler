#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — scope: W-RVT-BRIDGE (prompts/MODELLER_MASTER.md §RVT-BRIDGE).
# Compares a clean-room reader's IFC of a .rvt against Revit's own IFC export of the same model.
# Prints §RVT_BRIDGE_* lines; read the log after every run — exit code alone is not evidence.
# Private inputs: paths are arguments only; never commit a log or an output of a private set.
"""
usage:
  w_rvt_bridge.py ORACLE.ifc READER.ifc [--json out.json]   compare
  w_rvt_bridge.py --selfcheck ORACLE.ifc                      prove it can say WRONG / VACUOUS
"""
import sys, json, math, statistics, multiprocessing
from collections import Counter, defaultdict

import ifcopenshell
import ifcopenshell.geom
import ifcopenshell.util.element as ue

EXACT_M, CLOSE_M = 0.010, 0.100
AREA_TOL = 0.02   # surface area within 2 %
SPATIAL = ("IfcSpatialElement", "IfcSpatialStructureElement")


def log(*a):
    print(*a, flush=True)


def _unit_scale(f):
    try:
        import ifcopenshell.util.unit as uu
        return uu.calculate_unit_scale(f)
    except Exception:
        return 1.0


def _body_kind(e):
    rep = getattr(e, "Representation", None)
    if not rep:
        return "none"
    for r in rep.Representations or ():
        if (r.RepresentationIdentifier or "") != "Body":
            continue
        for it in r.Items or ():
            while it.is_a("IfcMappedItem"):
                src = it.MappingSource.MappedRepresentation
                it = src.Items[0] if src.Items else None
                if it is None:
                    return "none"
            if it.is_a("IfcBooleanResult"):
                it = it.FirstOperand
            if it.is_a("IfcSweptAreaSolid"):
                return "extrusion"
            if it.is_a("IfcManifoldSolidBrep") or it.is_a("IfcFacetedBrep"):
                return "brep"
            if it.is_a("IfcTessellatedFaceSet"):
                return "tessellated"
            return it.is_a()
    return "none"


def _area(v, fc):
    """Mesh surface area (m²) — a shape check that a correctly sized box cannot pass."""
    a = 0.0
    for i in range(0, len(fc), 3):
        p, q, r = fc[i] * 3, fc[i + 1] * 3, fc[i + 2] * 3
        ux, uy, uz = v[q] - v[p], v[q + 1] - v[p + 1], v[q + 2] - v[p + 2]
        wx, wy, wz = v[r] - v[p], v[r + 1] - v[p + 1], v[r + 2] - v[p + 2]
        cx, cy, cz = uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx
        a += (cx * cx + cy * cy + cz * cz) ** 0.5 / 2
    return a


_LIN = {}


def _base(cls):
    """IFC2X3's *StandardCase / *ElementedCase classes are their base class in IFC4 (deprecated there)."""
    for suf in ("StandardCase", "ElementedCase"):
        if cls.endswith(suf):
            return cls[: -len(suf)]
    return cls


def rekey_by_tag(O, R):
    """Fallback identity when no GlobalId is shared: Revit writes its ElementId in Tag, and so does the reader.
    Only tags that are unique within each file are used; everything else is dropped from identity, never guessed."""
    def idx(D):
        c = Counter(v["tag"] for v in D.values() if v["tag"] and v["group"] == "element")
        return {("tag:" + v["tag"]): v for v in D.values() if v["tag"] and v["group"] == "element" and c[v["tag"]] == 1}
    O2, R2 = idx(O), idx(R)
    for D, src in ((O2, O), (R2, R)):   # keep the derived / spatial rows for the class and derived counts
        D.update({k: v for k, v in src.items() if v["group"] != "element"})
    return O2, R2


def _lineage(schema, cls):
    """cls and every supertype, in that file's schema."""
    k = (schema, cls)
    if k not in _LIN:
        import ifcopenshell.ifcopenshell_wrapper as w
        d, out = w.schema_by_name(schema).declaration_by_name(cls), []
        while d is not None:
            out.append(d.name())
            d = d.supertype()
        _LIN[k] = out
    return _LIN[k]


def _storey(e):
    """Name of the storey that holds e: its spatial container, else its aggregate parent's, walked up."""
    x = e
    for _ in range(12):
        if x is None:
            return None
        if x.is_a("IfcBuildingStorey"):
            return x.Name
        c = ue.get_container(x) if not x.is_a("IfcSpatialElement") else None
        if c is not None:
            x = c
        elif getattr(x, "Decomposes", None):
            x = x.Decomposes[0].RelatingObject
        else:
            return None
    return None


def geom_pass(f, recs, xf=None):
    """World-space box, vertex count and surface area per element. xf = (theta, tx, ty, tz): turn about the
    vertical axis by theta, then shift — applied to every vertex BEFORE the box is taken, so a turned frame is
    measured exactly, not by turning a box."""
    s = ifcopenshell.geom.settings()
    s.set("use-world-coords", True)
    s.set("disable-opening-subtractions", True)
    it = ifcopenshell.geom.iterator(s, f, multiprocessing.cpu_count(),
                                    include=[e for e in f.by_type("IfcProduct")
                                             if recs[e.GlobalId]["group"] == "element"])
    xfs = ([xf] if xf and not isinstance(xf[0], (tuple, list)) else list(xf or []))
    ngeom = 0
    if it.initialize():
        while True:
            sh = it.get()
            v = sh.geometry.verts
            if v:
                for t in xfs:
                    v = list(v)
                    c, sn = math.cos(t[0]), math.sin(t[0])
                    for i in range(0, len(v), 3):
                        x, y = v[i], v[i + 1]
                        v[i], v[i + 1], v[i + 2] = c * x - sn * y + t[1], sn * x + c * y + t[2], v[i + 2] + t[3]
                xs, ys, zs = v[0::3], v[1::3], v[2::3]
                r = recs.get(sh.guid)
                if r is not None:
                    r["bbox"] = (min(xs), min(ys), min(zs), max(xs), max(ys), max(zs))
                    r["nverts"] = len(v) // 3
                    r["area"] = _area(v, sh.geometry.faces)
                    ngeom += 1
            if not it.next():
                break
    return ngeom


def fit_turn(O, R):
    """Rigid fit (turn about z + shift) of reader box centres onto oracle box centres over matched elements,
    refit once without the worst 10 %. Returns (theta, tx, ty, tz, pairs)."""
    ks = [k for k, v in O.items() if v["group"] == "element" and v["bbox"] and k in R and R[k]["bbox"]]
    cen = lambda b: ((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2)

    def fit(keys):
        P = [cen(R[k]["bbox"]) for k in keys]; Q = [cen(O[k]["bbox"]) for k in keys]
        mp = [sum(p[i] for p in P) / len(P) for i in range(3)]; mq = [sum(q[i] for q in Q) / len(Q) for i in range(3)]
        sxx = sum((p[0] - mp[0]) * (q[0] - mq[0]) + (p[1] - mp[1]) * (q[1] - mq[1]) for p, q in zip(P, Q))
        sxy = sum((p[0] - mp[0]) * (q[1] - mq[1]) - (p[1] - mp[1]) * (q[0] - mq[0]) for p, q in zip(P, Q))
        th = math.atan2(sxy, sxx); c, sn = math.cos(th), math.sin(th)
        return th, mq[0] - (c * mp[0] - sn * mp[1]), mq[1] - (sn * mp[0] + c * mp[1]), mq[2] - mp[2]

    if len(ks) < 3:
        return None
    th, tx, ty, tz = fit(ks)
    c, sn = math.cos(th), math.sin(th)
    def resid(k):
        p, q = cen(R[k]["bbox"]), cen(O[k]["bbox"])
        return math.dist((c * p[0] - sn * p[1] + tx, sn * p[0] + c * p[1] + ty, p[2] + tz), q)
    ks.sort(key=resid)
    th, tx, ty, tz = fit(ks[: max(3, int(len(ks) * 0.9))])
    return th, tx, ty, tz, len(ks)


def extract(path):
    """guid -> record. Every IfcProduct; spatial elements and openings flagged."""
    f = ifcopenshell.open(path)
    recs = {}
    for e in f.by_type("IfcProduct"):
        cls = e.is_a()
        spatial = any(e.is_a(s) for s in SPATIAL)
        if cls == "IfcOpeningElement":
            group = "opening"
        elif cls == "IfcDistributionPort":
            group = "port"              # exporter-generated: ids are not comparable, scored per host
        elif spatial:
            group = "spatial"
        else:
            group = "element"
        t = ue.get_type(e)
        st = _storey(e)
        try:
            mats = sorted({m.Name for m in ue.get_materials(e) if getattr(m, "Name", None)})
        except Exception:
            mats = []
        nports = sum(sum(1 for x in r.RelatedObjects if x.is_a("IfcDistributionPort"))
                     for r in (getattr(e, "IsNestedBy", None) or ()))
        nports += len(getattr(e, "HasPorts", None) or ())
        nopen = len(getattr(e, "HasOpenings", None) or ())
        recs[e.GlobalId] = dict(guid=e.GlobalId, tag=(str(e.Tag) if getattr(e, "Tag", None) else None), cls=cls, group=group, lineage=_lineage(f.schema, cls), nports=nports, nopen=nopen, type=(t.Name if t else None), storey=st,
                                mats=mats, kind=_body_kind(e) if group == "element" else None,
                                bbox=None, nverts=0)
    ngeom = geom_pass(f, recs)
    hdr = f.header.file_name
    return recs, dict(schema=f.schema, system=getattr(hdr, "originating_system", ""),
                      stamp=getattr(hdr, "time_stamp", ""), products=len(recs), with_geom=ngeom)


def compare(O, R, label="run"):
    """O, R: guid->record. Returns (rows, verdict dict). Prints § lines."""
    oc = Counter(r["cls"] for r in O.values())
    rc = Counter(r["cls"] for r in R.values())
    for cls in sorted(set(oc) | set(rc)):
        g = (O.get(next((k for k, v in O.items() if v["cls"] == cls), None)) or
             R.get(next((k for k, v in R.items() if v["cls"] == cls), None)))["group"]
        log(f"§RVT_BRIDGE_CLASS {label} cls={cls} group={g} oracle={oc[cls]} reader={rc[cls]}")

    oel = {k: v for k, v in O.items() if v["group"] == "element"}
    if not oel or not R:
        log(f"§RVT_BRIDGE_VACUOUS {label} oracle_elements={len(oel)} reader_products={len(R)} → INCONCLUSIVE")
        return None
    matched = [k for k in oel if k in R]
    log(f"§RVT_BRIDGE_ID {label} matched={len(matched)}/{len(oel)} ({100*len(matched)/len(oel):.1f}%) "
        f"reader_extra={sum(1 for k, v in R.items() if v['group']=='element' and k not in O)}")
    if not matched:
        log(f"§RVT_BRIDGE_VACUOUS {label} no GlobalId in common → per-element rows INCONCLUSIVE")
        return dict(matched=0, oracle=len(oel), classes={})

    # frame offset from matched pairs with geometry on both sides
    deltas = [[(a + b) / 2 - (c + d) / 2 for a, b, c, d in zip(O[k]["bbox"][:3], O[k]["bbox"][3:],
                                                              R[k]["bbox"][:3], R[k]["bbox"][3:])]
              for k in matched if O[k]["bbox"] and R[k]["bbox"]]
    off = [statistics.median(d[i] for d in deltas) for i in range(3)] if deltas else [0, 0, 0]
    log(f"§RVT_BRIDGE_FRAME {label} pairs={len(deltas)} dx={off[0]:.4f} dy={off[1]:.4f} dz={off[2]:.4f}")

    per = defaultdict(lambda: Counter())
    for k in matched:
        o, r = O[k], R[k]
        c = o["cls"]
        p = per[c]
        p["n"] += 1
        p["cls"] += o["cls"] == r["cls"]
        p["compat"] += _base(o["cls"]) in [_base(x) for x in r.get("lineage", [r["cls"]])]
        if o.get("nports") or r.get("nports"):
            p["port_hosts"] += 1
            p["ports_ok"] += o.get("nports") == r.get("nports")
        if o.get("nopen") or r.get("nopen"):
            p["open_hosts"] += 1
            p["open_ok"] += o.get("nopen") == r.get("nopen")
        p["type"] += (o["type"] or "") == (r["type"] or "")
        p["storey"] += (o["storey"] or "") == (r["storey"] or "")
        p["mats"] += o["mats"] == r["mats"]
        if not o["bbox"]:
            p["o_none"] += 1          # oracle has no body here: not judged (containers, ports)
            continue
        p["judged"] += 1
        if not r["bbox"]:
            p["g_none"] += 1          # reader lost a body the oracle has: a miss
            continue
        rb = [r["bbox"][i] + off[i % 3] for i in range(6)]
        d_al = max(abs(a - b) for a, b in zip(o["bbox"], rb))
        d_raw = max(abs(a - b) for a, b in zip(o["bbox"], r["bbox"]))
        p["g_exact" if d_al <= EXACT_M else "g_close" if d_al <= CLOSE_M else "g_off"] += 1
        p["raw_exact_close"] += d_raw <= CLOSE_M
        oa, ra = o.get("area") or 0, r.get("area") or 0
        p["area_ok"] += oa > 0 and abs(ra - oa) / oa <= AREA_TOL
        p["boxlike"] += r["nverts"] == 8 and o["nverts"] != 8
        p["kind_" + str(r["kind"])] += 1

    shown = Counter()
    for k in matched:
        o, r = O[k], R[k]
        for fld in ("cls", "storey", "type"):
            if (o[fld] or "") != (r[fld] or "") and shown[(o["cls"], fld)] < 2:
                shown[(o["cls"], fld)] += 1
                log(f"§RVT_BRIDGE_DIFF {label} cls={o['cls']} field={fld} oracle={o[fld]!r} reader={r[fld]!r} id={k}")
    classes = {}
    for c in sorted(per):
        p = per[c]
        n = p["n"]
        for fld in ("cls", "type", "storey", "mats"):
            log(f"§RVT_BRIDGE_ATTR {label} cls={c} field={fld} agree={p[fld]}/{n}")
        kinds = " ".join(f"{k[5:]}={v}" for k, v in sorted(p.items()) if k.startswith("kind_"))
        log(f"§RVT_BRIDGE_GEOM {label} cls={c} n={n} exact={p['g_exact']} close={p['g_close']} off={p['g_off']} "
            f"reader_none={p['g_none']} not_judged={p['o_none']} raw_exact_close={p['raw_exact_close']} reader_boxlike={p['boxlike']} area_ok={p['area_ok']} kinds[{kinds}]")
        idn = oc[c]
        ok = lambda x, t: n and x / n >= t
        geo = p["g_exact"] + p["g_close"]
        j = p["judged"]
        if n / idn >= 0.95 and ok(p["compat"], .95) and ok(p["type"], .95) and ok(p["storey"], .95):
            if j == 0:
                v = "GO (geometry INCONCLUSIVE: oracle has no body)"
            else:
                v = "GO" if (geo / j >= 0.90 and p["area_ok"] / j >= 0.90 and p["boxlike"] / j < 0.10) else "PARTIAL"
        else:
            v = "NO-GO"
        classes[c] = dict(oracle=idn, matched=n, **{k: p[k] for k in ("type", "storey", "mats", "g_exact",
                          "g_close", "g_off", "g_none", "o_none", "judged", "boxlike", "area_ok", "cls", "compat", "ports_ok", "port_hosts", "open_ok", "open_hosts")}, verdict=v)
        log(f"§RVT_BRIDGE_VERDICT {label} cls={c} id={n}/{idn} same_cls={p['cls']}/{n} compat_cls={p['compat']}/{n} type={p['type']}/{n} storey={p['storey']}/{n} "
            f"geom_ok={geo}/{j} area_ok={p['area_ok']}/{j} boxlike={p['boxlike']} "
            f"ports={p['ports_ok']}/{p['port_hosts']} openings={p['open_ok']}/{p['open_hosts']} → {v} (YELLOW thresholds)")
    for c in sorted(set(k for k, v in oc.items()) - set(per)):
        if any(v["cls"] == c and v["group"] == "element" for v in O.values()):
            classes[c] = dict(oracle=oc[c], matched=0, verdict="NO-GO")
            log(f"§RVT_BRIDGE_VERDICT {label} cls={c} id=0/{oc[c]} → NO-GO")
    for g in ("port", "opening"):
        log(f"§RVT_BRIDGE_DERIVED {label} kind={g} oracle={sum(1 for v in O.values() if v['group']==g)} "
            f"reader={sum(1 for v in R.values() if v['group']==g)} (exporter-generated; scored per host in the verdict rows)")
    tot = sum(1 for _ in matched)
    log(f"§RVT_BRIDGE_VERDICT {label} TOTAL matched={tot}/{len(oel)} go="
        f"{sum(1 for v in classes.values() if v['verdict'].startswith('GO'))} partial="
        f"{sum(1 for v in classes.values() if v['verdict']=='PARTIAL')} nogo="
        f"{sum(1 for v in classes.values() if v['verdict']=='NO-GO')} of {len(classes)} classes")
    return dict(matched=tot, oracle=len(oel), frame=off, classes=classes)


def selfcheck(oracle_path):
    import copy
    O, meta = extract(oracle_path)
    log(f"§RVT_BRIDGE_SELF oracle products={meta['products']} with_geom={meta['with_geom']}")
    fails = []
    a = compare(O, copy.deepcopy(O), "self_a")
    if not a or a["matched"] != a["oracle"] or any(abs(x) > 1e-9 for x in a["frame"]):
        fails.append("a: identity not 100% or frame≠0")
    elif any(v.get("g_off", 0) or v.get("type", 0) != v["matched"] for v in a["classes"].values()):
        fails.append("a: a class disagrees with itself")
    b = compare(O, {}, "self_b")
    if b is not None:
        fails.append("b: empty reader not VACUOUS")
    R = copy.deepcopy(O)
    big = Counter(v["cls"] for v in O.values() if v["group"] == "element" and v["bbox"]).most_common()
    drop = big[1][0] if len(big) > 1 else None
    for k in list(R):
        if R[k]["cls"] == drop:
            del R[k]
        elif R[k]["bbox"]:
            bb = R[k]["bbox"]
            R[k]["bbox"] = (bb[0] + .5, bb[1], bb[2], bb[3] + .5, bb[4], bb[5])
    c = compare(O, R, "self_c")
    if not c or abs(c["frame"][0] + 0.5) > 1e-6:
        fails.append(f"c: frame offset not found (got {c and c['frame']})")
    elif drop and c["classes"].get(drop, {}).get("verdict") != "NO-GO":
        fails.append(f"c: dropped class {drop} not NO-GO")
    elif any(v.get("g_off") for k, v in c["classes"].items() if k != drop):
        fails.append("c: shifted elements not exact after frame alignment")
    # (d) every GlobalId replaced: identity must come back through Tag, and only through unique tags
    R = {("X" + k): copy.deepcopy(v) for k, v in O.items()}
    O2, R2 = rekey_by_tag(O, R)
    d = compare(O2, R2, "self_d")
    uniq = sum(1 for k in O2 if k.startswith("tag:"))
    if not d or d["matched"] != uniq or uniq == 0:
        fails.append(f"d: tag fallback matched {d and d['matched']} of {uniq} unique tags")
    log(f"§RVT_BRIDGE_SELF d tag_fallback matched={d and d['matched']} unique_tags={uniq}")
    # (e) the reader's frame turned 30° about z and shifted: the fit must find the turn back, then every body exact
    import copy as _c
    R = _c.deepcopy(O)
    pre = (math.radians(30), 100.0, 200.0, 5.0)
    geom_pass(ifcopenshell.open(oracle_path), {k: v for k, v in R.items()}, pre)
    R = align_turn(O, R, oracle_path, "globalid", "self_e", pre=pre)
    ft = fit_turn(O, R)
    e = compare(O, R, "self_e")
    bad = sum(v.get("g_off", 0) + v.get("g_close", 0) for v in (e or {}).get("classes", {}).values())
    if not ft or abs(math.degrees(ft[0])) > 0.01 or bad:
        fails.append(f"e: turn not removed (residual angle {ft and math.degrees(ft[0])}, {bad} bodies not exact)")
    log(f"§RVT_BRIDGE_SELF e turn30 residual_angle_deg={ft and round(math.degrees(ft[0]), 6)} not_exact={bad}")
    log(f"§RVT_BRIDGE_SELF verdict={'FAIL ' + '; '.join(fails) if fails else 'OK (says WRONG, VACUOUS, finds frame)'}")
    return 1 if fails else 0


def align_turn(O, R, r_path, key, label="run", pre=None):
    """If the frames are turned against each other, re-measure the reader's geometry in the oracle's frame."""
    ft = fit_turn(O, R)
    if not ft:
        log(f"§RVT_BRIDGE_ROT {label} pairs<3 → no turn fitted")
        return R
    th, tx, ty, tz, n = ft
    log(f"§RVT_BRIDGE_ROT {label} pairs={n} angle_deg={math.degrees(th):.4f} shift=({tx:.3f},{ty:.3f},{tz:.3f})")
    if abs(math.degrees(th)) < 0.01:
        return R
    f = ifcopenshell.open(r_path)
    byguid = {v.get("guid"): v for v in R.values()}
    tmp = {e.GlobalId: (byguid.get(e.GlobalId) or {"group": "other"}) for e in f.by_type("IfcProduct")}
    n2 = geom_pass(f, tmp, ([pre] if pre else []) + [(th, tx, ty, tz)])
    log(f"§RVT_BRIDGE_ROT {label} reader re-measured in the oracle frame: {n2} bodies")
    return R


def main(argv):
    if argv and argv[0] == "--selfcheck":
        return selfcheck(argv[1])
    out = None
    if "--json" in argv:
        i = argv.index("--json"); out = argv[i + 1]; argv = argv[:i] + argv[i + 2:]
    o_path, r_path = argv[:2]
    O, om = extract(o_path)
    R, rm = extract(r_path)
    log(f"§RVT_BRIDGE_INPUT oracle schema={om['schema']} system={om['system']!r} stamp={om['stamp']} "
        f"products={om['products']} with_geom={om['with_geom']}")
    log(f"§RVT_BRIDGE_INPUT reader schema={rm['schema']} system={rm['system']!r} stamp={rm['stamp']} "
        f"products={rm['products']} with_geom={rm['with_geom']}")
    key = "globalid"
    if not any(k in R for k, v in O.items() if v["group"] == "element"):
        O, R = rekey_by_tag(O, R)
        key = "tag(Revit ElementId)"
    log(f"§RVT_BRIDGE_KEY identity={key}")
    R = align_turn(O, R, r_path, key)
    res = compare(O, R)
    if res is not None:
        res["key"] = key
    if out:
        json.dump(dict(oracle=om, reader=rm, result=res), open(out, "w"), indent=1, default=str)
    return 0 if res and res.get("matched") else 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
