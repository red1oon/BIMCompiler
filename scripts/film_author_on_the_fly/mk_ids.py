#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Author On The Fly": the private Structure model for the picture: the names-only copy (scripts/film_m2d_user_pov/mk_db.py) with every element id replaced (a new 22-letter id made from the old one) and the element numbers taken off the names.
# No element, axis or type is touched. usage: python3 -I mk_ids.py <Structure.db> <out.db>     READ the § lines.
import sqlite3, sys, shutil, hashlib, re, os
A, B = sys.argv[1:3]; assert os.path.realpath(A) != os.path.realpath(B); shutil.copyfile(A, B); d = sqlite3.connect(B); AB = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$'
def new(g):
    n = int.from_bytes(hashlib.sha256(('film' + g).encode()).digest()[:16], 'big'); s = ''
    for _ in range(22): s = AB[n % 64] + s; n //= 64
    return '0' + s[1:]
G = re.compile(r'^[0-3][0-9A-Za-z_$]{21}$'); old = set(); cols = []; d.create_function('nid', 1, lambda v: new(v) if isinstance(v, str) and G.match(v) else v)
for (t,) in d.execute("select name from sqlite_master where type='table'").fetchall():
    for c in d.execute(f'pragma table_info("{t}")').fetchall():
        if c[2].upper() == 'BLOB': continue
        v = [r[0] for r in d.execute(f'select distinct "{c[1]}" from "{t}" where typeof("{c[1]}")=\'text\' and length("{c[1]}")=22')]; h = [x for x in v if G.match(x)]
        if h: old |= set(h); cols.append((t, c[1]))
for t, c in cols: d.execute(f'update "{t}" set "{c}"=nid("{c}") where typeof("{c}")=\'text\' and length("{c}")=22')
T = re.compile(r'[0-9A-Za-z_$]{22,}'); d.create_function('txt', 1, lambda v: T.sub(lambda m: new(m[0][:22]) + m[0][22:] if m[0][:22] in old else m[0], v) if isinstance(v, str) else v)   # an id inside a longer text (a grid line's own id, a note)
for (t,) in d.execute("select name from sqlite_master where type='table'").fetchall():
    for c in d.execute(f'pragma table_info("{t}")').fetchall():
        if c[2].upper() != 'BLOB': d.execute(f'update "{t}" set "{c[1]}"=txt("{c[1]}") where typeof("{c[1]}")=\'text\' and length("{c[1]}")>22')
d.create_function('nm', 1, lambda s: re.sub(r':\d{4,}(?=\D|$)', '', s) if isinstance(s, str) else s)
for (t,) in d.execute("select name from sqlite_master where type='table'").fetchall():
    for c in d.execute(f'pragma table_info("{t}")').fetchall():
        if c[1] in ('element_name', 'name', 'task_name'): d.execute(f'update "{t}" set "{c[1]}"=nm("{c[1]}")')
z = d.execute('update storey_elevation set placement_z_m = elevation_attr_m where placement_z_m is null and elevation_attr_m is not null').rowcount; print('§IDS storeys given their stated height as position (an older conversion left it empty; the Modeller writes no storey without it): %d' % z)
d.commit(); left = 0
for (t,) in d.execute("select name from sqlite_master where type='table'").fetchall():
    for c in d.execute(f'pragma table_info("{t}")').fetchall():
        if c[2].upper() != 'BLOB': left += sum(1 for (v,) in d.execute(f'select distinct "{c[1]}" from "{t}" where typeof("{c[1]}")=\'text\'') if any(x[:22] in old for x in re.findall(r'[0-9A-Za-z_$]{22,}', v)))
n = d.execute("select count(*), count(distinct guid), sum(element_name glob '*:[0-9][0-9][0-9][0-9][0-9]*') from elements_meta").fetchone(); d.execute('vacuum'); print('§IDS old=%d columns=%s old_left=%d elements=%d distinct=%d numbers_left=%s verdict=%s' % (len(old), cols, left, n[0], n[1], n[2], 'PASS' if not left and n[0] == n[1] and not n[2] else 'FAIL'))
