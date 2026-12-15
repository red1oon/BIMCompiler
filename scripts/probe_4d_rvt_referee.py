#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — scope: READ-ONLY referee for prompts/4D_MODEL_INTEGRITY.md §Q.69 RVT REFEREE (spec §Q.69R.0-§Q.69R.7, written before this ran).
# ISSUE IT PROVES OR DISPROVES: "of the 4D pipeline's hanging beams / columns, how many do the .rvt's own relations CONFIRM (truly unsupported there too),
# CORRECT (the .rvt names a support the pipeline did not elect) or say nothing about?"  Read the log after every run: every verdict is a § line, counts only.
# The pipeline side is NOT recomputed: it is the JSON of scripts/probe_4d_rvt_referee_pop.js (the owners' own output, §I). The .rvt side uses only stored relations
# (Revit ElementIds, Level ids, centre lines) with EXACT containment; distances are reported in buckets 0 / <=10 / <=50 mm, never one band.
# Private paths are ARGUMENTS only; nothing private is printed (no names, no values, no file names).
# usage: probe_4d_rvt_referee.py --pop pop.json --db building.db --revit-ifc-dir "<IFC4 folder>" \
#           --set LABEL=dump.json,reader.ifc  [--set LABEL2=dump2.json,reader2.ifc ...]  [--run-json run.json]
#   pop.json = node scripts/probe_4d_rvt_referee_pop.js <cacheDir>   (needs python3 + ifcopenshell; node for the pop feed)
#   dump.json = `rvt-elements` output WITH vector items (m_constraintLevelIds ids; the stock dump prints only len), reader.ifc = `rvt-ifc` output of the same .rvt.
import argparse, collections, glob, json, math, re, sqlite3, statistics, sys
import ifcopenshell
import ifcopenshell.util.element as U

FT = 0.3048
ap = argparse.ArgumentParser()
ap.add_argument('--pop', required=True); ap.add_argument('--db', required=True); ap.add_argument('--revit-ifc-dir', required=True)
ap.add_argument('--set', action='append', required=True, help='LABEL=dump.json,reader.ifc')
ap.add_argument('--run-json', help='persisted cache_4d_run run.json (heights of supports for the k1 gap report)')
ap.add_argument('--geom-tol-m', type=float, default=0.10)     # spec Q.69R.3 item 3
ap.add_argument('--zslack-ft', type=float, default=0.001)     # spec Q.69R.5: a feet float, not a band
a = ap.parse_args()
def say(s): print(s, flush=True)

# ── pipeline population (owners' output) ────────────────────────────────────────────────────────────────
pop = json.load(open(a.pop))
say('§RVT_REF_PIPELINE %s judge=%s judged=%d midair=%d persisted=%d selfcheck=%s beams=%d columns=%d midairByClass=%s' % (
    pop['bld'].replace(pop['bld'], 'set'), pop['judge'], pop['judged'], pop['midair'], pop['persisted'], pop['selfcheck'],
    sum(i['cls'] == 'IfcBeam' for i in pop['items']), sum(i['cls'] == 'IfcColumn' for i in pop['items']), json.dumps(pop['midairByClass'], sort_keys=True)))
if pop['selfcheck'] != 'MATCH':
    say('§RVT_REF_VERDICT INCONCLUSIVE pipeline selfcheck MISMATCH — nothing below may be quoted'); sys.exit(3)
els_run = {e['guid']: e for e in json.load(open(a.run_json))['els']} if a.run_json else {}
items = pop['items']; byguid = {i['guid']: i for i in items}
hanging = [i for i in items if i['midair'] or i['noElected']]
say('§RVT_REF_POPULATION hanging=%d (midair=%d, noElectedSupport=%d) of beams+columns=%d' % (
    len(hanging), sum(i['midair'] for i in items), sum(i['noElected'] for i in items), len(items)))

# ── identity (spec Q.69R.3) ───────────────────────────────────────────────────────────────────────────────
db = sqlite3.connect('file:%s?mode=ro' % a.db, uri=True)
dbname = {g: n for g, n in db.execute('select guid, element_name from elements_meta')}
pat = re.compile(r"=IFC[A-Z0-9]+\('([0-9A-Za-z_$]{22})'")
ifc4 = {}
for f in sorted(glob.glob(a.revit_ifc_dir.rstrip('/') + '/*.ifc')):
    ifc4[f] = set(pat.findall(open(f, errors='ignore').read()))
cover = sorted(len(s & set(dbname)) for s in ifc4.values())
say('§RVT_REF_SOURCE_IFC db elements=%d; overlap with each of %d Revit IFC exports (sorted) = %s; union covers %d of %d; exports pairwise disjoint on the db: %s' % (
    len(dbname), len(ifc4), cover, len(set().union(*[s & set(dbname) for s in ifc4.values()])), len(dbname),
    all(not (x & y & set(dbname)) for i, x in enumerate(ifc4.values()) for y in list(ifc4.values())[i + 1:])))
revit_of = {}                                           # db guid -> which export file index holds it
for k, (f, s) in enumerate(ifc4.items()):
    for g in s:
        if g in dbname: revit_of[g] = k

sets = {}
for spec in a.set:
    label, rest = spec.split('=', 1); dump_p, ifc_p = rest.split(',', 1)
    recs = {r['id']: r for r in json.load(open(dump_p))}
    for r in recs.values():
        r['F'] = {f['name']: f for f in r['fields']}
    rd = ifcopenshell.open(ifc_p)
    g2tag = {p.GlobalId: getattr(p, 'Tag', None) for p in rd.by_type('IfcProduct')}
    tag2g = {}
    for g, t in g2tag.items():
        if t is not None: tag2g[str(t)] = g
    sets[label] = {'recs': recs, 'ifc': rd, 'g2tag': g2tag, 'tag2g': tag2g, 'ifcfile': ifc_p}

def val(r, k, d=None):
    f = r['F'].get(k); return d if f is None else f.get('value', d)
def eid(r, k):
    f = r['F'].get(k); return None if f is None else f.get('id')
def level_pair(r):
    """(base, top) Level ids; top = the other id of m_constraintLevelIds (spec Q.69R.5). None where the record does not name exactly two distinct."""
    base = eid(r, 'm_levelId'); f = r['F'].get('m_constraintLevelIds'); top = None
    if f and f.get('items'):
        ids = sorted({it['id'] for it in f['items']})
        others = [i for i in ids if i != base]
        if base is not None and len(ids) == 2 and len(others) == 1: top = others[0]
    return base, top

# Which dump does a db element belong to? the dump whose reader IFC holds its GlobalId (join A) or whose record id equals the name suffix (join B).
def join_for(g, S):
    A = None
    t = S['g2tag'].get(g)
    if t is not None and t.isdigit() and int(t) in S['recs']: A = int(t)
    m = re.search(r':(\d+)$', dbname.get(g, ''))
    B = int(m.group(1)) if m and int(m.group(1)) in S['recs'] else None
    return A, B

# ── per set: join, frame, levels ─────────────────────────────────────────────────────────────────────────
class_of = {'IfcBeam': 'StructuralFraming', 'IfcColumn': 'StructuralColumn'}
res = {}
for label, S in sets.items():
    # level id -> storey (Revit's own containment in the reader IFC) with purity
    votes = collections.defaultdict(collections.Counter)
    for rid, r in S['recs'].items():
        lv = eid(r, 'm_levelId')
        if lv is None or lv >= 4294967295: continue
        g = S['tag2g'].get(str(rid))
        if g is None: continue
        el = S['ifc'].by_guid(g); c = U.get_container(el)
        if c is not None and c.is_a('IfcBuildingStorey'): votes[lv][(c.Name, float(c.Elevation))] += 1
    lvl = {}; impure = 0
    for lv, c in votes.items():
        (name, elev), n = c.most_common(1)[0]
        if n != sum(c.values()): impure += 1; lvl[lv] = None
        else: lvl[lv] = (name, elev)
    S['lvl'] = lvl
    say('§RVT_REF_LEVELS %s levelIds=%d resolved=%d unresolved(split storeys)=%d' % (label, len(votes), sum(v is not None for v in lvl.values()), impure))
    # the lowest Level over every Level id the dump references
    refd = set()
    for r in S['recs'].values():
        b, t = level_pair(r)
        for x in (b, t):
            if x is not None and x < 4294967295: refd.add(x)
    S['lowest'] = None
    if refd and all(lvl.get(x) for x in refd):
        S['lowest'] = min(lvl[x][1] for x in refd)
    say('§RVT_REF_LOWEST %s referencedLevels=%d lowestResolvable=%s' % (label, len(refd), S['lowest'] is not None))

# which set does each beam / column belong to; A and B joins
rows = []
for it in items:
    g = it['guid']; best = None
    for label, S in sets.items():                    # Join A (GlobalId) decides which dump the item belongs to; only then Join B
        A, B = join_for(g, S)
        if A is not None: best = (label, A, B); break
    if best is None:
        for label, S in sets.items():
            A, B = join_for(g, S)
            if B is not None: best = (label, A, B); break
    rows.append((it, best))
nA = nB = nBoth = nAgree = 0; unattached = 0
for it, best in rows:
    if best is None: unattached += 1; continue
    _, A, B = best
    nA += A is not None; nB += B is not None
    if A is not None and B is not None: nBoth += 1; nAgree += A == B
say('§RVT_REF_JOIN beams+columns=%d joinedByGlobalId(A)=%d joinedByElementIdInName(B)=%d both=%d agree=%d disagree=%d inNeitherDump=%d' % (
    len(items), nA, nB, nBoth, nAgree, nBoth - nAgree, unattached))
join_disagree = nBoth - nAgree

# frame: median per-axis shift (m) of db bbox centre / bottom against the record location x 0.3048, per set
def dbc(it): return ((it['x0'] + it['x1']) / 2, (it['y0'] + it['y1']) / 2, it['bz'])
frame = {}
for label, S in sets.items():
    dx, dy, dz = [], [], []
    for it, best in rows:
        if best is None or best[0] != label or it['cls'] != 'IfcColumn': continue     # spec Q.69R.9: the shift is fitted on COLUMNS only (a beam's record location is the untrimmed line, not the trimmed body)
        _, A, B = best
        rid = A if A is not None and (B is None or A == B) else (B if B is not None and A is None else None)
        if rid is None: continue
        r = S['recs'][rid]
        if val(r, 'm_locationX') is None: continue
        cx, cy, cz = dbc(it)
        dx.append(cx - val(r, 'm_locationX') * FT); dy.append(cy - val(r, 'm_locationY') * FT); dz.append(cz - val(r, 'm_locationZ') * FT)
    if not dx: frame[label] = None; continue
    f = (statistics.median(dx), statistics.median(dy), statistics.median(dz)); frame[label] = f
    rxy = sorted(math.hypot(x - f[0], y - f[1]) for x, y in zip(dx, dy))
    q = lambda p: rxy[int(p * (len(rxy) - 1))]
    say('§RVT_REF_FRAME %s n=%d shift_m=(%.3f,%.3f,%.3f) residualXY_m p50=%.4f p90=%.4f max=%.4f within%.2fm=%d/%d' % (
        label, len(dx), f[0], f[1], f[2], q(.5), q(.9), rxy[-1], a.geom_tol_m, sum(x <= a.geom_tol_m for x in rxy), len(rxy)))
    if q(.9) > a.geom_tol_m:
        say('§RVT_REF_VERDICT INCONCLUSIVE frame residual p90 > tolerance for set %s — the shift-only frame does not hold' % label); sys.exit(3)

def resolve(it, best, label_hint=None, force_rid=None, beam_z=True):
    """-> (set label, record id, reason) ; reason None when JOINED (spec Q.69R.3)."""
    if best is None: return None, None, 'no-dump'
    label, A, B = best; S = sets[label]
    if force_rid is not None: rid = force_rid
    elif A is not None and B is not None:
        if A != B: return label, None, 'A!=B'
        rid = A
    else: rid = A if A is not None else B
    r = S['recs'][rid]
    f = frame[label]
    if f is None or val(r, 'm_locationX') is None: return label, None, 'no-geometry'
    cx, cy, _ = dbc(it)
    if it['cls'] == 'IfcColumn':
        d = math.hypot(cx - (val(r, 'm_locationX') * FT + f[0]), cy - (val(r, 'm_locationY') * FT + f[1]))
        if d > a.geom_tol_m: return label, None, 'geometry'
    else:                                                  # spec Q.69R.9 (3): midpoint of the record's centre line inside the DB box widened by the tolerance
        if val(r, 'm_beam_line_start_x') is None: return label, None, 'no-geometry'
        t = a.geom_tol_m
        mx = (val(r, 'm_beam_line_start_x') + val(r, 'm_beam_line_end_x')) / 2 * FT + f[0]; my = (val(r, 'm_beam_line_start_y') + val(r, 'm_beam_line_end_y')) / 2 * FT + f[1]
        mz = (val(r, 'm_beam_line_start_z') + val(r, 'm_beam_line_end_z')) / 2 * FT + f[2]
        if not (it['x0'] - t <= mx <= it['x1'] + t and it['y0'] - t <= my <= it['y1'] + t and (not beam_z or it['bz'] - t <= mz <= it['tz'] + t)): return label, None, 'geometry'
    return label, rid, None

# ── .rvt supports (spec Q.69R.5) — pure dump coordinates (feet) ───────────────────────────────────────────
def rect_dist_ft(px, py, r):
    cx, cy, w, d = val(r, 'm_locationX'), val(r, 'm_locationY'), val(r, 'm_bboxWidth'), val(r, 'm_bboxDepth')
    ex, ey = max(abs(px - cx) - w / 2, 0.0), max(abs(py - cy) - d / 2, 0.0)
    return math.hypot(ex, ey)
def seg_dist_ft(px, py, x0, y0, x1, y1):
    vx, vy = x1 - x0, y1 - y0; L2 = vx * vx + vy * vy
    t = 0.0 if L2 == 0 else max(0.0, min(1.0, ((px - x0) * vx + (py - y0) * vy) / L2))
    return math.hypot(px - (x0 + t * vx), py - (y0 + t * vy))
def zspan(r): z = val(r, 'm_locationZ'); return z, z + val(r, 'm_bboxHeight')
BUCKETS = [('0mm', 0.0), ('le10mm', 0.010), ('le50mm', 0.050)]
def bucket_of(d_ft):
    d_m = d_ft * FT
    for n, tol in BUCKETS:
        if d_m <= max(tol, 1e-6): return n         # 0 mm = inside, closed, float noise only (1e-6 m)
    return None

by_class = {}
for label, S in sets.items():
    bc = collections.defaultdict(list)
    for rid, r in S['recs'].items(): bc[r['class_name']].append(r)
    by_class[label] = bc

def rid_to_guid(label, rid):
    """the db element a dump record IS (join A, then B); None when the record has no db element (e.g. an excluded element)."""
    S = sets[label]
    g = S['tag2g'].get(str(rid))
    if g is not None and g in byguid: return g
    if g is not None and g in dbname: return g
    return None
db_by_suffix = collections.defaultdict(list)
for g, n in dbname.items():
    m = re.search(r':(\d+)$', n)
    if m: db_by_suffix[int(m.group(1))].append(g)
def rid_to_db(label, rid):
    g = rid_to_guid(label, rid)
    if g: return g
    c = db_by_suffix.get(rid, [])
    return c[0] if len(c) == 1 else None

def column_supports(label, rid):
    S = sets[label]; r = S['recs'][rid]; B, T = level_pair(r)
    px, py = val(r, 'm_locationX'), val(r, 'm_locationY'); out = {'k1': [], 'k2': [], 'k3': []}
    if B is None or B >= 4294967295: return out, B, T
    for q in by_class[label].get('Floor', []) + by_class[label].get('StructuralFoundation', []):
        if eid(q, 'm_levelId') == B and val(q, 'm_bboxWidth') is not None and rect_dist_ft(px, py, q) <= 1e-9: out['k1'].append(q['id'])
    cx, cy, w, d = px, py, val(r, 'm_bboxWidth'), val(r, 'm_bboxDepth')
    for q in by_class[label].get('StructuralColumn', []):
        if q['id'] == rid: continue
        qb, qt = level_pair(q)
        if qt == B and abs(val(q, 'm_locationX') - cx) <= w / 2 + 1e-9 and abs(val(q, 'm_locationY') - cy) <= d / 2 + 1e-9: out['k2'].append(q['id'])
    for q in by_class[label].get('StructuralFraming', []):
        if eid(q, 'm_levelId') != B or val(q, 'm_beam_line_start_x') is None: continue
        hw = min(val(q, 'm_bboxWidth'), val(q, 'm_bboxDepth')) / 2 if (abs(val(q, 'm_beam_line_start_x') - val(q, 'm_beam_line_end_x')) < 1e-6 or abs(val(q, 'm_beam_line_start_y') - val(q, 'm_beam_line_end_y')) < 1e-6) else 0.0
        if seg_dist_ft(px, py, val(q, 'm_beam_line_start_x'), val(q, 'm_beam_line_start_y'), val(q, 'm_beam_line_end_x'), val(q, 'm_beam_line_end_y')) <= hw + 1e-9: out['k3'].append(q['id'])
    return out, B, T

def beam_supports(label, rid):
    """per bucket -> set of (kind, record id) over both ends."""
    S = sets[label]; r = S['recs'][rid]; found = {n: set() for n, _ in BUCKETS}
    ends = [(val(r, 'm_beam_line_%s_x' % e), val(r, 'm_beam_line_%s_y' % e), val(r, 'm_beam_line_%s_z' % e)) for e in ('start', 'end')]
    if any(v is None for e in ends for v in e): return None
    z = args_z = a.zslack_ft
    for (px, py, pz) in ends:
        for q in by_class[label].get('StructuralColumn', []):
            z0, z1 = zspan(q)
            if not (z0 - z <= pz <= z1 + z): continue
            b = bucket_of(rect_dist_ft(px, py, q))
            if b: [found[n].add(('b1', q['id'])) for n, _ in BUCKETS[[n for n, _ in BUCKETS].index(b):]]
        for q in by_class[label].get('Wall', []):
            if val(q, 'm_wall_axis_start_x') is None: continue
            z0, z1 = zspan(q)
            if not (z0 - z <= pz <= z1 + z): continue
            d = max(seg_dist_ft(px, py, val(q, 'm_wall_axis_start_x'), val(q, 'm_wall_axis_start_y'), val(q, 'm_wall_axis_end_x'), val(q, 'm_wall_axis_end_y')) - val(q, 'm_wall_thickness', 0.0) / 2, 0.0)
            b = bucket_of(d)
            if b: [found[n].add(('b2', q['id'])) for n, _ in BUCKETS[[n for n, _ in BUCKETS].index(b):]]
        for q in by_class[label].get('StructuralFraming', []):
            if q['id'] == rid or val(q, 'm_beam_line_start_x') is None: continue
            qx0, qy0, qx1, qy1 = (val(q, 'm_beam_line_start_x'), val(q, 'm_beam_line_start_y'), val(q, 'm_beam_line_end_x'), val(q, 'm_beam_line_end_y'))
            qz = (val(q, 'm_beam_line_start_z') + val(q, 'm_beam_line_end_z')) / 2
            if abs(pz - qz) > z: continue
            hw = min(val(q, 'm_bboxWidth'), val(q, 'm_bboxDepth')) / 2 if (abs(qx0 - qx1) < 1e-6 or abs(qy0 - qy1) < 1e-6) else 0.0
            b = bucket_of(max(seg_dist_ft(px, py, qx0, qy0, qx1, qy1) - hw, 0.0))
            if b: [found[n].add(('b3', q['id'])) for n, _ in BUCKETS[[n for n, _ in BUCKETS].index(b):]]
    return found

# ── classify (spec Q.69R.5) ──────────────────────────────────────────────────────────────────────────────
def classify_column(it, best, force_rid=None, amended=False):
    label, rid, why = resolve(it, best, force_rid=force_rid, beam_z=not amended)
    if why: return 'NOT-JOINED', why, None
    sup, B, T = column_supports(label, rid)
    S = sets[label]; allids = sup['k1'] + sup['k2'] + sup['k3']
    sguid = it['sup']['guid'] if it['sup'] else None
    rvt_guids = {rid_to_db(label, x) for x in allids} - {None}
    unmapped = sum(1 for x in allids if rid_to_db(label, x) is None)
    kinds = {k: len(v) for k, v in sup.items() if v}
    if allids:
        if sguid is not None and sguid in rvt_guids: return 'RVT-silent', 'agrees(pipeline elected one of them)', kinds
        return 'RVT-gives-support', ('pipeline-elected-none' if sguid is None else 'pipeline-elected-a-different-element') + ('; %d unmapped to db' % unmapped if unmapped else ''), kinds
    lvB = S['lvl'].get(B)
    if lvB is None: return 'RVT-silent', 'level-unresolved', kinds
    if S['lowest'] is not None and lvB[1] <= S['lowest']: return 'RVT-silent', 'lowest-level(soil)', kinds
    if S['lowest'] is None: return 'RVT-silent', 'lowest-level-unresolvable', kinds
    return 'CONFIRMED-hanging', 'no floor/foundation/column/transfer-beam names this base level at this point', kinds

def classify_beam(it, best, force_rid=None, amended=False):
    label, rid, why = resolve(it, best, force_rid=force_rid, beam_z=not amended)
    if why: return {n: ('NOT-JOINED', why) for n, _ in BUCKETS}, None
    found = beam_supports(label, rid)
    if found is None: return {n: ('RVT-silent', 'no-centre-line') for n, _ in BUCKETS}, None
    sguid = it['sup']['guid'] if it['sup'] else None
    out = {}
    for n, _ in BUCKETS:
        s = found[n]; gs = {rid_to_db(label, x[1]) for x in s} - {None}
        if not s: out[n] = ('CONFIRMED-hanging', 'no column/wall/beam within this bucket at either end')
        elif sguid is not None and sguid in gs: out[n] = ('RVT-silent', 'agrees(pipeline elected one of them)')
        else: out[n] = ('RVT-gives-support', 'pipeline-elected-none' if sguid is None else 'pipeline-elected-a-different-element')
    return out, {n: len(found[n]) for n, _ in BUCKETS}

best_of = {it['guid']: b for it, b in rows}

# ── 1. THE ANSWER (spec Q.69R.10: headline = MIDAIR; elected-none is secondary; as-registered AND amended printed side by side) ──────────
rev_file = lambda g: revit_of.get(g)
def judge_item(it, amended):
    """-> list of (key, class, why) ; key = 'IfcColumn' or 'IfcBeam@<bucket>'."""
    best = best_of[it['guid']]
    cross = bool(amended and it['sup'] and rev_file(it['sup']['guid']) is not None and rev_file(it['sup']['guid']) != rev_file(it['guid']))
    if it['cls'] == 'IfcColumn':
        c, why, kinds = classify_column(it, best, amended=amended)
        if cross and c != 'NOT-JOINED': c, why = 'RVT-silent', 'cross-file(the pipeline\'s elected support is in another .rvt)'
        return [('IfcColumn', c, why)]
    cb, cnt = classify_beam(it, best, amended=amended)
    out = []
    for n, _ in BUCKETS:
        c, why = cb[n]
        if cross and c != 'NOT-JOINED': c, why = 'RVT-silent', 'cross-file(the pipeline\'s elected support is in another .rvt)'
        out.append(('IfcBeam@' + n, c, why))
    return out
def tally_for(pop_items, amended):
    t = collections.Counter(); d = collections.Counter()
    for it in pop_items:
        for k, c, why in judge_item(it, amended): t[(k, c)] += 1; d[(k, c, why)] += 1
    return t, d
pops = [('MIDAIR (headline)', [i for i in hanging if i['midair']]), ('ELECTED-NONE (secondary, not what the judge calls hanging)', [i for i in hanging if i['noElected'] and not i['midair']])]
tallies = {}
if not hanging:
    say('§RVT_REF_VERDICT VACUOUS — the pipeline judged no beam / column hanging; nothing was classified')
for name, pi in pops:
    if not pi: say('§RVT_REF_CLASSES %s VACUOUS — empty population' % name); continue
    for amended in (False, True):
        tg, dt = tally_for(pi, amended); tallies[(name, amended)] = tg
        say('§RVT_REF_CLASSES %s %s n=%d (columns=%d beams=%d) %s' % (name, 'AMENDED' if amended else 'AS-REGISTERED', len(pi), sum(i['cls'] == 'IfcColumn' for i in pi),
            sum(i['cls'] == 'IfcBeam' for i in pi), json.dumps({'%s|%s' % k: v for k, v in sorted(tg.items())})))
        for k, v in sorted(dt.items()): say('§RVT_REF_CLASS_DETAIL %s %s | %s | %s | %s : %d' % (name.split(' ')[0], 'AMENDED' if amended else 'AS-REGISTERED', k[0], k[1], k[2], v))
# k1 gap report (spec Q.69R.10 item 2): column base minus the k1 floor's top, 3 bins
if els_run:
    for name, pi in pops:
        gb = collections.Counter(); nk = 0
        for it in pi:
            if it['cls'] != 'IfcColumn': continue
            label, rid, why = resolve(it, best_of[it['guid']])
            if why: continue
            sup, B, T = column_supports(label, rid)
            for q in sup['k1']:
                g = rid_to_db(label, q); e = els_run.get(g) if g else None
                if e is None: gb['support has no db element'] += 1; continue
                gap = it['bz'] - e['tz']; nk += 1
                gb['below -50mm (floor top is ABOVE the column base: crossed, not stood on)' if gap < -0.05 else ('within +-50mm (column base on the floor top)' if gap <= 0.05 else 'above +50mm (column base is above the floor)')] += 1
        say('§RVT_REF_K1_GAP %s columns: %s' % (name, json.dumps(dict(sorted(gb.items())))))

# ── 2. SELF-CHECKS (spec Q.69R.6) ────────────────────────────────────────────────────────────────────────
# (a) mis-join control: every item re-judged against the NEXT record (by ElementId) of its own class; must come out NOT-JOINED (geometry) unless the two records are within tolerance
def next_rid(label, rid, cls):
    ids = sorted(r['id'] for r in by_class[label][cls]); k = ids.index(rid); return ids[(k + 1) % len(ids)]
def misjoin_control(pop_items, tag):
    n = notj = still = 0; near = 0
    for it in pop_items:
        label, rid, why = resolve(it, best_of[it['guid']], beam_z=False)
        if rid is None: continue
        n += 1
        nr = next_rid(label, rid, class_of[it['cls']])
        r0, r1 = sets[label]['recs'][rid], sets[label]['recs'][nr]
        close = it['cls'] == 'IfcColumn' and math.hypot(val(r0, 'm_locationX') - val(r1, 'm_locationX'), val(r0, 'm_locationY') - val(r1, 'm_locationY')) * FT <= a.geom_tol_m
        l2, rid2, why2 = resolve(it, best_of[it['guid']], force_rid=nr, beam_z=False)
        if why2 == 'geometry': notj += 1
        elif rid2 is not None: still += 1; near += close
    say('§RVT_REF_SELFCHECK_MISJOIN %s deliberately-wrong-record: items=%d NOT-JOINED(geometry)=%d still-joined=%d (of which the wrong record is itself within %.2f m: %d)  %s' % (
        tag, n, notj, still, a.geom_tol_m, near, 'OK' if n and (still - near) <= 0.10 * n else ('VACUOUS' if not n else 'WRONG — the geometry check does not reject a wrong record')))
    return n, still - near
misjoin_control(hanging, 'hanging beams+columns')
n_c, bad_c = misjoin_control([i for i in items if i['cls'] == 'IfcColumn'], 'all columns (the verdict class, spec Q.69R.9)')
misjoin_control([i for i in items if i['cls'] == 'IfcBeam'], 'all beams (identity carries the join; gate is a sanity check)')
if n_c and bad_c > 0.10 * n_c: say('§RVT_REF_VERDICT INCONCLUSIVE mis-join control failed on columns'); sys.exit(3)
say('§RVT_REF_SELFCHECK_JOIN A-vs-B on beams+columns: both=%d agree=%d disagree=%d' % (nBoth, nAgree, join_disagree))

# (b) rule positive control: the same rules on EVERY joined column and beam
colc = collections.Counter(); bmc = {n: collections.Counter() for n, _ in BUCKETS}; agree_col = 0; col_with = 0
for it in items:
    if it['cls'] == 'IfcColumn':
        c, why, kinds = classify_column(it, best_of[it['guid']], amended=True)
        colc[(c, why.split(';')[0].split('(')[0] if c != 'RVT-gives-support' else c)] += 1
        if kinds: col_with += 1
    else:
        cb, cnt = classify_beam(it, best_of[it['guid']], amended=True)
        for n, _ in BUCKETS: bmc[n][cb[n][0]] += 1
say('§RVT_REF_CONTROL_COLUMNS all=%d %s' % (sum(it['cls'] == 'IfcColumn' for it in items), json.dumps({'%s|%s' % k: v for k, v in sorted(colc.items())})))
for n, _ in BUCKETS:
    tot = sum(bmc[n].values())
    say('§RVT_REF_CONTROL_BEAMS bucket=%s all=%d %s' % (n, tot, json.dumps(dict(sorted(bmc[n].items())))))
say('§RVT_REF_CONTROL_NOTE columns with ANY .rvt support named=%d; a share near 0 would mean the rules / frame cannot see support, and CONFIRMED-hanging would describe the instrument' % col_with)

# (c) the .rvt against the pipeline's election, whole population, joined only
agree = collections.Counter()
for it in items:
    if not it['sup']: agree['pipeline-elected-none'] += 1; continue
    label, rid, why = resolve(it, best_of[it['guid']], beam_z=False)
    if why: agree['not-joined'] += 1; continue
    if it['cls'] == 'IfcColumn':
        sup, B, T = column_supports(label, rid); gs = {rid_to_db(label, x) for k in sup.values() for x in k} - {None}
        agree['column: .rvt names the elected support' if it['sup']['guid'] in gs else ('column: .rvt names supports, not the elected one' if gs else 'column: .rvt names none')] += 1
    else:
        f = beam_supports(label, rid)
        gs = {rid_to_db(label, x[1]) for x in (f or {}).get('le50mm', set())} - {None}
        agree['beam(<=50mm): .rvt names the elected support' if it['sup']['guid'] in gs else ('beam(<=50mm): .rvt names supports, not the elected one' if gs else 'beam(<=50mm): .rvt names none')] += 1
say('§RVT_REF_PIPELINE_VS_RVT whole population %s' % json.dumps(dict(sorted(agree.items()))))

# ── 3. VERDICT (spec Q.69R.7 / Q.69R.10) ─────────────────────────────────────────────────────────────────
for amended in (False, True):
    tg = tallies.get(('MIDAIR (headline)', amended))
    if not tg: continue
    n = sum(1 for i in hanging if i['midair'])
    def cnt(c, keys=('IfcColumn', 'IfcBeam@0mm')): return sum(v for (k, cc), v in tg.items() if cc == c and k in keys)
    say('§RVT_REF_VERDICT %s midair=%d (columns + beams at the strictest 0 mm bucket): RVT-gives-support=%d CONFIRMED-hanging=%d RVT-silent=%d NOT-JOINED=%d%s' % (
        'AMENDED' if amended else 'AS-REGISTERED', n, cnt('RVT-gives-support'), cnt('CONFIRMED-hanging'), cnt('RVT-silent'), cnt('NOT-JOINED'),
        '  ->  population < 5 would be INCONCLUSIVE for the rung' if n < 5 else ''))
