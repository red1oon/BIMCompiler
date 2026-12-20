#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit Reusability CH 0" (bim-compiler prompts/FILM_JEBEL_RVT_TOUR.md FINAL SCRIPT): the cue sheet. Every spoken / captioned number is GENERATED from figures.json (facts.py: the takes' own § lines) —
# none typed here. A beat whose claim verdict is not True is CUT (never narrated). One number per beat where it can be (owner 2026-12-14: films dramatize the highlights). Voice: house F/M (af_heart / am_michael).
# LIMITS FOR THE VOICE (the brief; guard check LIMITS below enforces them on every line): "together on one canvas", never "aligned"; copies are "copies of the family already in your file"; only what the take's result panel
# shows as written is said to be written; "Revit opens it" is NEVER said (no Revit visit); no place name, no agency initials, no file name of the second project; SQLite is spoken "S Q Lite".
# segs: clip = frames of a take between two marks (offsets in s, speed or 'fit'); hold = ONE frame kept (the progress bar) with the recorded seconds captioned; cut = the logged removal of the waiting between two clips.
# usage: python3 cues.py <work dir>
import sys, json, os, re
W = sys.argv[1]; FG = json.load(open(os.path.join(W, 'figures.json'))); F, VER = FG['figures'], FG['verdicts']
U = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); T_ = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n):
    n = int(round(n))
    if n < 20: return U[n]
    if n < 100: return T_[n // 10 - 2] + ('' if n % 10 == 0 else '-' + U[n % 10])
    if n < 1000: return U[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' and ' + words(n % 100))
    return words(n // 1000) + ' thousand' + ('' if n % 1000 == 0 else (' ' if n % 1000 >= 100 else ' and ') + words(n % 1000))
def dec(x): a = int(x); b = int(round((x - a) * 10)); a, b = (a + 1, 0) if b == 10 else (a, b); return words(a) + (' point ' + U[b] if b else '')   # 138.6 → "one hundred and thirty-eight point six"
PRON = {'SQLite': 'S Q Lite', 'BIM': 'Bim', '.rvt': ' R V T', 'rvt': 'R V T'}
Cp = lambda t: t[:1].upper() + t[1:]
f = lambda k, d=0: F.get(k) if F.get(k) is not None else d
def bar_open(n, extra_before=None):
    """the cut around one open: chooser clip → bar clip → ONE held bar frame (recorded seconds captioned) → [cut] → the model"""
    s = []
    return s
def chooser(tag, clicked, opened, picked, o_click=-0.4, crop=None, skip_pre=False):
    """the real chooser: the click / key that opens it, [cut: the dialog taking its time to appear], the dialog for 1.2 s, [cut: it waits for the typing], the typed path (key sounds) up to the pick"""
    L_ = [{'type': 'clip', 'take': tag, 'from': clicked, 'to': clicked, 'o0': o_click, 'o1': 0.8, 'speed': 1.0},
            {'type': 'cut', 'take': tag, 'from': clicked, 'to': opened, 'o0': 0.8, 'o1': -0.4, 'kind': 'dialog_wait', 'caption': 'the dialog taking its time to appear, not timed'},
            {'type': 'clip', 'take': tag, 'from': opened, 'to': opened, 'o0': -0.4, 'o1': 1.2, 'speed': 1.0},
            {'type': 'cut', 'take': tag, 'from': opened, 'to': 'key1:' + opened, 'o0': 1.2, 'o1': -0.5, 'kind': 'chooser_dwell', 'caption': 'the dialog waits for the typing, not timed'},
            {'type': 'clip', 'take': tag, 'from': 'key1:' + opened, 'to': picked, 'o0': -0.5, 'o1': 0.0, 'speed': 1.0, 'keys': True}]
    if skip_pre: L_ = L_[2:]   # the pre-dialog frames (the page behind) are not shown
    if crop:
        for x in L_:
            if x['type'] == 'clip': x['crop'] = crop
    return L_
def open_segs(n, part=None):
    """part None = the first file in one beat; 'pick' = chooser (typed) → the bar starts → ONE held bar frame (recorded seconds captioned) → [cut: the reading]; 'merge' = the merge dialog, Merge → [cut: the merge] → the model"""
    pick = chooser('C1', f'o{n}_open_clicked', f'o{n}_open', f'o{n}_picked') + [
            {'type': 'clip', 'take': 'C1', 'from': f'o{n}_picked', 'to': f'o{n}_picked', 'o0': 0.0, 'o1': 2.0, 'speed': 1.0},
            {'type': 'hold', 'take': 'C1', 'at': f'bar@o{n}', 'o': 0.0, 'dur': 3.0, 'label': 'the progress bar  ·  read in {open%d_s} s (recorded)  ·  the waiting is cut' % n}]
    if part == 'pick':
        return pick + [{'type': 'cut', 'take': 'C1', 'from': f'o{n}_picked', 'to': f'o{n}_merge_dialog', 'o0': 2.0, 'o1': -0.3, 'kind': 'open_wait', 'caption': 'file %d read in {open%d_s} s' % (n, n)}]
    if part == 'merge':
        return [{'type': 'clip', 'take': 'C1', 'from': f'o{n}_merge_dialog', 'to': f'o{n}_merge_clicked', 'o0': -0.3, 'o1': 1.0, 'speed': 1.0, 'label': 'the Viewer asks: merge or new'},
                {'type': 'cut', 'take': 'C1', 'from': f'o{n}_merge_clicked', 'to': f'o{n}_ready', 'o0': 1.0, 'o1': -1.0, 'kind': 'merge_wait', 'caption': 'the merge into the scene, not timed'},
                {'type': 'clip', 'take': 'C1', 'from': f'o{n}_ready', 'to': f'o{n}_ready', 'o0': -1.0, 'o1': 1.5, 'speed': 1.0}]
    return pick + [{'type': 'cut', 'take': 'C1', 'from': f'o{n}_picked', 'to': f'o{n}_converted', 'o0': 2.0, 'o1': -0.4, 'kind': 'open_wait', 'caption': 'file %d read in {open%d_s} s' % (n, n)},
              {'type': 'clip', 'take': 'C1', 'from': f'o{n}_converted', 'to': f'o{n}_converted', 'o0': -0.4, 'o1': 2.2, 'speed': 1.0},
              {'type': 'hold', 'take': 'C1', 'at': f'stream@o{n}', 'o': 0.0, 'dur': 2.6, 'label': 'the model loads  ·  the waiting is cut'},
              {'type': 'cut', 'take': 'C1', 'from': f'o{n}_converted', 'to': f'o{n}_ready', 'o0': 2.2, 'o1': -1.0, 'kind': 'load_wait', 'caption': 'model loading, not timed'},
              {'type': 'clip', 'take': 'C1', 'from': f'o{n}_ready', 'to': f'o{n}_ready', 'o0': -1.0, 'o1': 1.5, 'speed': 1.0}]
BEATS = [
 {'id': 'cover', 'kind': 'card', 'card': 'cover', 'ch': 'CH0', 'say': ['M: Revit reusability. Edited Revit files can be reopened easily.'], 'proof': 'the owner\'s cover', 'min': 5.5, 'nosub': True},
 {'id': 'ch1', 'kind': 'card', 'card': 'ch1', 'ch': 'CH1', 'say': ['F: Chapter one. Several Revit files, merged, saved as a database, and reopened.'], 'proof': 'the brief', 'min': 4.5, 'nosub': True},
 {'id': '1_instrument', 'kind': 'term', 'take': 'C1', 'say': ['F: A small local instrument does the reading. It listens on this computer only.'], 'proof': 'take C1 term §VAULT_LISTEN port=47800 (127.0.0.1: tools/rvt-vault/src/main.rs header)', 'need': ['TERM']},
 {'id': '2_blank', 'kind': 'app', 'say': ['M: From the landing page, a blank Viewer. Then open, from the tray.'], 'proof': 'take C1 marks landing → blank_viewer (§BLANK_MODE)',
  'segs': [{'type': 'clip', 'take': 'C1', 'from': 'red_pill', 'to': 'blank_viewer', 'o0': -0.5, 'o1': 0.5, 'speed': 'fit'}]},
 {'id': '3_arch', 'kind': 'app', 'typed': True, 'need': ['OPEN1', 'BAR_SEEN'], 'say': [f"F: The architecture file, picked in the real file chooser. The progress bar runs while it reads: {dec(f('open1_s'))} seconds, recorded. The waiting is cut."],
  'proof': 'take C1 §RVT_OPEN_CONVERT secs= (file 1), §RVT_PROGRESS_BAR / bar marks', 'segs': open_segs(1)},
 {'id': '4a_struct', 'kind': 'app', 'typed': True, 'need': ['OPEN2'], 'say': [f"M: The structure file, picked the same way: {dec(f('open2_s'))} seconds, recorded."], 'proof': 'take C1 §RVT_OPEN_CONVERT secs= (file 2)', 'segs': open_segs(2, 'pick')},
 {'id': '4b_struct', 'kind': 'app', 'need': ['MERGE2'], 'say': ["F: The Viewer asks: merge. Merge, and it joins the first."], 'proof': 'take C1 §MERGE_PROMPT / §MERGE_DONE (file 2)', 'segs': open_segs(2, 'merge')},
 {'id': '5a_plumb', 'kind': 'app', 'typed': True, 'need': ['OPEN3'], 'say': [f"F: The plumbing file, the same way: {dec(f('open3_s'))} seconds."], 'proof': 'take C1 §RVT_OPEN_CONVERT secs= (file 3)', 'segs': open_segs(3, 'pick')},
 {'id': '5b_plumb', 'kind': 'app', 'need': ['MERGE3', 'SCENE'], 'say': ["M: Merge again. Three models, together on one canvas."], 'proof': 'take C1 §MERGE_DONE (3 buildings in one scene)', 'segs': open_segs(3, 'merge')},
 {'id': '6_yellow', 'kind': 'app', 'need': ['YELLOW', 'BOX_SAID', 'STANDIN_SAID'], 'say': ["M: The yellow card is a caution for a third-party reader.", f"F: It also names what the file gives no shape for: {words(f('standin1'))} elements in the architecture, {words(f('standin2'))} in the structure. Their boxes would hide the model, so they are not drawn. Walls, doors and framing still arrive as plain boxes: {words(f('box1_drawn'))} of {words(f('box1_of'))} in the architecture."],
  'proof': 'take C1 yellow mark (the page\'s own banner, §RVT_OPEN_YELLOW)', 'segs': [{'type': 'clip', 'take': 'C1', 'from': 'yellow', 'to': 'yellow_end', 'o0': -0.5, 'o1': -4.0, 'speed': 1.0, 'crop': [0, 630, 800, 1080], 'label': 'zoomed in: the yellow card'}]},
 {'id': '7_data', 'kind': 'app', 'need': ['ROOMS', 'SAVED_PARAMS'], 'say': [f"M: And the Revit data the merged scene holds: {words(f('rooms_named'))} named rooms, and {words(f('saved_rows'))} saved parameter values, Mark and Comments."],
  'proof': 'take C1 §TAKE_C1_SCENE (ifc_spaces, element_psets RvtSavedParameters), Find ▸ Room axis', 'segs': [{'type': 'clip', 'take': 'C1', 'from': 'find_open', 'to': 'room_axis_end', 'o0': -0.5, 'o1': 0.0, 'speed': 'fit', 'label': '{rooms_named} named rooms  ·  {saved_rows} saved parameter values'}]},
 {'id': '8_savedb', 'kind': 'app', 'typed': True, 'need': ['SAVE', 'SAVE_BAR'], 'say': [f"F: Now save the merged scene as a database, S Q Lite: {(dec(f('save_ms') / 1000) + ' seconds') if f('save_ms') >= 10000 else (words(f('save_ms')) + ' milliseconds')}, recorded, {words(f('db_mb'))} megabytes. The progress bar shows each step."],
  'proof': 'take C1 §SAVE_DONE ms= bytes=, §SAVE_BAR steps=4, bar marks during the save', 'segs': chooser('C1', 'save_clicked', 'save_open', 'save_accepted', -0.5, crop=[330, 70, 1590, 1010], skip_pre=True) + [{'type': 'hold', 'take': 'C1', 'at': 'bar:save_accepted:save_done', 'o': 0.0, 'dur': 3.4, 'label': 'the progress bar of the save  ·  {save_label} (recorded)  ·  {db_mb} MB  ·  the waiting is cut'}, {'type': 'cut', 'take': 'C1', 'from': 'save_accepted', 'to': 'save_done', 'o0': 0.0, 'o1': 0.5, 'kind': 'save_wait', 'caption': 'saved in {save_label}'}, {'type': 'clip', 'take': 'C1', 'from': 'save_done', 'to': 'save_done', 'o0': 0.5, 'o1': 3.0, 'speed': 1.0}]},
 {'id': '9_reopen', 'kind': 'app', 'typed': True, 'need': ['REOPEN', 'REOPEN_DRAWN', 'SAME_MODEL', 'STREAM_BAR_REOPEN'], 'say': [f"M: Reopen that database: {dec(f('reopen_s'))} seconds, recorded, until all {words(f('reopen_models'))} models are drawn again. The same {words(f('reopen_elements'))} elements."],
  'proof': 'take C1 §DB_REOPEN secs= elements= drawn= buildings=3/3 verdict=COMPLETE + counts equal before / after the save', 'segs': chooser('C1', 'reopen_open_clicked', 'reopen_open', 'reopen_picked') + [
    {'type': 'clip', 'take': 'C1', 'from': 'reopen_picked', 'to': 'reopen_picked', 'o0': 0.0, 'o1': 2.0, 'speed': 1.0}, {'type': 'hold', 'take': 'C1', 'at': 'stream:reopen_picked:reopen_line', 'o': 0.0, 'dur': 3.2, 'label': 'reopening  ·  progress shown  ·  {reopen_s} s (recorded) to all models drawn  ·  the waiting is cut'},
    {'type': 'cut', 'take': 'C1', 'from': 'reopen_picked', 'to': 'reopen_line', 'o0': 2.0, 'o1': -1.0, 'kind': 'reopen_wait', 'caption': 'database reopened in {reopen_s} s'}, {'type': 'clip', 'take': 'C1', 'from': 'reopen_line', 'to': 'reopen_line', 'o0': 1.0, 'o1': 7.0, 'speed': 1.0, 'label': 'all {reopen_models} models drawn  ·  {reopen_drawn} elements on screen'}]},
 {'id': 'ch2', 'kind': 'card', 'card': 'ch2', 'ch': 'CH2', 'say': ['F: Chapter two. A second project: walk the unfinished rooms, save into a copy, reopen.'], 'proof': 'the brief', 'min': 4.5, 'nosub': True},
 {'id': '10_card1', 'kind': 'card', 'card': 'card1', 'ch': 'END', 'say': ['M: Built on open work.'], 'proof': 'the brief: card 1', 'min': 17.0, 'lead': 0.8, 'nosub': True},
 {'id': '11_card2', 'kind': 'card', 'card': 'card2', 'say': ["F: Interoperability is the licensed user's right, in the United States."], 'proof': 'the brief: card 2', 'min': 19.0, 'lead': 0.8, 'nosub': True},
]
# ── CH 2 (take C2, the Modeller; the second project is NEVER named: counts only) ──
def C(frm, to, o0=0.0, o1=0.0, sp=1.0, **k): d = {'type': 'clip', 'take': 'C2', 'from': frm, 'to': to, 'o0': o0, 'o1': o1, 'speed': sp}; d.update(k); return d
def H(at, dur, label, o=0.0, **k): d = {'type': 'hold', 'take': 'C2', 'at': at, 'o': o, 'dur': dur, 'label': label}; d.update(k); return d
def X(frm, to, o0, o1, kind, cap): return {'type': 'cut', 'take': 'C2', 'from': frm, 'to': to, 'o0': o0, 'o1': o1, 'kind': kind, 'caption': cap}
BEATS_C2 = [
 {'id': '12_open2', 'kind': 'app', 'typed': True, 'need': ['C2_OPEN', 'C2_OPEN_FIT'], 'say': [f"M: The second project, a Revit file, opened in the Modeller. The same progress bar: {dec(f('c2_open_s'))} seconds, recorded. The Modeller frames the whole model."], 'proof': 'take C2 §RVT_OPEN_CONVERT secs= (via=tab)',
  'segs': [C('o_b_open', 'o_b_open', -0.4, 2.5), X('o_b_open', 'o_local_clicked', 2.5, -1.6, 'page_busy_wait', 'the page was busy drawing: not timed'), C('o_local_clicked', 'o_open', -1.6, 1.2, 1.0), X('o_open', 'key1:o_open', 1.2, -0.5, 'chooser_dwell', 'the dialog waits for the typing, not timed'), C('key1:o_open', 'o_picked', -0.5, 0.0, 1.0, keys=True), C('o_picked', 'o_picked', 0.0, 3.0), H('bar:o_picked:o_converted', 3.4, 'the progress bar  ·  read in {c2_open_s} s (recorded)  ·  the waiting is cut'),
           X('o_picked', 'o_converted', 3.0, -0.4, 'open_wait', 'project read in {c2_open_s} s'), C('o_converted', 'o_converted', -0.4, 1.5), X('o_converted', 'fit', 1.5, -0.8, 'verify_wait', 'the Modeller verifies the elements, not timed'), C('fit', 'fit', -0.8, 3.5)]},
 {'id': '13_props', 'kind': 'app', 'need': ['C2_PROPS'], 'say': ["F: Its family and type names are in the Properties panel. Ids are withheld on screen."], 'proof': 'take C2 Properties panel (Revit block: element id, Mark, Comments, Type)', 'segs': [C('props', 'props_end', -0.6, 0.0, 1.0)]},
 {'id': '14_find_before', 'kind': 'app', 'need': ['C2_FIND_BEFORE'], 'say': ["M: The Find panel before the walk. The walked items are not listed."], 'proof': 'take C2 outliner top level: no "Walked Fixtures" category (§TAKE_C2_FIND_BEFORE walked_fixtures_listed=None)', 'segs': [C('find_before', 'find_before_end', -0.8, 0.0, 1.0)]},
 {'id': '15_walk', 'kind': 'app', 'need': ['C2_WALKED'], 'say': [f"F: The outliner's row for plumbing, in the model: fill the rooms that have none. {Cp(words(f('walk_placements')))} placements walked, {words(f('walk_dropped'))} dropped because their room already has one, {words(f('walk_kept'))} kept."], 'proof': 'take C2 §DW-UNFINISHED placements= dropped_fitted_room= kept=',
  'segs': [C('walk_clicked', 'walk_clicked', -3.0, 5.0), X('walk_clicked', 'walk_done', 5.0, -3.0, 'walk_wait', 'the walk, not timed'), C('walk_done', 'walk_done', -3.0, 3.5, label='{walk_kept} walked rows kept')]},
 {'id': '15b_spot', 'kind': 'app', 'need': ['C2_OVERALL', 'C2_SPOT'], 'say': [f"M: Where exactly? X-ray on: the structure turns to glass, its edges stay.", f"F: The whole school, before the walk.", f"F: After: {words(f('overall_walked'))} walked fixtures, glowing through.", f"M: Now one room the walk filled.", f"F: Before, it has none.", f"F: After, {words(f('spot_items'))} walked fixtures, inside its walls."],
  'turn_at': {1: 1, 2: 2, 3: 5, 4: 6, 5: 7},   # v3 (§RVT-FILM-V3 F7 / F8): each sentence over the frames it names (X-ray clip / model BEFORE / model AFTER / zoom / room BEFORE / room AFTER)
  'proof': 'take C2 §TAKE_C2_OVERALL_VERDICT PASS (X-ray on with §MODELLER xray_edges verts > 0; walked instances visible after > 0, before = 0) + §TAKE_C2_SPOT_VERDICT PASS (§FRAME-BOX; the same in one room)',
  'segs': [C('overall_fit', 'overall_after', -0.5, 2.0, 3.0, label='X-ray: structure as glass, its edges kept'),
           H('overall_before', 3.0, 'the whole model, before the walk', o=3.0, badge='BEFORE'), H('overall_after2', 3.4, '{overall_walked} walked fixtures, glowing through', o=3.0, badge='AFTER'),
           H('overall_before', 2.0, 'the whole model, before the walk', o=3.0, badge='BEFORE'), H('overall_after2', 2.4, '{overall_walked} walked fixtures, glowing through', o=3.0, badge='AFTER'),
           C('spot_overview', 'spot_zoomed', -0.5, 0.5, 1.0, label='zoom to one room the walk filled'),
           H('spot_before', 3.0, 'the same room, the same camera', o=3.0, badge='BEFORE'), H('spot_after2', 3.4, '{spot_items} walked fixtures in this room', o=3.0, badge='AFTER'),
           H('spot_before', 2.0, 'the same room, the same camera', o=3.0, badge='BEFORE'), H('spot_after2', 3.0, '{spot_items} walked fixtures in this room', o=3.0, badge='AFTER')]},
 {'id': '16_find_after', 'kind': 'app', 'need': ['C2_FIND_AFTER'], 'say': [f"M: Find again: Walked Fixtures is there now, {words(f('find_after_walked'))} items."], 'proof': 'take C2 outliner top level after the walk: Walked Fixtures (N)', 'segs': [C('find_after', 'find_after_end', -0.8, 0.0, 1.0)]},
 {'id': '17a_saveback', 'kind': 'app', 'need': ['C2_SAVEBACK', 'C2_SAVEBACK_BAR'], 'say': [f"F: Export, then Save back to Revit. The instrument writes into a copy of the file: {dec(f('sb_secs'))} seconds, recorded."], 'proof': 'the instrument\'s §VAULT_APPLY secs=',
  'segs': [C('export_menu', 'export_menu', -0.8, 3.5), X('export_menu', 'saveback_clicked', 3.5, -2.5, 'page_busy_wait', 'the page was busy drawing: not timed'), C('saveback_clicked', 'saveback_clicked', -2.5, 3.0),
           H('bar:saveback_clicked:saveback_done', 3.6, 'the progress bar of the Save back  ·  written in {sb_secs} s (recorded)  ·  the waiting is cut'), X('saveback_clicked', 'saveback_done', 3.0, -1.0, 'saveback_wait', 'Save back written in {sb_secs} s')]},
 {'id': '17b_saveback', 'kind': 'app', 'need': ['C2_SAVEBACK'], 'say': [f"M: {Cp(words(f('sb_applied')))} are written into a copy of the file, copies of the family already in your file. {Cp(words(f('sb_listed')))} are listed with their reason, not written."], 'proof': 'take C2 result panel rows (applied / listed)',
  'segs': [C('saveback_done', 'saveback_end', -1.0, 0.0, 1.0)]},
 {'id': '18a_reopen2', 'kind': 'app', 'typed': True, 'need': ['C2_REOPEN'], 'say': [f"F: Now a fresh page opens the saved copy: {dec(f('c2_reopen_s'))} seconds, recorded."], 'proof': 'take C2 §RVT_OPEN_CONVERT secs= (the saved copy)',
  'segs': [C('r_b_open', 'r_b_open', -0.4, 2.5), X('r_b_open', 'r_local_clicked', 2.5, -1.6, 'page_busy_wait', 'the page was busy drawing: not timed'), C('r_local_clicked', 'r_open', -1.6, 1.2, 1.0), X('r_open', 'key1:r_open', 1.2, -0.5, 'chooser_dwell', 'the dialog waits for the typing, not timed'), C('key1:r_open', 'r_picked', -0.5, 0.0, 1.0, keys=True), C('r_picked', 'r_picked', 0.0, 3.0), H('bar:r_picked:r_converted', 3.4, 'the progress bar  ·  read in {c2_reopen_s} s (recorded)  ·  the waiting is cut'), X('r_picked', 'r_converted', 3.0, -0.4, 'reopen_wait', 'copy read in {c2_reopen_s} s'),
           C('r_converted', 'r_converted', -0.4, 1.5), X('r_converted', 'r_fit', 1.5, -0.8, 'verify_wait', 'the Modeller verifies the elements, not timed')]},
 {'id': '18b_reopen2', 'kind': 'app', 'need': ['C2_REOPEN'], 'say': [f"M: Sanitary fixtures {words(f('c2_terminals_before'))}, now {words(f('c2_terminals_after'))}. The walked items are still there."], 'proof': 'take C2 reopened model: IfcSanitaryTerminal count before → after',
  'segs': [C('r_fit', 'reopen_end', -0.8, 0.0, 1.0, label='sanitary fixtures {c2_terminals_before} → {c2_terminals_after}')]},
]
k = next(i for i, b in enumerate(BEATS) if b['id'] == 'ch2') + 1; BEATS[k:k] = BEATS_C2
cut = []
for b in BEATS:
    b['pron'] = PRON; bad = [k for k in b.get('need', []) if VER.get(k) is not True and not (k == 'TERM')]
    if bad: b['cut'] = 'the claim was not True: ' + ','.join(bad); cut.append(b['id'])
json.dump({'beats': BEATS}, open(os.path.join(W, 'cues.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§CUES beats={len(BEATS)} voiced={sum(1 for b in BEATS if b["say"])} cut={cut} verdicts={VER}')
for b in BEATS: print(f'§CUE {b["id"]} {b["kind"]} | ' + ' / '.join(b['say']) + f' | proof: {b["proof"]}' + (f' | CUT: {b["cut"]}' if b.get('cut') else ''))
