#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption" v1 (prompts/FILM_REVIT_LONG_MARCH.md "PART VIII STORYBOARD v1" rows 0-21; spec §PART VIII: FINAL STILLS ORDER = intermissions,
# VOICE = house M/F (af_heart / am_michael, no imitation), WHO WRITES WHAT (owner's lines = the intermission cards only, verbatim; the chapters narrated by the builder from the witnessed
# beats), 5D IN THE FILM (no cost total voiced / captioned / on screen), LAST CARD = PRIOR ART). The cue sheet: every spoken number is GENERATED from figures.json (facts.py: the takes' own
# records) — none typed here. A beat whose claim verdict is not True is CUT (never narrated): 'need' names the verdict(s).
# kinds: title · still (an owner still + the owner's card line) · interm (a still, no words) · app (clips of a take's frames between its marks) · term (the REAL terminal record typed with
# key sounds, the voice AFTER the return key, a take's page beside it) · credit · priorart. clip = [take tag, from mark, to mark, from offset s, to offset s, speed ('fit' = fill the voice)].
# usage: python3 cues.py <work dir>
import sys, json, os
W = sys.argv[1]; FG = json.load(open(os.path.join(W, 'figures.json'))); F, VER = FG['figures'], FG['verdicts']
U = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); T_ = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n):
    n = int(round(n))
    if n < 20: return U[n]
    if n < 100: return T_[n // 10 - 2] + ('' if n % 10 == 0 else '-' + U[n % 10])
    if n < 1000: return U[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' and ' + words(n % 100))
    return words(n // 1000) + ' thousand' + ('' if n % 1000 == 0 else (' ' if n % 1000 >= 100 else ' and ') + words(n % 1000))
def gb(mb): a, b = divmod(int(round(mb / 100.0)), 10); return f'{words(a)} point {words(b)}'          # 1099 MB -> "one point one"
def over_k(n): return f'over {words(n // 1000 * 1000)}'                                               # 2092 on screen -> "over two thousand" (never a figure that disagrees with the status line)
PRON = {'W-01': 'W zero one', 'ERP': 'E. R. P.', 'Jebel': 'Jebel', '4D': 'four D', '5D': 'five D'}
f = lambda k, d=0: F.get(k) if F.get(k) is not None else d
OWNER = {   # the owner's intermission card lines, verbatim (spec FINAL STILLS ORDER)
 'title': 'Keep your Revit, not your prison.',
 'red': "The Shawshank Redemption is probably the best analogy to draw from for a crime proprietary software license buyers didn't commit.",
 'books': "All your hard work goes to someone else. It's time to reclaim it.",
 'warden': 'You are not escaping but merely using back your work and content elsewhere.',
 'beach': 'When you are out, come and find me.'}
BEATS = [
 {'id': '0', 'kind': 'title', 'say': ['M: ' + OWNER['title']], 'proof': "owner's tagline (spec)", 'min': 3.2},
 {'id': '1', 'kind': 'still', 'still': 's2_red.jpg', 'card': OWNER['red'], 'say': ['M: ' + OWNER['red']], 'proof': "owner's card line (FINAL STILLS ORDER row 2)"},
 {'id': '2', 'kind': 'still', 'still': 's4_books.jpg', 'card': OWNER['books'], 'say': ['F: ' + OWNER['books']], 'proof': "owner's card line (row 3, before chapter 1)"},
 {'id': '3', 'kind': 'app', 'ch': 1, 'need': ['OVER_LIMIT'], 'clips': [['A', 'picked', 'install_clicked', 0.0, 1.4, 'fit', None, (400, 225, 1520, 855)]],
  'say': [f"F: Jebel's architecture model is a {gb(f('file_mb', 1100))} gigabyte Revit file, over the browser tab's limit.", 'M: So the page offers a small local instrument. Nothing is uploaded.'],
  'proof': 'take A dialog mark ("This Revit file is N MB … Nothing is uploaded anywhere.") + §VAULT_PANEL tier=above_browser_limit'},
 {'id': '4a', 'kind': 'term', 'ch': 1, 'need': ['INSTALL'], 'cmd': 0, 'page': 'A', 'say': ['M: Download it from the release page.'], 'proof': 'take A term[0] code=0'},
 {'id': '4b', 'kind': 'term', 'ch': 1, 'need': ['INSTALL'], 'cmd': 1, 'page': 'A', 'say': ['F: Check its fingerprint.'], 'proof': 'take A term[1] "…: OK"'},
 {'id': '4c', 'kind': 'term', 'ch': 1, 'need': ['INSTALL'], 'cmd': 2, 'page': 'A', 'say': [], 'proof': 'take A term[2] code=0'},
 {'id': '4d', 'kind': 'term', 'ch': 1, 'need': ['INSTALL'], 'cmd': 3, 'page': 'A', 'say': ['M: Run it. It listens on this computer only.', 'F: If the browser asks to let this site reach apps on this computer, choose Allow.'],
  'proof': 'take A term[3] §VAULT_LISTEN (127.0.0.1) + the Vault dialog text after Install (rvt_open.js: "…choose Allow…")'},
 {'id': '5', 'kind': 'app', 'ch': 1, 'need': ['OPEN'], 'clips': [['A', 'helper_found', 'converted', -0.5, 0.5, 'fit', 'conversion  ·  {secs} s, sped up'], ['A', 'model_loaded', 'model_loaded', 0.5, 3.5, 1.0], ['A', 'framed', 'framed_hold_end', 2.0, 0.0, 1.0, 'zoomed in: the building framed (walls, doors, windows, slabs)', (1080, 600, 1880, 1050)]],
  'say': [f"M: The page finds it and carries on. {words(f('convert_s', 0)).capitalize()} seconds later, Jebel is on screen: {over_k(f('status_elements', 0))} elements."],
  'proof': 'take A §VAULT_PANEL helper_found, §RVT_OPEN_CONVERT secs=, the status line read after the reload (model_loaded.status)'},
 {'id': '6', 'kind': 'app', 'ch': 2, 'need': ['MARK0'], 'clips': [['B', 'opened', 'selected', -0.5, 3.0, 'fit']],
  'say': [f"F: To change a model, we take a public Revit sample. Pick a window: its Mark, read from the Revit file, is {words(int(f('mark0', 0) or 0))}."], 'proof': 'take B selected.panel {value 93, src Revit}'},
 {'id': '7', 'kind': 'app', 'ch': 2, 'need': ['EDIT'], 'clips': [['B', 'type_start', 'set', -0.6, 2.5, 1.0]], 'keys': 'B', 'voice_after_keys': True,
  'say': ['M: Type the new Mark, and set it. One change, and the window does not move.'], 'proof': 'take B set: one op row {rvt.ALL_MODEL_MARK W-01 expect 93}, box_diff 0'},
 {'id': '8a', 'kind': 'term', 'ch': 3, 'need': ['CLOUD'], 'cmd': 'C', 'page': 'B', 'page_mark': 'saveback_click', 'phase': 'ask', 'say': ["F: Save back into Jebel's own model?"], 'proof': 'take C (the same /v1/apply request as the menu)'},
 {'id': '8b', 'kind': 'term', 'ch': 3, 'need': ['CLOUD'], 'cmd': 'C', 'page': 'B', 'page_mark': 'saveback_click', 'phase': 'run',
  'say': ['M: Refused: it is a cloud model. Save a standalone local copy in Revit first. Your model is untouched.'], 'proof': 'take C term: refused: cloud-model · file back: none · your model: unchanged'},
 {'id': '9', 'kind': 'app', 'ch': 3, 'need': ['HANDBACK'], 'clips': [['B', 'saveback_click', 'end', -1.5, 0.0, 'fit']],
  'say': ['F: On a local file: Save back to Revit.', 'M: Written into a new copy beside it. Today, that means text values, on verified element classes.'], 'proof': 'take B §RVT_HANDBACK applied=1, download sha = output_sha256'},
 {'id': '10', 'kind': 'interm', 'still': 's1_warden_hole_v2_crop.jpg', 'say': [], 'min': 2.2, 'proof': 'owner: the wide hole shot, ~2 s, no words'},
 {'id': '11', 'kind': 'app', 'ch': 4, 'need': ['REOPEN'], 'clips': [['D', 'picked', 'reopened', 0.0, 0.0, 'fit'], ['D', 'rvt_info', 'rvt_info', -0.3, 1.5, 1.0], ['D', 'rvt_info', 'rvt_info', 1.5, 5.0, 1.0, 'zoomed in: the info panel', (1560, 940, 1880, 1030)]],
  'say': ['F: Open the edited file in the Viewer.', 'M: Our own reader reads the window back: W-01.'], 'proof': 'take D §RVT_INFO Mark="W-01" + #info-rvt Mark shown'},
 {'id': '12', 'kind': 'still', 'still': 's1_warden_hole.jpg', 'card': OWNER['warden'], 'say': ['M: ' + OWNER['warden']], 'proof': "owner's card line (row 5, before chapter 5)"},
 {'id': '13a', 'kind': 'app', 'ch': 5, 'need': ['PLAN'], 'clips': [['D', 'plan_gf', 'plan_gf', -0.3, 1.8, 1.0], ['D', 'elev_front', 'elev_front', -0.3, 1.8, 1.0]],
  'say': ['F: The same building, in plan and in elevation, drawn from the model.'], 'proof': 'take D §GRID_VIEW (GF) + §GRID_VIEW contours=elevation edges>0'},
 {'id': '13b', 'kind': 'app', 'ch': 5, 'need': ['ERP', 'PUSH_COUNTS'], 'clips': [['B', 'selected', 'set', -1.0, 1.5, 'fit'], ['D', 'erp_push', 'erp_push', -1.0, 2.0, 1.0], ['D4', 'erp_window', 'erp_window', -5.5, -1.0, 1.0]],
  'say': ['M: Model it further. Then fold it into an ERP project order.', f"F: One push builds it: {words(f('push_phases', 0))} phases, {words(f('push_tasks', 0))} tasks."], 'proof': 'take B modelling snip + take D §PROJ_PUSH + the ERP window (D4), every amount hidden (§MASK)'},
 {'id': '14', 'kind': 'app', 'ch': 6, 'need': ['TM', 'CHARTS'], 'clips': [['D', 'tm_on', 'tm_gantt', -0.3, 0.0, 'fit'], ['D3', 'charts', 'charts', -3.4, 0.0, 1.0]],
  'say': ['F: A 4D schedule, made from the building.', 'M: And 5D, as charts: a page that opens in any browser.'], 'proof': 'take D §TIME_MACHINE ON + Gantt; D3 §RENDER_CHARTS done, money hidden (§MASK)'},
 {'id': '15', 'kind': 'app', 'ch': 7, 'need': ['MEASURE', 'MEASURE_LWH'], 'clips': [['D', 'measure', 'measure', -1.5, 3.4, 1.0]], 'say': ['M: Double-click any element to measure it: its length, width and height.'], 'proof': 'take D §MEASURE_ITEM'},
 {'id': '16', 'kind': 'app', 'ch': 8, 'need': ['CLASH'], 'clips': [['D', 'clash', 'clash', -9.0, 4.0, 'fit']], 'say': ['F: Clash: where elements cut into each other, listed. One tap flies you there.'], 'proof': 'take D §CLASH_MATRIX shown → §CLASH_REVEAL → §CLASH_PAIR_VIEW (no count voiced: G8h open)'},
 {'id': '17', 'kind': 'app', 'ch': 9, 'need': ['SHARE', 'SHARE_CLASH'], 'clips': [['D', 'share', 'share', -0.5, 2.5, 1.0], ['D2', 'share_opened', 'share_opened', -1.5, 2.0, 1.0]],
  'say': ['M: Share a link: it opens the same building, from the same view.', 'F: Even the clash you were looking at comes with it.'], 'proof': 'take D §SHARE_PREVIEW + D2 camera distance < 0.5 m'},
 {'id': '18', 'kind': 'app', 'ch': 10, 'need': ['WALK'], 'phone': True, 'clips': [['E', 'walk_prompt', 'stepped', -0.5, 2.5, 'fit']],
  'say': ['F: On a phone, the walk begins at a door. Turn the phone, and the view turns.', 'M: Take a step, and it walks with you.'], 'proof': 'take E §WALK_DOOR, yaw turned (deg), 5 steps (metres)'},
 {'id': '19', 'kind': 'still', 'still': 's3_beach.jpg', 'card': OWNER['beach'], 'say': ['F: ' + OWNER['beach'], 'M: The details are in the guide.'], 'proof': "owner's closing card line + BIMUserGuide"},
 {'id': '20', 'kind': 'credit', 'say': [], 'min': 9.0, 'proof': 'spec credit + disclaimer wording'},
 {'id': '21', 'kind': 'priorart', 'say': [], 'min': 11.0, 'proof': 'row 21: extracted from the shipped notices (prior_art.json)'},
]
cut = []
for b in BEATS:
    b['pron'] = dict(PRON, **({'Revit,': 'Revvit,'} if b['id'] == '0' else {}))   # ASR heard "rivet" on the title line only (voice_asr 2026-12-16); a respelling, the words unchanged
    bad = [k for k in b.get('need', []) if VER.get(k) is not True]
    if bad: b['cut'] = 'the claim was not True: ' + ','.join(bad); cut.append(b['id'])
json.dump({'beats': BEATS}, open(os.path.join(W, 'cues.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§CUES beats={len(BEATS)} voiced={sum(1 for b in BEATS if b["say"])} cut={cut} verdicts={VER}')
for b in BEATS: print(f'§CUE {b["id"]} {b["kind"]} | ' + ' / '.join(b['say']) + f' | proof: {b["proof"]}' + (f' | CUT: {b["cut"]}' if b.get('cut') else ''))
