#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "REVIT REUSE" (prompts/FILM_REVIT_REUSE.md). Every number on a card comes from THIS log (Playbook D rule 2). Reads the Revit-side probe JSON of
# visit 3 (what Revit's own model held, public 2024_Core_Interior sample, Revit 2026.1 trial) and writes figures.json + the §FIG lines. Read the log; exit 0 is not evidence.
# usage: python3 figures.py <probe dir> <out figures.json>
import sys, json, os
P, OUT = sys.argv[1], sys.argv[2]
def L(f): return {e['id']: e for e in json.load(open(os.path.join(P, f)))['elements']}
o = L('00_original_untouched.rvt.opened.probe.json'); m = L('main_resaved.rvt.opened.probe.json')
d10 = L('10_retype_door_EXPERIMENTAL.rvt.opened.probe.json'); d07 = L('07_delete_probe_EXPERIMENTAL.rvt.opened.probe.json')
w06 = L('06_wall_move_xy.rvt.opened.probe.json'); w09 = L('09_wall_move_xyz.rvt.opened.probe.json'); C1 = L('C1.rvt.opened.probe.json')
F = {}
marks = [(i, o[i].get('mark'), m[i].get('mark')) for i in m if m[i].get('mark') != o[i].get('mark')]
F['marks'] = [dict(id=i, before=a, after=b) for i, a, b in marks]; F['marks_kept'] = len(marks)
F['marks_written'] = 6   # tools/expected_main.json lists 6 window Marks (FIN-1..FIN-6)
F['cols_moved'] = [dict(id=i, dx=round(m[i]['loc_ft'][0] - o[i]['loc_ft'][0], 3), dy=round(m[i]['loc_ft'][1] - o[i]['loc_ft'][1], 3)) for i in m if m[i]['loc_ft'] != o[i]['loc_ft'] and o[i]['category'] == 'Columns']
F['cols_bbox_stale'] = sum(1 for i in m if m[i]['loc_ft'] != o[i]['loc_ft'] and m[i]['bbox_min_ft'] == o[i]['bbox_min_ft'])
F['deleted'] = [i for i in o if i not in d07]; F['count_before'] = len(o); F['count_after'] = len(d07)
F['retype'] = [dict(id=i, before=o[i]['type'], after=d10[i]['type']) for i in d10 if d10[i]['type'] != o[i]['type']]
F['walls'] = [dict(id=i, bbox_followed=(w[i]['bbox_min_ft'] != o[i]['bbox_min_ft'])) for w in (w06, w09) for i in w if w[i]['loc_ft'] != o[i]['loc_ft']]
F['revit'] = json.load(open(os.path.join(P, '00_original_untouched.rvt.opened.probe.json')))['revit']
json.dump(F, open(OUT, 'w'), indent=1)
print(f"§FIG marks_kept={F['marks_kept']}/{F['marks_written']} cols_moved={len(F['cols_moved'])} cols_bbox_stale={F['cols_bbox_stale']} deleted={F['deleted']} count {F['count_before']}->{F['count_after']} retype={len(F['retype'])} walls={F['walls']} revit={F['revit']}")
