# ⚠ DO NOT REMOVE — film "Revit — The Long March", PART I (prompts/FILM_REVIT_LONG_MARCH.md "PART I STORYBOARD v1"). The cue sheet: one beat per row,
# its picture source (a take mark window, a card, the opening stills), ONE voiced sentence (storyboard wording, verbatim) and the proof it rests on.
# Numbers are never typed here: the cards that carry numbers read them from figures.json (facts.py, parsed from the RECORDING run's own § lines).
# usage: python3 cues.py <work dir> -> <work>/cues.json ; read §CUES. Read the log after every run.
import sys, json, os
W = sys.argv[1]
FG = json.load(open(os.path.join(W, 'figures.json'))) if os.path.exists(os.path.join(W, 'figures.json')) else {}
# beat 1b's wording follows what actually rode in the take (§TAKE_H_RIDE classes=): its doors and windows / its doors / its windows
RC = FG.get('h_rider_classes') or []; nd, nw = RC.count('IfcDoor'), RC.count('IfcWindow')
RIDERS = 'its doors and windows' if nd and nw else ('its door' + ('s' if nd > 1 else '') if nd else ('its window' + ('s' if nw > 1 else '') if nw else 'its doors and windows'))
PRON = {'IfcOpenShell': 'I F C Open Shell', 'IFC': 'I F C'}   # AI stays plain (FILM_NARRATION PLAYBOOK D 6)
# kind: still (opening) | card (drawn, cards.py) | app (a take window, compose.py). take = H (Hospital, GPU) | D (Duplex, GPU) | B (offline, GPU)
# a: mark where the beat's picture starts, b: mark where it ends (take.json marks). keys: typed keys inside the window (the take's own key log).
BEATS = [
 {'id': '0a', 'kind': 'still', 'say': ['F: A journey of a thousand miles begins with a single step.'], 'sub_extra': ' — Laozi', 'proof': '-', 'min': 9.0},
 {'id': '0b', 'kind': 'card', 'card': 'title', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '0c', 'kind': 'card', 'card': 'title_hold', 'say': ["M: The long march from desktop BIM to the browser, built with AI's help, begins with a single kernel."], 'proof': '§Opening 4'},
 # the teaser: Hospital's ride first (the heavy building), then the snap — moved to Duplex: on Hospital the Wall tool's work plane (z = 0) lies 165.6 m below
 # Level 1, so a wall snapped to its corner in plan stands far below it (take_H §TAKE_H_ZPLANE; app finding, reported). "at any angle" dropped: Duplex's walls are square.
 {'id': '1b', 'kind': 'app', 'take': 'H', 'a': 'ride_start', 'b': 'ride_end', 'say': [f'F: On a real hospital, move a wall, and {RIDERS} go with it.' if (nd + nw) != 1 else f'F: On a real hospital, move a wall, and {RIDERS} goes with it.'],
  'proof': 'the take §LINK-RIDE + H1b asserts (one GEOM_MOVE ride=derived per nudge, every rider moved by the host step)', 'tag': 'ride', 'cut': None if FG.get('h_ride') else 'no derived ride logged on Hospital (take_H)'},
 {'id': '1', 'kind': 'app', 'take': 'D', 'a': 'snap_hover_start', 'b': 'snap_wall_risen', 'say': ["M: A new wall snaps to the building's own walls: first a corner, then the face."],
  'proof': 'W-WALL-SNAP S1/S2/S4 (Hospital) + the take §WALL-SNAP kind=corner|edge + D SNAP assert (Duplex)', 'tag': 'snap'},
 {'id': '2', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 1', 'title': 'DRAW', 'say': [], 'proof': '-', 'min': 3.6},
 # beat 3 of the storyboard is cut in two (3a typed type, 3b the rectangle): one sentence typed-then-voiced did not fit D1's 6 s (voice 5.45 s + 1.8 s of typing)
 {'id': '3a', 'kind': 'app', 'take': 'D', 'a': 'walls_type_start', 'b': 'walls_type_done', 'say': ['M: Draw walls with a type you name, layer by layer.'], 'proof': '§DP-WALLS (GEOM_TYPE Ext 250)', 'tag': 'wtype', 'typed': True},
 {'id': '3b', 'kind': 'app', 'take': 'D', 'a': 'walls_rect_start', 'b': 'walls_done', 'say': ['M: Four walls and their type: one gesture, one undo.'], 'proof': '§DP-WALLS + the take TAKE_WALLS_UNDO', 'tag': 'walls'},
 {'id': '4', 'kind': 'app', 'take': 'D', 'a': 'floor_start', 'b': 'roof_done', 'win': [['D', 'floor_start', 'floor_done'], ['D', 'roof_start', 'roof_done']], 'say': ['F: Pick the walls, and the floor and the roof follow their faces.'], 'proof': '§DP-FLOOR §DP-ROOF', 'tag': 'floorroof'},
 {'id': '5', 'kind': 'app', 'take': 'D', 'a': 'door_start', 'b': 'door_done', 'say': ['M: Copy a door from the model into a wall at the point you click; its opening is cut with it.'], 'proof': '§DP-DOOR', 'tag': 'door'},
 {'id': '6', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 2', 'title': 'CHANGE', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '7', 'kind': 'app', 'take': 'D', 'a': 'param_start', 'b': 'param_done', 'say': ['M: Change a height after placing it; the door stays in its hole.'], 'proof': '§DP-PARAM', 'tag': 'param', 'typed': True},
 {'id': '8', 'kind': 'app', 'take': 'D', 'a': 'type_field', 'b': 'type_done', 'say': ['F: Edit the type once, and every wall of that type follows: one change in the history.'], 'proof': '§DP-TYPE', 'tag': 'type', 'typed': True},
 {'id': '9', 'kind': 'app', 'take': 'D', 'a': 'undo_start', 'b': 'redo_done', 'say': ['F: One undo takes it back.'], 'proof': '§DP-UNDO', 'tag': 'undo', 'typed': True},
 {'id': '10', 'kind': 'app', 'take': 'D', 'a': 'delete_sel', 'b': 'delete_undone', 'say': ['M: Delete a wall, and its door goes with it; one undo brings both back.'], 'proof': '§DP-DELETE', 'tag': 'delete'},
 {'id': '11', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 3', 'title': 'HAND OFF', 'say': [], 'proof': '-', 'min': 3.6},
 {'id': '12', 'kind': 'app', 'take': 'D', 'a': 'export_start', 'b': 'reopen_done', 'win': [['D', 'export_start', 'export_done'], ['D2', 'reopen_shown', 'reopen_done']], 'say': ['M: The file it writes opens again as walls, floors, roofs and types.'], 'proof': '§DP-EXPORT + the take TAKE_IFCOS', 'tag': 'export'},
 {'id': '13', 'kind': 'app', 'take': 'B', 'a': 'off_start', 'b': 'off_done', 'win': [['B', 'off_start', 'off_walls_done'], ['B', 'off_floor_start', 'off_floor_done'], ['B', 'off_roof_start', 'off_done']], 'say': ['F: And all of it works with the network cut off: no server, nothing sent out.'], 'proof': '§DP-OFFLINE + the take outside requests', 'tag': 'offline'},
 {'id': '14', 'kind': 'card', 'card': 'speed', 'say': ['M: Every change is a signed row, and each lands in a fraction of a second on this machine.'], 'proof': '§DP-SIGNED §DP-COST', 'min': 7.0},
 {'id': '15', 'kind': 'card', 'card': 'honest', 'say': ['M: What it does not do yet is on the screen; Part Two brings your own models in as the palette.'], 'proof': '§6 must-NOT list', 'min': 8.0},
 {'id': '16', 'kind': 'card', 'card': 'trial', 'say': ['M: Still on trial. Testers are welcome.'], 'proof': 'house style', 'min': 4.0},
 {'id': '17', 'kind': 'card', 'card': 'last', 'say': [], 'proof': 'house style', 'min': 14.0},
]
# trims (seconds added to a window's start / end mark) measured on the recording takes so each app beat stays <= 6 s (D1): idle cursor lead-in and held tails only
TRIM = {'1b': [['H', 'ride_start', 'ride_1_moved', [0, 0]], ['H', 'ride_1_back', 'ride_2_moved', [0, 0]], ['H', 'ride_2_back', 'ride_3_moved', [0, 0]], ['H', 'ride_3_back', 'ride_end', [0, -0.8]]],   # the app's fly-to-selection after each nudge is cut out
        '1': [['D', 'snap_hover_start', 'snap_wall_risen', [0.9, -1.0]]], '3a': [['D', 'walls_type_start', 'walls_type_done', [0.1, 0]]],
        '3b': [['D', 'walls_rect_start', 'walls_done', [0, -1.0]]], '4': [['D', 'floor_start', 'floor_done', [0.25, -0.5]], ['D', 'roof_start', 'roof_done', [0, -1.0]]], '10': [['D', 'delete_sel', 'delete_undone', [0.45, 0]]], '5': [['D', 'door_start', 'door_done', [0.2, -0.5]]],
        '7': [['D', 'param_start', 'param_done', [0.9, 0]]], '12': [['D', 'export_start', 'export_done', [0, 0]], ['D2', 'reopen_shown', 'reopen_done', [0, -1.0]]],
        '13': [['B', 'off_start', 'off_walls_done', [0.3, -0.2]], ['B', 'off_floor_start', 'off_floor_done', [0.3, 0]], ['B', 'off_roof_start', 'off_done', [0, -0.6]]]}
for b in BEATS:
    b['pron'] = PRON
    if b['id'] in TRIM: b['win'] = TRIM[b['id']]
json.dump({'beats': BEATS}, open(os.path.join(W, 'cues.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§CUES beats={len(BEATS)} voiced={sum(1 for b in BEATS if b["say"])}')
for b in BEATS: print(f'§CUE {b["id"]} {b["kind"]} {b.get("card", b.get("take", ""))} | ' + ' / '.join(b['say']) + f' | proof: {b["proof"]}')
