# ⚠ DO NOT REMOVE — film "Revit — The Long March", PART VI "Normandy" (prompts/FILM_REVIT_LONG_MARCH.md "PART VI STORYBOARD v1"). The cue sheet: one beat per row, its
# picture source (a take mark window of take V / M / R, a card, the map push, the morph, the closing image), ONE voiced sentence per app beat (storyboard wording; every
# change is listed in the BUILD RESULT) and the proof it rests on. Numbers are never typed here: cards and chips read figures.json (facts.py). A beat whose take claim did
# not PASS is CUT (never narrated): 'need' names the take verdict(s) it rests on. The opening runs map → title → morph → take V, then the chart BEFORE the landing. usage: python3 cues.py <work dir> -> <work>/cues.json ; read §CUES.
import sys, json, os
W = sys.argv[1]
FG = json.load(open(os.path.join(W, 'figures.json'))) if os.path.exists(os.path.join(W, 'figures.json')) else {}
VER = FG.get('verdicts') or {}
PRON = {'IFC': 'I F C', 'PDF': 'P D F', 'BCF': 'B C F'}
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import revit_gap_chart as G
U = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); T_ = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n): n = int(round(n)); return U[n] if n < 20 else T_[n // 10 - 2] + ('' if n % 10 == 0 else '-' + U[n % 10])
after_pct = G.totals(G.landed(FG.get('green') or {})[0])[0] if FG.get('green') else None
clinic = FG.get('clinic_pct')
BEATS = [
 {'id': '0a', 'kind': 'still', 'say': ['F: Five beaches, one plan. Can many hands work on one model like that?'], 'proof': 'the question, about the map (§COMMONS)', 'min': 9.0},
 {'id': '0b', 'kind': 'morph', 'say': [], 'proof': '§FILM_ARROW + §FILM_MORPH + take V open_view', 'need': ['V.BCF']},
 {'id': '1', 'kind': 'card', 'card': 'front_before', 'say': ['M: The objectives: coordination, drawings, and the way back from drawings.'], 'proof': 'revit_gap_chart.py ROWS, stage before (orange = objectives, not a claim)', 'min': 8.0},
 {'id': '2', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 1', 'title': 'THE ALLIES', 'say': [], 'proof': '-', 'min': 3.0},
 {'id': '3', 'kind': 'app', 'take': 'V', 'a': 'bcf_imported', 'b': 'bcf_exported', 'say': ["M: Another tool's issues come in, and go back out whole."], 'proof': '§TAKE_V_BCF (W-BCF-ROUNDTRIP RT-TP + P2, live)', 'tag': 'bcf', 'need': ['V.BCF']},
 {'id': '4', 'kind': 'app', 'take': 'V', 'a': 'diff_panel', 'b': 'diff_shown', 'say': ['F: A new version re-runs the clashes: new, resolved, still open.'], 'proof': '§TAKE_V_DIFF (W-CLASH-DIFF D1/D2, live)', 'tag': 'diff', 'need': ['V.DIFF']},
 {'id': '5', 'kind': 'app', 'take': 'M', 'a': 'ids_report', 'b': 'ids_select', 'say': ["M: The client's rules check the model, and agree with the reference checker."], 'proof': '§TAKE_M_IDS (W-IDS-APP P1/P3, live)', 'tag': 'ids', 'need': ['M.IDS']},
 {'id': '6', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 2', 'title': 'THE DRAWINGS', 'say': [], 'proof': '-', 'min': 3.0},
 {'id': '7', 'kind': 'app', 'take': 'M', 'a': 'sheet_composed', 'b': 'sheet_pdf', 'say': ['F: Views at their scales on one sheet, the title block from the model, a vector PDF.'], 'proof': '§TAKE_M_SHEET (W-E2E-SHEET E2 + the PDF checked live)', 'tag': 'sheet', 'need': ['M.SHEET']},
 {'id': '7b', 'kind': 'card', 'card': 'sheetpdf', 'say': [], 'proof': 'take M sheet.pdf (pdftoppm)', 'min': 3.6, 'need': ['M.SHEET']},
 {'id': '8', 'kind': 'app', 'take': 'M', 'a': 'find_field', 'b': 'find_done', 'say': ["M: Find on opens a public library's own page."], 'proof': '§TAKE_M_FIND (W-PALETTE-LINKOUT F2/F4, live)', 'tag': 'find', 'need': ['M.FIND'], 'vafter': 'last'},
 {'id': '9', 'kind': 'card', 'card': 'ch', 'kicker': 'CH 3', 'title': 'THE LANDING', 'say': [], 'proof': '-', 'min': 3.0},
 {'id': '10', 'kind': 'app', 'take': 'R', 'a': 'rt_sheets', 'b': 'rt_model', 'say': ['F: Drawings go in, and out comes a model.'], 'proof': '§TAKE_R_CONVERT (live)', 'tag': 'convert', 'need': ['R.CONVERT']},
 {'id': '11', 'kind': 'card', 'card': 'rt', 'say': ['M: Back to drawings, compared class by class: all pass.'], 'proof': '§TAKE_R_RT (W-ROUNDTRIP-CLOSED re-run inside take R)', 'min': 7.0, 'need': ['R.RT']},
 {'id': '12', 'kind': 'card', 'card': 'lap', 'say': ['F: Move one wall: only its line moves.'], 'proof': '§TAKE_R_LAP + §TAKE_R_LAP_PIXELS', 'min': 6.0, 'need': ['R.LAP']},
 {'id': '13', 'kind': 'card', 'card': 'honest', 'say': ([f'M: The clinic reaches about {words(clinic)} percent; what is left is named.'] if clinic else []), 'proof': 'W-ROUNDTRIP-CLOSED Clinic rows (take_R_witness.log)', 'min': 9.0},
 {'id': '14', 'kind': 'card', 'card': 'front_after', 'say': ([f"M: The front moves: about {words(after_pct)} percent of Revit's ground."] if after_pct else []), 'proof': 'revit_gap_chart.py landed(green) — prewit logs', 'min': 8.0},
 {'id': '15', 'kind': 'card', 'card': 'teaser', 'say': ['F: Next: the vault.'], 'proof': 'FILM_REVIT_LONG_MARCH §PART VII', 'min': 4.0},
 {'id': '16', 'kind': 'closing', 'say': [], 'proof': 'take R rt_orbit_start..rt_orbit_end, then the map', 'min': 6.0},
 {'id': '17', 'kind': 'card', 'card': 'trial', 'say': ['M: Still on trial. Testers are welcome.'], 'proof': 'house style', 'min': 4.0},
 {'id': '18', 'kind': 'card', 'card': 'last', 'say': [], 'proof': 'house style', 'min': 11.0},
]
# windows (s added to a window's start / end mark), set after the recording takes so each app beat stays <= 6 s (D1)
TRIM = {
 '3': [['V', 'bcf_imported', 'bcf_imported', [-1.0, 0.4]], ['V', 'bcf_shown', 'bcf_shown', [-1.7, 0.4]], ['V', 'bcf_exported', 'bcf_exported', [-1.1, 0.0]]],
 '4': [['V', 'diff_panel', 'diff_panel', [-1.0, 3.2]]],
 '5': [['M', 'ids_report', 'ids_report', [-1.6, 0.4]], ['M', 'ids_select', 'ids_select', [-2.3, 0.1]]],
 '7': [['M', 'sheet_composed', 'sheet_composed', [-2.0, 0.6]], ['M', 'sheet_pdf', 'sheet_pdf', [-1.4, 0.2]]],
 '8': [['M', 'find_field', 'find_done', [-0.3, 0.2]]],
 '10': [['R', 'rt_sheets', 'rt_sheets', [-0.3, 0.4]], ['R', 'rt_convert_press', 'rt_model', [-0.2, 0.05]]],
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
