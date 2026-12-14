# ⚠ DO NOT REMOVE — film "Revit — The Long March", PART V "Blitzkrieg" (prompts/FILM_REVIT_LONG_MARCH.md "PART V STORYBOARD v1"). The cue sheet: one beat per row, its
# picture source (a take mark window of take S / C / D, a card, the map push, the morph, the closing image), ONE voiced sentence per app beat (storyboard wording; every
# change is listed in the BUILD RESULT) and the proof it rests on. Numbers are never typed here: cards and chips read figures.json (facts.py). A beat whose take claim did
# not PASS is CUT (never narrated): 'need' names the take verdict(s) it rests on. The opening runs map → title → morph → take S without a card between (the match cut):
# CH 1 follows the bay. usage: python3 cues.py <work dir> -> <work>/cues.json ; read §CUES.
import sys, json, os
W = sys.argv[1]
FG = json.load(open(os.path.join(W, 'figures.json'))) if os.path.exists(os.path.join(W, 'figures.json')) else {}
VER = FG.get('verdicts') or {}
PRON = {'IFC': 'I F C'}
BEATS = [
 {'id': '0a', 'kind': 'still', 'say': ["F: A fast advance is many parts moving under one plan. Can a model's parts move like that?"], 'proof': 'the question, about the image', 'min': 10.0},
 {'id': '0b', 'kind': 'morph', 'say': [], 'proof': '§FILM_ARROW + §FILM_MORPH + take S track_start', 'need': ['S.BAY']},
 {'id': '2', 'kind': 'app', 'take': 'S', 'a': 'track_start', 'b': 'bay_committed', 'say': ['M: One click: the shed gains a bay, counted as one bill of materials.'], 'proof': '§TAKE_S_BAY (W-DXF-ADD-BAY, B2)', 'tag': 'bay', 'need': ['S.BAY']},
 {'id': '1', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 1', 'title': 'SPEED', 'say': [], 'proof': '-', 'min': 3.4},
 {'id': '3', 'kind': 'app', 'take': 'C', 'a': 'read_start', 'b': 'read_done', 'say': ['M: Every part of this clinic reads as a bill of materials, all at once.'], 'proof': '§TAKE_C_READ (B1, W-FAMILY-BOM)', 'tag': 'read', 'need': ['C.READ']},
 {'id': '4', 'kind': 'app', 'take': 'C', 'a': 'rail_field', 'b': 'furn_done', 'say': ['F: A railing and a piece of furniture, one row each.'], 'proof': '§TAKE_C_RAIL + §TAKE_C_FURN (F17, F16)', 'tag': 'b2bC', 'need': ['C.BACK2BACK'], 'vafter': 'last'},
 {'id': '5', 'kind': 'app', 'take': 'D', 'a': 'door_field', 'b': 'win_done', 'say': ['M: A door and a window, the same way.'], 'proof': '§TAKE_D_B2B (F12)', 'tag': 'b2bD', 'need': ['D.BACK2BACK'], 'vafter': 'last'},
 {'id': '6', 'kind': 'card', 'card': 'engine', 'say': ["F: From a shed's bay down to a baluster, one engine does the sizing."], 'proof': 'the takes\' counted calls (S.ENGINE, C.ENGINE); W-BOM-ONE-ENGINE (B2)', 'min': 6.5, 'need': ['S.ENGINE', 'C.ENGINE']},
 {'id': '7', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 2', 'title': 'THE YELLOW LADDER', 'say': [], 'proof': '-', 'min': 3.4},
 {'id': '8', 'kind': 'app', 'take': 'D', 'a': 'rules_start', 'b': 'rules_shown', 'say': ['F: Every rule says where it comes from, and a guess is shown in yellow.'], 'proof': '§TAKE_D_RULES (B3, W-FAMILY-YELLOW page P1)', 'tag': 'rules', 'need': ['D.RULES']},
 {'id': '9', 'kind': 'app', 'take': 'D', 'a': 'gw_field', 'b': 'sredo_done', 'say': ['M: Switch a guess, and it is one row, one undo.'], 'proof': '§TAKE_D_SWITCH (B3, P2)', 'tag': 'switch', 'need': ['D.SWITCH'], 'vafter': 'last'},
 {'id': '10', 'kind': 'app', 'take': 'C', 'a': 'gap_start', 'b': 'gap_done', 'say': ['F: A cited rule: gaps under a hundred millimetres, from the standard it names.'], 'proof': '§TAKE_C_GAP (B4, Y5 / Y6)', 'tag': 'gap', 'need': ['C.CONVENTION']},
 {'id': '11', 'kind': 'app', 'take': 'D', 'a': 'slope_field', 'b': 'slope_done', 'say': ['M: A rail on one slope grows along that slope.'], 'proof': '§TAKE_D_SLOPE (B5, Y8)', 'tag': 'slope', 'need': ['D.SLOPE']},
 {'id': '12', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 3', 'title': 'NO MORE BOXES', 'say': [], 'proof': '-', 'min': 3.4},
 {'id': '13a', 'kind': 'app', 'take': 'D', 'a': 'ins_start', 'b': 'ins_placed', 'say': ['F: An inserted part shows its real shape at once.'], 'proof': '§TAKE_D_INSERT N1 (B6, W-INSERT-NO-BOX)', 'tag': 'ins', 'need': ['D.INSERT']},
 {'id': '13b', 'kind': 'app', 'take': 'D', 'a': 'ins_search', 'b': 'ins_done', 'say': ['M: Or it is refused, with the reason.'], 'proof': '§TAKE_D_INSERT N2 (B6)', 'tag': 'ins', 'need': ['D.INSERT'], 'vafter': 'last'},
 {'id': '14', 'kind': 'app', 'take': 'D', 'a': 'fix_start', 'b': 'fix_done', 'say': ["M: And Part Four's findings are fixed: a room saves, and the fields stay clear."], 'proof': '§TAKE_D_SAVE + §TAKE_D_FIELDS (B7)', 'tag': 'fix', 'need': ['D.ROOMSAVE', 'D.FIELDS']},
 {'id': '14b', 'kind': 'card', 'card': 'conquest', 'say': ['F: Against Revit, the stronger side: the ground taken, and where Revit is still ahead.'], 'proof': 'MODELLER_MASTER §VS-REVIT (this film\'s rows only, #3998–#4004); Revit cells from Autodesk\'s API pages (§REVIT-VAULT-STUDY table 1)', 'min': 10.0},
 {'id': '14c', 'kind': 'card', 'card': 'front', 'say': ["M: About half of Revit's ground. Normandy is next."], 'proof': 'revit_gap_chart.py ROWS (MODELLER_MASTER §SWITCH-READINESS, estimates; orange = Part VI objectives, not a claim)', 'min': 9.0},
 {'id': '15', 'kind': 'card', 'card': 'honest', 'say': ["M: The yellow guess holds on Duplex's windows; on the hospital's doors it matched thirty-two pairs and missed one thousand two hundred and eighty-six."], 'proof': 'W-FAMILY-YELLOW Y7 §FAMILY-SCORE (re-run)', 'min': 11.0},
 {'id': '16', 'kind': 'card', 'card': 'progress', 'say': ['M: Next comes Normandy, and after it the vault, where the real family rules live.', 'M: Speed took the ground; the vault holds the rest.'], 'proof': 'MODELLER_MASTER §REVIT-VAULT-STUDY (our plan)', 'min': 12.0, 'need': ['S.BAY', 'D.RULES']},
 {'id': '17', 'kind': 'closing', 'say': [], 'proof': 'take S close_start..close_end, then the map', 'min': 6.0},
 {'id': '18', 'kind': 'card', 'card': 'trial', 'say': ['M: Still on trial. Testers are welcome.'], 'proof': 'house style', 'min': 4.0},
 {'id': '19', 'kind': 'card', 'card': 'last', 'say': [], 'proof': 'house style', 'min': 11.0},
]
# trims (s added to a window's start / end mark), set after the recording takes so each app beat stays <= 6 s (D1)
TRIM = {
 '2': [['S', 'track_start', 'bay_committed', [2.0, 2.2]]],   # after the morph's 2.0 s: the bay appears; the track keeps its speed
 '3': [['C', 'read_start', 'read_done', [0, -0.3]]],
 '4': [['C', 'rail_field', 'rail_typed', [0, 0.6]], ['C', 'furn_field', 'furn_done', [0, -0.4]]],
 '5': [['D', 'door_field', 'door_typed', [0, 0.5]], ['D', 'win_field', 'win_done', [0, -0.5]]],
 '8': [['D', 'rules_shown', 'rules_shown', [-3.6, 0]]],   # the click through the hole, then the panel (the selection fly before it cut)
 '9': [['D', 'switch_press', 'switch_done', [-0.6, -0.2]], ['D', 'sundo_start', 'sundo_done', [0, 0.6]]],
 '10': [['C', 'gap_start', 'gap_done', [0, -0.3]]],
 '11': [['D', 'slope_field', 'slope_done', [0, -0.4]]],
 # 13: the Insert panel's mesh load and the 30 s settle after the refusal (nothing committed) are cut: the door placed, then the search and the refusal
 '13a': [['D', 'ins_placed', 'ins_placed', [-2.4, 0]]],
 '13b': [['D', 'ins_search', 'ins_search', [-1.3, 2.7]]],
 # 14: the room picked, the fields with the ledger shown, the Save press (the nudge that makes the ledger count is cut)
 '14': [['D', 'fix_start', 'fix_start', [0, 2.0]], ['D', 'fields_shown', 'fields_shown', [-0.2, 0.9]], ['D', 'save_press', 'save_done', [-0.4, -0.2]]],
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
