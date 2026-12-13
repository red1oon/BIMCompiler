# ⚠ DO NOT REMOVE — film "Revit — The Long March", PART III "Scale the Great Wall" (prompts/FILM_REVIT_LONG_MARCH.md "PART III STORYBOARD v1"). The cue sheet: one beat
# per row, its picture source (a take mark window, a card, the opening still, the morph, the closing image), ONE voiced sentence per app beat (storyboard wording;
# where a storyboard beat holds more than one typed run it is split so the voice never sits over typing — K2 — and each part keeps D1 ≤ 6 s; every split is listed in
# the BUILD RESULT) and the proof it rests on. Numbers are never typed here: cards and chips read figures.json (facts.py, the RECORDING run's own § lines).
# A beat whose take claim did not PASS is CUT (never narrated): 'need' names the take verdict(s) it rests on.
# usage: python3 cues.py <work dir> -> <work>/cues.json ; read §CUES. Read the log after every run.
import sys, json, os
W = sys.argv[1]
FG = json.load(open(os.path.join(W, 'figures.json'))) if os.path.exists(os.path.join(W, 'figures.json')) else {}
VER = FG.get('verdicts') or {}
PRON = {'IFC': 'I F C'}   # AI stays plain (FILM_NARRATION PLAYBOOK D 6)
BEATS = [
 {'id': '0a', 'kind': 'still', 'say': ['F: Revit is known for families: a door you resize, and it stays a door. Is that something only Revit can do?'], 'proof': 'the question', 'min': 9.5},
 {'id': '0b', 'kind': 'morph', 'say': [], 'proof': '§FILM_MORPH + take R walls_commit / door1 window', 'need': ['WALLS', 'DOORS']},
 {'id': '0c', 'kind': 'card', 'card': 'prior_red', 'say': ['M: This was the wall: our one red row.'], 'proof': 'Part II card 17a (built)', 'min': 6.0},
 {'id': '1', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 1', 'title': 'THE DOOR', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '2', 'kind': 'app', 'take': 'R', 'a': 'add_start', 'b': 'door2_done', 'say': ['M: Two doors of one type from your own model, in a wall drawn with its wall type.'], 'proof': '§PALETTE-ADD + §DP-WALLS + §FAM-PLACE ×2', 'tag': 'setup', 'need': ['ADD', 'CLEAR', 'WALLS', 'DOORS']},
 {'id': '3', 'kind': 'app', 'take': 'R', 'a': 'flex_field', 'b': 'flex_done', 'say': ['F: Type a new width: the frame keeps its size, the leaf and the hole follow.'], 'proof': '§FAM-FLEX (F12)', 'tag': 'flex', 'need': ['FLEX']},
 {'id': '4', 'kind': 'app', 'take': 'R', 'a': 'undo_start', 'b': 'redo_done', 'say': ['M: One row, one undo, back to the very same door.'], 'proof': '§FAM-UNDO hash equal (F10)', 'tag': 'undo', 'need': ['UNDO', 'FLEX'], 'vafter': 'last'},
 {'id': '5', 'kind': 'app', 'take': 'R', 'a': 'refuse_field', 'b': 'refuse_done', 'say': ['M: A size the door cannot take is refused, with the reason.'], 'proof': '§FAM-REFUSE family-too-small (F13)', 'tag': 'refuse', 'need': ['REFUSE']},
 {'id': '6', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 2', 'title': 'THE RULE', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '7', 'kind': 'card', 'card': 'rule', 'say': ['F: No one drew a family. The rule is read off the door itself: stretch only where nothing crosses.'], 'proof': '§FAM-FLEX / §FAM-SIBLING planes + census.log (F14)', 'min': 7.0, 'need': ['FLEX', 'SIBLING']},
 {'id': '8', 'kind': 'card', 'card': 'sibling', 'say': ["M: Made as wide as the model's own wider door, it lands on that door exactly."], 'proof': '§FAM-SIBLING (F14)', 'min': 6.0, 'need': ['SIBLING']},
 {'id': '9', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 3', 'title': 'THE TYPE', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '10a', 'kind': 'app', 'take': 'R', 'a': 'tnew_field', 'b': 'tnew_typed', 'say': ['F: Save that size as a new type.'], 'proof': '§FAMILY-TYPE duplicate (§FAM-TYPE, F15)', 'tag': 'tnew', 'need': ['TYPE']},
 {'id': '10b', 'kind': 'app', 'take': 'R', 'a': 'tw2_field', 'b': 'tw2_done', 'say': ['M: Edit the type: its door follows, and the other door keeps its size.'], 'proof': '§FAM-TYPE d1 W2, d2 unchanged (F15)', 'tag': 'tw2', 'need': ['TYPE']},
 {'id': '10c', 'kind': 'app', 'take': 'R', 'a': 'retype_start', 'b': 'retype_done', 'say': ['F: Give the other door that type.'], 'proof': '§TYPE-RETYPE + §FAM-TYPE d2 W2 (F15)', 'tag': 'retype', 'need': ['TYPE']},
 {'id': '10d', 'kind': 'app', 'take': 'R', 'a': 'click_done', 'b': 'set_hold_end', 'say': ['M: Now one change moves every door of the type, and the whole set is lit.'], 'proof': '§FAM-TYPE t4 one row, both W4 (F15) + §FAM-SET amber (§0.5)', 'tag': 'set', 'need': ['TYPE', 'SET']},
 {'id': '11a', 'kind': 'app', 'take': 'R', 'a': 'win_start', 'b': 'winw_typed', 'say': ['M: Windows too: the frame stays, the glass and the hole grow.'], 'proof': '§FAM-WINDOW w (F12)', 'tag': 'winw', 'need': ['WINDOW']},
 {'id': '11b', 'kind': 'app', 'take': 'R', 'a': 'winh_field', 'b': 'winflex_done', 'say': ['F: And taller, the same way.'], 'proof': '§FAM-WINDOW h (F12)', 'tag': 'winh', 'need': ['WINDOW']},
 {'id': '11c', 'kind': 'app', 'take': 'R', 'a': 'other_start', 'b': 'other_done', 'say': ['F: Not only doors: furniture from the same model stretches by the same rule.'], 'proof': '§FAM-OTHER (F16), shot before Clear on the opened Duplex', 'tag': 'other', 'need': ['OTHER']},
 {'id': '12', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 4', 'title': 'HAND OFF', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '13', 'kind': 'app', 'take': 'R', 'a': 'export_start', 'b': 'export_done', 'say': ['M: The file carries the new type, and every door and window at its new size.'], 'proof': '§FAM-EXPORT (F11)', 'tag': 'export', 'need': ['EXPORT']},
 {'id': '14', 'kind': 'card', 'card': 'prior_green', 'say': ['F: The wall had a door in it after all.'], 'proof': 'take R verdicts FLEX REFUSE SIBLING TYPE (F12–F15)', 'min': 6.5, 'need': ['FLEX', 'REFUSE', 'SIBLING', 'TYPE']},
 {'id': '14b', 'kind': 'card', 'card': 'progress', 'say': ['M: Until now, only the walls had types.', 'M: Now the parts inside them do too: the doors and windows of your own models become families you can size.', 'M: What is left reuses what is proven.'],
  'proof': 'Row 1 Parts I–II; Row 2 F12/F15/F16 (§FAM-FLEX §FAM-TYPE §FAM-OTHER); census.log §FILM_CENSUS; Row 3 MODELLER_MASTER §LONG-MARCH PRIORITY (our plan)', 'min': 12.0, 'need': ['FLEX', 'TYPE', 'OTHER']},
 {'id': '15', 'kind': 'card', 'card': 'honest', 'say': ['M: What it does not do yet is on the screen.'], 'proof': 'SPEC_DESIGNER_PARITY §6 must-NOT', 'min': 8.0},
 {'id': '16', 'kind': 'closing', 'say': [], 'proof': 'take R close_start..close_end, then the still', 'min': 6.0},
 {'id': '17', 'kind': 'card', 'card': 'trial', 'say': ['M: Still on trial. Testers are welcome.'], 'proof': 'house style', 'min': 4.0},
 {'id': '17b', 'kind': 'card', 'card': 'last', 'say': [], 'proof': 'house style', 'min': 10.0},
]
# trims (seconds added to a window's start / end mark), set after the recording take so each app beat stays <= 6 s (D1): idle lead-in, held tails, camera flights only
TRIM = {
 # beat 2: Add types (the click and the panel filling), Clear (the click, the empty canvas), the walls (the second corner + the commit), each door (the click + the door in)
 '2': [['R', 'add_click', 'add_click', [-0.2, 1.0]], ['R', 'clear_click', 'clear_click', [-0.1, 0.7]], ['R', 'walls_click2', 'walls_click2', [-0.3, 0.9]],
       ['R', 'door1_press', 'door1_press', [-0.3, 0.9]], ['R', 'door2_press', 'door2_press', [-0.3, 1.1]]],
 '3': [['R', 'flex_field', 'flex_done', [0, -0.4]]],
 '4': [['R', 'undo_start', 'undo_done', [0, 1.0]], ['R', 'redo_done', 'redo_done', [-1.2, 0]]],
 '5': [['R', 'refuse_field', 'refuse_done', [0, -0.4]]],
 # beat 10a: take R's page painted NO frame for 3.23 s after the 15th typed key ('x' of "0762 x", key gap logged in take_R.json keys) — that frozen span is cut
 '10a': [['R', 'tnew_field', 'tnew_field', [0, 0.88]], ['R', 'tnew_field', 'tnew_typed', [4.0, 0.65]]],
 '10b': [['R', 'tw2_field', 'tw2_done', [0, 0]]],
 '10c': [['R', 'retype_start', 'retype_done', [0.2, 1.2]]],
 # beat 10d: the click's own line (the fly to D1 is cut: the window starts at click_done), the type edit, the set held lit
 '10d': [['R', 'click_done', 'set_hold_end', [0, 0]]],
 '11a': [['R', 'win_press', 'win_press', [-0.3, 0.9]], ['R', 'winw_field', 'winw_typed', [0, 0.6]]],
 '11b': [['R', 'winh_field', 'winflex_done', [0, -0.5]]],
 '11c': [['R', 'other_start', 'other_done', [0.2, 0]]],
 '13': [['R', 'export_start', 'export_done', [0.2, 0]]],
}
cut = []
for b in BEATS:
    b['pron'] = PRON
    if b['id'] in TRIM: b['win'] = TRIM[b['id']]
    bad = [k for k in b.get('need', []) if VER.get(k) is not True]
    if bad: b['cut'] = 'take R did not assert ' + ','.join(bad); cut.append(b['id'])
json.dump({'beats': BEATS}, open(os.path.join(W, 'cues.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§CUES beats={len(BEATS)} voiced={sum(1 for b in BEATS if b["say"])} cut={cut} verdicts={VER}')
for b in BEATS: print(f'§CUE {b["id"]} {b["kind"]} {b.get("card", b.get("take", ""))} | ' + ' / '.join(b['say']) + f' | proof: {b["proof"]}' + (f' | CUT: {b["cut"]}' if b.get('cut') else ''))
