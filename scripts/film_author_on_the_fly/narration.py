# ⚠ DO NOT REMOVE — film "Author On The Fly" (prompts/FILM_M2D_USER_POV.md, AUTHOR ON THE FLY): the words, and what each beat shows. Read the log after every run. NOTHING IS RECORDED OR CUT YET: the owner holds the cut while another session has the graphics card (2026-12-26).
# F = the user, M = the colleague. kind: old = a clip of an earlier film (snaps.tsv) · new = a take to be made · card. src = the evidence line, never on screen. A beat whose take does not print its line is cut, never narrated.
PRON = {'IFC': 'I F C', '2D': 'two D'}
BEATS = [
 dict(id='cover', kind='card', secs=3.5, say=[]),
 dict(id='before', kind='old', secs=7, snap='plan9400', say=['F: C one to C two. Nine metres forty.', 'F: Today the client wants nine ninety.']),
 # ACT 1: one action in full, no cut, true speed
 dict(id='touch', kind='new', take='A1', secs=9, say=['F: Somebody else drew this. Can I even touch it?', 'M: The frame too, now. Beams, columns, footings.'], src='§STR-HELD held=; the select line'),
 dict(id='lines', kind='new', take='A1', secs=7, say=['M: Move Grid.', 'F: The same names as on my plan.'], src='§GRID-OWN source=stated'),
 dict(id='pull', kind='new', take='A1', secs=12, say=[], src='§GRIDMOVE commit; nobody speaks while it moves; the bay 9,900.0 on screen'),
 dict(id='walk', kind='new', take='A1', secs=14, say=['F: One line. And everything on it came along.', 'F: The beam. The wall. The floor. Even the footing underneath.', 'M: Longer, never fatter.'], src='§GRIDMOVE commit: moved 9, stretched 20'),
 dict(id='undo', kind='new', take='A1', secs=8, say=['F: And if I change my mind?', 'M: One key, it goes back. One more, it returns.'], src='§OPLOG cursor -1, +1'),
 # ACT 2: the other new tools, one line each
 dict(id='column', kind='new', take='A2', secs=6, say=["F: I need one more frame. It already knows this building's own sizes."], src='GEOM_COLUMN from a Palette section'),
 dict(id='beam', kind='new', take='A2', secs=5, say=['M: Two clicks. Column to column, centre to centre.'], src='GEOM_BEAM, §snap column centre'),
 dict(id='roof', kind='new', take='A3', secs=6, say=['F: A roof over an L. In one go.'], src='GEOM_ROOF on an L outline'),
 dict(id='edge', kind='new', take='A3', secs=5, say=['M: Half a metre more, all round. Just type it.'], src='GEOM_PARAM path=outline value=0.5'),
 dict(id='chair', kind='new', take='A4', secs=5, say=['F: And the furniture, straight from the model.'], src='GEOM_INSERT typeRef on a floor'),
 dict(id='hospital', kind='new', take='A5', secs=7, say=['M: And if it is a big one? A whole hospital, with its frame.'], src='§STR-HELD building=Hospital held=7471; still or orbit only: a grid drag there is not smooth yet'),
 # ACT 3: what the earlier films showed, snapped through
 dict(id='snaps', kind='old', secs=13, snap='ALL', say=['M: Add a bay. Draw walls, drop in a door, raise a roof. Resize, grow a railing, make a room.', 'F: All that, from before. Still here.']),
 # the answer to the opening
 dict(id='plan9900', kind='new', take='A6', secs=9, say=['F: And my plan?', 'F: Nine metres ninety. Nobody had to draw it again.'], src='the exported file opened in the Viewer: C1–C2 9900 mm'),
 dict(id='honest', kind='new', take='A6', secs=5, say=['M: The pipes and the cables do not follow yet.']),
 dict(id='close', kind='new', take='A6', secs=6, say=['F: They sent me a model. I sent back a better one.']),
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
