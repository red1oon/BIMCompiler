# ⚠ DO NOT REMOVE — film "Author On The Fly" (prompts/FILM_M2D_USER_POV.md, AUTHOR ON THE FLY): the words, and what each beat shows. Read the log after every run. NOTHING IS RECORDED OR CUT YET: the owner holds the cut while another session has the graphics card (2026-12-26).
# F = the user, M = the colleague. kind: old = a clip of an earlier film (snaps.tsv) · new = a take to be made · card. src = the evidence line, never on screen. A beat whose take does not print its line is cut, never narrated.
PRON = {'IFC': 'I F C', '2D': 'two D'}
BEATS = [
 dict(id='cover', kind='card', secs=3.5, say=[]),
 # PART 1: the quick run. Earlier films first, then what is new since them, 2 s each, one voice over all; real key and mouse sounds
 dict(id='snaps', kind='old', secs=13, snap='ALL', say=['M: Draw walls, drop in a door, raise a roof. Resize, grow a railing, make a room. Add a whole bay.']),
 dict(id='newsnaps', kind='new', take='N', secs=12, say=["F: And new: a column. A beam. A roof over an L. A chair. A hospital, with its frame.", 'M: And now, one single line.'],
      src='N1 GEOM_COLUMN · N2 GEOM_BEAM · N3 GEOM_ROOF on an L outline · N4 GEOM_INSERT typeRef · N5 §STR-HELD building=Hospital held=7471 (still or orbit only)'),
 # PART 2: ONE opened model, well framed, one line in full detail; the canvas explained as it is used. One take, true speed, no cut from the press to the rest
 dict(id='open', kind='new', take='A', secs=10, say=['F: Somebody sent me this. It was drawn in another program.', 'M: Now it is open in a browser tab.'], src='§OPEN-FIT size= dist_over_radius= : the whole building in view, clear of the panels'),
 dict(id='panels', kind='new', take='A', secs=17, say=['M: On the left, every piece by name. On the right, the tools. Along the bottom, your history.', 'F: And when I click a beam?', 'M: What it is, its size, its level, all from the file.'],
      src='the Outliner, the rail, the slider, the Properties panel of a clicked beam; each panel is pointed at by the hand, never lit by the film'),
 dict(id='lines', kind='new', take='A', secs=9, say=['M: Move Grid.', 'F: Those are the names on my plan. C one, C two. Nine metres forty.'], src='§GRID-OWN source=stated'),
 dict(id='pull', kind='new', take='A', secs=12, say=[], src='nobody speaks while it moves; the pull runs beside the pointer; §GRIDMOVE commit; the bay 9,900.0'),
 dict(id='info', kind='new', take='A', secs=12, say=['F: What do the colours say?', 'M: Blue moves along. Orange gets longer. And the line below counts them: nine move, twenty stretch.'], src='the status line: "9 move, 20 stretch"; gmTint 0x1e66c8 / 0xc8731e; shown while the line is still held, before the release'),
 dict(id='walk', kind='new', take='A', secs=12, say=['F: The beam. The wall. The floor. Even the footing underneath.', 'M: Longer, never fatter.'], src='§GRIDMOVE commit; the size in the Properties panel before and after'),
 dict(id='undo', kind='new', take='A', secs=8, say=['F: And if I change my mind?', 'M: One key, it goes back. One more, it returns.'], src='the slider one step back, one forward'),
 dict(id='better', kind='new', take='A', secs=11, say=['M: The big programs move a grid too, in models made with them.', 'F: This one came from somewhere else. And it just moved.'], src='G7: Revit "Moves with Grids" (read)'),
 # the closing
 dict(id='plan9900', kind='new', take='P', secs=9, say=['F: And my plan?', 'F: Nine metres ninety. Nobody had to draw it again.'], src='the exported file opened in the Viewer: C1–C2 9900 mm'),
 dict(id='close', kind='new', take='P', secs=11, say=['M: The pipes and the cables do not follow yet.', 'F: They sent me a model. I sent back a better one.']),
 dict(id='closer', kind='closer', secs=14.9, say=[]),   # scripts/film_closer (the owner's repeating closer); its last 5 s = this film's last card
]
if __name__ == '__main__':
    import csv, os
    S = {r['id']: r for r in csv.DictReader(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'snaps.tsv')), delimiter='\t')}; bad = 0; tot = 0
    for b in BEATS:
        w = sum(len(x.split()) - 1 for x in b['say']); need = w / 2.6 + .3 * len(b['say']); tot += b['secs']; ok = need <= b['secs'] and (b.get('snap') in (None, 'ALL') or b['snap'] in S); bad += not ok
        print('§BEAT %-9s %-6s %5.1fs words=%2d speech~%.1fs %s' % (b['id'], b['kind'], b['secs'], w, need, 'ok' if ok else 'TOO_LONG or no clip'))
    act = sum(float(r['use']) for r in S.values() if r['group'] == 'act3'); fit = abs(act - next(b['secs'] for b in BEATS if b['id'] == 'snaps')) < .6
    print('§PLAN beats=%d total=%.1fs new_takes=%s act3_clips=%.1fs verdict=%s' % (len(BEATS), tot, ','.join(sorted({b['take'] for b in BEATS if b.get('take')})), act, 'PASS' if not bad and fit else 'FAIL'))
