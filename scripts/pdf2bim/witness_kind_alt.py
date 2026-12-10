#!/usr/bin/env python3 -I
# ⚠ DO NOT REMOVE — W-S82e (bim-ootb prompts/PDF2BIM_VECTOR_PROBE.md §82.2 (e); DXF2BIM §L58 REVIEW gap 5). Read the log after every run; exit code is not evidence.
# THE ISSUE THIS PROVES OR DISPROVES: a user who switches an inferred DE-1 window to a door got GAP:fill_unbound (no door family of that size in the library),
# so Convert was refused. §82.2 (e): the writer lists the door the DIN 18101 series has at that width (or says there is none), and the generator makes it,
# a double leaf where the series says so, without changing any single-leaf family.
# Usage: witness_kind_alt.py <34_emit.log> <kind_alternatives.json> <CL021 sql> <old gen_werkplan_door_families.py (the falsifier)>
import os, re, sys, json, hashlib, importlib.util
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from family_mesh import blob
def load(p, name):
    s = importlib.util.spec_from_file_location(name, p); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
if len(sys.argv) < 5: sys.exit(print(__doc__ or 'usage: witness_kind_alt.py <log> <kind_alternatives.json> <CL021.sql> <old generator>') or 2)
L = open(sys.argv[1]).read().split('\n'); KA = json.load(open(sys.argv[2])); SQL = open(sys.argv[3]).read()
NEW = load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen_werkplan_door_families.py'), 'gnew'); OLD = load(sys.argv[4], 'gold')
T = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'types', 'german_werkplan_efh.json'))); F = T['door_system']['frame_face_mm'] / 1000; LF = T['door_system']['leaf_mm'] / 1000
R = []; ok = lambda i, c, m='': R.append((i, bool(c), m))
ka = [l for l in L if l.startswith('§RASTER_EMIT_KIND_ALT ') and ' along ' in l]
dbl = [l for l in ka if 'double leaf' in l]; none = [l for l in ka if 'no DIN 18101 door' in l]; nm = lambda l: re.search(r'EG (\w\d+)', l).group(1); dn = [nm(l) for l in dbl]
ok('E1 one KIND_ALT line per inferred window: E1510 -> a double-leaf 1510 door; S3010 x 2 and N500 -> no DIN 18101 door (listed, not invented)',
   len(ka) == 4 and len(dbl) == 1 and 'E1510' in dbl[0] and len(none) == 3 and sorted(re.search(r'EG (\w\d+)', l).group(1) for l in none) == ['N500', 'S3010', 'S3010'] and [(d['nominal_mm'], d['leaves']) for d in KA['doors']] == [(1510, 2)],
   f'lines={len(ka)} double={dn} none={len(none)} json={[(d["nominal_mm"], d["leaves"]) for d in KA["doors"]]}')
fams = re.findall(r"INSERT OR IGNORE INTO ad_opening_family \([^)]*\) VALUES \('([^']+)'", SQL); maps = SQL.count('INSERT OR IGNORE INTO ad_geometry_map'); geos = re.findall(r"INSERT OR IGNORE INTO component_geometries \([^)]*\) VALUES \('([0-9a-f]+)'", SQL)
V, I = NEW.mesh(1.51, 2.275, 0.365, F, LF, 2); nb = len(V) // 8
leaves = [V[k * 8:(k + 1) * 8] for k in range(3, nb)]; lx = [(min(p[0] for p in b), max(p[0] for p in b)) for b in leaves]
hashes = sorted(blob(VV, I)[2] for VV in (V, NEW.along_y(V)))
ok('E2 CL021 = exactly DEWP_D1510_1510x2275 (2 meshes, 2 map rows); its mesh is 5 boxes, the two leaves meet at x = 0 and are each (w - 2F) / 2 wide; the SQL meshes are that mesh',
   fams == ['DEWP_D1510_1510x2275'] and maps == 2 and len(geos) == 2 and nb == 5 and len(lx) == 2 and abs(lx[0][1]) < 1e-9 and abs(lx[1][0]) < 1e-9
   and all(abs((b - a) - (1.51 - 2 * F) / 2) < 1e-9 for a, b in lx) and sorted(geos) == hashes and 'double leaf' in SQL,
   f'families={fams} maps={maps} meshes={len(geos)} boxes={nb} leaves x={lx} sql hashes = mesh hashes: {sorted(geos) == hashes}')
same = all(OLD.mesh(w / 1000, 2275 / 1000, d / 1000, F, LF) == NEW.mesh(w / 1000, 2275 / 1000, d / 1000, F, LF, 1) for w, d in ((1010, 365), (885, 175), (1135, 365)))
ok('E3 falsifier / guard: a single-leaf width gives the old generator\'s mesh exactly (1010, 885, 1135); the old generator cannot make two leaves', same and len(OLD.mesh(1.51, 2.275, 0.365, F, LF)[0]) // 8 == 4, f'single-leaf meshes equal={same} old boxes at 1510={len(OLD.mesh(1.51, 2.275, 0.365, F, LF)[0]) // 8}')
fails = 0
for i, c, m in R: print(('§PASS ' if c else '§FAIL ') + i + ('  ' + m if m else '')); fails += 0 if c else 1
print(f'§RESULT judged={len(R)} fails={fails} {"FAIL" if fails else "PASS"}')
sys.exit(1 if fails else 0)
