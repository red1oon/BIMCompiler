#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "The Gap Map" (prompts/FILM_REVIT_GAP_MAP.md): which public parts the take may go close to, from the parity board's rows of the LIVE reader (y0). Public Autodesk samples only. Read the log; the exit code is not evidence.
# ISSUE it answers: a close-up must show a part whose verdict is known: `right` (pipes, ducts, beams); `finer` = a fitting the board calls hidden whose OWN three volumes say it: ours is nearer to Revit's own solid (its facts table) than the body of
# Revit's IFC export is, with more triangles (bim-ootb RVT_LANE_LOG.md §RVT-JUDGE-REVIT-ITSELF; a measure of volume, not a board rule); or a room whose volume equals the figure Revit states. usage: python3 pick.py <out.json> <room_fig.log> <itself_y0.log>
import json, os, sys, re, statistics as st, pickle
B = os.path.expanduser('~/.cache/rvt_bridge/runs/board_twin/'); rows = lambda k: json.load(open(B + k + '_y0_h9.own.json')); right = lambda q: q['shape'] in ('real_within', 'none/none') and q['class_same']
FA = '/data/rvt_windows_unpacked/a15/facts/S04.tsv'; V = {}; hd = None
for l in open(FA, encoding='utf-8', errors='replace'):   # Revit's own solid volume of every element of the public Plumbing sample, m3
    if l.startswith('#'): continue
    r = l.rstrip('\n').split('\t')
    if hd is None: hd = r; iv, iso = hd.index('volume_ft3'), hd.index('solids'); continue
    try: v, n = float(r[iv]), int(r[iso])
    except ValueError: continue
    if n > 0 and v > 0: V[r[0]] = v * 0.028316846592
off = lambda i, q: (abs(q['h_vol_o'] / V[i] - 1), abs(q['h_vol_r'] / V[i] - 1))
def finer(i, q): return q['shape'] == 'real_hidden' and q['class_same'] and i in V and q.get('h_vol_o') and q.get('h_vol_r') and q['to'] > q['tr'] and off(i, q)[0] < off(i, q)[1] - 1e-4
out = {}; D = rows('S04'); f = {i: q for i, q in D.items() if q['ocls'] == 'IfcPipeFitting' and finer(i, q)}
print('§PICK_FINER S04 fittings=%d finer=%d hidden=%d triangles ours median %d, Revit median %d ; corner distance worst %.1f mm' % (sum(q['ocls'] == 'IfcPipeFitting' for q in D.values()), len(f), sum(q['shape'] == 'real_hidden' for q in D.values()), st.median(q['to'] for q in f.values()), st.median(q['tr'] for q in f.values()), 1000 * max(max(q['A'], q['B']) for q in f.values())))
out['finer'] = {i: [q['to'], q['tr'], round(100 * off(i, q)[0], 2), round(100 * off(i, q)[1], 2)] for i, q in f.items()}; o = [off(i, q) for i, q in f.items()]; print('§PICK_VOLUME against Revit\'s own solid, medians: ours off by %.2f %%, Revit\'s export off by %.2f %%' % (100 * st.median(x[0] for x in o), 100 * st.median(x[1] for x in o)))
w = re.search(r"'real_hidden': \{\"Revit's IFC nearer\": (\d+), 'ours nearer Revit itself': (\d+), 'same': (\d+)", open(sys.argv[3]).read()); out['itself'] = [int(x) for x in w.groups()]; print('§PICK_ITSELF 19 models, live rows: ours nearer %d, export nearer %d, same %d' % (out['itself'][1], out['itself'][0], out['itself'][2])); out['S04'] = [i for i, q in D.items() if right(q)]
for k in ('S01', 'S02'): out[k] = [i for i, q in rows(k).items() if right(q)]
R = rows('S11'); out['rooms'] = {i: [q['oname'], q.get('level'), q['vo'], q.get('vr')] for i, q in R.items() if q['ocls'] == 'IfcSpace' and q['src'] == 'saved_graphics_mesh' and q.get('vo')}
L = [l for l in open(sys.argv[2]).read().split('§ROOM_FIG_UNIT') if l.startswith((' S11 ', ' S12patch '))]
n = [tuple(int(re.search(p, l)[1]) if re.search(p, l) else 0 for p in (r'saved_graphics_mesh\|OURS_eq_figure (\d+)', r'saved_graphics_mesh\|OURS_off_figure (\d+)', r'saved_graphics_mesh\|REVIT_BODY_off_figure (\d+)')) for l in L]
print('§PICK_ROOMS from the saved shape, S11 then S12: (ours equal to Revit\'s stated volume, ours off, Revit\'s own exported body off)=%s ; S11 rooms listed=%d' % (n, len(out['rooms'])))
out['private_refused'] = [i for i, q in rows('A').items() if q['shape'] == 'box_off' and str(q.get('refusal') or '').startswith('partial')]; print('§PICK_REFUSED the private architecture model: elements whose saved shape the live reader refuses, a box in their place=%d' % len(out['private_refused']))   # ids stay in the private folder
json.dump(out, open(sys.argv[1], 'w')); print('§PICK_VERDICT ' + ('PASS' if len(f) > 900 and out['rooms'] else 'FAIL'))
