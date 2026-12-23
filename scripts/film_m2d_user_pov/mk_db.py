#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film M2D user POV (prompts/FILM_M2D_USER_POV.md). The copy of the PRIVATE Structure DB that is filmed: names only are neutral, geometry / axes / heights / types untouched.
# usage: python3 -I mk_db.py <S_after.db> <out.db>   Prints counts only. READ THE LINE: geometry_same must be Y.
import sqlite3, sys, shutil, hashlib, re
src, out = sys.argv[1:3]; shutil.copyfile(src, out); c = sqlite3.connect(out)
def clean(n):
    if n is None: return n
    m = re.sub(r'^\S+ (?=GROUND FLOOR$|LEVEL \d+$|ROOF$)', '', n)            # "<place word> GROUND FLOOR" -> "GROUND FLOOR"
    m = re.sub(r'^\S+ BUILDING (?=GROUND FLOOR$|T/WALL$)', 'SIDE ' if m == n else '', m)
    return 'TOP' if m.startswith('TOP OF') else m
def sig(p):
    d = sqlite3.connect('file:%s?mode=ro' % p, uri=True); h = hashlib.sha256()
    for q in ('select * from element_transforms order by guid', 'select geometry_hash, vertices, faces from component_geometries order by 1', 'select tag,x0,y0,x1,y1 from ifc_grid_axis order by axis_guid', 'select guid,element_name,ifc_class from elements_meta order by 1', 'select guid,elevation_attr_m from storey_elevation order by 1'):
        for r in d.execute(q): h.update(repr(r).encode())
    return h.hexdigest()
n = 0
for t, col in (('elements_meta', 'storey'), ('storey_elevation', 'name'), ('ifc_grid_axis', 'storey')):
    for (v,) in c.execute(f'select distinct {col} from {t}').fetchall():
        w = clean(v)
        if w != v: c.execute(f'update {t} set {col}=? where {col}=?', (w, v)); n += 1
for t in ('elements_meta', 'component_geometries'): c.execute(f"update {t} set building='Structure'")
c.execute("update project_metadata set value='Structure' where key in ('building_name','project_name')")
c.execute("delete from project_metadata where key like 'site_%' or key='source_uri'")
c.commit(); c.execute('vacuum'); c.close(); a, b = sig(src), sig(out)
names = [r[0] for r in sqlite3.connect(out).execute('select distinct storey from elements_meta')]
print('§FILM_DB renamed=%d geometry_same=%s levels=%s' % (n, 'Y' if a == b else 'N', names)); sys.exit(0 if a == b else 1)
