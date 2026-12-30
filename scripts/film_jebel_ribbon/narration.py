#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Jebel, under the ribbon" (prompts/FILM_JEBEL_UNDER_THE_RIBBON.md): the words and what each beat shows. One voice, M, the guide. src = the evidence a line rests on (a beat whose take did not pass stops the cut).
# shot = (take, from mark, to mark, window x y w or x y w -> x y w, rate). turns = where each line starts, in seconds of the beat or 'mark+s': never over a typed key. chip = (from mark, big, small): {names} are filled from that take's own cost mark, never typed.
# usage: python3 narration.py <work dir> -> cues.json
import json, sys
PRON = {'rvt': 'R V T'}
FULL = (0, 0, 1920); COST = FULL + (0, 390, 1100)   # the cost line stands bottom left: the picture goes in to it
def edit(t, r=2.0):   # one part: taken, Move on the ribbon and the stretch typed, the cost line, Undo
    return [(t, t + '_part-0.3', t + '_taken', FULL, 2.8), (t, t + '_taken', t + '_cost+0.2', FULL, r), (t, t + '_cost+0.2', t + '_cost+2.5', COST, 1.0), (t, t + '_cost+2.5', t + '_undone+0.9', FULL, 1.8)]
CHIP = ('{material:+d} material', '{from} to {to} {unit}  ·  labour {labour_s:+d} s  ·  projected')
BEATS = [
 dict(id='cover', kind='card', voice=.5, hold=3.2, say=['M: A Revit building. And the ribbon you know.'], src='the card'),
 dict(id='site', kind='new', voice=.3, shot=[('arch', 'arch_site-0.1', 'arch_site_end', FULL, 3.8)], say=['M: If you know Revit, you already know where everything is.'], src='arch_ribbon_alone, arch_ground, arch_seen_site'),
 dict(id='shapes', kind='new', turns=[.3, 4.5], shot=[('arch', 'arch_roof', 'arch_roof_end', FULL, 3.3), ('arch', 'arch_edge', 'arch_edge_end', FULL, 3.3), ('arch', 'arch_tower', 'arch_tower_end', FULL, 3.3), ('arch', 'arch_cables', 'arch_cables_end', FULL, 3.3)],
      chip=('arch_roof+2.0', '{right} of {total}', "parts right against Revit's own export, on 19 models"), say=['M: Every hard shape of this building, read from the Revit file.', 'M: The great roof. Its edge. The tower. The cables on the roof.'], src='arch_seen_roof, arch_seen_edge, arch_seen_tower, arch_seen_cables; gap.json: LANE 5'),
 dict(id='col', kind='new', turns=[.2, 'str_cost+0.5'], shot=edit('str'), chip=('str_cost+0.4',) + CHIP, say=['M: Structure. Take a column, and stretch it from the ribbon.', 'M: The cost shows at once. Undo.'], src='str_taken, str_stretched, str_cost, str_undone'),
 dict(id='wall', kind='new', turns=[.2, 'arch_cost+0.5'], shot=edit('arch', 2.7), chip=('arch_cost+0.4',) + CHIP, say=['M: A wall. Same place, same habit.', 'M: Zero learning curve.'], src='arch_taken, arch_stretched, arch_cost, arch_undone'),
 dict(id='pipe', kind='new', turns=[.2, 'plumb_cost+0.5'], shot=edit('plumb'), chip=('plumb_cost+0.4',) + CHIP, say=['M: Plumbing. One click takes hold of a pipe.', 'M: Priced by the metre.'], src='plumb_taken, plumb_stretched, plumb_cost, plumb_undone'),
 dict(id='duct', kind='new', turns=[.2, 'air_cost+0.5'], shot=edit('air'), chip=('air_cost+0.4',) + CHIP, say=['M: And a duct, the same way.', 'M: Edit it, see the cost, undo.'], src='air_taken, air_stretched, air_cost, air_undone'),
 dict(id='swipe', kind='swipe', turns=[.4, 3.3], hold=6.6, say=["M: Beside Revit's own picture.", 'M: The outline agrees, on all three frames we hold.'], src="LOG close of 2026-12-30, fifth session: outline 100 %, three frames; runs/page/canvas.out frame 45"),
 dict(id='gap', kind='card', voice=.5, hold=9.5, say=['M: Some edits go back into the Revit file today. Marks, comments, a moved wall or column.', 'M: The rest is next.'], src='gap.json: LOG RVT-SAVE-BACK-GAP, LANE 5, revit_lens.json'),
]
if __name__ == '__main__':
    W = sys.argv[1]; json.dump({'beats': [dict(id=b['id'], say=b['say'], pron=PRON) for b in BEATS]}, open(W + '/cues.json', 'w'))
    print('§CUES beats=%d lines=%d words=%d' % (len(BEATS), sum(len(b['say']) for b in BEATS), sum(len(x.split()) - 1 for b in BEATS for x in b['say'])))
