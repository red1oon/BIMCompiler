# ⚠ DO NOT REMOVE — film "Revit — The Long March", PART II (prompts/FILM_REVIT_LONG_MARCH.md "PART II STORYBOARD v1"). The cue sheet: one beat per row,
# its picture source (a take mark window, a card, the opening stills), ONE voiced sentence (storyboard wording, verbatim) and the proof it rests on.
# Numbers are never typed here: the cards that carry numbers read them from figures.json (facts.py, parsed from the RECORDING run's own § lines).
# usage: python3 cues.py <work dir> -> <work>/cues.json ; read §CUES. Read the log after every run.
import sys, json, os
W = sys.argv[1]
FG = json.load(open(os.path.join(W, 'figures.json'))) if os.path.exists(os.path.join(W, 'figures.json')) else {}
PRON = {'IfcOpenShell': 'I F C Open Shell', 'IFC': 'I F C'}   # AI stays plain (FILM_NARRATION PLAYBOOK D 6)
# kind: still (opening) | card (drawn, cards.py) | app (a take window, compose.py). take = P (Duplex palette, GPU) | P2 (the re-open page) | Q (offline, GPU)
# a: mark where the beat's picture starts, b: mark where it ends (take.json marks). keys: typed keys inside the window (the take's own key log).
BEATS = [
 {'id': '0a', 'kind': 'still', 'say': ['F: Part One drew walls with a type typed by hand. What about the types already in my own models?'], 'proof': 'Part I (built)', 'min': 9.0},
 {'id': '0b', 'kind': 'card', 'card': 'title', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '0c', 'kind': 'card', 'card': 'title_hold', 'say': ['M: They become the palette: the walls and doors of the models you already have, in a browser tab.'], 'proof': 'F7'},
 {'id': '1', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 1', 'title': 'HARVEST', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '2', 'kind': 'app', 'take': 'P', 'a': 'add_start', 'b': 'add_done', 'say': ['M: Open a model you already have, and one click adds its wall and door types to the palette.'], 'proof': '§PALETTE-ADD + P ADD assert', 'tag': 'add'},
 {'id': '3', 'kind': 'app', 'take': 'P', 'a': 'clear_start', 'b': 'clear_done', 'say': ['F: Start a new, empty model, and the palette stays.'], 'proof': '§TAKE_P_CLEAR + P CLEAR assert', 'tag': 'clear'},
 {'id': '4', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 2', 'title': 'DRAW WITH THEM', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '5', 'kind': 'app', 'take': 'P', 'a': 'walls_start', 'b': 'walls_done', 'say': ["M: Draw with that model's own wall type: four walls, each as thick as its layers add up to."], 'proof': '§DP-WALLS P', 'tag': 'walls'},
 {'id': '6', 'kind': 'app', 'take': 'P', 'a': 'door_start', 'b': 'door_done', 'say': ['F: Pick a door type, click a wall, and the door goes in with its opening cut.'], 'proof': '§PALETTE-DOOR + §DP-DOOR P', 'tag': 'door'},
 {'id': '7', 'kind': 'app', 'take': 'P', 'a': 'floor_start', 'b': 'roof_done', 'win': [['P', 'floor_start', 'floor_done'], ['P', 'roof_start', 'roof_done']], 'say': ['M: The floor and the roof follow those walls, as in Part One.'], 'proof': '§DP-FLOOR §DP-ROOF P', 'tag': 'floorroof'},
 {'id': '8', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 3', 'title': 'CHANGE', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '9', 'kind': 'app', 'take': 'P', 'a': 'type_field', 'b': 'type_done', 'say': ['F: Edit the borrowed type once, and all four walls follow.'], 'proof': '§DP-TYPE P', 'tag': 'type', 'typed': True},
 {'id': '10', 'kind': 'app', 'take': 'P', 'a': 'undo_start', 'b': 'redo_done', 'say': ['M: One undo takes it back.'], 'proof': '§DP-UNDO P', 'tag': 'undo', 'typed': True},
 {'id': '11', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 4', 'title': 'HAND OFF', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '12', 'kind': 'app', 'take': 'P', 'a': 'export_start', 'b': 'reopen_done', 'win': [['P', 'export_start', 'export_done'], ['P2', 'reopen_shown', 'reopen_done']], 'say': ['M: The file it writes carries both types, and opens again with the door of its type.'], 'proof': '§DP-EXPORT P + §TAKE_IFCOS', 'tag': 'export'},
 {'id': '13', 'kind': 'app', 'take': 'Q', 'a': 'off_start', 'b': 'off_done', 'win': [['Q', 'off_start', 'off_walls_done'], ['Q', 'off_door_start', 'off_door_done'], ['Q', 'off_roof_start', 'off_done']], 'say': ['F: With the network cut, the palette is still in the browser, and the same steps work, door included.'], 'proof': 'take Q asserts + §TAKE_Q_OUTSIDE', 'tag': 'offline'},
 {'id': '14', 'kind': 'card', 'card': 'speed', 'say': ['M: Every change is a signed row, and each lands in a fraction of a second on this machine.'], 'proof': '§DP-SIGNED + the take commit ms', 'min': 7.0},
 {'id': '15', 'kind': 'card', 'card': 'honest', 'say': ['M: What it does not do yet is on the screen.'], 'proof': 'RESUME HERE NOT-built list', 'min': 7.0},
 {'id': '16', 'kind': 'card', 'card': 'trial', 'say': ['M: Still on trial. Testers are welcome.'], 'proof': 'house style', 'min': 4.0},
 {'id': '17a', 'kind': 'card', 'card': 'prior', 'say': [], 'proof': 'MODELLER_MASTER §TOP-STUDY RESULT 2026-12-11 re-scored by Parts I + II witnesses', 'min': 20.0},
 {'id': '17', 'kind': 'card', 'card': 'last', 'say': [], 'proof': 'house style', 'min': 10.0},
]
# trims (seconds added to a window's start / end mark), set after the recording takes so each app beat stays <= 6 s (D1): idle lead-in and held tails only
TRIM = {'2': [['P', 'add_start', 'add_done', [0.3, -0.2]]], '3': [['P', 'clear_start', 'clear_done', [0.3, -0.8]]],
        '5': [['P', 'walls_start', 'walls_done', [0.8, -1.3]]],
        '7': [['P', 'floor_start', 'floor_done', [0.25, -0.3]], ['P', 'roof_start', 'roof_done', [0, -0.9]]],
        '9': [['P', 'type_field', 'type_done', [0, -1.2]]],
        # beat 10: the held wait between Ctrl+Z and Ctrl+Y (the take's settle) is cut out; both key presses and both marks stay inside
        '10': [['P', 'undo_start', 'undo_done', [0, 1.8]], ['P', 'redo_done', 'redo_done', [-1.3, 0]]],
        '12': [['P', 'export_start', 'export_done', [0.4, 0]], ['P2', 'reopen_shown', 'reopen_done', [0, -0.5]]],
        # beat 13: the walls and the door offline (the floor and the roof commit offline too, asserted in take_Q, not shown: D1)
        '13': [['Q', 'off_start', 'off_walls_done', [1.4, -0.3]], ['Q', 'off_door_start', 'off_door_done', [0.3, -0.3]]]}
for b in BEATS:
    b['pron'] = PRON
    if b['id'] in TRIM: b['win'] = TRIM[b['id']]
json.dump({'beats': BEATS}, open(os.path.join(W, 'cues.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§CUES beats={len(BEATS)} voiced={sum(1 for b in BEATS if b["say"])}')
for b in BEATS: print(f'§CUE {b["id"]} {b["kind"]} {b.get("card", b.get("take", ""))} | ' + ' / '.join(b['say']) + f' | proof: {b["proof"]}')
