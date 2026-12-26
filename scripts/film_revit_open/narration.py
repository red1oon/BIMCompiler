#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit Outside" (prompts/FILM_REVIT_FULLY_OPEN.md): the dialogue. M = the guide, F = the lay user who asks. Each line carries the evidence it rests on; a line whose evidence fails on the take is cut.
# The legal and the save-back answers are worded to docs/ModellerGuide.md "Legal basis" + "Status": do not make them stronger. usage: python3 narration.py <work dir>  -> cues.json for voice.py
import json, sys, os
PRON = {'rvt-rs': 'R V T, R S', 'ERP': 'E R P', 'Linux': 'Linnux'}
BEATS = [
 ('title', ['M: You can now open your Revit files directly. No Revit. No Windows.'], 'the takes run on Linux; the empty canvas, title and subtitle over it'),
 ('open1', ['F: Directly? No exporting first?', 'M: No exporting. Pick the file, and it is read right here, on this computer.'], 'three dots, Open, plumbing; the local helper listens on 127.0.0.1 only'),
 ('open2', ['M: Next, electrical. Each discipline merges with the last.'], '§MERGE_DONE'),
 ('legal', ['F: Hang on. Is this illegal?', 'M: These are your own files. And U S law makes room for programs to work together. Do check your own licence.'], 'ModellerGuide "Legal basis"; on screen, small: "Not legal advice. United States only."'),
 ('back', ['F: Can I open it back in Revit?', 'M: Your original is never touched. Changes go into a copy. We tried that on a public sample, and Revit opened it.', 'M: Cloud files, like these, cannot be saved back yet.'], 'ModellerGuide "Status": read back by Revit 2026.1 (trial), 2026-12-17; the write engine refuses cloud / workshared'),
 ('arch', ['M: Architecture comes last, and the shell closes over everything.'], '§MERGE_CONTRACT verdict=COMPLETE'),
 ('times', ['F: And how long did all that take?', 'M: Its response times, as shown.'], 'the list of seven, each from its own §RVT_OPEN_CONVERT secs='),
 ('score', ["F: Is everything there?", "M: Nearly. We checked it against Revit's own export, element by element. The score is on screen."], 'the board on the shipped reader (re-read after the pin move)'),
 ('find', ['M: Pick a discipline, and it stands out.', 'F: What is that button?', 'M: Its cost, and one step to the ERP.'], 'W-RVT-FILM-READY F2, F11; the pointer rests, no click'),
 ('rooms', ['F: Can I find my way around?', 'M: Room to room, door by door.'], 'F4, F4b'),
 ('light', ['M: Shadows on the ground. And at night, its own lights.'], 'F5, F6'),
 ('build', ['F: Did Revit give you that build order?', "M: No. We work it out, from each element's type, level and support."], 'the Viewer\'s own generator; these files hold no construction sequence'),
 ('clash', ['F: And when things collide?', 'M: The matrix finds the pair. Tap it, and you are there.'], 'F10'),
 ('share', ['M: Share it, and the site opens the same clash on a phone.'], 'Site work rc2, scenes 2 to 4; label "From our earlier film, another building"'),
 ('end', ['F: All that, from a Revit file?', 'M: One chain of data, all the way to ERP. Revit, outside.'], 'the spine'),
]
if __name__ == '__main__':
    W = sys.argv[1]; os.makedirs(W, exist_ok=True); json.dump({'beats': [dict(id=i, say=s, pron=PRON) for i, s, _ in BEATS]}, open(W + '/cues.json', 'w'))
    print('§CUES beats=%d lines=%d words=%d questions=%d' % (len(BEATS), sum(len(s) for _, s, _ in BEATS), sum(len(x.split()) - 1 for _, s, _ in BEATS for x in s), sum(x.endswith('?') for _, s, _ in BEATS for x in s)))
