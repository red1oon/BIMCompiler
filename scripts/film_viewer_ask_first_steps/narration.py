# ⚠ DO NOT REMOVE — film "Viewer Ask, first steps" (prompts/FILM_GUIDE_SCRIPTS.md §2): the words and what each beat shows. Read the log after every run.
# F = the user (asks), M = the colleague. A shot = (from mark, to mark, crop): the take's own marks ('mark+seconds'); crop = (x, y, w) in page pixels, or a function of the take's measured rects.
# turns = when each line starts: a number (seconds inside the beat) or a mark of the take ('cost_card+0.3'), so no line is spoken over a key. Numbers in a line come from the take's facts.json (checked by checks.py).
PRON = {}
WIDE = (0, 0, 1600)
ASK = (760, 50, 840)     # the Find / Ask panel
def CARD(n):             # the newest answer card, large (rects measured by the take)
    return lambda R: (790, max(0, R[n][1] - 70), 810)
def beat(n, tail=3.2):
    return [(n + '_go+0.3', n + '_typed+0.7', ASK), (n + '_run-0.7', n + '_run+0.7', ASK), (n + '_ans-0.3', n + '_card+%.1f' % tail, CARD(n))]
BEATS = [
 dict(id='cover', kind='card', say=[], secs=3.2),
 dict(id='front', shot=[('gate+0.3', 'red+1.8', WIDE), ('icons-1.0', 'icons+1.4', WIDE), ('hub-1.0', 'hub+0.4', WIDE), ('card', 'opened', WIDE)], turns=[.4], say=['F: A building this big, and I just want answers.']),
 dict(id='loaded', shot=[('loading+1.0', 'loading+2.2', WIDE), ('loaded-1.0', 'loaded+0.8', WIDE), ('loaded+1.0', 'status_end', (250, 219, 1100))], turns=['loaded+0.6'], say=['M: Forty-eight thousand, three hundred and eighty-four elements drawn, in a browser tab.']),
 dict(id='ask', shot=[('f', 'f+1.0', WIDE), ('panel_up', 'panel_up+1.0', WIDE), ('ask', 'listed', ASK)], turns=['ask+0.2', 'ask+2.2'], say=['F: What may I ask?', 'M: What is listed.']),
 dict(id='cost', shot=beat('cost', 3.6), turns=['cost_ans+0.4'], say=['M: Materials for services: two million, thirty-eight thousand.']),
 dict(id='clash', shot=beat('clash', 4.4), turns=['clash_ans+0.4'], say=['M: One hundred and ninety-nine real clashes. Box overlaps alone would say three hundred and three.']),
 dict(id='exit', shot=beat('exit', 3.6), turns=['exit_ans+0.4'], say=['M: The way out from the worst room: one hundred and five point six metres.']),
 dict(id='sched', shot=beat('sched', 2.6), turns=['sched_ans+0.4'], say=['M: And the programme: one hundred days.']),
 dict(id='save', shot=[('save+0.3', 'save+2.6', ASK), ('sheet', 'sheet+1.8', WIDE), ('sheet+1.8', 'sheet+3.4', (0, 90, 900)), ('sheet+3.5', 'tab+1.8', (0, 0, 1200))], turns=['sheet+0.4'], say=['M: Take the answers to your own A.I.']),
 dict(id='closer', kind='closer', say=[], secs=14.9),
]
