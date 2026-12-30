# ⚠ DO NOT REMOVE — film "Two Clicks Up" (prompts/FILM_STAIRS.md): the words, beat by beat. F = the user, M = the colleague. src = the evidence line, never on screen. A beat whose take does not print its line is cut, never narrated.
# The take reads the length of each spoken line (voice first, then the take), so a line starts on the picture it speaks about and never over a key.
# win = the part of the page shown (left, top, width in page pixels of 1920 x 840), from a mark of the take on; no win = the whole page.
PRON = {'IFC': 'I F C'}
WHOLE, FIELDS, FLOOR, PANEL = (0, 0, 1920), (360, 395, 1000), (520, 190, 950), (790, 80, 1050)
BEATS = [
 dict(id='cover', kind='card', secs=3.5, say=[]),
 dict(id='open', kind='take', take='a', say=['F: Two floors, and I want one more stair.', 'M: Cut the house open first, so you can see inside.'], src='§SECTION plan at z='),
 dict(id='ask', kind='take', take='a', win=[('ask+1.1', FIELDS)], say=['M: The floor it starts from. The highest step you allow, the tread, the width. That is all it asks.'], src='§STAIR tool on'),
 dict(id='foot', kind='take', take='a', win=[('foot+-1', FLOOR)], say=['F: First click, the foot. And it already shows me how far it will run.'], src='the outline read from the scene, 3.75 x 0.914'),
 dict(id='steps', kind='take', take='a', win=[('steps+-1', FLOOR), ('steps+0.7', WHOLE)], say=['M: Second click. Sixteen steps, all the same height, and the last one lands on the floor above.', 'F: I never typed sixteen.'], src='§STAIR commit risers=16'),
 dict(id='hole', kind='take', take='a', win=[('hole_rows+0.9', PANEL)], say=['F: But there was a floor in the way.', 'M: There was. It opened it for you. The slab, the finish on top, and the ceiling underneath.'], src='§STAIR-HOLE cut='),
 dict(id='undo', kind='take', take='a', say=['F: And if I change my mind?', 'M: One key. The stair goes, and the floor closes behind it.', 'M: One more, and both are back.'], src='the op-log cursor; rays through the floor'),
 dict(id='wall', kind='take', take='b', say=['F: Oops. That one went straight through the wall.', 'M: It lets you. It is your building. But it tells you which wall, by the name in your own file.'], src='§STAIR-FIT through-wall=; §PLACED_REPORT'),
 dict(id='type', kind='take', take='b', say=['F: These are too steep for my mother. Can the steps be lower?', 'M: Say it once, on the type. Both stairs count again. Eighteen steps.'], src='§TYPE commit; both stairs by their boxes'),
 dict(id='close', kind='take', take='b', say=['F: And the opening grew with the stair.', 'F: Two clicks, and I can walk upstairs.'], src='rays through the floor at the new length'),
 dict(id='done', kind='card', secs=7, say=['M: All of this works. Come and try it.']),
 dict(id='closer', kind='closer', secs=14.9, say=[]),   # scripts/film_closer; its last 5 s = this film's last card
]
if __name__ == '__main__':
    import json, sys
    json.dump({'beats': [dict(id=b['id'], say=b['say'], pron=PRON) for b in BEATS]}, open(sys.argv[1], 'w')); w = sum(len(x.split()) - 1 for b in BEATS for x in b['say']); print('§NARRATION beats=%d lines=%d words=%d speech~%.0fs' % (len(BEATS), sum(len(b['say']) for b in BEATS), w, w / 2.6))
