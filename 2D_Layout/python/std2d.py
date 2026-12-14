# BIM OOTB — Frictionless BIM. Two DBs. One browser. Zero install.
# Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com>
# SPDX-License-Identifier: MIT
"""
std2d.py: standard 2D set (plans + elevations) written from the model DB.

Spec: bim-ootb prompts/DXF2BIM_MODELLER_LANE.md §L1 (G1-G8) + §L1.1 (R1-R14) + §L1.6 (multi-storey:
openings from the host relation, columns, model storeys, one building grid).
Every value is from ONE model DB (Node extractor scripts/extractIFC2DB.js, or the old schema; read through
model_db.py) or is a named convention constant below. Unresolvable values are logged as §GAP; nothing is guessed.

Door hinges (§L1.2): from a `door_operation` table (scripts/extractIFC2DB.js) in the DB itself or
in --door-ops <db> (the Node-extracted DB), joined on GUID. Absent -> GAP:door_hinge, no arc.

Usage (also via drawing_writer_dxf.py --std):
    python3 std2d.py <DX_extracted.db> [--door-ops DB] [--out DIR] [--png]
Output: DIR/{PREFIX}_{FLOOR_<storey name>...,FRONT,REAR,LEFT,RIGHT,ROOF,SECTION}_std.dxf
        DIR/log_{PREFIX}_std.txt   (read it: §GRID, §DIM, §LEVEL, §GAP lines)
"""
import os
import sys
import json
import math
import sqlite3
import argparse

import re

import numpy as np
import ezdxf
from shapely.geometry import Polygon, LineString, box
from shapely.ops import unary_union
from shapely.validation import make_valid
from ezdxf.enums import TextEntityAlignment

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from section_cut import section_cut as run_section_cut, slice_mesh, chain_segments  # noqa: E402
import model_db  # noqa: E402

# ── R4/R5 grid rule constants (stated in §L1.1) ──
GRID_MERGE_TOL = 0.010      # m, R5
GRID_READABLE_MAX = 40      # lines per axis a 1:100 sheet side holds (§L1.11)
GRID_SUPPORT_MIN = 3        # §L1.11 starting support (distinct elements on a line) when the grid is too dense
GRID_MIN_WALL_LEN = 1.0     # m, R4
EXT_FACE_TOL = 0.010        # m, R4(b) outer face on envelope
BEAR_OVERLAP = 0.50         # R4(a) share of wall length over the foundation wall
FACE_PT_TOL = 0.005         # m, R8 contour vertex on the face line
PT_MERGE = 0.001            # m, R8
LEAF_MIRROR_TOL = 0.001     # m, R9 a vertex coordinate with no mirror partner = leaf
VERTICAL_TOL = 1e-6         # §L1.2 H1: door z_axis must be (0,0,1)
SINGLE_SWING = ('SINGLE_SWING_LEFT', 'SINGLE_SWING_RIGHT')   # §L1.2 H1: the only types drawn
CUT_OFFSET = 1.2            # m, R7 (existing §5.1a)
SLAB_TOP_BELOW, SLAB_TOP_ABOVE, SLAB_MIN_THICK = 0.5, 0.3, 0.05   # m, the JS §D70 slab window (std2d.js); here only to name the finishes it leaves off the plan
# ── R7/R11 sheet conventions (paper mm at 1:100; model = paper * SCALE) ──
SCALE = 100
DIM_T3, DIM_T2, DIM_T1 = 10, 18, 26
GRID_END, BUBBLE_C, BUBBLE_R = 33, 37, 4.0
TXT_DIM, TXT_BUBBLE, TXT_NOTE, TXT_TITLE, TXT_LEVEL = 2.5, 3.5, 2.0, 5.0, 2.5
ELEV_GRID_END, ELEV_BUBBLE_C = 12, 16
BUBBLE_MIN_SPACING = 840    # mm model, §L1.10: grid lines closer than this (1.05 x bubble diameter) get staggered bubbles
GRID_STAGGER = 900          # mm model, §L1.10: tier t extends line and bubble outward by t x this
ELEV_DIM_CHAIN, ELEV_DIM_OVERALL = 10, 18
DIM_NARROW = 4.5           # paper mm, narrow-dim text offset (R7)
DIM_GAP = 0.6               # paper mm, the STD100 dimgap (value above its line); also the clearance between values (bim-ootb SPEC_SHEETS §11.1)
LEVEL_EXT = 6               # paper mm, datum line beyond the face extents
ROMAN_SKIP = ('I', 'O')
WALLS = ('IfcWall', 'IfcWallStandardCase')
OPENINGS = ('IfcDoor', 'IfcWindow')
PLAN_CUT_CLASSES = WALLS + OPENINGS + ('IfcColumn', 'IfcStair', 'IfcStairFlight')   # §L1.5 P1 + §L1.6 C1 / stairs (cut outline)
CURTAIN_MAX_THICK = 0.6     # m, §L1.14: a curtain-wall band is thinner than this and at least 2 x its thickness long
GAP_MIN_AREA = 1.0          # mm², §L1.6 O2: overlap / piece below this is no wall
HOST_TOL = 0.001            # m, §L1.6 O1(b): opening centre inside the wall bbox
GAP_ACROSS = 0.001          # m, §L1.6 O2: gap rectangle across = host bbox +- 1 mm
LEVEL_DIFF_TOL = 0.001      # m, §L1.6 R1': placement vs R1 difference logged

LAYERS = {   # R12: name -> (ACI colour, lineweight 1/100 mm, linetype)
    'A-WALL-FULL': (7, 50, 'Continuous'), 'A-WALL-PRTN': (7, 35, 'Continuous'),
    'A-WALL-PATT': (8, 13, 'Continuous'), 'A-WALL': (7, 35, 'Continuous'), 'A-WALL-CURT': (4, 25, 'Continuous'),   # §L1.14 curtain wall band (glazing)
    'A-DOOR': (3, 25, 'Continuous'), 'A-GLAZ': (4, 18, 'Continuous'),
    'A-GLAZ-SILL': (4, 25, 'Continuous'), 'A-GRID': (1, 18, 'CENTER'),
    'A-ANNO-DIMS': (7, 18, 'Continuous'), 'A-ANNO-LEVL': (6, 18, 'Continuous'),
    'A-ANNO-NOTE': (1, 18, 'Continuous'), 'A-ANNO-TTLB': (7, 25, 'Continuous'),
    'A-ROOF': (5, 35, 'Continuous'),
    'A-SECT': (7, 50, 'Continuous'), 'S-SLAB': (2, 50, 'Continuous'),   # §L1.4 F5 section cut layers
    'S-COLS': (2, 50, 'Continuous'), 'A-COLS': (7, 50, 'Continuous'),    # §L1.6 C1 columns (filled section)
    'A-GLAZ-OVHD': (4, 18, 'DASHED'), 'A-DOOR-OVHD': (3, 18, 'DASHED'),  # §L1.6 O3 openings above the cut plane (DASHED: ezdxf's standard set has no HIDDEN)
    'A-FLOR-STRS': (7, 18, 'Continuous'),                                 # §L1.6 stairs: cut outline only
    'A-FLOR-STRS-OVHD': (7, 18, 'DASHED'),                                # §STAIR_FLIGHT the whole flight: footprint + walk line (bim-ootb SPEC_SHEETS §10.14)
    'S-FNDN': (2, 18, 'DASHED'),                                          # §FDN_PLAN footings, below the cut (hidden)
}


def mm(v):
    """metres -> model mm, rounded to 0.01 mm (removes float32 noise; R13)."""
    return round(float(v) * 1000.0, 2)


class Log:
    def __init__(self):
        self.lines, self.gaps = [], []

    def __call__(self, msg):
        self.lines.append(msg)

    def gap(self, code, guid, detail):
        self.gaps.append((code, guid, detail))
        self.lines.append(f'§GAP {code} guid={guid} {detail}')


# ─────────────────────────────── model ───────────────────────────────

def _orthogonal(verts, faces):
    """R3: every vertical mesh face has an X- or Y-aligned plan normal."""
    if faces is None or len(faces) == 0:
        return True
    a, b, c = verts[faces[:, 0]], verts[faces[:, 1]], verts[faces[:, 2]]
    n = np.cross(b - a, c - a)
    ln = np.linalg.norm(n, axis=1)
    ok = ln > 1e-12
    n = n[ok] / ln[ok, None]
    vert = np.abs(n[:, 2]) < 0.01
    nx, ny = np.abs(n[vert, 0]), np.abs(n[vert, 1])
    return bool(np.all((nx < 1e-3) | (ny < 1e-3)))


# §L1.26: the wing-only rules promoted to every set. STD2D_NO_PROMOTE=<l117,l118,l119,l121> switches rules OFF (tests only: the falsifier).
import os as _os_l126
_OFF = set((_os_l126.environ.get('STD2D_NO_PROMOTE') or '').split(','))


def promote(rule):
    return rule not in _OFF


ORTHO_LONG_SHARE = 0.9   # §L1.17
COLLINEAR_TOL = 0.001    # §L1.19, mm


def _orthogonal_long(verts, faces):
    """§L1.17: the vertical faces on the wall's own axes carry >= ORTHO_LONG_SHARE of the vertical-face area (the rest are end faces); the contour is NOT changed."""
    if faces is None or len(faces) == 0:
        return False
    a, b, c = verts[faces[:, 0]], verts[faces[:, 1]], verts[faces[:, 2]]
    n = np.cross(b - a, c - a)
    ln = np.linalg.norm(n, axis=1)
    ok = ln > 1e-12
    n = n[ok] / ln[ok, None]
    ln = ln[ok]
    vert = np.abs(n[:, 2]) < 0.01
    nx, ny = np.abs(n[vert, 0]), np.abs(n[vert, 1])
    allv = float(ln[vert].sum())
    on = float(ln[vert][(nx < 1e-3) | (ny < 1e-3)].sum())
    return allv > 0 and on / allv >= ORTHO_LONG_SHARE


def _drop_collinear(pl):
    """§L1.19: drop every vertex on the straight line through its two neighbours (<= COLLINEAR_TOL mm); same polygon, fewer vertices; never below 3."""
    p = list(pl)
    changed = True
    while changed and len(p) > 3:
        changed = False
        i = 0
        while i < len(p) and len(p) > 3:
            a, b, c = p[(i - 1) % len(p)], p[i], p[(i + 1) % len(p)]
            dx, dy = c[0] - a[0], c[1] - a[1]
            L = math.hypot(dx, dy)
            d = abs((b[0] - a[0]) * dy - (b[1] - a[1]) * dx) / L if L > 0 else math.hypot(b[0] - a[0], b[1] - a[1])
            between = ((b[0] - a[0]) * dx + (b[1] - a[1]) * dy) / (L * L) if L > 0 else 0
            if d <= COLLINEAR_TOL and 0 <= between <= 1:
                p.pop(i)
                changed = True
                i -= 1
            i += 1
    return p


def column_axis(v):
    """§L1.6 C2: the column axis = the mean of its distinct plan vertices (0.1 mm), accepted when the section is
    point-symmetric about it or all its vertices are equidistant from it, within 1 mm (rectangle, square, rotated
    rectangle, regular polygon of a round column, odd segment counts included). Else None."""
    if len(v) == 0:
        return None
    u = np.unique(np.round(v[:, :2], 4), axis=0)
    c = u.mean(0)
    d = u - c
    r = np.hypot(d[:, 0], d[:, 1])
    if r.max() - r.min() <= 0.001:
        return (float(c[0]), float(c[1]))
    sym = all(np.min(np.hypot(*(d + p).T)) <= 0.001 for p in d)
    return (float(c[0]), float(c[1])) if sym else None


def load_door_ops(db_path, door_ops_db, log):
    """§L1.2 D1: guid -> door_operation row, from the DB itself, else from door_ops_db. {} if neither."""
    for src in (db_path, door_ops_db):
        if not src:
            continue
        con = sqlite3.connect(src)
        try:
            if not con.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='door_operation'").fetchone():
                continue
            rows = con.execute("""SELECT guid, operation_type, source, x_axis, y_axis, z_axis, overall_width
                                  FROM door_operation ORDER BY guid""").fetchall()
        finally:
            con.close()
        log(f'§DOOR_OPS table=door_operation db={os.path.basename(src)} rows={len(rows)}')
        return {g: dict(op=op, source=sc, x=json.loads(x) if x else None, y=json.loads(y) if y else None,
                        z=json.loads(z) if z else None, w=w) for g, op, sc, x, y, z, w in rows}
    log('§DOOR_OPS none (no door_operation table): every door keeps GAP:door_hinge')
    return {}


def _has_table(con, name):
    return bool(con.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?", (name,)).fetchone())


def _curtain_parts_clause(con):
    """§L1.14: the panels (IfcPlate) and mullions (IfcMember) of every curtain wall are loaded with their meshes; other plates/members are not."""
    if not _has_table(con, 'element_parts'):
        return ''
    return "OR m.guid IN (SELECT child_guid FROM element_parts WHERE parent_class = 'IfcCurtainWall' AND child_class IN ('IfcPlate','IfcMember'))"


def load_model(db_path, log, door_ops_db=None):
    con = model_db.connect(db_path)   # §L1.6 P0: one DB, Node or old schema
    log(f'§DB schema={model_db.schema(con)}')
    rows = con.execute(
        """SELECT m.guid, m.ifc_class, m.element_name, COALESCE(m.storey,''),
                  r.minX, r.maxX, r.minY, r.maxY, r.minZ, r.maxZ,
                  COALESCE(t.center_x,0), COALESCE(t.center_y,0), COALESCE(t.center_z,0),
                  b.vertices, b.faces, b.vertex_count, b.face_count
           FROM elements_meta m JOIN m_bbox r ON r.guid = m.guid
           LEFT JOIN element_transforms t ON t.guid = m.guid
           LEFT JOIN element_instances i ON i.guid = m.guid
           LEFT JOIN m_geom b ON b.geometry_hash = i.geometry_hash
           WHERE m.ifc_class IN ('IfcWall','IfcWallStandardCase','IfcDoor','IfcWindow',
                                 'IfcSlab','IfcRoof','IfcFooting','IfcColumn','IfcOpeningElement')
              {curtain_parts}
           ORDER BY m.guid""".replace('{curtain_parts}', _curtain_parts_clause(con))).fetchall()
    storey_names = [r[0] for r in con.execute(
        "SELECT name FROM spatial_structure WHERE type='IfcBuildingStorey' ORDER BY guid")]
    hosts = dict(con.execute("SELECT filling_guid, host_guid FROM m_fills ORDER BY filling_guid"))
    opening_of = {f: o for f, o in con.execute("SELECT filling_guid, opening_guid FROM m_fills ORDER BY filling_guid") if o}
    void_host = {o: h for o, h in con.execute("SELECT opening_guid, host_guid FROM m_openings WHERE filling_guid IS NULL AND opening_guid IS NOT NULL AND host_guid IS NOT NULL")}   # bim-ootb SPEC_SHEETS §10.24
    psets = {(g, n): v for g, n, v in con.execute("SELECT guid, name, value FROM m_psets ORDER BY guid, pset, name")}
    parts_rows = con.execute("SELECT parent_guid, child_guid, child_class FROM element_parts WHERE parent_class = 'IfcCurtainWall' ORDER BY parent_guid, child_guid").fetchall() if _has_table(con, 'element_parts') else []
    cw_rows = con.execute("SELECT guid, element_name FROM elements_meta WHERE ifc_class = 'IfcCurtainWall' ORDER BY guid").fetchall() if parts_rows else []
    # §L1.7 V1: authored wall host with >=1 void row and no bbox/mesh row = the voids removed it entirely
    voided_hosts = {h for (h,) in con.execute(
        "SELECT DISTINCT o.host_guid FROM m_openings o WHERE o.host_guid IS NOT NULL "
        "AND o.host_guid NOT IN (SELECT guid FROM m_bbox) AND o.host_guid IN "
        "(SELECT guid FROM elements_meta WHERE ifc_class IN ('IfcWall','IfcWallStandardCase')) ORDER BY o.host_guid")}
    selev = {}
    if con.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='storey_elevation'").fetchone():
        for n, z in con.execute("SELECT name, placement_z_m FROM storey_elevation WHERE placement_z_m IS NOT NULL ORDER BY guid"):
            if n in selev and abs(selev[n] - z) > 1e-9:
                log.gap('GAP:storey_name_duplicate', n, 'two storeys share a name with different placements; R1 used')
                selev[n] = None
            elif n not in selev:
                selev[n] = z
    con.close()
    els = []
    for (g, cls, name, st, x0, x1, y0, y1, z0, z1, cx, cy, cz, vb, fb, vc, fc) in rows:
        v = np.frombuffer(vb, dtype=np.float32).reshape(-1, 3).astype(np.float64) if vb else np.zeros((0, 3))
        f = np.frombuffer(fb, dtype=np.int32).reshape(-1, 3) if fb else np.zeros((0, 3), dtype=np.int32)
        els.append(dict(guid=g, cls=cls, name=name or '', storey=st,
                        x0=x0, x1=x1, y0=y0, y1=y1, z0=z0, z1=z1,
                        c=(cx, cy, cz), v=v, f=f))
    walls = [e for e in els if e.get('cls') in ('IfcWall', 'IfcWallStandardCase')]
    curtains = []   # §L1.14
    by_el = {e['guid']: e for e in els}
    if parts_rows:
        pk = {}
        for pg, cg, cc in parts_rows:
            pk.setdefault(pg, []).append((cg, cc))
        for guid, name in cw_rows:
            kids = [by_el[cg] for cg, cc in pk.get(guid, []) if cc in ('IfcPlate', 'IfcMember') and cg in by_el]
            doors = [cg for cg, cc in pk.get(guid, []) if cc == 'IfcDoor']
            if not kids:
                continue
            cw = dict(guid=guid, cls='IfcCurtainWall', name=name or '', storey='',
                      x0=min(k['x0'] for k in kids), x1=max(k['x1'] for k in kids), y0=min(k['y0'] for k in kids), y1=max(k['y1'] for k in kids),
                      z0=min(k['z0'] for k in kids), z1=max(k['z1'] for k in kids), c=(0, 0, 0), v=np.zeros((0, 3)), f=np.zeros((0, 3), dtype=np.int32),
                      parts=kids, doors=doors)
            curtains.append(cw)
            for dg in doors:
                hosts.setdefault(dg, guid)   # a door that is a part of the curtain wall is hosted by it (§L1.14 C2)
        log(f'§CURTAINS walls={len(curtains)} parts={sum(len(c["parts"]) for c in curtains)} doors={sum(len(c["doors"]) for c in curtains)}')
    # R1' storey elevation = the model storey placement z (§L1.6); R1 (min minZ of contained walls) is the fallback
    storeys = []
    for s in sorted(set(storey_names)):
        sw = [w for w in walls if w['storey'] == s]
        r1 = min(w['z0'] for w in sw) if sw else None
        pz = selev.get(s)
        if pz is not None:
            storeys.append(dict(name=s, elev=pz, src="R1' storey placement", has_walls=bool(sw)))
            if r1 is not None and abs(r1 - pz) > LEVEL_DIFF_TOL:
                log(f'§LEVEL_R1_DIFF storey={s!r} placement={pz:.4f} R1_min_wall={r1:.4f} diff={r1 - pz:+.4f} m')
        elif sw:
            storeys.append(dict(name=s, elev=r1, src='R1 min wall minZ', has_walls=True))
        else:
            log.gap('GAP:storey_no_walls', s, 'no IfcWall in storey and no storey placement; no datum drawn')
    storeys.sort(key=lambda s: (s['elev'], s['name']))
    for s in storeys:
        log(f"§LEVEL storey={s['name']!r} elev={s['elev']:.4f} m ({s['src']})")
    fnd_st = sorted({e['storey'] for e in els if e['cls'] == 'IfcFooting'})
    if len(fnd_st) != 1:
        log.gap('GAP:foundation_storey', '-', f'storeys with IfcFooting={fnd_st}; need exactly 1')
        fnd = None
    else:
        fnd = fnd_st[0]
    fnd_elev = next((s['elev'] for s in storeys if s['name'] == fnd), None)
    if fnd is not None and not any(s['has_walls'] and s['elev'] > fnd_elev for s in storeys) and any(s['name'] == fnd and s['has_walls'] for s in storeys):
        # R2' (lane §L21): the footings share the only walled storey (a single-storey shed): there is no foundation storey below it; that storey is the grid storey
        log(f"§STOREY_SINGLE footings share the walled storey {fnd!r}: no foundation storey (R2')")
        fnd = None
        fnd_elev = None
    above = [s for s in storeys if s['has_walls'] and (fnd_elev is None or s['elev'] > fnd_elev)]
    grid_storey = above[0]['name'] if above else None
    log(f'§STOREY foundation={fnd!r} grid_storey={grid_storey!r} (R2)')
    # R11 roof element: IfcRoof, else the highest IfcSlab
    roofs = [e for e in els if e['cls'] == 'IfcRoof']
    if not roofs:
        slabs = [e for e in els if e['cls'] == 'IfcSlab']
        if slabs:
            top = max(e['z1'] for e in slabs)
            roofs = [e for e in slabs if e['z1'] == top]
    roof_top = max((e['z1'] for e in roofs), default=None)
    if roof_top is None:
        log.gap('GAP:roof_top', '-', 'no IfcRoof / IfcSlab')
    else:
        log(f'§LEVEL T/ROOF={roof_top:.4f} m from {[r["guid"] for r in roofs]} (R11)')
    # §L1.14 C2: a curtain wall's door parts carry storey 'Unknown' (the parts are not contained in a storey): they stand on the highest storey whose level is at or below the door's base
    for cw in curtains:
        for dg in cw['doors']:
            d = by_el.get(dg)
            if d is None or d['storey'] not in ('', 'Unknown'):
                continue
            below = [st for st in storeys if st['elev'] <= d['z0'] + 0.05]
            if below:
                d['storey'] = below[-1]['name']
                log(f"§STOREY_BY_Z guid={dg} z0={d['z0']:.3f} -> {d['storey']!r} (curtain-wall door part)")
    door_ops = load_door_ops(db_path, door_ops_db, log)
    return dict(els=els, walls=walls, storeys=storeys, foundation=fnd,
                grid_storey=grid_storey, roofs=roofs, roof_top=roof_top, hosts=hosts, opening_of=opening_of, void_host=void_host,
                psets=psets, voided_hosts=voided_hosts, curtains=curtains, by_guid=dict(by_el, **{c['guid']: c for c in curtains}), door_ops=door_ops)


def wall_axis(w):
    """R3: ('y', axis_y, (x0,x1)) for a wall running along X (constant-Y line),
    ('x', axis_x, (y0,y1)) for one running along Y."""
    dx, dy = w['x1'] - w['x0'], w['y1'] - w['y0']
    if dx >= dy:
        return 'y', (w['y0'] + w['y1']) / 2, (w['x0'], w['x1']), dx
    return 'x', (w['x0'] + w['x1']) / 2, (w['y0'], w['y1']), dy


def envelope(walls):
    return (min(w['x0'] for w in walls), max(w['x1'] for w in walls),
            min(w['y0'] for w in walls), max(w['y1'] for w in walls))


def _bears_on(ax, pos, a, b, L, others):
    """R4(a) test: a parallel wall in `others` whose thickness band strictly contains the axis, overlap >= 50 % of L."""
    for f in others:
        fax, _, (fa, fb), _ = wall_axis(f)
        if fax != ax:
            continue
        lo, hi = (f['y0'], f['y1']) if ax == 'y' else (f['x0'], f['x1'])
        if lo < pos < hi and min(b, fb) - max(a, fa) >= BEAR_OVERLAP * L:
            return f['guid']
    return None


def derive_grid(model, log, gaps=True):
    """G1/R3-R6 + §L1.6 M/LB/C2: one building grid from the evidence of every plan storey.
    Returns dict(x=[(label,pos,guids)], y=[...], gridded=set(guids), env)."""
    gs = model['grid_storey']
    fnd = model['foundation']
    fw = [w for w in model['walls'] if w['storey'] == fnd]
    wall_storeys = [s['name'] for s in model['storeys'] if s['has_walls']]
    ent = {'x': [], 'y': []}
    gridded = set()
    ext_guids = set()
    log(f"§GRID_EVIDENCE regime={'footing (R4a on the grid storey)' if fnd else 'no footing (LB1 pset, LB2 continuity, LB3 exterior, LB4 columns)'}")
    for st in plan_storeys(model):
        sname = st['name']
        sw = [w for w in model['walls'] if w['storey'] == sname]
        env = envelope(sw)
        env_all = env
        for cb in curtain_bands(model, st['elev'] + CUT_OFFSET, log).values():   # §L1.14 C3: the curtain facade is part of the exterior envelope
            e_ = cb['env']
            env_all = (min(env_all[0], e_[0]), max(env_all[1], e_[1]), min(env_all[2], e_[2]), max(env_all[3], e_[3]))
        env = env_all
        k = wall_storeys.index(sname)
        adj = [w for w in model['walls'] if w['storey'] in wall_storeys[max(0, k - 1):k] + wall_storeys[k + 1:k + 2]]
        for w in sw:
            strict = _orthogonal(w['v'], w['f'])
            if not (strict or (promote('l117') and _orthogonal_long(w['v'], w['f']))):
                if gaps:
                    log.gap('GAP:wall_not_orthogonal', w['guid'], 'not gridded (R3)')
                continue
            if not strict and gaps:   # §L1.17
                log(f"§ENDFACE_R3 guid={w['guid']} axes from the long faces; end faces off-axis, contour unchanged")
            ax, pos, (a, b), L = wall_axis(w)
            bear = lb = False
            stack = None
            if fnd:
                bear = sname == gs and _bears_on(ax, pos, a, b, L, fw) is not None
            else:
                stated = model['psets'].get((w['guid'], 'LoadBearing'))   # LB1: the model's statement wins
                lb = stated == 'TRUE'
                stack = _bears_on(ax, pos, a, b, L, adj) if stated not in ('TRUE', 'FALSE') else None   # LB2 only unstated
            if ax == 'y':
                ext = abs(w['y0'] - env[2]) <= EXT_FACE_TOL or abs(w['y1'] - env[3]) <= EXT_FACE_TOL
            else:
                ext = abs(w['x0'] - env[0]) <= EXT_FACE_TOL or abs(w['x1'] - env[1]) <= EXT_FACE_TOL
            keep = (bear or ext or lb or stack is not None) and L >= GRID_MIN_WALL_LEN
            log(f"§WALL guid={w['guid']} storey={sname!r} axis={ax}={pos:.4f} len={L:.3f} bear={bear} ext={ext} "
                f"pset_lb={lb} stacked={stack} gridded={keep}")
            if keep:
                ent[ax].append((pos, w['guid']))
                gridded.add(w['guid'])
                if ext:
                    ext_guids.add(w['guid'])
        bands = curtain_bands(model, st['elev'] + CUT_OFFSET, log)   # §L1.14 C6: a curtain-wall facade is an exterior wall: its axis is grid evidence
        env_curt = (min(b['env'][0] for b in bands.values()), max(b['env'][1] for b in bands.values()), min(b['env'][2] for b in bands.values()), max(b['env'][3] for b in bands.values())) if bands else None
        for cwg in sorted(bands):
            x0, x1, y0, y1 = bands[cwg]['env']
            cax = 'y' if (x1 - x0) >= (y1 - y0) else 'x'
            cpos, cL = ((y0 + y1) / 2, x1 - x0) if cax == 'y' else ((x0 + x1) / 2, y1 - y0)
            ex = lambda e: (abs(y0 - e[2]) <= EXT_FACE_TOL or abs(y1 - e[3]) <= EXT_FACE_TOL) if cax == 'y' else (abs(x0 - e[0]) <= EXT_FACE_TOL or abs(x1 - e[1]) <= EXT_FACE_TOL)
            cext = ex(env_all) or ex(env_curt)   # exterior: on the storey envelope, or on the envelope of the curtain bands themselves (the facade)
            ckeep = cext and cL >= GRID_MIN_WALL_LEN
            log(f"§CURTAIN_GRID guid={cwg} storey={sname!r} axis={cax}={cpos:.4f} len={cL:.3f} ext={cext} gridded={ckeep}")
            if ckeep:
                ent[cax].append((cpos, cwg))
                gridded.add(cwg)
                ext_guids.add(cwg)
        for c in sorted((e for e in model['els'] if e['cls'] == 'IfcColumn' and e['storey'] == sname), key=lambda e: e['guid']):
            ca = column_axis(c['v'] + np.array(c['c']))
            if ca is None:
                if gaps:
                    log.gap('GAP:column_not_symmetric', c['guid'], 'plan section neither point-symmetric nor a ring about its vertex mean; not gridded (C2)')
                continue
            cx, cy = ca
            ent['x'].append((cx, c['guid']))
            ent['y'].append((cy, c['guid']))
            gridded.add(c['guid'])
            log(f"§COLUMN_GRID guid={c['guid']} storey={sname!r} centre=({cx:.4f},{cy:.4f}) (C2)")
    out = {}
    primary = False
    for ax in ('x', 'y'):
        clusters = []
        for pos, g in sorted(ent[ax]):
            if clusters and pos - clusters[-1][-1][0] <= GRID_MERGE_TOL:
                clusters[-1].append((pos, g))
            else:
                clusters.append([(pos, g)])
        if len(clusters) > GRID_READABLE_MAX:   # §L1.11: primary lines only
            n0, k = len(clusters), GRID_SUPPORT_MIN
            top = max(len({c[1] for c in cl}) for cl in clusters)
            while True:
                keep = [cl for cl in clusters if len({c[1] for c in cl}) >= k or any(c[1] in ext_guids for c in cl)]
                if len(keep) <= GRID_READABLE_MAX or k > top:
                    break
                k += 1
            primary = True
            log(f"§GRID_PRIMARY axis={ax} lines={n0} -> {len(keep)} support>={k} dropped={n0 - len(keep)}" + ('' if len(keep) <= GRID_READABLE_MAX else f' (only exterior lines remain, above the cap {GRID_READABLE_MAX})'))
            clusters = keep
        lines = []
        for i, cl in enumerate(clusters):
            p = round(sum(c[0] for c in cl) / len(cl), 4)
            lines.append((grid_label(ax, i), p, sorted(c[1] for c in cl)))
        out[ax] = lines
        for lab, p, gs_ in lines:
            log(f'§GRID {lab} axis={ax} pos={p:.4f} m walls={len(gs_)}')
    if primary:   # §L1.11: a wall/column is gridded only when it lies on a kept line of some axis
        on_line = {g for ax in ('x', 'y') for L in out[ax] for g in L[2]}
        gridded = {g for g in gridded if g in on_line}
    out['gridded'] = gridded
    out['env'] = envelope([w for w in model['walls'] if w['storey'] == gs])
    return out


def grid_label(ax, i):
    """R6: numbers on constant-X lines; letters (no I/O) on constant-Y lines."""
    if ax == 'x':
        return str(i + 1)
    letters = [c for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' if c not in ROMAN_SKIP]
    if i < len(letters):
        return letters[i]
    return letters[i // len(letters) - 1] + letters[i % len(letters)]


def door_swing(d):
    """R9: swing side = sign of the leaf offset across the thickness axis.
    Returns (thk_axis 'x'|'y', sign +1/-1) or None."""
    v = d['v']
    if len(v) == 0:
        return None
    v = v - (v.max(0) + v.min(0)) / 2   # §L1.6 P0: about the bbox centre (the Node DB stores meshes about the vertex mean)
    ext = v.max(0) - v.min(0)
    ta = 0 if ext[0] < ext[1] else 1
    vals = np.unique(np.round(v[:, ta], 4))   # §L1.6 P0: 0.1 mm (3 dp flipped -0.2085/+0.2085 to -0.208/+0.209 on web-ifc meshes)
    # the frame/casing is mirror-symmetric about the door centre; the leaf is not
    inner = np.array([x for x in vals if not np.any(np.abs(vals + x) <= LEAF_MIRROR_TOL)])
    if len(inner) == 0:
        return None
    if np.all(inner > 0):
        return ('x' if ta == 0 else 'y', 1)
    if np.all(inner < 0):
        return ('x' if ta == 0 else 'y', -1)
    return None


def _leaf_values(t):
    """R9 leaf test along one axis: coordinates (about the bbox centre) with no mirror partner within 1 mm."""
    t = t - (t.min() + t.max()) / 2
    vals = np.unique(np.round(t, 4))
    inner = [x for x in vals if not np.any(np.abs(vals + x) <= LEAF_MIRROR_TOL)]
    return t, inner


def _components(n, faces):
    """Face-connected vertex sets (union-find over triangle edges)."""
    par = list(range(n))

    def find(a):
        while par[a] != a:
            par[a] = par[par[a]]
            a = par[a]
        return a
    for a, b, c in faces:
        for x, y in ((a, b), (b, c)):
            rx, ry = find(int(x)), find(int(y))
            if rx != ry:
                par[rx] = ry
    return np.array([find(i) for i in range(n)])


def door_hinge(d, op, swing):
    """§L1.2 H1-H5. Returns ('ok', dict(hinge, width, X, Y, closed)) or (gap_code, detail). Never guesses."""
    if op is None:
        return 'GAP:door_hinge', 'no door_operation row; no arc drawn'
    if op['op'] not in SINGLE_SWING:
        return 'GAP:door_hinge', f"operation_type={op['op']} not drawn (H1: single swing only); no arc drawn"
    if not (op['x'] and op['y'] and op['z']) or np.max(np.abs(np.array(op['z']) - [0, 0, 1])) > VERTICAL_TOL:
        return 'GAP:door_hinge', f"placement axes missing or not vertical z={op['z']} (H1); no arc drawn"
    X, Y = np.array(op['x'][:2], float), np.array(op['y'][:2], float)
    ta, sgn = swing                                   # R9 leaf offset (world axis, sign)
    r9 = np.array([sgn, 0.0]) if ta == 'x' else np.array([0.0, sgn])
    if float(np.dot(r9, Y)) <= 0.5:                   # H5: the mesh leaf must sit on the +Y side
        return 'GAP:door_handing_conflict', (f"mesh leaf offset {ta}{sgn:+d} vs IFC +Y={Y.round(6).tolist()} "
                                             f"op={op['op']}; no arc drawn")
    v = d['v']
    t, inner = _leaf_values(v[:, :2] @ Y)
    if not inner:
        return 'GAP:door_swing', 'no leaf along y_axis (H4)'
    seed = np.any(np.abs(np.round(t, 4)[:, None] - np.array(inner)[None, :]) <= 1e-9, axis=1)
    comp = _components(len(v), d['f'])
    leaf = np.isin(comp, np.unique(comp[seed]))      # H4: the mesh components holding a leaf vertex
    w2 = v[leaf, :2] + np.array(d['c'][:2])           # world plan coordinates
    s, tt = w2 @ X, w2 @ Y
    s0, s1, t1 = float(s.min()), float(s.max()), float(tt.max())
    left = op['op'].endswith('LEFT')
    sh = s0 if left else s1                           # H3: LEFT = -X jamb, RIGHT = +X jamb
    hinge = sh * X + t1 * Y                           # at the leaf's +Y face (H4)
    return 'ok', dict(hinge=hinge, width=s1 - s0, X=X, Y=Y, closed=(X if left else -X))


def door_hinge_ifc(d, op):
    """§L1.12: the swing when the mesh gives no leaf offset (R9) but the IFC states everything a swing needs: a single-swing operation type, the placement axes
    (vertical z, X axis-aligned) and the door's OverallWidth. IFC convention: a swinging door opens toward +Y of its placement. The hinge is the LEFT (-X) or RIGHT (+X)
    jamb of the opening: the bbox centre along X -/+ OverallWidth/2, at the bbox centre along Y. Returns ('ok', dict(hinge, width, X, Y, closed)) or (gap_code, detail)."""
    if op is None or op['op'] not in SINGLE_SWING:
        return 'GAP:door_swing', 'leaf offset not found (R9)'
    if not (op['x'] and op['y'] and op['z']) or np.max(np.abs(np.array(op['z']) - [0, 0, 1])) > VERTICAL_TOL:
        return 'GAP:door_swing', 'leaf offset not found (R9); placement axes missing or not vertical, no IFC-convention swing (§L1.12)'
    X, Y = np.array(op['x'][:2], float), np.array(op['y'][:2], float)
    if not (min(abs(X[0]), abs(X[1])) < 1e-6 and min(abs(Y[0]), abs(Y[1])) < 1e-6) or not op.get('w'):
        return 'GAP:door_swing', 'leaf offset not found (R9); axes not axis-aligned or no OverallWidth, no IFC-convention swing (§L1.12)'
    cs = [np.array(c) @ X for c in ((d['x0'], d['y0']), (d['x1'], d['y0']), (d['x1'], d['y1']), (d['x0'], d['y1']))]
    ct = [np.array(c) @ Y for c in ((d['x0'], d['y0']), (d['x1'], d['y0']), (d['x1'], d['y1']), (d['x0'], d['y1']))]
    sc, tc = (min(cs) + max(cs)) / 2, (min(ct) + max(ct)) / 2
    w = float(op['w'])
    left = op['op'].endswith('LEFT')
    sh = sc - w / 2 if left else sc + w / 2
    return 'ok', dict(hinge=sh * X + tc * Y, width=w, X=X, Y=Y, closed=(X if left else -X))


# ─────────────────────────────── DXF ───────────────────────────────

def _stable_classes(doc):
    """§L1.3 F1 (R13 across processes): ezdxf adds one CLASS per DXF type in use by iterating a set
    (hash order, salted per process). Register them first in a fixed order: ezdxf's REQUIRED_CLASSES
    list, then the types in use sorted. ClassesSection.register skips existing keys, so the save-time
    call adds nothing in hash order."""
    from ezdxf.sections.classes import REQUIRED_CLASSES, REQ_R2004
    for name in REQUIRED_CLASSES.get(doc.dxfversion, REQ_R2004):
        doc.classes.add_class(name)
    for name in sorted(doc.entitydb.dxf_types_in_use()):
        doc.classes.add_class(name)


def _save(doc, path):
    _stable_classes(doc)
    doc.saveas(path)


def new_doc():
    ezdxf.options.write_fixed_meta_data_for_testing = True   # R13
    doc = ezdxf.new('R2010', setup=True)
    doc.units = ezdxf.units.MM
    doc.header['$INSUNITS'] = 4
    doc.header['$MEASUREMENT'] = 1
    for name, (col, lw, lt) in LAYERS.items():
        doc.layers.add(name, color=col, lineweight=lw, linetype=lt)
    doc.header['$LTSCALE'] = SCALE / 2
    ds = doc.dimstyles.new('STD100')
    ds.dxf.dimscale = SCALE
    ds.dxf.dimtxt = TXT_DIM
    ds.dxf.dimasz = 1.2
    ds.dxf.dimtsz = 0
    ds.set_arrows(blk='ARCHTICK')
    ds.dxf.dimexo = 1.5
    ds.dxf.dimexe = 1.5
    ds.dxf.dimdec = 0
    ds.dxf.dimgap = DIM_GAP
    ds.dxf.dimtad = 1
    ds.dxf.dimtih = 0
    ds.dxf.dimtoh = 0
    ds.dxf.dimlunit = 2
    ds.dxf.dimzin = 8
    ds.dxf.dimdle = 1.5
    doc.appids.new('BIMGUID')
    return doc


def _tag(ent, guid):
    if guid:
        ent.set_xdata('BIMGUID', [(1000, guid)])


def _text(msp, s, pos, h, layer, align=TextEntityAlignment.MIDDLE_CENTER, rot=0, guid=None):
    t = msp.add_text(s, height=h * SCALE, rotation=rot, dxfattribs={'layer': layer})
    t.set_placement(pos, align=align)
    _tag(t, guid)
    return t


def _tiers(pos):
    """§L1.10: stagger tier of each grid line position (mm), greedy in ascending position: the lowest tier with no earlier line of that tier closer than
    BUBBLE_MIN_SPACING. Returned aligned to the input order."""
    t = {}
    for i in sorted(range(len(pos)), key=lambda i: (pos[i], i)):
        k = 0
        while any(t[j] == k and abs(pos[j] - pos[i]) < BUBBLE_MIN_SPACING for j in t):
            k += 1
        t[i] = k
    return [t[i] for i in range(len(pos))]


def _bubble(msp, cx, cy, label):
    msp.add_circle((cx, cy), BUBBLE_R * SCALE, dxfattribs={'layer': 'A-GRID', 'linetype': 'Continuous'})
    _text(msp, label, (cx, cy), TXT_BUBBLE, 'A-GRID')


def _dim(msp, p1, p2, base, angle, log, tag, outward=(0, 1), at=False):
    """at: the value's place from _dim_run (None = above its line); False = R7 alone."""
    meas = math.hypot(p2[0] - p1[0], p2[1] - p1[1])
    need = (len(f'{meas:.0f}') * 0.9 * TXT_DIM + 1.0) * SCALE   # text width + margin, model mm
    kw = {}
    if at is not False:
        if at is not None:
            kw = dict(location=at, override={'dimtmove': 1})
    elif meas < need:   # R7 narrow: text moved outward by DIM_NARROW, leader to the dim line
        if angle == 0:
            mid = ((p1[0] + p2[0]) / 2, base[1] + outward[1] * DIM_NARROW * SCALE)
        else:
            mid = (base[0] + outward[0] * DIM_NARROW * SCALE, (p1[1] + p2[1]) / 2)
        kw = dict(location=mid, override={'dimtmove': 1})
    d = msp.add_linear_dim(base=base, p1=p1, p2=p2, angle=angle, dimstyle='STD100',
                           dxfattribs={'layer': 'A-ANNO-DIMS'}, **kw)
    d.render()
    log(f'§DIM {tag} p1=({p1[0]:.2f},{p1[1]:.2f}) p2=({p2[0]:.2f},{p2[1]:.2f}) value={meas:.2f}')
    return meas


def _dim_run(msp, jobs, log):
    """bim-ootb SPEC_SHEETS §11.1 (= std2d.js dimRun): the values of one view's dimensions placed before any is written; jobs = (p1, p2, base, angle, tag, outward).
    A value that fits stands above its line (STD100: dimtad 1, dimgap); a narrow one (R7) starts DIM_NARROW outward and, if its box meets a value already
    placed (DIM_GAP clear), slides along its line to the nearest free spot (just before / after each box it meets; least shift, a tie to +). STATED METHOD."""
    cl, ht, up, placed, J = DIM_GAP * SCALE, TXT_DIM * SCALE / 2, (DIM_GAP + TXT_DIM / 2) * SCALE, [], []

    def box_at(c, j):
        return ((c[0] - j['hw'], c[1] - ht, c[0] + j['hw'], c[1] + ht) if j['ax'] == 0 else (c[0] - ht, c[1] - j['hw'], c[0] + ht, c[1] + j['hw']))

    def hits(a, b):
        return b[0] < a[2] + cl - 1e-6 and a[0] < b[2] + cl - 1e-6 and b[1] < a[3] + cl - 1e-6 and a[1] < b[3] + cl - 1e-6
    for p1, p2, base, angle, tag, outward in jobs:
        meas = math.hypot(p2[0] - p1[0], p2[1] - p1[1])
        v = f'{meas:.0f}'
        j = dict(p1=p1, p2=p2, base=base, angle=angle, tag=tag, outward=outward, v=v, ax=0 if angle == 0 else 1,
                 hw=len(v) * 0.9 * TXT_DIM * SCALE / 2, narrow=meas < (len(v) * 0.9 * TXT_DIM + 1.0) * SCALE, at=None)
        if not j['narrow']:
            m = ((p1[0] + p2[0]) / 2, base[1] + up) if j['ax'] == 0 else (base[0] - up, (p1[1] + p2[1]) / 2)
            placed.append(box_at(m, j))
        J.append(j)
    for j in [j for j in J if j['narrow']]:
        p1, p2, base, o, ax = j['p1'], j['p2'], j['base'], j['outward'], j['ax']
        c0 = ((p1[0] + p2[0]) / 2, base[1] + o[1] * DIM_NARROW * SCALE) if ax == 0 else (base[0] + o[0] * DIM_NARROW * SCALE, (p1[1] + p2[1]) / 2)
        b0, cr, sh = box_at(c0, j), 1 - ax, [0]
        for b in placed:
            if b[cr] < b0[cr + 2] + cl and b0[cr] < b[cr + 2] + cl:
                sh += [b[ax] - cl - j['hw'] - c0[ax], b[ax + 2] + cl + j['hw'] - c0[ax]]
        sh.sort(key=lambda c: (abs(c), -c))
        at = (lambda c: (c0[0] + c, c0[1]) if ax == 0 else (c0[0], c0[1] + c))
        s = next(c for c in sh if not any(hits(box_at(at(c), j), b) for b in placed))
        j['at'] = at(s)
        placed.append(box_at(j['at'], j))
        if s != 0:
            log(f"§DIM_TEXT_SLID {j['tag']} value={j['v']} along={s / SCALE:.2f}")
    for j in J:
        _dim(msp, j['p1'], j['p2'], j['base'], j['angle'], log, j['tag'], j['outward'], at=j['at'])


def _run_ends(runs, env_ends):
    """R8: ends of the union of the wall runs on a face (runs within 1 mm merge),
    plus the envelope corners."""
    merged = []
    for a, b in sorted(runs):
        if merged and a - merged[-1][1] <= PT_MERGE * 1000:
            merged[-1][1] = max(merged[-1][1], b)
        else:
            merged.append([a, b])
    pts = sorted({round(v, 2) for ab in merged for v in ab} | {round(v, 2) for v in env_ends})
    out = []
    for v in pts:
        if not out or v - out[-1] > PT_MERGE * 1000:
            out.append(v)
    return out


def _slice_poly(e, z):
    """Plan section of element e's world mesh at height z -> shapely geometry (m), or None."""
    if len(e['v']) == 0 or len(e['f']) == 0:
        return None
    seg = slice_mesh(e['v'] + np.array(e['c']), e['f'], z)
    polys = []
    for ch in chain_segments(seg):
        if len(ch) < 3:
            continue
        P = Polygon([(float(p[0]), float(p[1])) for p in ch])
        if not P.is_valid:
            P = make_valid(P)
        if P.area > 0:
            polys.append(P)
    return unary_union(polys) if polys else None


def _hole(w, e, cache):
    """§L1.6 O1(b)/O2: the void of wall w around opening e, measured in w's own mesh sliced at e's mid-height, along the
    wall centre line: (a0, a1) in m along the wall axis, or None when e's centre is not in a hole bounded on both sides."""
    zm = round((e['z0'] + e['z1']) / 2, 6)
    key = (w['guid'], zm)
    if key not in cache:
        cache[key] = _slice_poly(w, zm)
    U = cache[key]
    if U is None:
        return None
    ax, pos, (wa, wb), _ = wall_axis(w)
    oc = (e['x0'] + e['x1']) / 2 if ax == 'y' else (e['y0'] + e['y1']) / 2
    line = LineString([(wa - 1, pos), (wb + 1, pos)] if ax == 'y' else [(pos, wa - 1), (pos, wb + 1)])
    inter = U.intersection(line)
    k = 0 if ax == 'y' else 1
    ivs = []
    for g in getattr(inter, 'geoms', [inter]):
        if g.is_empty or g.geom_type != 'LineString':
            continue
        cs = [c[k] for c in g.coords]
        ivs.append((min(cs), max(cs)))
    if any(a <= oc <= b for a, b in ivs):
        return None
    left = [b for a, b in ivs if b <= oc]
    right = [a for a, b in ivs if a >= oc]
    if not left or not right:
        return None
    return (max(left), min(right))


def resolve_hosts(model, log):
    """§L1.6 O1: host of every IfcDoor/IfcWindow. (a) authored rel_fills_host; (b) else the one wall whose own mesh has a
    void at the opening (mesh_void). Sets model['host_all'], model['host_src'], model['hole'] (along-wall gap, m)."""
    cache = {}
    walls = model['walls']
    host_all, host_src, hole = {}, {}, {}
    n = {'ifc': 0, 'mesh_void': 0, 'none': 0, 'ambiguous': 0}
    for e in model['els']:
        if e['cls'] not in OPENINGS:
            continue
        g = e['guid']
        h = model['hosts'].get(g)
        if h is not None:
            hw = model['by_guid'].get(h)
            host_all[g], host_src[g] = h, ('ifc_part' if (hw is not None and hw['cls'] == 'IfcCurtainWall') else 'ifc')   # §L1.14 C2
            n['ifc'] += 1
            if hw is not None and hw['cls'] in WALLS:
                hv = _hole(hw, e, cache)
                if hv is not None:
                    hole[g] = (hv, 'mesh_hole')
                else:
                    o = model['by_guid'].get(model['opening_of'].get(g))
                    src_e, src = (o, 'opening_bbox') if o is not None else (e, 'filling_bbox')
                    ax = wall_axis(hw)[0]
                    hole[g] = (((src_e['x0'], src_e['x1']) if ax == 'y' else (src_e['y0'], src_e['y1'])), src)
            continue
        cx, cy, cz = (e['x0'] + e['x1']) / 2, (e['y0'] + e['y1']) / 2, (e['z0'] + e['z1']) / 2
        cand = []
        for w in walls:
            if not (w['x0'] - HOST_TOL <= cx <= w['x1'] + HOST_TOL and w['y0'] - HOST_TOL <= cy <= w['y1'] + HOST_TOL
                    and w['z0'] < cz < w['z1']):
                continue
            hv = _hole(w, e, cache)
            if hv is not None:
                cand.append((w['guid'], hv))
        if len(cand) == 1:
            host_all[g], host_src[g] = cand[0][0], 'mesh_void'
            hole[g] = (cand[0][1], 'mesh_hole')
            n['mesh_void'] += 1
        elif not cand:
            log.gap('GAP:opening_no_host', g, f"{e['cls']} storey={e['storey']!r}: no rel_fills_host row and no wall has a void at it")
            n['none'] += 1
        else:
            log.gap('GAP:opening_no_host', g, f"{e['cls']}: {len(cand)} walls have a void at it {[c[0] for c in cand]} (ambiguous)")
            n['ambiguous'] += 1
    log(f"§HOSTS openings={sum(n.values())} ifc={n['ifc']} mesh_void={n['mesh_void']} none={n['none']} ambiguous={n['ambiguous']} (O1)")
    model['host_all'], model['host_src'], model['hole'] = host_all, host_src, hole


def _overlap(pts, R, k):
    """O2: the pieces of a contour (mm) inside the gap rectangle that are wall, not a rounding sliver: area > 1 mm² and
    longer than 1 mm along the wall (k = 0: wall along X, 1: along Y)."""
    P = Polygon(pts)
    if not P.is_valid:
        P = make_valid(P)
    I = P.intersection(R)
    out = []
    for g in getattr(I, 'geoms', [I]):
        if g.geom_type == 'Polygon' and g.area > GAP_MIN_AREA and g.bounds[2 + k] - g.bounds[k] > PT_MERGE * 1000:
            out.append(g)
    return P, out


def _plan_orthogonal(contours, rect, k):
    """O2: inside the gap rectangle, every edge of the host's plan contour longer than 1 mm is X- or Y-aligned (within
    1e-3); mitred corners elsewhere on the wall do not matter."""
    R = box(*rect)
    for pts in contours:
        for g in _overlap(pts, R, k)[1]:
            q = list(g.exterior.coords)[:-1]
            for (x0, y0), (x1, y1) in zip(q, q[1:] + q[:1]):
                L = math.hypot(x1 - x0, y1 - y0)
                if L > 1.0 and abs(x1 - x0) > 1e-3 * L and abs(y1 - y0) > 1e-3 * L:
                    return False
    return True


def _subtract(contours, rect, k):
    """O2: wall contour polygons (mm) minus the gap rectangle; unchanged when no wall piece lies in it (_overlap)."""
    R = box(*rect)
    out, changed = [], False
    for pts in contours:
        P, ov = _overlap(pts, R, k)
        if not ov:
            out.append(pts)
            continue
        changed = True
        D = P.difference(R)
        for g in getattr(D, 'geoms', [D]):
            if g.geom_type != 'Polygon' or g.area < GAP_MIN_AREA:
                continue
            out.append([(round(x, 2), round(y, 2)) for x, y in list(g.exterior.coords)[:-1]])
    return out, changed


def plan_openings(model, storey, cut_z, cut_walls, polys, log):
    """§L1.6 O2/O3 for one plan: cut the gap of every storey door/window in its host's contour (polys: guid -> [pts mm]).
    Returns [(element, pos)] for the O3 symbols."""
    res = []
    for e in model['els']:
        if e['cls'] not in OPENINGS or e['storey'] != storey['name']:
            continue
        g = e['guid']
        pos = 'above' if e['z0'] >= cut_z else ('below' if e['z1'] <= cut_z else 'cut')
        h = model['host_all'].get(g)
        if h is None:
            log(f"§OPENING guid={g} cls={e['cls']} host=None pos={pos} gap=none")
            res.append((e, pos))
            continue
        hw = model['by_guid'].get(h)
        if hw is None and h in model['voided_hosts']:
            log(f"§OPENING guid={g} cls={e['cls']} host={h} host_source={model['host_src'][g]} pos={pos} gap=host_voided (§L1.7 V1)")
            res.append((e, pos))
            continue
        if hw is None:
            log.gap('GAP:opening_host_no_geometry', g, f'host={h} has no mesh/bbox in the DB (not drawn on any plan)')
            res.append((e, pos))
            continue
        if hw['cls'] == 'IfcCurtainWall':   # §L1.14 C2: the gap in the curtain band, from the door's own extent along the run
            band = model.get('_cb', {}).get(round(cut_z, 6), {}).get('out', {}).get(h)
            if band is None:
                log.gap('GAP:opening_host_not_cut', g, f'host={h} curtain wall not drawn at cut_z={cut_z:.3f}')
                res.append((e, pos))
                continue
            r = band['rect']
            ax = 'y' if (r[2] - r[0]) >= (r[3] - r[1]) else 'x'
            a0, a1 = (e['x0'], e['x1']) if ax == 'y' else (e['y0'], e['y1'])
            rect = (mm(a0), r[1] - GAP_ACROSS * 1000, mm(a1), r[3] + GAP_ACROSS * 1000) if ax == 'y' else (r[0] - GAP_ACROSS * 1000, mm(a0), r[2] + GAP_ACROSS * 1000, mm(a1))
            k = 0 if ax == 'y' else 1
            polys[h], changed = _subtract(polys.get(h, []), rect, k)
            log(f"§OPENING guid={g} cls={e['cls']} host={h} host_source={model['host_src'][g]} pos={pos} gap={'drawn' if changed else 'in_cut'} "
                f"along=({a0 * 1000:.2f},{a1 * 1000:.2f}) from=part_bbox")
            res.append((e, pos))
            continue
        if hw['cls'] not in WALLS:
            log.gap('GAP:opening_host_not_wall', g, f"host={h} class={hw['cls']}")
            res.append((e, pos))
            continue
        if h not in cut_walls:
            log.gap('GAP:opening_host_not_cut', g, f'host={h} z=({hw["z0"]:.3f},{hw["z1"]:.3f}) cut_z={cut_z:.3f}')
            res.append((e, pos))
            continue
        (a0, a1), hsrc = model['hole'][g]
        ax = wall_axis(hw)[0]
        if ax == 'y':
            rect = (mm(a0), mm(hw['y0'] - GAP_ACROSS), mm(a1), mm(hw['y1'] + GAP_ACROSS))
        else:
            rect = (mm(hw['x0'] - GAP_ACROSS), mm(a0), mm(hw['x1'] + GAP_ACROSS), mm(a1))
        k = 0 if ax == 'y' else 1
        if not _plan_orthogonal(polys.get(h, []), rect, k):
            log.gap('GAP:opening_host_not_orthogonal', g, f'host={h}: its plan contour inside the gap has an edge neither X- nor Y-aligned')
            res.append((e, pos))
            continue
        polys[h], changed = _subtract(polys.get(h, []), rect, k)
        log(f"§OPENING guid={g} cls={e['cls']} host={h} host_source={model['host_src'][g]} pos={pos} "
            f"gap={'drawn' if changed else 'in_cut'} along=({a0 * 1000:.2f},{a1 * 1000:.2f}) from={hsrc}")
        res.append((e, pos))
    return res


def curtain_bands(model, cut_z, log=None):
    """§L1.14 C1: per curtain wall, the union of its parts' sections at the cut plane is drawn as ONE band when it is thin (<= CURTAIN_MAX_THICK) and at least twice as long;
    else GAP:curtainwall_not_a_run. Returns {guid: dict(rect=[x0,y0,x1,y1] mm, env=(x0,x1,y0,y1) m, parts=n, cut=n)}. Cached per cut plane; logs once."""
    cache = model.setdefault('_cb', {})
    key = round(cut_z, 6)
    if key not in cache:
        out, lines, gaps = {}, [], []
        for cw in model['curtains']:
            if not (cw['z0'] < cut_z < cw['z1']):
                continue
            pts, n = [], 0
            for k in cw['parts']:
                if not (k['z0'] < cut_z < k['z1']) or len(k['v']) == 0 or len(k['f']) == 0:
                    continue
                for ch in chain_segments(slice_mesh(k['v'] + np.array(k['c']), k['f'], cut_z)):
                    if len(ch) >= 3:
                        pts.extend((float(q[0]), float(q[1])) for q in ch)
                        n += 1
            if not pts:
                continue
            x0, x1 = min(q[0] for q in pts), max(q[0] for q in pts)
            y0, y1 = min(q[1] for q in pts), max(q[1] for q in pts)
            thin, length = min(x1 - x0, y1 - y0), max(x1 - x0, y1 - y0)
            if thin <= CURTAIN_MAX_THICK and length >= 2 * thin:
                out[cw['guid']] = dict(rect=[mm(x0), mm(y0), mm(x1), mm(y1)], env=(x0, x1, y0, y1), parts=len(cw['parts']), cut=n)
                lines.append(f"§CURTAIN guid={cw['guid']} cut_z={cut_z:.3f} rect=({mm(x0):.2f},{mm(y0):.2f})-({mm(x1):.2f},{mm(y1):.2f}) parts={len(cw['parts'])} cut={n}")
            else:
                gaps.append(('GAP:curtainwall_not_a_run', cw['guid'], f'section at cut_z={cut_z:.3f} is {thin * 1000:.0f} x {length * 1000:.0f} mm (band needs thickness <= {CURTAIN_MAX_THICK * 1000:.0f} and length >= 2 x thickness); not drawn'))
        cache[key] = dict(out=out, lines=lines, gaps=gaps, emitted=False)
    c = cache[key]
    if log and not c['emitted']:   # the first caller with a log writes the lines (derive_grid runs before the plans)
        c['emitted'] = True
        for ln in c['lines']:
            log(ln)
        for g in c['gaps']:
            log.gap(*g)
    return c['out']


def building_env(model, gs, g_el, log=None):
    """The exterior envelope used by the elevations/section: the walls of the grid storey plus the curtain-wall bands at its cut plane (§L1.14 C3: a curtain facade IS the edge)."""
    env = envelope([w for w in model['walls'] if w['storey'] == gs])
    for c in curtain_bands(model, g_el + CUT_OFFSET, log).values():
        e = c['env']
        env = (min(env[0], e[0]), max(env[1], e[1]), min(env[2], e[2]), max(env[3], e[3]))
    return env


def _stair_els(db_path):
    """§STAIR_FLIGHT: the stair / flight meshes (load_model reads no stairs; the plan draws them from section_cut). Same joins and decoding as load_model."""
    con = model_db.connect(db_path)
    rows = con.execute(
        """SELECT m.guid, m.ifc_class, r.minX, r.maxX, r.minY, r.maxY, r.minZ, r.maxZ, COALESCE(t.center_x,0), COALESCE(t.center_y,0), COALESCE(t.center_z,0), b.vertices, b.faces
           FROM elements_meta m JOIN m_bbox r ON r.guid = m.guid
           LEFT JOIN element_transforms t ON t.guid = m.guid
           LEFT JOIN element_instances i ON i.guid = m.guid
           LEFT JOIN m_geom b ON b.geometry_hash = i.geometry_hash
           WHERE m.ifc_class IN ('IfcStair','IfcStairFlight') ORDER BY m.guid""").fetchall()
    con.close()
    out = []
    for (g, cls, x0, x1, y0, y1, z0, z1, cx, cy, cz, vb, fb) in rows:
        if not vb or not fb:
            continue
        out.append(dict(guid=g, cls=cls, x0=x0, x1=x1, y0=y0, y1=y1, z0=z0, z1=z1, c=(cx, cy, cz),
                        v=np.frombuffer(vb, dtype=np.float32).reshape(-1, 3).astype(np.float64), f=np.frombuffer(fb, dtype=np.int32).reshape(-1, 3)))
    return out


def stair_flight(e):
    """§STAIR_FLIGHT (bim-ootb SPEC_SHEETS §10.14, = std2d.js stairFlight): the WHOLE flight in plan from its own mesh. Steps = up-faces grouped by height (mm);
    a step is SEEN when its area centroid lies in no up-face of a higher step. rise = median spacing of the seen heights, risers = round(z span / rise), going = median
    plan distance between consecutive seen centroids. Footprint = union of the face projections (outer ring); walk line = seen centroids (collinear dropped), both ends
    extended along the line to the footprint's edge. Returns dict(ring, walk, risers, rise, going, seen) in mm, or None."""
    V = e['v'] + np.array(e['c'])
    by_z, tris, proj = {}, [], []
    for fa in e['f']:
        P = [V[int(i)] for i in fa]
        u, w = P[1] - P[0], P[2] - P[0]
        n = np.cross(u, w)
        l = float(np.linalg.norm(n))
        if not l > 1e-12 or abs(n[2]) / l < 1e-6:
            continue
        T = [(mm(p[0]), mm(p[1])) for p in P]
        proj.append(T)
        if n[2] / l < 0.99:
            continue
        zc = float(P[0][2] + P[1][2] + P[2][2]) / 3
        k = int(math.floor(zc * 1000 + 0.5))
        tris.append((k, T))
        o = by_z.setdefault(k, [0.0, 0.0, 0.0, 0.0])
        ar = abs(float(n[2])) / 2
        o[0] += ar
        o[1] += ar * (T[0][0] + T[1][0] + T[2][0]) / 3
        o[2] += ar * (T[0][1] + T[1][1] + T[2][1]) / 3
        o[3] += ar * zc * 1000
    if not tris:
        return None

    def in_tri(p, T):
        d = lambda a, b, c: (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
        s1, s2, s3 = d(T[0], T[1], p), d(T[1], T[2], p), d(T[2], T[0], p)
        return not ((s1 < 0 or s2 < 0 or s3 < 0) and (s1 > 0 or s2 > 0 or s3 > 0))
    steps = [(k, by_z[k][3] / by_z[k][0], (by_z[k][1] / by_z[k][0], by_z[k][2] / by_z[k][0])) for k in sorted(by_z)]
    seen = [s for s in steps if not any(t[0] > s[0] and in_tri(s[2], t[1]) for t in tris)]

    def med(a):
        b = sorted(a)
        return b[(len(b) - 1) // 2] if b else None
    rise = med([seen[i + 1][1] - seen[i][1] for i in range(len(seen) - 1)])
    going = med([math.hypot(seen[i + 1][2][0] - seen[i][2][0], seen[i + 1][2][1] - seen[i][2][1]) for i in range(len(seen) - 1)])
    U = unary_union([Polygon(T) for T in proj if Polygon(T).area > 0])
    big = max(list(U.geoms) if hasattr(U, 'geoms') else [U], key=lambda g: g.area) if not U.is_empty else None
    if big is None or len(seen) < 2 or not (rise and rise > 0):
        return None
    ring = _drop_collinear([(float(x), float(y)) for x, y in list(big.exterior.coords)[:-1]])
    walk = [seen[0][2]]
    for s in seen[1:]:
        q = walk[-1]
        if math.hypot(s[2][0] - q[0], s[2][1] - q[1]) > 1e-6:
            walk.append(s[2])
    W = [walk[0]]
    for i in range(1, len(walk) - 1):
        a, b, c = W[-1], walk[i], walk[i + 1]
        cr = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
        L = math.hypot(c[0] - a[0], c[1] - a[1]) or 1
        if abs(cr) / L > COLLINEAR_TOL:
            W.append(b)
    W.append(walk[-1])

    def reach(a, b):   # the farthest footprint edge along a -> b beyond b
        d = (b[0] - a[0], b[1] - a[1])
        L = math.hypot(*d) or 1
        u = (d[0] / L, d[1] / L)
        best = 0.0
        for i in range(len(ring)):
            p, q = ring[i], ring[(i + 1) % len(ring)]
            e2 = (q[0] - p[0], q[1] - p[1])
            den = u[0] * e2[1] - u[1] * e2[0]
            if abs(den) < 1e-12:
                continue
            t = ((p[0] - b[0]) * e2[1] - (p[1] - b[1]) * e2[0]) / den
            s = ((p[0] - b[0]) * u[1] - (p[1] - b[1]) * u[0]) / den
            if t > 1e-9 and -1e-9 <= s <= 1 + 1e-9:
                best = max(best, t)
        return (round(b[0] + u[0] * best, 2), round(b[1] + u[1] * best, 2))
    if len(W) >= 2:
        W[0] = reach(W[1], W[0])
        W[-1] = reach(W[-2], W[-1])
    span = mm(e['z1'] - e['z0'])
    return dict(ring=ring, walk=W, rise=round(rise, 2), going=round(going, 2), risers=int(math.floor(span / rise + 0.5)), seen=len(seen))


def stair_flights_plan(msp, model, storey, db_path, log):
    """§STAIR_FLIGHT: every flight whose mesh base lies on this storey (storey elev - 2 mm <= z0 < the next storey's elev), on A-FLOR-STRS-OVHD (= std2d.js)."""
    ups = sorted(s['elev'] for s in model['storeys'] if s['elev'] is not None and s['elev'] > storey['elev'] + 0.002)
    top = ups[0] if ups else float('inf')
    flights = []
    for e in _stair_els(db_path):
        if not (e['z0'] >= storey['elev'] - 0.002 and e['z0'] < top):
            continue
        f = stair_flight(e)
        if f is None:
            log(f"§STAIR_FLIGHT guid={e['guid']} storey={storey['name']!r} none (no seen steps in its mesh)")
            continue
        _tag(msp.add_lwpolyline(f['ring'], close=True, dxfattribs={'layer': 'A-FLOR-STRS-OVHD'}), e['guid'])
        _tag(msp.add_lwpolyline(f['walk'], close=False, dxfattribs={'layer': 'A-FLOR-STRS-OVHD'}), e['guid'])
        xs, ys = [p[0] for p in f['ring']], [p[1] for p in f['ring']]
        wl = sum(math.hypot(f['walk'][i][0] - f['walk'][i - 1][0], f['walk'][i][1] - f['walk'][i - 1][1]) for i in range(1, len(f['walk'])))
        log(f"§STAIR_FLIGHT guid={e['guid']} storey={storey['name']!r} risers={f['risers']} rise_mm={f['rise']:.2f} going_mm={f['going']:.2f} seen={f['seen']} "
            f"box=({min(xs):.2f},{min(ys):.2f})-({max(xs):.2f},{max(ys):.2f}) start=({f['walk'][0][0]:.2f},{f['walk'][0][1]:.2f}) walk_m={wl / 1000:.3f} z={e['z0']:.3f}..{e['z1']:.3f}")
        flights.append(e)
    stair_landings(msp, model, flights, storey, log)


def stair_landings(msp, model, flights, storey, log):
    """§STAIR_LANDING (bim-ootb SPEC_SHEETS §10.22, G8.3; = std2d.js stairLandings): a slab no plan's slab window takes (a half landing) is drawn with the flight it
    serves: its top strictly inside the flight's z range (z0 < top < z1 - 2 mm) and its plan box touching the flight's (gap <= 2 mm). R11's fallback roof (the highest
    IfcSlab when there is no IfcRoof) is not excluded: on Clinic it IS the landings. Footprint = the union of its face projections (outer ring), as the flight's;
    at = the box centre when inside the ring (the reader's @LANDING mark point), else none."""
    if not flights:
        return
    T = 0.002
    in_win = lambda e: any(s['elev'] is not None and s['elev'] - SLAB_TOP_BELOW <= e['z1'] <= s['elev'] + SLAB_TOP_ABOVE for s in model['storeys'])
    touch = lambda a, b: max(a['x0'] - b['x1'], b['x0'] - a['x1']) <= T and max(a['y0'] - b['y1'], b['y0'] - a['y1']) <= T
    for e in sorted((e for e in model['els'] if e['cls'] == 'IfcSlab' and len(e['v']) and len(e['f']) and not in_win(e)), key=lambda e: e['guid']):
        fl = sorted((f for f in flights if f['z0'] < e['z1'] < f['z1'] - T and touch(e, f)), key=lambda f: f['guid'])
        if not fl:
            continue
        fl = fl[0]
        V = e['v'] + np.array(e['c'])
        polys = []
        for fa in e['f']:
            P = [(mm(V[int(i)][0]), mm(V[int(i)][1])) for i in fa]
            if abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[0][0])) > 1e-9:
                polys.append(Polygon(P))
        U = unary_union([p for p in polys if p.area > 0]) if polys else None
        big = max(list(U.geoms) if hasattr(U, 'geoms') else [U], key=lambda g: g.area) if U is not None and not U.is_empty else None
        if big is None:
            log(f"§STAIR_LANDING guid={e['guid']} storey={storey['name']!r} flight={fl['guid']} none (no plan footprint in its mesh)")
            continue
        ring = _drop_collinear([(float(x), float(y)) for x, y in list(big.exterior.coords)[:-1]])
        xs, ys = [p[0] for p in ring], [p[1] for p in ring]
        c = ((min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2)
        inside = False
        j = len(ring) - 1
        for i in range(len(ring)):
            a, b = ring[i], ring[j]
            if (a[1] > c[1]) != (b[1] > c[1]) and c[0] < (b[0] - a[0]) * (c[1] - a[1]) / (b[1] - a[1]) + a[0]:
                inside = not inside
            j = i
        _tag(msp.add_lwpolyline(ring, close=True, dxfattribs={'layer': 'A-FLOR-STRS-OVHD'}), e['guid'])
        at = f"({c[0]:.2f},{c[1]:.2f})" if inside else 'none'
        log(f"§STAIR_LANDING guid={e['guid']} storey={storey['name']!r} flight={fl['guid']} box=({min(xs):.2f},{min(ys):.2f})-({max(xs):.2f},{max(ys):.2f}) at={at} z={e['z0']:.3f}..{e['z1']:.3f}")


def write_plan(model, grid, storey, view, db_path, out_path, log):
    """G1-G3, G5-G7 for one storey (+ §L1.6 O/C)."""
    log(f"§VIEW {view} storey={storey['name']!r} elev={storey['elev']:.4f}")
    doc = new_doc()
    msp = doc.modelspace()
    cut_z = storey['cut'] if 'cut' in storey else storey['elev'] + CUT_OFFSET
    if storey.get('foundation'):
        log(f"§FDN_PLAN storey={storey['name']!r} elev={storey['elev']:.4f} cut_z={cut_z:.3f} by={storey['by']} walls_cut={storey['walls_cut']}/{storey['walls']} "
            f"(STATED METHOD half the lowest foundation wall top above the level, under the {CUT_OFFSET} m cut; basis: every foundation wall reads as cut; YELLOW default)")
        if storey['walls_cut'] < storey['walls']:
            log(f"§FDN_PLAN_FALSIFIED storey={storey['name']!r} walls_cut={storey['walls_cut']}/{storey['walls']}: a foundation wall is not cut at {cut_z:.3f}")
    cut = run_section_cut(db_path, cut_z=cut_z)
    # §L1.5 P1: every element the cut plane cuts (section_cut CUT: minZ < cut_z < maxZ), whatever its storey
    cut = sorted([c for c in cut if c.category == 'CUT' and c.ifc_class in PLAN_CUT_CLASSES], key=lambda c: c.guid)
    sw = [w for w in model['walls'] if w['z0'] < cut_z < w['z1']]
    other = sorted(f"{w['guid']}@{w['storey']}" for w in sw if w['storey'] != storey['name'])
    log(f"§PLAN_CUT view={view} cut_z={cut_z:.3f} walls={len(sw)} (other-storey walls={len(other)}: {' '.join(other)})")
    # bim-ootb SPEC_SHEETS §ROUND-TRIP-CLOSING G2: a slab in the storey's window thinner than SLAB_MIN_THICK is a floor finish, not drawn on the plan: said by name (= std2d.js)
    roof_g0 = {r['guid'] for r in model['roofs']}
    for e in sorted((e for e in model['els'] if e['cls'] == 'IfcSlab' and e['guid'] not in roof_g0 and storey['elev'] - SLAB_TOP_BELOW <= e['z1'] <= storey['elev'] + SLAB_TOP_ABOVE
                     and e['z1'] - e['z0'] < SLAB_MIN_THICK), key=lambda e: e['guid']):
        log(f"§SLAB_FINISH storey={storey['name']!r} guid={e['guid']} thick={e['z1'] - e['z0']:.3f} top={e['z1']:.3f} (thinner than SLAB_MIN_THICK {SLAB_MIN_THICK} m: a finish, not drawn on the plan, §D70)")
    curt = curtain_bands(model, cut_z, log)   # §L1.14
    env = envelope(sw)
    for c in curt.values():   # C3: a curtain-wall facade is part of the plan envelope
        env = (min(env[0], c['env'][0]), max(env[1], c['env'][1]), min(env[2], c['env'][2]), max(env[3], c['env'][3]))
    E = [mm(v) for v in env]   # x0,x1,y0,y1 in mm
    face_runs = {'S': [], 'N': [], 'W': [], 'E': []}
    on_axis = set()
    for w in sw:   # R12: wall on a grid axis -> A-WALL-FULL
        ax, pos, _, _ = wall_axis(w)
        if any(abs(pos - p) <= GRID_MERGE_TOL for _, p, _ in grid[ax]):
            on_axis.add(w['guid'])
    polys = {}
    for c in cut:
        polys[c.guid] = [pl for pl in ([(mm(p[0]), mm(p[1])) for p in ct.points] for ct in c.contours) if len(pl) >= 3]
        # §L1.8 S1: an orthogonal wall is rectilinear (R3); a contour of it whose mean width (area / longest bbox side) is below the plan merge
        # tolerance is a tessellation sliver of a rectilinear remnant (web-ifc meshes a 0.6 mm wall end as a wedge) and becomes its bounding rectangle
        w = model['by_guid'].get(c.guid)
        if c.ifc_class in WALLS and w is not None and _orthogonal(w['v'], w['f']):
            for i, pl in enumerate(polys[c.guid]):
                xs, ys = [q[0] for q in pl], [q[1] for q in pl]
                L = max(max(xs) - min(xs), max(ys) - min(ys))
                a = abs(sum(pl[k][0] * pl[(k + 1) % len(pl)][1] - pl[(k + 1) % len(pl)][0] * pl[k][1] for k in range(len(pl)))) / 2
                rect = len(set(xs)) <= 2 and len(set(ys)) <= 2   # already an axis-aligned rectangle: nothing to regularise
                if L > 0 and a / L < PT_MERGE * 1000 and not rect:
                    polys[c.guid][i] = [(min(xs), min(ys)), (max(xs), min(ys)), (max(xs), max(ys)), (min(xs), max(ys))]
                    log(f"§SLIVER_RECT guid={c.guid} cls={c.ifc_class} area={a:.2f} mm2 mean_width={a / L:.3f} mm -> bounding rectangle (§L1.8 S1)")
    if promote('l119'):   # §L1.19
        for c in cut:
            nl = []
            for pl in polys.get(c.guid, []):
                q = _drop_collinear(pl)
                if len(q) != len(pl):
                    log(f"§COLLINEAR_DROP guid={c.guid} cls={c.ifc_class} before={len(pl)} after={len(q)}")
                nl.append(q)
            polys[c.guid] = nl
    if promote('l121'):   # §L1.21: a door whose swing cannot be drawn is ONE footprint rectangle (a door WITH an arc is not touched)
        for c in cut:
            if c.ifc_class != 'IfcDoor':
                continue
            parts = polys.get(c.guid, [])
            if len(parts) < 2:
                continue
            dd = model['by_guid'].get(c.guid)
            if dd is None:
                continue
            sw0 = door_swing(dd)
            op0 = model['door_ops'].get(dd['guid'])
            code0 = (door_hinge(dd, op0, sw0) if sw0 is not None else door_hinge_ifc(dd, op0))[0]
            if code0 == 'ok':
                continue
            axis_rect = lambda P: len(P) == 4 and all(abs(P[i][0] - P[(i + 1) % 4][0]) <= 0.001 or abs(P[i][1] - P[(i + 1) % 4][1]) <= 0.001 for i in range(4))
            if not all(axis_rect(P) for P in parts):
                log(f"§DOOR_NOSWING_SKIP guid={c.guid} reason=part_not_axis_rect")
                continue
            xs = [q[0] for P in parts for q in P]
            ys = [q[1] for P in parts for q in P]
            x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
            polys[c.guid] = [[(x0, y0), (x1, y0), (x1, y1), (x0, y1)]]
            log(f"§DOOR_NOSWING_BBOX guid={c.guid} parts={len(parts)} bbox={x1 - x0:.1f} x {y1 - y0:.1f} mm ({code0})")
    for g, c in curt.items():   # C1: the band as a one-polygon contour; its doors cut their gaps in it below (C2)
        r = c['rect']
        polys[g] = [[(r[0], r[1]), (r[2], r[1]), (r[2], r[3]), (r[0], r[3])]]
    ops = plan_openings(model, storey, cut_z, {w['guid'] for w in sw} | set(curt), polys, log)   # §L1.6 O2
    n_w = n_c = 0
    for c in cut:
        for pts in polys.get(c.guid, []):
            if c.ifc_class in WALLS + ('IfcColumn',):
                if c.ifc_class == 'IfcColumn':   # §L1.6 C1: own layer, filled section
                    layer = 'A-COLS' if model['psets'].get((c.guid, 'LoadBearing')) == 'FALSE' else 'S-COLS'
                    pl = msp.add_lwpolyline(pts, close=True, dxfattribs={'layer': layer})
                    _tag(pl, c.guid)
                    h = msp.add_hatch(color=256, dxfattribs={'layer': layer})
                    h.paths.add_polyline_path(pts, is_closed=True)
                    _tag(h, c.guid)
                    n_c += 1
                else:
                    layer = 'A-WALL-FULL' if c.guid in on_axis else 'A-WALL-PRTN'
                    pl = msp.add_lwpolyline(pts, close=True, dxfattribs={'layer': layer})
                    _tag(pl, c.guid)
                    h = msp.add_hatch(color=8, dxfattribs={'layer': 'A-WALL-PATT'})
                    h.paths.add_polyline_path(pts, is_closed=True)
                    n_w += 1
                for side, on, along in (('S', lambda q: abs(q[1] - E[2]) <= FACE_PT_TOL * 1000, 0),
                                        ('N', lambda q: abs(q[1] - E[3]) <= FACE_PT_TOL * 1000, 0),
                                        ('W', lambda q: abs(q[0] - E[0]) <= FACE_PT_TOL * 1000, 1),
                                        ('E', lambda q: abs(q[0] - E[1]) <= FACE_PT_TOL * 1000, 1)):
                    run = [q[along] for q in pts if on(q)]
                    if len(run) >= 2 and max(run) - min(run) > PT_MERGE * 1000:
                        face_runs[side].append((min(run), max(run)))   # R8 run on the face
            elif c.ifc_class in ('IfcStair', 'IfcStairFlight'):   # §L1.6: stair cut outline only (no symbol)
                pl = msp.add_lwpolyline(pts, close=True, dxfattribs={'layer': 'A-FLOR-STRS'})
                _tag(pl, c.guid)
            else:
                layer = 'A-DOOR' if c.ifc_class == 'IfcDoor' else 'A-GLAZ'
                pl = msp.add_lwpolyline(pts, close=True, dxfattribs={'layer': layer})
                _tag(pl, c.guid)
    log(f'§PLAN wall contours={n_w} column contours={n_c} cut_z={cut_z:.3f}')
    stair_flights_plan(msp, model, storey, db_path, log)   # §STAIR_FLIGHT (bim-ootb SPEC_SHEETS §10.14)
    wall_g, vh = {w['guid'] for w in model['walls']}, model['void_host']   # §OPENING_EMPTY (bim-ootb SPEC_SHEETS §10.24, G8.4; = std2d.js): an opening with no filling in a wall, crossed by the cut
    wall_polys = [(g, pts) for g in [c.guid for c in cut if c.ifc_class in WALLS] + sorted(curt) for pts in polys.get(g, [])]   # walls + curtain bands (A-WALL-CURT)

    def _drawn_at(px, py):   # SPEC_SHEETS §10.34: the wall contour the plan draws through a point (even-odd), else None
        for g, pts in wall_polys:
            ins = False
            for i in range(len(pts)):
                a, b = pts[i], pts[i - 1]
                if (a[1] > py) != (b[1] > py) and px < (b[0] - a[0]) * (py - a[1]) / (b[1] - a[1]) + a[0]:
                    ins = not ins
            if ins:
                return g
        return None
    for e in sorted((e for e in model['els'] if e['cls'] == 'IfcOpeningElement' and vh.get(e['guid']) in wall_g and e['z0'] < cut_z < e['z1']), key=lambda e: e['guid']):
        cx, cy = (mm(e['x0']) + mm(e['x1'])) / 2, (mm(e['y0']) + mm(e['y1'])) / 2
        through = _drawn_at(cx, cy)
        if through is not None:   # §10.34: the plan draws a wall through the opening (no gap there): it is not a drawn opening, not marked
            log(f"§OPENING_EMPTY_CLOSED guid={e['guid']} storey={storey['name']!r} at=({cx:.2f},{cy:.2f}) wall={through}")
            continue
        hw, ax = model['by_guid'].get(vh[e['guid']]), 'x' if (e['x1'] - e['x0']) >= (e['y1'] - e['y0']) else 'y'   # §10.34: a gap IN the host's run has a host jamb on both sides
        if not hw or not (hw[ax + '0'] < e[ax + '0'] - 0.002 and hw[ax + '1'] > e[ax + '1'] + 0.002):
            log(f"§OPENING_EMPTY_END guid={e['guid']} storey={storey['name']!r} host={vh[e['guid']]} (the opening reaches its host's end: no host jamb on one side)")
            continue
        log(f"§OPENING_EMPTY guid={e['guid']} storey={storey['name']!r} box=({mm(e['x0']):.2f},{mm(e['y0']):.2f})-({mm(e['x1']):.2f},{mm(e['y1']):.2f}) "
            f"width={max(e['x1'] - e['x0'], e['y1'] - e['y0']):.3f} z={e['z0']:.3f}..{e['z1']:.3f}")
    n_cw = 0
    for g in sorted(curt):   # §L1.14 C1: layer A-WALL-CURT, tagged with the curtain wall's GUID, no hatch (glazing)
        for pts in polys.get(g, []):
            pl = msp.add_lwpolyline(pts, close=True, dxfattribs={'layer': 'A-WALL-CURT'})
            _tag(pl, g)
            n_cw += 1
            for side, on, along in (('S', lambda q: abs(q[1] - E[2]) <= FACE_PT_TOL * 1000, 0),
                                    ('N', lambda q: abs(q[1] - E[3]) <= FACE_PT_TOL * 1000, 0),
                                    ('W', lambda q: abs(q[0] - E[0]) <= FACE_PT_TOL * 1000, 1),
                                    ('E', lambda q: abs(q[0] - E[1]) <= FACE_PT_TOL * 1000, 1)):
                run = [q[along] for q in pts if on(q)]
                if len(run) >= 2 and max(run) - min(run) > PT_MERGE * 1000:
                    face_runs[side].append((min(run), max(run)))
    if curt:
        log(f'§PLAN curtain walls={n_cw}')
    # ── §L1.6 O3: openings not crossed by the cut plane (above: dashed overhead; below: seen, continuous) ──
    n_o = {'above': 0, 'below': 0}
    for e, pos in ops:
        if pos == 'cut':
            continue
        door = e['cls'] == 'IfcDoor'
        layer = ('A-DOOR-OVHD' if door else 'A-GLAZ-OVHD') if pos == 'above' else ('A-DOOR' if door else 'A-GLAZ')
        x0, x1, y0, y1 = mm(e['x0']), mm(e['x1']), mm(e['y0']), mm(e['y1'])
        pl = msp.add_lwpolyline([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], close=True, dxfattribs={'layer': layer})
        _tag(pl, e['guid'])
        n_o[pos] += 1
    log(f"§PLAN openings above cut={n_o['above']} (dashed) below cut={n_o['below']}")
    # ── G6 doors (R9) ──
    doors = [e for e in model['els'] if e['cls'] == 'IfcDoor' and e['storey'] == storey['name']]
    for d in doors:
        sw_ = door_swing(d)
        cx, cy = (d['x0'] + d['x1']) / 2, (d['y0'] + d['y1']) / 2
        op = model['door_ops'].get(d['guid'])
        basis = ''
        if sw_ is None:   # §L1.12: no leaf offset in the mesh (symmetric glass leaf): the IFC-stated swing, or the gap as before
            code, res = door_hinge_ifc(d, op)
            if code != 'ok':
                log.gap(code, d['guid'], res)
                continue
            basis = ' basis=ifc_convention'
            log(f"§DOOR guid={d['guid']} swing=ifc_convention (R9 leaf offset not found; opens toward +Y of the IFC placement)")
        else:
            ta, sgn = sw_
            log(f"§DOOR guid={d['guid']} swing_axis={ta} swing_sign={sgn:+d} (R9 leaf offset)")
            code, res = door_hinge(d, op, sw_)
        if code == 'ok':   # §L1.2: leaf line + 90 deg arc, hinge from the IFC operation type and axes
            H, w, Y, C = res['hinge'], res['width'], res['Y'], res['closed']
            hm = (mm(H[0]), mm(H[1]))
            O = H + w * Y
            ln = msp.add_line(hm, (mm(O[0]), mm(O[1])), dxfattribs={'layer': 'A-DOOR'})
            _tag(ln, d['guid'])
            a_c, a_o = math.degrees(math.atan2(C[1], C[0])), math.degrees(math.atan2(Y[1], Y[0]))
            ccw = C[0] * Y[1] - C[1] * Y[0] > 0          # closed -> open is counter-clockwise
            st, en = (a_c, a_o) if ccw else (a_o, a_c)
            arc = msp.add_arc(hm, mm(w), round(st % 360, 6), round(en % 360, 6), dxfattribs={'layer': 'A-DOOR'})
            _tag(arc, d['guid'])
            log(f"§DOOR_ARC guid={d['guid']} op={op['op']} source={op['source']} hinge=({hm[0]:.2f},{hm[1]:.2f}) "
                f"width={w * 1000:.1f} swing=+Y({float(Y[0]):.6f},{float(Y[1]):.6f}) arc={st % 360:.1f}->{en % 360:.1f}{basis}")
            continue
        log.gap(code, d['guid'], res)
        half = ((d['x1'] - d['x0']) if ta == 'x' else (d['y1'] - d['y0'])) / 2
        off = half + 0.2
        nx, ny = (cx + sgn * off, cy) if ta == 'x' else (cx, cy + sgn * off)
        _text(msp, 'HINGE ?', (mm(nx), mm(ny)), TXT_NOTE, 'A-ANNO-NOTE',
              rot=90 if ta == 'x' else 0, guid=d['guid'])
    # ── G7 windows (R10) ──
    wins = [e for e in model['els'] if e['cls'] == 'IfcWindow' and e['storey'] == storey['name']]
    seen = set()
    for wdw in wins:
        host = model['by_guid'].get(model['host_all'].get(wdw['guid']))
        if not host or host['cls'] not in WALLS:
            log.gap('GAP:window_no_host', wdw['guid'], 'no wall host (rel_fills_host or mesh void, §L1.6 O1)')
            continue
        ax, _, _, _ = wall_axis(host)
        if ax == 'y':   # wall along X: lines at host y faces across window x-range
            segs = [((mm(wdw['x0']), mm(f)), (mm(wdw['x1']), mm(f))) for f in (host['y0'], host['y1'])]
        else:
            segs = [((mm(f), mm(wdw['y0'])), (mm(f), mm(wdw['y1']))) for f in (host['x0'], host['x1'])]
        for s in segs:
            if s in seen:
                continue
            seen.add(s)
            ln = msp.add_line(s[0], s[1], dxfattribs={'layer': 'A-GLAZ-SILL'})
            _tag(ln, wdw['guid'])
    # ── G1/G2 grid ──
    ge, bc = GRID_END * SCALE, BUBBLE_C * SCALE
    for (lab, p, _), t in zip(grid['x'], _tiers([mm(g[1]) for g in grid['x']])):   # §L1.10 staggered tiers
        x, o = mm(p), t * GRID_STAGGER
        msp.add_line((x, E[2] - ge - o), (x, E[3] + ge + o), dxfattribs={'layer': 'A-GRID'})
        _bubble(msp, x, E[2] - bc - o, lab)
        _bubble(msp, x, E[3] + bc + o, lab)
    for (lab, p, _), t in zip(grid['y'], _tiers([mm(g[1]) for g in grid['y']])):
        y, o = mm(p), t * GRID_STAGGER
        msp.add_line((E[0] - ge - o, y), (E[1] + ge + o, y), dxfattribs={'layer': 'A-GRID'})
        _bubble(msp, E[0] - bc - o, y, lab)
        _bubble(msp, E[1] + bc + o, y, lab)
    # ── G3 dimension strings per side ──
    gx = [mm(p) for _, p, _ in grid['x']]
    gy = [mm(p) for _, p, _ in grid['y']]
    sides = {   # side: (face coord, outward sign, horizontal?)
        'S': (E[2], -1, True), 'N': (E[3], +1, True), 'W': (E[0], -1, False), 'E': (E[1], +1, False)}
    jobs = []
    for side, (fc, sg, horiz) in sides.items():
        strings = [('T3', DIM_T3, _run_ends(face_runs[side], (E[0], E[1]) if horiz else (E[2], E[3]))),
                   ('T2', DIM_T2, gx if horiz else gy),
                   ('T1', DIM_T1, [E[0], E[1]] if horiz else [E[2], E[3]])]
        for tier, off, pts in strings:
            base_c = fc + sg * off * SCALE
            for a, b in zip(pts, pts[1:]):
                if horiz:
                    jobs.append(((a, fc), (b, fc), (a, base_c), 0, f'{view}/{side}/{tier}', (0, sg)))
                else:
                    jobs.append(((fc, a), (fc, b), (base_c, a), 90, f'{view}/{side}/{tier}', (sg, 0)))
    _dim_run(msp, jobs, log)
    if storey.get('foundation'):   # §FDN_PLAN: the footings of this storey, below the cut plane: their outline at mid-height, hidden (= std2d.js)
        for e in sorted((e for e in model['els'] if e['cls'] == 'IfcFooting' and e['storey'] == storey['name'] and len(e['v']) and len(e['f'])), key=lambda e: e['guid']):
            g = _slice_poly(e, (e['z0'] + e['z1']) / 2)
            polys = [] if g is None else [q for q in (getattr(g, 'geoms', None) or [g]) if q.geom_type == 'Polygon']
            for q in polys:
                pl = msp.add_lwpolyline([(mm(x), mm(y)) for x, y in list(q.exterior.coords)[:-1]], close=True, dxfattribs={'layer': 'S-FNDN'})
                _tag(pl, e['guid'])
            log(f"§FOOTING guid={e['guid']} storey={storey['name']!r} z={e['z0']:.3f}..{e['z1']:.3f} outlines={len(polys)}")
    # title
    _text(msp, f"{storey['name'].upper()} PLAN (FFL {storey['elev']:+.3f})  1:{SCALE}",
          ((E[0] + E[1]) / 2, E[2] - (BUBBLE_C + 14) * SCALE), TXT_TITLE, 'A-ANNO-TTLB')
    _save(doc, out_path)
    log(f'§WRITE {os.path.basename(out_path)}')


ELEV_FACES = {   # R11: name -> (envelope side, h(x,y) projection)
    'FRONT': ('y0', lambda x, y: x), 'REAR': ('y1', lambda x, y: -x),
    'LEFT': ('x0', lambda x, y: -y), 'RIGHT': ('x1', lambda x, y: y)}


def write_elevation(model, grid, face, out_path, log):
    side, hp = ELEV_FACES[face]
    log(f'§VIEW {face} face={side}')
    doc = new_doc()
    msp = doc.modelspace()
    gs = model['grid_storey']
    g_el = next(s['elev'] for s in model['storeys'] if s['name'] == gs)
    vis = {s['name'] for s in model['storeys'] if s['elev'] >= g_el}

    for s in model['storeys']:
        if s['name'] not in vis:
            log(f"§ELEV_SKIP storey={s['name']!r} elev={s['elev']:.4f} below grid storey (R11)")
    env = building_env(model, gs, g_el)   # §L1.14 C3
    fv = {'x0': env[0], 'x1': env[1], 'y0': env[2], 'y1': env[3]}[side]

    def hr(e):
        a, b = hp(e['x0'], e['y0']), hp(e['x1'], e['y1'])
        return (mm(min(a, b)), mm(max(a, b)))

    # §L1.18: a stepped building has a different outline per storey; the exterior walls of a storey are the walls on THAT storey's own envelope face
    side_idx = {'x0': 0, 'x1': 1, 'y0': 2, 'y1': 3}[side]
    storey_face = {}
    if promote('l118'):
        for s_ in model['storeys']:
            sw_l = [w for w in model['walls'] if w['storey'] == s_['name']]
            if sw_l:
                storey_face[s_['name']] = envelope(sw_l)[side_idx]
    fw = [w for w in model['walls'] if w['storey'] in vis and abs(w[side] - (storey_face[w['storey']] if w['storey'] in storey_face else fv)) <= EXT_FACE_TOL]
    for w in fw:
        h0, h1 = hr(w)
        pl = msp.add_lwpolyline([(h0, mm(w['z0'])), (h1, mm(w['z0'])), (h1, mm(w['z1'])), (h0, mm(w['z1']))],
                                close=True, dxfattribs={'layer': 'A-WALL'})
        _tag(pl, w['guid'])
    # §L1.14 C4: a curtain wall is an elevation wall rectangle PER STOREY (the importer pairs plan bands with elevation rectangles by storey level, as walls):
    # for every plan storey where the wall has a band, z from the storey level to the next plan storey's level (the top storey: the wall's top), within the parts' z range
    fcw = [c for c in model['curtains'] if abs(c[side] - fv) <= EXT_FACE_TOL]
    pst = plan_storeys(model)
    for w in fcw:
        h0, h1 = hr(w)
        for i, ps in enumerate(pst):
            if w['guid'] not in curtain_bands(model, ps['elev'] + CUT_OFFSET):
                continue
            zt = pst[i + 1]['elev'] if i + 1 < len(pst) else w['z1']
            zt = min(zt, w['z1'])
            pl = msp.add_lwpolyline([(h0, mm(ps['elev'])), (h1, mm(ps['elev'])), (h1, mm(zt)), (h0, mm(zt))], close=True, dxfattribs={'layer': 'A-WALL'})
            _tag(pl, w['guid'])
    fwg = {w['guid'] for w in fw} | {w['guid'] for w in fcw}
    n_op = 0
    for e in model['els']:
        if e['cls'] not in ('IfcDoor', 'IfcWindow') or model['host_all'].get(e['guid']) not in fwg:
            continue
        along_x = (e['x1'] - e['x0']) >= (e['y1'] - e['y0'])
        if along_x != (side in ('y0', 'y1')):   # R11: opening must run along this face
            continue
        h0, h1 = hr(e)
        lay = 'A-DOOR' if e['cls'] == 'IfcDoor' else 'A-GLAZ'
        pl = msp.add_lwpolyline([(h0, mm(e['z0'])), (h1, mm(e['z0'])), (h1, mm(e['z1'])), (h0, mm(e['z1']))],
                                close=True, dxfattribs={'layer': lay})
        _tag(pl, e['guid'])
        if e['cls'] == 'IfcWindow':
            ln = msp.add_line((h0, mm(e['z0'])), (h1, mm(e['z0'])), dxfattribs={'layer': 'A-GLAZ-SILL'})
            _tag(ln, e['guid'])
        n_op += 1
    for r in model['roofs']:
        h0, h1 = hr(r)
        pl = msp.add_lwpolyline([(h0, mm(r['z0'])), (h1, mm(r['z0'])), (h1, mm(r['z1'])), (h0, mm(r['z1']))],
                                close=True, dxfattribs={'layer': 'A-ROOF'})
        _tag(pl, r['guid'])
    log(f'§ELEV {face} walls={len(fw)} openings={n_op} roofs={len(model["roofs"])}')
    xs = [hp(env[0], env[2]), hp(env[1], env[3])]
    H0, H1 = mm(min(xs)), mm(max(xs))
    # levels (G4)
    fdn = fdn_plan(model)   # §FDN_PLAN: the foundation plan's level is drawn too (std2d.js D26); its walls stay off the elevation (R11)
    levels = [(s['name'].upper(), s['elev']) for s in model['storeys'] if s['name'] in vis or (fdn and s['name'] == fdn['name'])]
    if model['roof_top'] is not None:
        levels.append(('T/ROOF', model['roof_top']))
    levels.sort(key=lambda l: l[1])
    lx0, lx1 = H0 - LEVEL_EXT * SCALE, H1 + LEVEL_EXT * SCALE
    for name, z in levels:
        Z = mm(z)
        msp.add_line((lx0, Z), (lx1, Z), dxfattribs={'layer': 'A-ANNO-LEVL', 'linetype': 'DASHED'})
        t = 1.5 * SCALE
        msp.add_lwpolyline([(lx1, Z), (lx1 - t, Z + t), (lx1 + t, Z + t)], close=True,
                           dxfattribs={'layer': 'A-ANNO-LEVL'})
        _text(msp, f'{name} {z:+.3f}', (lx1 + 2.5 * SCALE, Z + 0.4 * SCALE), TXT_LEVEL, 'A-ANNO-LEVL',
              align=TextEntityAlignment.BOTTOM_LEFT)
        log(f'§LEVEL_DRAWN {face} {name} z={z:.4f}')
    zs = [mm(z) for _, z in levels]
    hj = [((H0, a), (H0, b), (H0 - ELEV_DIM_CHAIN * SCALE, a), 90, f'{face}/H/chain', (-1, 0)) for a, b in zip(zs, zs[1:])]
    if len(zs) > 1:
        hj.append(((H0, zs[0]), (H0, zs[-1]), (H0 - ELEV_DIM_OVERALL * SCALE, zs[0]), 90, f'{face}/H/overall', (-1, 0)))
    _dim_run(msp, hj, log)
    # grid bubbles projected on the face (perpendicular grid lines)
    ax = 'x' if face in ('FRONT', 'REAR') else 'y'
    zb, zt = zs[0], zs[-1] + LEVEL_EXT * SCALE
    hs = [mm(hp(g[1], 0) if ax == 'x' else hp(0, g[1])) for g in grid[ax]]
    for (lab, p, _), h, t in zip(grid[ax], hs, _tiers(hs)):   # §L1.10 staggered tiers (bubble end only)
        o = t * GRID_STAGGER
        msp.add_line((h, zb - ELEV_GRID_END * SCALE - o), (h, zt), dxfattribs={'layer': 'A-GRID'})
        _bubble(msp, h, zb - ELEV_BUBBLE_C * SCALE - o, lab)
    _text(msp, f'{face} ELEVATION  1:{SCALE}', ((H0 + H1) / 2, zb - (ELEV_BUBBLE_C + 12) * SCALE),
          TXT_TITLE, 'A-ANNO-TTLB')
    _save(doc, out_path)
    log(f'§WRITE {os.path.basename(out_path)}')


def plan_view(name):
    """§L1.6 N: plan view key from the model storey name (upper case, non-alphanumeric runs -> '_')."""
    return 'FLOOR_' + (re.sub(r'[^A-Z0-9]+', '_', name.upper()).strip('_') or 'UNNAMED')


def plan_storeys(model):
    """Storeys from the grid storey up whose walls reach their own cut plane."""
    gs = model['grid_storey']
    g_el = next(s['elev'] for s in model['storeys'] if s['name'] == gs)
    out = []
    for s in model['storeys']:
        if s['elev'] < g_el:
            continue
        cz = s['elev'] + CUT_OFFSET
        if any(w['storey'] == s['name'] and w['z0'] <= cz < w['z1'] for w in model['walls']):
            out.append(s)
    return out


def fdn_plan(model):
    """§FDN_PLAN (bim-ootb SPEC_SHEETS §ROUND-TRIP-CLOSING G5, = std2d.js fdnPlan): the foundation storey gets its own plan when it has walls, cut at the level + half its
    lowest wall top above it when that is under the 1.2 m cut; never the grid storey."""
    fnd = model['foundation']
    st = next((s for s in model['storeys'] if s['name'] == fnd), None) if fnd is not None else None
    if st is None or fnd == model['grid_storey']:
        return None
    fw = [w for w in model['walls'] if w['storey'] == fnd and w['z1'] > st['elev']]
    if not fw:
        return None
    # the cut height is a STATED METHOD (bim-ootb SPEC_SHEETS §10.12), basis: every foundation wall reads as cut; falsifier: walls_cut < walls (§FDN_PLAN_FALSIFIED)
    top = min(w['z1'] for w in fw)
    above = min(CUT_OFFSET, (top - st['elev']) / 2)
    cut = st['elev'] + above
    n_cut = sum(1 for w in fw if w['z0'] < cut < w['z1'])
    if not n_cut:
        return None
    return dict(st, cut=cut, above=above, by='method', walls_cut=n_cut, walls=len(fw), foundation=True)


def roof_storey(model):
    """§L1.4 F4: the highest storey above the grid storey that gets no floor plan (its walls do not reach a cut plane).
    §L1.9: when none has walls, the highest unplanned storey above the grid storey takes the roof plan if the model states a roof element
    (IfcRoof, else the highest IfcSlab, R11): its outline is then that element's envelope."""
    gs = model['grid_storey']
    g_el = next(s['elev'] for s in model['storeys'] if s['name'] == gs)
    planned = {s['name'] for s in plan_storeys(model)}
    cand = [s for s in model['storeys'] if s['elev'] > g_el and s['name'] not in planned and s['has_walls']]
    if cand:
        return cand[-1]
    nowall = [s for s in model['storeys'] if s['elev'] > g_el and s['name'] not in planned and model['roofs']]
    if nowall:
        return nowall[-1]
    if model['roofs'] and min(r['z0'] for r in model['roofs']) > g_el:   # §L1.13: no storey left: a pseudo-storey at the roof element's lowest z
        z = min(r['z0'] for r in model['roofs'])
        return dict(name='ROOF', elev=z, src='roof element z0', has_walls=False)
    return None


def _plan_dims(msp, E, grid, log, view):
    """T2 grid-to-grid + T1 overall on 4 sides (no T3: nothing is cut). E = envelope in mm."""
    gx = [mm(p) for _, p, _ in grid['x']]
    gy = [mm(p) for _, p, _ in grid['y']]
    sides = {'S': (E[2], -1, True), 'N': (E[3], +1, True), 'W': (E[0], -1, False), 'E': (E[1], +1, False)}
    jobs = []
    for side, (fc, sg, horiz) in sides.items():
        for tier, off, pts in (('T2', DIM_T2, gx if horiz else gy), ('T1', DIM_T1, [E[0], E[1]] if horiz else [E[2], E[3]])):
            base_c = fc + sg * off * SCALE
            for a, b in zip(pts, pts[1:]):
                if horiz:
                    jobs.append(((a, fc), (b, fc), (a, base_c), 0, f'{view}/{side}/{tier}', (0, sg)))
                else:
                    jobs.append(((fc, a), (fc, b), (base_c, a), 90, f'{view}/{side}/{tier}', (sg, 0)))
    _dim_run(msp, jobs, log)


def _grid_plan(msp, E, grid):
    ge, bc = GRID_END * SCALE, BUBBLE_C * SCALE
    for (lab, p, _), t in zip(grid['x'], _tiers([mm(g[1]) for g in grid['x']])):   # §L1.10 staggered tiers
        x, o = mm(p), t * GRID_STAGGER
        msp.add_line((x, E[2] - ge - o), (x, E[3] + ge + o), dxfattribs={'layer': 'A-GRID'})
        _bubble(msp, x, E[2] - bc - o, lab)
        _bubble(msp, x, E[3] + bc + o, lab)
    for (lab, p, _), t in zip(grid['y'], _tiers([mm(g[1]) for g in grid['y']])):
        y, o = mm(p), t * GRID_STAGGER
        msp.add_line((E[0] - ge - o, y), (E[1] + ge + o, y), dxfattribs={'layer': 'A-GRID'})
        _bubble(msp, E[0] - bc - o, y, lab)
        _bubble(msp, E[1] + bc + o, y, lab)


def write_roof_plan(model, grid, storey, out_path, log):
    """§L1.4 F4: roof outline (A-ROOF) = the roof storey's wall envelope, skylights (A-GLAZ) = its IfcWindow bboxes,
    grid, T2/T1 dims, level texts (storey + T/ROOF). No markings (std2d writes none)."""
    log(f"§VIEW ROOF storey={storey['name']!r} elev={storey['elev']:.4f}")
    doc = new_doc()
    msp = doc.modelspace()
    rw = sorted((w for w in model['walls'] if w['storey'] == storey['name']), key=lambda w: w['guid'])
    src = 'envelope of the roof storey walls'
    if not rw:   # §L1.9: the roof storey holds no wall; the outline is the envelope of the model's roof element(s)
        rw = sorted(model['roofs'], key=lambda e: e['guid'])
        src = 'envelope of the roof element(s), §L1.9'
    env = envelope(rw)
    E = [mm(v) for v in env]
    pl = msp.add_lwpolyline([(E[0], E[2]), (E[1], E[2]), (E[1], E[3]), (E[0], E[3])], close=True, dxfattribs={'layer': 'A-ROOF'})
    _tag(pl, ','.join(w['guid'] for w in rw)[:255])
    log(f'§ROOF_OUTLINE env=({E[0]:.2f},{E[2]:.2f})-({E[1]:.2f},{E[3]:.2f}) walls={len(rw)} ({src})')
    sky = sorted((e for e in model['els'] if e['cls'] == 'IfcWindow' and e['storey'] == storey['name']), key=lambda e: e['guid'])
    for k in sky:
        x0, x1, y0, y1 = mm(k['x0']), mm(k['x1']), mm(k['y0']), mm(k['y1'])
        p2 = msp.add_lwpolyline([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], close=True, dxfattribs={'layer': 'A-GLAZ'})
        _tag(p2, k['guid'])
        log(f"§SKYLIGHT guid={k['guid']} box=({x0:.2f},{y0:.2f})-({x1:.2f},{y1:.2f})")
    _grid_plan(msp, E, grid)
    _plan_dims(msp, E, grid, log, 'ROOF')
    tx = E[0] + 1.0 * SCALE
    ty = E[3] - 4.0 * SCALE
    _text(msp, f"{storey['name'].upper()} {storey['elev']:+.3f}", (tx, ty), TXT_LEVEL, 'A-ANNO-LEVL', align=TextEntityAlignment.BOTTOM_LEFT)
    if model['roof_top'] is not None:
        _text(msp, f"T/ROOF {model['roof_top']:+.3f}", (tx, ty - 4.0 * SCALE), TXT_LEVEL, 'A-ANNO-LEVL', align=TextEntityAlignment.BOTTOM_LEFT)
    _text(msp, f"ROOF PLAN - {storey['name'].upper()} ({storey['elev']:+.3f})  1:{SCALE}",
          ((E[0] + E[1]) / 2, E[2] - (BUBBLE_C + 14) * SCALE), TXT_TITLE, 'A-ANNO-TTLB')
    _save(doc, out_path)
    log(f'§WRITE {os.path.basename(out_path)}')


def section_x(grid):
    """§L1.4 F5 convention: constant-X plane midway between grid lines 1 and 2 (first bay)."""
    xs = [p for _, p, _ in grid['x']]
    return round((xs[0] + xs[1]) / 2, 6) if len(xs) >= 2 else None


def cut_x(e, x):
    """Slice an element mesh by the plane X = x; contours in (y, z) metres (section_cut engine, axes permuted)."""
    if len(e['v']) == 0 or len(e['f']) == 0:
        return []
    w = e['v'] + np.array(e['c'])
    if not (w[:, 0].min() < x < w[:, 0].max()):
        return []
    seg = slice_mesh(np.column_stack([w[:, 1], w[:, 2], w[:, 0]]), e['f'], x)
    return [c for c in chain_segments(seg) if len(c) >= 3]


def write_section(model, grid, out_path, log):
    """§L1.4 F5: building section at X = section_x, viewed toward -X (h = plan y). S-SLAB cut slabs (not the R11 roof
    element), A-ROOF cut roof element, A-SECT cut walls (+ poché), levels, height dims, Y grid bubbles."""
    X = section_x(grid)
    if X is None:
        log.gap('GAP:section_no_bay', '-', 'fewer than 2 X grid lines; no section')
        return False
    log(f'§VIEW SECTION cut X={X * 1000:.2f} mm viewed toward -X (h = +y)')
    doc = new_doc()
    msp = doc.modelspace()
    roof_g = {r['guid'] for r in model['roofs']}
    n = {'S-SLAB': 0, 'A-ROOF': 0, 'A-SECT': 0}
    zlo, zhi = [], []
    for e in sorted(model['els'], key=lambda e: e['guid']):
        if e['guid'] in roof_g:
            layer = 'A-ROOF'
        elif e['cls'] in ('IfcSlab', 'IfcRoof'):
            layer = 'S-SLAB'
        elif e['cls'] in ('IfcWall', 'IfcWallStandardCase'):
            layer = 'A-SECT'
        else:
            continue
        for ct in cut_x(e, X):
            pts = [(mm(p[0]), mm(p[1])) for p in ct]
            pl = msp.add_lwpolyline(pts, close=True, dxfattribs={'layer': layer})
            _tag(pl, e['guid'])
            if layer == 'A-SECT':
                h = msp.add_hatch(color=8, dxfattribs={'layer': 'A-WALL-PATT'})
                h.paths.add_polyline_path(pts, is_closed=True)
            n[layer] += 1
            zs = [p[1] for p in pts]
            zlo.append(min(zs))
            zhi.append(max(zs))
            log(f"§SECT_CUT guid={e['guid']} class={e['cls']} layer={layer} z=({min(zs):.2f},{max(zs):.2f}) "
                f"h=({min(p[0] for p in pts):.2f},{max(p[0] for p in pts):.2f})")
    log(f'§SECTION contours={n}')
    gs = model['grid_storey']
    g_el = next(s['elev'] for s in model['storeys'] if s['name'] == gs)
    fdn = fdn_plan(model)
    levels = [(s['name'].upper(), s['elev']) for s in model['storeys'] if s['elev'] >= g_el or (fdn and s['name'] == fdn['name'])]
    if model['roof_top'] is not None:
        levels.append(('T/ROOF', model['roof_top']))
    levels.sort(key=lambda l: l[1])
    env = building_env(model, gs, g_el)   # §L1.14 C3
    H0, H1 = mm(env[2]), mm(env[3])
    lx0, lx1 = H0 - LEVEL_EXT * SCALE, H1 + LEVEL_EXT * SCALE
    for name, z in levels:
        Z = mm(z)
        msp.add_line((lx0, Z), (lx1, Z), dxfattribs={'layer': 'A-ANNO-LEVL', 'linetype': 'DASHED'})
        t = 1.5 * SCALE
        msp.add_lwpolyline([(lx1, Z), (lx1 - t, Z + t), (lx1 + t, Z + t)], close=True, dxfattribs={'layer': 'A-ANNO-LEVL'})
        _text(msp, f'{name} {z:+.3f}', (lx1 + 2.5 * SCALE, Z + 0.4 * SCALE), TXT_LEVEL, 'A-ANNO-LEVL',
              align=TextEntityAlignment.BOTTOM_LEFT)
        log(f'§LEVEL_DRAWN SECTION {name} z={z:.4f}')
    zs = [mm(z) for _, z in levels]
    hj = [((H0, a), (H0, b), (H0 - ELEV_DIM_CHAIN * SCALE, a), 90, 'SECTION/H/chain', (-1, 0)) for a, b in zip(zs, zs[1:])]
    if len(zs) > 1:
        hj.append(((H0, zs[0]), (H0, zs[-1]), (H0 - ELEV_DIM_OVERALL * SCALE, zs[0]), 90, 'SECTION/H/overall', (-1, 0)))
    _dim_run(msp, hj, log)
    zb, zt = min(zs + zlo), max(zs + zhi) + LEVEL_EXT * SCALE
    hs = [mm(g[1]) for g in grid['y']]
    for (lab, p, _), h, t in zip(grid['y'], hs, _tiers(hs)):   # §L1.10
        o = t * GRID_STAGGER
        msp.add_line((h, zb - ELEV_GRID_END * SCALE - o), (h, zt), dxfattribs={'layer': 'A-GRID'})
        _bubble(msp, h, zb - ELEV_BUBBLE_C * SCALE - o, lab)
    _text(msp, f'SECTION A-A AT X={X * 1000:.2f}  1:{SCALE}', ((H0 + H1) / 2, zb - (ELEV_BUBBLE_C + 12) * SCALE),
          TXT_TITLE, 'A-ANNO-TTLB')
    _save(doc, out_path)
    log(f'§WRITE {os.path.basename(out_path)}')
    return True


ISO_SCALES = (1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000)   # ISO 5455:1979 §5.1 reductions + full size (bim-ootb prompts/SPEC_SHEETS.md §3.1)


def set_scale(s):
    """SPEC_SHEETS §3.1: every paper-sized annotation is paper mm x SCALE; 84 * s / 10 and 9 * s are exact (840 / 900 at 1:100)."""
    global SCALE, BUBBLE_MIN_SPACING, GRID_STAGGER
    SCALE, BUBBLE_MIN_SPACING, GRID_STAGGER = s, 84 * s / 10, 9 * s
    if s == 100:
        BUBBLE_MIN_SPACING, GRID_STAGGER = 840, 900   # the ints the module always had (log text unchanged at 1:100)


def write_std_set(db_path, out_dir, prefix=None, png=False, door_ops=None, scale=100):
    if scale not in ISO_SCALES:
        raise SystemExit(f'§GAP:scale_not_iso scale={scale} (ISO 5455 §5.1); nothing written')
    set_scale(scale)
    try:
        return _write_std_set(db_path, out_dir, prefix, png, door_ops, scale)
    finally:
        set_scale(100)


def _write_std_set(db_path, out_dir, prefix, png, door_ops, scale):
    os.makedirs(out_dir, exist_ok=True)
    prefix = prefix or os.path.basename(db_path).split('_')[0].upper()
    log = Log()
    log(f'§ENTRY std2d db={os.path.basename(db_path)} prefix={prefix}')
    if scale != 100:
        log(f'§SCALE 1:{scale} (ISO 5455 §5.1; annotation = paper mm x {scale})')
    model = load_model(db_path, log, door_ops)
    resolve_hosts(model, log)   # §L1.6 O1
    grid = derive_grid(model, log)
    paths = {}
    fdn = fdn_plan(model)
    for s in plan_storeys(model) + ([fdn] if fdn else []):
        view = plan_view(s['name'])   # §L1.6 N: from the model storey
        p = os.path.join(out_dir, f'{prefix}_{view}_std.dxf')
        write_plan(model, grid, s, view, db_path, p, log)
        paths[view] = p
    for face in ELEV_FACES:
        p = os.path.join(out_dir, f'{prefix}_{face}_std.dxf')
        write_elevation(model, grid, face, p, log)
        paths[face] = p
    rs = roof_storey(model)   # §L1.4 F4
    if rs is None:
        log.gap('GAP:no_roof_storey', '-', 'no storey above the grid storey without a floor plan; no roof plan')
    else:
        p = os.path.join(out_dir, f'{prefix}_ROOF_std.dxf')
        write_roof_plan(model, grid, rs, p, log)
        paths['ROOF'] = p
    p = os.path.join(out_dir, f'{prefix}_SECTION_std.dxf')   # §L1.4 F5
    if write_section(model, grid, p, log):
        paths['SECTION'] = p
    log(f'§SUMMARY views={len(paths)} grid_x={[g[0] for g in grid["x"]]} grid_y={[g[0] for g in grid["y"]]} '
        f'gaps={len(log.gaps)}')
    codes = {}
    for c, _, _ in log.gaps:
        codes[c] = codes.get(c, 0) + 1
    log(f'§GAP_SUMMARY {codes}')
    with open(os.path.join(out_dir, f'log_{prefix}_std.txt'), 'w') as fh:
        fh.write('\n'.join(log.lines) + '\n')
    if png:
        for v in [k for k in paths if k.startswith('FLOOR_')][:1] + ['FRONT', 'ROOF', 'SECTION']:
            if v in paths:
                render_png(paths[v], paths[v][:-4] + '.png')
    return dict(paths=paths, grid=grid, model=model, gaps=log.gaps, log=log.lines)


def render_png(dxf_path, png_path, dpi=200):
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    from ezdxf.addons.drawing import RenderContext, Frontend
    from ezdxf.addons.drawing.matplotlib import MatplotlibBackend
    from ezdxf.addons.drawing.config import Configuration, BackgroundPolicy
    doc = ezdxf.readfile(dxf_path)
    fig = plt.figure(figsize=(16, 20))
    ax = fig.add_axes([0, 0, 1, 1])
    cfg = Configuration(background_policy=BackgroundPolicy.WHITE, min_lineweight=0.15)
    Frontend(RenderContext(doc), MatplotlibBackend(ax), config=cfg).draw_layout(doc.modelspace(), finalize=True)
    fig.savefig(png_path, dpi=dpi, facecolor='white')
    plt.close(fig)


def main():
    ap = argparse.ArgumentParser(description='Standard 2D set from the model DB (§L1).')
    ap.add_argument('db_path')
    ap.add_argument('--out', default=os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'output', 'STD'))
    ap.add_argument('--png', action='store_true', help='also render FLOOR_GF and FRONT PNGs')
    ap.add_argument('--door-ops', default=None, help='DB holding door_operation (§L1.2), joined on GUID')
    ap.add_argument('--scale', type=int, default=100, help='ISO 5455 reduction scale 1:N (SPEC_SHEETS §3.1); default 100')
    a = ap.parse_args()
    r = write_std_set(a.db_path, os.path.normpath(a.out), png=a.png, door_ops=a.door_ops, scale=a.scale)
    for v, p in r['paths'].items():
        print(f'{v}: {p}')
    print(f'gaps={len(r["gaps"])} log={os.path.normpath(a.out)}/log_*_std.txt')


if __name__ == '__main__':
    main()
