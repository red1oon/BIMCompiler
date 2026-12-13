# ⚠ DO NOT REMOVE — film "Revit — The Long March", PART IV "The railing that grows" (+ the Part V act; prompts/FILM_REVIT_LONG_MARCH.md "PART IV STORYBOARD v1").
# The cue sheet: one beat per row, its picture source (a take mark window of take C / D / H, a card, the opening stills, the morph, the closing image), ONE voiced
# sentence per app beat (storyboard wording; a storyboard beat holding more than one typed run is split so the voice never sits over typing — K2 — and each part keeps
# D1 ≤ 6 s; every split and shortening is listed in the BUILD RESULT) and the proof it rests on. Numbers are never typed here: cards and chips read figures.json
# (facts.py, the RECORDING runs' own § lines). A beat whose take claim did not PASS is CUT (never narrated): 'need' names the take verdict(s) it rests on.
# usage: python3 cues.py <work dir> -> <work>/cues.json ; read §CUES. Read the log after every run.
import sys, json, os
W = sys.argv[1]
FG = json.load(open(os.path.join(W, 'figures.json'))) if os.path.exists(os.path.join(W, 'figures.json')) else {}
VER = FG.get('verdicts') or {}
PRON = {'IFC': 'I F C'}   # AI stays plain (FILM_NARRATION PLAYBOOK D 6)
BEATS = [
 {'id': '0a', 'kind': 'still', 'say': ['F: A parade grows by adding ranks at one spacing, never by stretching a soldier. Can a model grow like that?'], 'proof': 'the question, about the image', 'min': 11.0},
 {'id': '0b', 'kind': 'morph', 'say': [], 'proof': '§FILM_MORPH + take C rail_before', 'need': ['C.GROW']},
 {'id': '1', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 1', 'title': 'THE RAILING', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '2', 'kind': 'app', 'take': 'C', 'a': 'grow_start', 'b': 'grow_done', 'say': ['M: It can: type it longer, and it gets more balusters at the same spacing.'], 'proof': '§TAKE_C_GROW (F17)', 'tag': 'grow', 'need': ['C.GROW']},
 {'id': '3', 'kind': 'app', 'take': 'C', 'a': 'undo_start', 'b': 'redo_done', 'say': ['M: One row, one undo, back to the very same railing.'], 'proof': '§TAKE_C_UNDO hashes (F17, F10)', 'tag': 'undo', 'need': ['C.UNDO'], 'vafter': 'last'},
 {'id': '4', 'kind': 'app', 'take': 'D', 'a': 'refuse_field', 'b': 'refuse_done', 'say': ['F: A rail that climbs a stair is refused, with its reason.'], 'proof': '§TAKE_D_REFUSE family-oblique-band (F17 must-NOT: stair railings)', 'tag': 'refuse', 'need': ['D.REFUSE']},
 {'id': '5a', 'kind': 'app', 'take': 'C', 'a': 'copy_start', 'b': 'copy_pasted', 'say': ['M: Copy the railing, and place the copy beside it.'], 'proof': '§TAKE_C_PASTE (F18)', 'tag': 'copy', 'need': ['C.COPY'], 'vafter': 'last'},
 {'id': '5b', 'kind': 'app', 'take': 'C', 'a': 'copyw_field', 'b': 'copyw_done', 'say': ['F: The copy grows by the same rule.'], 'proof': '§TAKE_C_COPYRAIL (F18)', 'tag': 'copyw', 'need': ['C.COPY']},
 {'id': '6', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 2', 'title': 'FOUR FRUITS', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '7', 'kind': 'app', 'take': 'D', 'a': 'section_start', 'b': 'section_done', 'say': ['F: Cut the model with a plan: what is above is not drawn, and a click never picks it.'], 'proof': '§TAKE_D_SECTION (F19, W-SECTION-CUT)', 'tag': 'section', 'need': ['D.SECTION']},
 {'id': '8', 'kind': 'app', 'take': 'D', 'a': 'room_start', 'b': 'room_done', 'say': ['M: Pick a closed chain of walls, and you get the room with its area.'], 'proof': '§TAKE_D_ROOM (F20)', 'tag': 'room', 'need': ['D.ROOM']},
 {'id': '9', 'kind': 'app', 'take': 'D', 'a': 'copy_start', 'b': 'copy_pasted', 'say': ['F: Copy and paste walls: their type, their door and its hole come along.'], 'proof': '§TAKE_D_WALLCOPY (F21)', 'tag': 'wallcopy', 'need': ['D.WALLCOPY'], 'vafter': 'last'},
 {'id': '10', 'kind': 'app', 'take': 'D', 'a': 'sched_field', 'b': 'sched_done', 'say': ['M: A schedule you can edit: a cell is the same change as typing it.'], 'proof': '§TAKE_D_SCHEDULE (F22)', 'tag': 'sched', 'need': ['D.SCHEDULE']},
 {'id': '11', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 3', 'title': 'LEVELS', 'sub': 'from Part V', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '12', 'kind': 'app', 'take': 'H', 'a': 'lvl3_start', 'b': 'lvl3_done', 'say': ["F: On a real hospital, pick a level and draw on it: the wall stands at that storey's height."], 'proof': '§TAKE_H_WALL (V1)', 'tag': 'lvl3', 'need': ['H.LEVEL3']},
 {'id': '13', 'kind': 'app', 'take': 'D', 'a': 'lvl_field', 'b': 'lvl_done', 'say': ["M: Change the level's height once, and everything on it follows, the door and its hole too."], 'proof': '§TAKE_D_LEVELSET (V2)', 'tag': 'lvl', 'need': ['D.LEVEL']},
 {'id': '14', 'kind': 'app', 'take': 'D', 'a': 'lvlundo_start', 'b': 'lvlredo_done', 'say': ['F: One row in the history, one undo.'], 'proof': '§TAKE_D_LEVELUNDO (V2)', 'tag': 'lvlundo', 'need': ['D.LEVELUNDO'], 'vafter': 'last'},
 {'id': '15', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 4', 'title': 'JOINS AND TOOLS', 'sub': 'from Part V', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '16', 'kind': 'app', 'take': 'D', 'a': 'jB_start', 'b': 'jB_done', 'say': ['M: Walls drawn against each other join: the corner closes.'], 'proof': 'JOIN_L (V5)', 'tag': 'joinL', 'need': ['D.JOIN_L']},
 {'id': '17', 'kind': 'app', 'take': 'D', 'a': 'jC_start', 'b': 'jC_done', 'say': ["F: A wall drawn across another's end stops at its face."], 'proof': 'JOIN_T + the Save gate (V5)', 'tag': 'joinT', 'need': ['D.JOIN_T']},
 {'id': '18', 'kind': 'app', 'take': 'D', 'a': 'jmove_start', 'b': 'jmove_done', 'say': ['M: Move one, and they stay joined.'], 'proof': 'JOIN_MOVE (V5)', 'tag': 'jmove', 'need': ['D.JOIN_MOVE'], 'vafter': 'last'},
 {'id': '19', 'kind': 'app', 'take': 'D', 'a': 'corner_start', 'b': 'corner_done', 'say': ['F: Two walls to a corner, with one key.'], 'proof': '§TAKE_D_CORNER (V6)', 'tag': 'corner', 'need': ['D.CORNER']},
 {'id': '20', 'kind': 'app', 'take': 'D', 'a': 'offset_field', 'b': 'offset_done', 'say': ['M: Offset a wall by a distance you type, and its corner follows.'], 'proof': '§TAKE_D_OFFSET (V6)', 'tag': 'offset', 'need': ['D.OFFSET']},
 {'id': '22', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 5', 'title': 'HAND OFF', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '23', 'kind': 'app', 'take': 'D', 'a': 'export_start', 'b': 'export_done', 'say': ['M: The file carries the room with its area, and your level as a storey with everything on it.'], 'proof': '§TAKE_D_IFC (F20, V4)', 'tag': 'export', 'need': ['D.EXPORT']},
 {'id': '24', 'kind': 'card', 'card': 'progress', 'say': ['M: Until now, parts could only stretch.', 'M: Now they can count, and the model has levels, and walls that join.', 'M: Next on our plan: mirror and split, joins for curved walls, then stairs and curtain walls.'],
  'proof': 'Row 1 Parts I–III (built); Row 2 = the takes\' verdicts; Row 3 MODELLER_MASTER roadmap (our plan, never as done)', 'min': 13.0, 'need': ['C.GROW', 'D.LEVEL', 'D.JOIN_L']},
 {'id': '25', 'kind': 'card', 'card': 'honest', 'say': ['M: What it does not do yet is on the screen.'], 'proof': 'SPEC_DESIGNER_PARITY §6 must-NOT', 'min': 8.0},
 {'id': '26', 'kind': 'closing', 'say': [], 'proof': 'take C close_start..close_end, then still 2', 'min': 6.0},
 {'id': '27', 'kind': 'card', 'card': 'trial', 'say': ['M: Still on trial. Testers are welcome.'], 'proof': 'house style', 'min': 4.0},
 {'id': '28', 'kind': 'card', 'card': 'last', 'say': [], 'proof': 'house style', 'min': 11.0},
]
# trims (seconds added to a window's start / end mark), set after the recording takes so each app beat stays <= 6 s (D1): idle lead-in, held tails, camera flights only
TRIM = {
 '2': [['C', 'grow_start', 'grow_done', [0.1, -0.4]]],
 '3': [['C', 'undo_start', 'undo_done', [0, 0.9]], ['C', 'redo_done', 'redo_done', [-1.1, 0]]],
 '4': [['D', 'refuse_field', 'refuse_done', [0, -0.6]]],
 '5a': [['C', 'copy_start', 'copy_click', [0.1, 0.12]], ['C', 'copy_shown', 'copy_shown_end', [0, 0]]],
 '5b': [['C', 'copyw_field', 'copyw_done', [0, -0.4]]],
 '7': [['D', 'section_start', 'section_done', [0.1, 0]]],
 '8': [['D', 'room_start', 'room_done', [0.05, -0.2]]],
 '9': [['D', 'copy_start', 'copy_press', [0.1, 0.15]], ['D', 'copy_shown', 'copy_done', [0, 0]]],
 '10': [['D', 'sched_field', 'sched_done', [-0.35, -0.3]]],
 # beat 12: Hospital paints ~19 frames a second: the level list with Level 3 chosen, then the second click and the wall at Level 3 (the cursor's slow glides cut)
 '12': [['H', 'lvl3_picked', 'lvl3_picked', [-0.7, 0.4]], ['H', 'lvl3_click2', 'lvl3_click2', [-1.0, 2.6]]],
 '13': [['D', 'lvl_field', 'lvl_done', [0, -0.3]]],
 '14': [['D', 'lvlundo_start', 'lvlundo_done', [0, 0.8]], ['D', 'lvlredo_done', 'lvlredo_done', [-1.0, 0]]],
 '16': [['D', 'jB_start', 'jB_done', [0, 0]]],
 '17': [['D', 'jC_start', 'jC_done', [0, 0]]],
 '18': [['D', 'jmove_start', 'jmove_done', [0, 0]]],
 '19': [['D', 'corner_start', 'corner_done', [0.1, 0]]],
 # beat 20: the dimension field lay under the §S10 cost ledger (an app finding): the take waited 3 s, then clicked the field's visible part — that wait is cut
 '20': [['D', 'offset_field', 'offset_done', [3.0, -0.3]]],
 '23': [['D', 'export_start', 'export_done', [0.05, 0]]],
}
cut = []
for b in BEATS:
    b['pron'] = PRON
    if b['id'] in TRIM: b['win'] = TRIM[b['id']]
    bad = [k for k in b.get('need', []) if VER.get(k) is not True]
    if bad: b['cut'] = 'the take did not assert ' + ','.join(bad); cut.append(b['id'])
json.dump({'beats': BEATS}, open(os.path.join(W, 'cues.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§CUES beats={len(BEATS)} voiced={sum(1 for b in BEATS if b["say"])} cut={cut} verdicts={VER}')
for b in BEATS: print(f'§CUE {b["id"]} {b["kind"]} {b.get("card", b.get("take", ""))} | ' + ' / '.join(b['say']) + f' | proof: {b["proof"]}' + (f' | CUT: {b["cut"]}' if b.get('cut') else ''))
