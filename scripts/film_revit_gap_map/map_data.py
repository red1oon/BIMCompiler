#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "The Gap Map" (prompts/FILM_REVIT_GAP_MAP.md): the map's data, COUNTS ONLY, from the parity board's rows of the LIVE reader (suffix y0; AG has no y0 row file: patch 0019 changed nothing on it, so its x8 rows stand,
# as in the board's own sum). One mark an element: model, class, right or not, and the board's own group (groups.py). No id, name, path or type leaves this script; the seven private models are one block. Read the log; the exit code is not evidence.
# ISSUE it answers: is the map on screen the live reader's own count (50,099 of 56,088), and do its causes add up? usage: python3 map_data.py <out.json>
import json, os, sys, re, collections
B = os.path.expanduser('~/.cache/rvt_bridge/runs/board_twin/')
MODELS = [('Architecture', 'S11'), ('Plumbing', 'S04'), ('HVAC', 'S01'), ('Electrical', 'S03'), ('Structure', 'S02'), ('Facades', 'S06'), ('Site', 'S07'), ('S05', 'S05'), ('S08', 'S08'), ('S09', 'S09'), ('S10', 'S10'), ('S12', 'S12')] + [('private', m) for m in ('A', 'AG', 'S', 'EL', 'LC', 'HV', 'PL')]
src = open(B + 'groups.py').read(); right = lambda q: q['shape'] in ('real_within', 'none/none') and q['class_same']
env = {}; exec(re.search(r'^def group\(q\):.*?(?=^\S)', src, re.M | re.S).group(0), env)   # the board's own grouping, not a copy of it
out = []; tot = collections.Counter(); why = collections.Counter(); cls = {}; ok = True
for label, k in MODELS:
    x = 'x8' if k == 'AG' else 'y0'; rows = json.load(open(B + f'{k}_{x}_h9.own.json')); r = [q for q in rows.values() if right(q)]; w = collections.Counter(env['group'](q)[0] for q in rows.values() if not right(q))
    line = re.search(r'elements=(\d+) right=(\d+)', open(B + f'{k}_{x}_h9.groups.log').read()); same = (len(rows), len(r)) == (int(line[1]), int(line[2])); ok &= same
    for q in rows.values():
        if label != 'private': c = cls.setdefault(k, {}).setdefault(q.get('ocls') or q['cls'], [0, 0, 0]); c[0] += 1; c[1] += bool(q.get('ocls')); c[2] += right(q)
    print('§MAP_MODEL %s rows=%s elements=%d right=%d as_the_board_log=%s' % (k, x, len(rows), len(r), 'PASS' if same else 'FAIL')); tot['n'] += len(rows); tot['right'] += len(r); why += w; out.append(dict(label=label, k=k if label != 'private' else 'private', n=len(rows), right=len(r), why=dict(w)))
print('§MAP_TOTAL models=%d elements=%d right=%d not_right=%d' % (len(out), tot['n'], tot['right'], tot['n'] - tot['right']))
for n, c in why.most_common(): print('§MAP_WHY %d | %s' % (c, n))
for k in ('S01', 'S02', 'S03', 'S04', 'S11'):
    for c, v in sorted(cls[k].items(), key=lambda t: -t[1][0])[:12]: print('§MAP_CLASS %s %s in_ours=%d right=%d' % (k, c, v[1], v[2]))
good = ok and tot['n'] == 56088 and tot['right'] == 50099 and sum(why.values()) == tot['n'] - tot['right']; print('§MAP_VERDICT ' + ('PASS' if good else 'FAIL') + ' the live figure of RVT_LANE_LOG.md §RVT-PIN-1778255E: right 50,099 of 56,088')
json.dump(dict(models=out, total=dict(tot), why=dict(why), cls=cls), open(sys.argv[1], 'w'))
