# ⚠ DO NOT REMOVE — film "Modeller, first steps" (prompts/FILM_GUIDE_SCRIPTS.md §1): the words and what each beat shows. Read the log after every run.
# F = the user (asks), M = the colleague. A shot = (from mark, to mark, crop): the take's own marks ('mark+seconds'); crop = 'full', a name of a rect the take measured, or (x, y, w) in page pixels.
# turns = when each line starts inside the beat (so that no line is spoken over a key). Numbers in a line come from the take's facts.json (checked by checks.py).
PRON = {'E R P': 'E. R. P.'}
WIDE = (0, 0, 1600)
BEATS = [
 dict(id='cover', kind='card', say=[], secs=3.2),
 dict(id='open', shot=[('empty+2', 'loading+1.4', WIDE), ('loaded-0.5', 'fit+3.4', WIDE)], turns=[.4, 4.2], say=['F: I have never used a modeller. Where do I start?', 'M: Open a house. One click.']),
 dict(id='move', shot=[('select', 'select+3.4', (240, 0, 1360)), ('move_on+0.2', 'move_on+2.6', (240, 0, 1360)), ('drag', 'moved', (240, 0, 1360))], turns=[.3, 3.4], say=['F: Can I break it?', 'M: Move a wall.']),
 dict(id='undo', shot=[('undo', 'undone+0.6', (240, 0, 1360))], turns=[1.7], say=['M: One key puts it back.']),
 dict(id='save', shot=[('save', 'save+3.0', WIDE), ('save+3.0', 'saved', (0, 420, 640))], turns=[2.6], say=['M: It checks for clashes, then saves.']),
 dict(id='stretch', shot=[('move2+0.8', 'stretch', (240, 0, 1360)), ('stretch', 'stretched+0.5', (240, 0, 1360))], say=[]),
 dict(id='cost', shot=[('hover', 'hover_end', (430, 290, 960))], turns=[.6, 3.2], say=['F: What did that change cost?', 'M: It says so on the wall: two hundred sixty-one more in material. A projection, not a quote.']),
 dict(id='order', shot=[('erp', 'erp_wait+0.6', (0, 262, 1000)), ('panel_up', 'panel_up+2.0', (0, 262, 1000)), ('gen', 'gen_wait+0.5', (0, 262, 1000)), ('generated', 'generated+3.6', (0, 262, 1000))], turns=[.5], say=['M: And one button makes it a project order.']),
 dict(id='erpopen', shot=[('openerp', 'openerp+1.8', (0, 262, 1000)), ('login+0.5', 'role+0.8', WIDE), ('role+4.0', 'role+6.0', WIDE), ('record', 'record+4.8', (250, 40, 1100))], turns=[8.8], say=['M: And it opens in the E R P, as a project.']),
 dict(id='guide', shot=[('guide', 'guide_end', WIDE)], turns=[.5], say=['M: Ten minutes, every step is written down.']),
 dict(id='closer', kind='closer', say=[], secs=14.9),
]
