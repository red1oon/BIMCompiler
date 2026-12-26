#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit Outside" (prompts/FILM_REVIT_FULLY_OPEN.md): the dialogue and what each beat shows. M = the guide, F = the lay user who asks. src = the evidence a line rests on; a line whose evidence fails on the take is cut.
# The legal and the save-back answers are worded to docs/ModellerGuide.md "Legal basis" + "Status": do not make them stronger. shot = (take, from mark, to mark, window x y w, rate). usage: python3 narration.py <work dir>  -> cues.json
import json, sys, os
PRON = {'rvt-rs': 'R V T, R S', 'ERP': 'E R P', 'US law': 'U S law'}
FULL = (0, 0, 1920); T = 'main'
def op(n, rate=1.8, ask=True): return [(T, f'o{n}', f'o{n}_bar_end', FULL, rate)] + ([(T, f'o{n}_ask', f'o{n}_merge+0.7', FULL, rate)] if ask else []) + [(T, f'o{n}_ready', f'o{n}_end', FULL, 1.5)]
# pieces of "Site work: clash reply" rc2 (another building; its contact list and chat are drawn): share, the phone, the tap
OLD = [dict(id='share', file='Site_work_clash_reply_EN_rc2.mp4', start=18.6, use=1.8, crop='1920:912:0:60'), dict(id='chat', file='Site_work_clash_reply_EN_rc2.mp4', start=30.2, use=1.3, crop='1920:912:0:60'), dict(id='tap', file='Site_work_clash_reply_EN_rc2.mp4', start=33.2, use=1.9, crop='1920:912:0:60')]
BEATS = [
 dict(id='canvas', kind='new', over='title', voice=.6, shot=[(T, 'start', 'o1', FULL, 1.0)], say=['M: You can now open your Revit files directly. No Revit. No Windows.'], src='the takes run on Linux'),
 dict(id='open1', kind='new', voice=.2, shot=op(1, 1.2, False), say=['F: Directly? No exporting first?', 'M: Pick the file. It is read right here, on this computer.'], src='the instrument listens on 127.0.0.1 only'),
 dict(id='open2', kind='new', voice=.2, shot=op(2, 3.6), say=['M: Each discipline merges with the last.'], src='§MERGE_DONE'),
 dict(id='legal', kind='new', over='legal', voice=.1, shot=op(3, 2.0) + op(4, 2.4), say=['F: Hang on. Is this illegal?', 'M: These are your own files. And US law makes room for programs to work together. Do check your own licence.'], src='ModellerGuide "Legal basis"'),
 dict(id='back', kind='new', voice=.1, shot=op(5) + op(6), say=['F: Can I open it back in Revit?', 'M: Your original is never touched. Changes go into a copy. We tried that on a public sample, and Revit opened it.', 'M: Cloud files, like these, cannot be saved back yet.'], src='ModellerGuide "Status": read back by Revit 2026.1 (trial), 2026-12-17; the write engine refuses cloud / workshared'),
 dict(id='arch', kind='new', voice=.2, shot=op(7, 2.4), say=['M: Architecture last. The shell closes over everything.'], src='§MERGE_CONTRACT verdict=COMPLETE'),
 dict(id='times', kind='new', over='times', voice=.2, hold=5.5, shot=[(T, 'turn', 'turn_end', FULL, 1.8)], say=['F: And how long did all that take?', 'M: Its response times, as shown.'], src='the seven rows: §RVT_OPEN_CONVERT secs= and the page fully drawn, this take'),
 dict(id='score', kind='card', secs=5.5, voice=.3, say=['F: Is everything there?', "M: Nearly. Checked against Revit's own export, element by element."], src='judge.log: 13,496 of 14,265'),
 dict(id='find', kind='new', voice=.3, shot=[(T, 'f1', 'f1_end', FULL, 1.3), (T, 'f2', 'erp', FULL, 1.3), (T, 'erp', 'erp_end', (1100, 200, 820), 1.3), (T, 'f3', 'f3_end', FULL, 2.4)], turns=[.3, 'erp-0.6', 'erp+1.0'], say=['M: Pick a discipline, and it stands out.', 'F: What is that button?', 'M: Its cost, and one step to the ERP.'], src='take: disc_*, no_push; the pointer rests, no click'),
 dict(id='rooms', kind='new', voice=.2, shot=[(T, 'path', 'path_end', FULL, 1.8)], say=['F: Can I find my way around?', 'M: Room to room, door by door.'], src='take: path'),
 dict(id='light', kind='new', turns=['shadow+1.1', 'night+0.5'], shot=[(T, 'shadow', 'shadow_end', FULL, 1.1), (T, 'night', 'night_end', (150, 140, 1620), 1.0)], say=['M: Shadows on the ground.', 'M: And at night, its own lights.'], src='take: shadow, night'),
 dict(id='build', kind='new', over='build', turns=[.2, 1.9, 'scrub+3.6', 'scrub+7.8'], shot=[(T, 'tm_open', 'tm_open+1.8', FULL, 1.0), (T, 'scrub', 'facade', FULL, 1.0)], say=['F: Did Revit give you that build order?', "M: No. We work it out, from each element's type, level and support.", 'M: Watch it rise. Slabs, columns, beams.', 'M: And the walls close in.'], src='take: build; the generator is the Viewer\'s own'),
 dict(id='clash', kind='new', voice=.2, shot=[(T, 'matrix', 'pair+1.6', FULL, 1.0), (T, 'row', 'clash_end', FULL, 1.7)], say=['F: And when things collide?', 'M: The matrix finds the pair. Tap it, and you are there.'], src='take: clash (a clash of the shapes)'),
 dict(id='share', kind='old', over='earlier', voice=.3, say=['M: Share it, and the site opens the same clash on a phone.'], src='Site work rc2, its evidence.log scenes 2 to 4'),
 dict(id='end', kind='new', voice=.2, shot=[(T, 'turn+0.4', 'turn_end', FULL, 1.3)], say=['F: All that, from a Revit file?', 'M: One chain of data, all the way to ERP. Revit, outside.'], src='the spine'),
 dict(id='gap', kind='card', secs=7.0, voice=.3, say=['F: So how close to Revit?', 'M: Not there yet. Blue is built. Orange is what comes next.'], src='revit_gap_chart.py, re-scored 2026-12-26; owner: "splice the scorecard before the closing card"'),
]
if __name__ == '__main__':
    W = sys.argv[1]; os.makedirs(W, exist_ok=True); json.dump({'beats': [dict(id=b['id'], say=b['say'], pron=PRON) for b in BEATS]}, open(W + '/cues.json', 'w'))
    print('§CUES beats=%d lines=%d words=%d questions=%d' % (len(BEATS), sum(len(b['say']) for b in BEATS), sum(len(x.split()) - 1 for b in BEATS for x in b['say']), sum(x.endswith('?') for b in BEATS for x in b['say'])))
