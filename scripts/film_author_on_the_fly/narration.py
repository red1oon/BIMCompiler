# ⚠ DO NOT REMOVE — film "Author On The Fly" (prompts/FILM_M2D_USER_POV.md, AUTHOR ON THE FLY): the words, and what each beat shows. Read the log after every run. NOTHING IS RECORDED OR CUT YET: the owner holds the cut while another session has the graphics card (2026-12-26).
# F = the user, M = the colleague. kind: old = a clip of an earlier film (snaps.tsv) · new = a take to be made · card. src = the evidence line, never on screen. A beat whose take does not print its line is cut, never narrated.
PRON = {'IFC': 'I F C', '2D': 'two D'}
BEATS = [
 dict(id='cover', kind='card', secs=3.5, say=[]),
 # PART 1: what is already there, 15 s: shots of earlier films that their own build logs point to (owner, 2026-12-26)
 dict(id='snaps', kind='old', secs=14.2, snap='ALL', say=['M: We have done a lot to author on the fly, right here in our Modeller. Walls. Doors. Railings.', 'F: Rooms. Levels. Drawings. Even a whole new bay.', 'M: Now, here is the latest.'], src='snaps.tsv, column log'),
 # PART 2: the latest, never filmed before: each shown WORKING, from the pick to the result, one unbroken take each (owner: "linger longer on their workings in rather efficient way"). One thing to notice in each.
 dict(id='column', kind='new', voice=.3, model='GARAGE', shot=[('frame', 'column', 'column_end', (240, 60, 1680))], take='frame', secs=13, say=['F: I need one more frame. What size?', "M: Ask the building. It lists its own columns, measured from their real shapes.", 'F: Pick one. Click. It stands, up to the next floor.'], src='§PALETTE-ADD; the row 24 x 24; §COLUMN commit; 0.6096 square, top = the next level'),
 dict(id='beam', kind='new', model='GARAGE', shot=[('frame', 'beam', 'beam_end', (240, 60, 1680))], take='frame', secs=10, say=['M: Now the beam. Click near a column...', 'F: And it finds the centre. Both ends.'], src='§BEAM commit, line = the two column centres to 5 mm'),
 dict(id='roof', kind='new', turns=[.3, 7.1], hold=11.4, typed=['↵'], shot=[('roof', 'roof', 'roof_end', (330, 90, 1500))], take='roof', secs=12, say=['F: A house shaped like an L. Usually, that is two roofs and a headache.', 'M: One outline. One roof. And it makes its own valley.'], src='§ROOF commit, 6 corners'),
 dict(id='edge', kind='new', pre=1.6, turns=[.2, 3.0], hold=6.4, typed='o=0.5↵', shot=[('roof', 'edge', 'edge_end', (250, 200, 1640))], take='roof', secs=9, say=['F: A bit more shade, please.', 'M: Type it. Half a metre, all the way round.'], src='§PARAM commit o=0.5, both sides out 0.5'),
 dict(id='chair', kind='new', voice=2.6, typed=['R', 'R'], shot=[('chair', 'chair', 'chair_end', (240, 100, 1680))], take='chair', secs=11, say=['M: Furniture comes from your own models too. The real shapes, not boxes.', 'F: Click the floor, and it stands on it.'], src='§PALETTE-PART commit; underside on the floor to 2 mm'),
 dict(id='hospital', kind='new', model='HOSPITAL', shot=[('hospital', 'hospital', 'hospital_end', (240, 100, 1680))], take='hospital', secs=10, say=['F: And when the building is big?', 'M: A whole hospital, frame and all. Fourteen thousand pieces, and every one can still be picked.'], src='§STR-HELD held=7471, 14,400 pieces; orbit only'),
 # PART 3: ONE opened model, well framed, one line in full detail; the canvas explained as it is used. One take, true speed, no cut from the press to the rest
 dict(id='open', kind='new', model='STRUCTURE', shot=[('line', 'open', 'panels', (0, 0, 1920))], take='A', secs=9, say=['F: Now the big one. This was drawn in another program, and sent to me.', 'M: One single line.'], src='§OPEN-FIT : the whole building in view, clear of the panels'),
 dict(id='panels', kind='new', model='STRUCTURE', shot=[('line', 'panels', 'lines', (0, 84, 1920))], take='A', secs=16, say=['M: On the left, every piece, floor by floor. On the right, the tools. Along the bottom, your history.', 'F: And when I click a beam?', 'M: What it is, its size, its level.'],
      src='the Outliner, the rail, the slider, the Properties panel of a clicked beam; pointed at by the hand, never lit by the film'),
 dict(id='lines', kind='new', model='STRUCTURE', shot=[('line', 'lines', 'pull', (240, 100, 1680))], take='A', secs=8, say=['M: Move Grid.', 'F: The names on my plan. C one, C two. Nine metres forty.'], src='§GRID-OWN source=stated'),
 dict(id='pull', kind='new', model='STRUCTURE', pull=True, shot=[('line', 'pull', 'info', (240, 100, 1680))], take='A', secs=11, say=[], src='nobody speaks while it moves; the pull runs beside the pointer; §GRIDMOVE commit; the bay 9,900.0'),
 dict(id='info', kind='new', model='STRUCTURE', pull=True, says='grid C1 Δ-0.50 — 9 move, 20 stretch', shot=[('line', 'info', 'walk', (240, 100, 1680))], take='A', secs=11, say=['F: What do the colours say?', 'M: Blue moves along. Orange gets longer. And below, it counts them: nine move, twenty stretch.'], src='the status line; shown while the line is still held, before the release'),
 dict(id='walk', kind='new', model='STRUCTURE', shot=[('line', 'walk', 'undo', (240, 330, 1250))], take='A', secs=9, say=['F: The wall. The floor. Even the footing underneath.', 'M: Longer, never fatter.'], src='§GRIDMOVE commit; the size in the Properties panel before and after'),
 dict(id='undo', kind='new', pre=1.9, turns=[.2, 2.35, 4.75], hold=7.2, typed=['Ctrl ', 'Z', '   Ctrl ', 'Y'], model='STRUCTURE', shot=[('line', 'undo', 'better', (240, 100, 1680))], take='A', secs=7, say=['F: And if I change my mind?', 'M: One key, it goes back.', 'M: One more, it returns.'], src='the slider one step back, one forward'),
 dict(id='better', kind='new', model='STRUCTURE', shot=[('line', 'better', 'better_end', (240, 60, 1680))], take='A', secs=10, say=['M: The big programs move a grid too, in models made with them.', 'F: This one came from somewhere else. And it just moved.'], src='G7: Revit "Moves with Grids" (read)'),
 # the closing
 dict(id='plan9900', kind='new', model='THE EXPORTED FILE', hold=7.5, shot=[('plan', 'row+-1.6', 'end', (0, 0, 1920))], take='P', secs=9, say=['F: And my plan?', 'F: Nine metres ninety. Nobody had to draw it again.'], src='the exported file opened in the Viewer: C1–C2 9900 mm'),
 dict(id='close', kind='new', model='STRUCTURE', hold=5.5, shot=[('line', 'better_end+-1.2', 'better_end', (560, 200, 1240))], take='P', secs=7, say=['F: They sent me a model. I sent back a better one.']),
 dict(id='done', kind='card', secs=8, say=['M: Everything on this page works today. Try it.']),
 dict(id='closer', kind='closer', secs=14.9, say=[]),   # scripts/film_closer (the owner's repeating closer); its last 5 s = this film's last card
]
if __name__ == '__main__':
    import csv, os
    S = {r['id']: r for r in csv.DictReader(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'snaps.tsv')), delimiter='\t')}; bad = 0; tot = 0
    for b in BEATS:
        w = sum(len(x.split()) - 1 for x in b['say']); need = w / 2.6 + .3 * len(b['say']); tot += b['secs']; ok = need <= b['secs'] and (b.get('snap') in (None, 'ALL') or b['snap'] in S); bad += not ok
        print('§BEAT %-9s %-6s %5.1fs words=%2d speech~%.1fs %s' % (b['id'], b['kind'], b['secs'], w, need, 'ok' if ok else 'TOO_LONG or no clip'))
    act = sum(float(r['use']) for r in S.values() if r['group'] == 'run'); fit = abs(act - next(b['secs'] for b in BEATS if b['id'] == 'snaps')) < .6
    print('§PLAN beats=%d total=%.1fs new_takes=%s run_clips=%.1fs verdict=%s' % (len(BEATS), tot, ','.join(sorted({b['take'] for b in BEATS if b.get('take')})), act, 'PASS' if not bad and fit else 'FAIL'))
