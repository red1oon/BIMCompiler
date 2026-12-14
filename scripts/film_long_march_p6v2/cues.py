# ⚠ DO NOT REMOVE — film "Revit — The Long March", PART VI "Normandy" v2 (prompts/FILM_REVIT_LONG_MARCH.md "PART VI v2 STORYBOARD"). The cue sheet: a project day in FIVE
# steps (① coordinate ② check the rules ③ issue drawings ④ bring drawings back ⑤ libraries); every app beat = (a) the MENU CALL (a path chip) · (b) the action · (c) the
# result held with ONE caption (≤ 1 number); the voice after the return key / the click that finishes (a). Numbers are never typed here: chips, captions and cards read
# figures.json (facts.py). A beat whose take claim did not PASS is CUT (never narrated): 'need' names the take verdict(s) it rests on. usage: python3 cues.py <work dir>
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
NS = FG.get('newsince') or []; demo = [g for g in NS if g.get('demonstrated')]
BEATS = [
 {'id': '0a', 'kind': 'still', 'say': ['F: Five beaches, one plan. Can many hands work on one model like that?'], 'proof': 'the question, about the map (§COMMONS)', 'min': 9.0},
 {'id': '0b', 'kind': 'morph', 'say': [], 'proof': '§FILM_ARROW + the step bar ① + take V open_view (fitted, §FILM_FIT beat=0)', 'need': ['V.DIFF']},
 {'id': '1', 'kind': 'card', 'card': 'front_before', 'say': ['M: The objectives: coordination, drawings, and the way back from drawings.'], 'proof': 'revit_gap_chart.py ROWS, stage before', 'min': 8.0},
 {'id': '1b', 'kind': 'card', 'card': 'newsince', 'say': ['M: Here is what is new since Part Five.'], 'proof': 'facts.py newsince: each line only if its witness is green in prewit', 'min': 3.0},
 {'id': '2', 'kind': 'app', 'take': 'V', 'step': 1, 'path': 'Clashes  ▸  ↻ Re-run', 'tag': 'diff', 'need': ['V.DIFF'], 'say': ['F: A new version comes in; the clashes are run again.'], 'proof': '§TAKE_V_DIFF (W-CLASH-DIFF rule, live)',
  'win': [['V', 'diff_menu', 'diff_rerun_click', [-0.2, 0.7]], ['V', 'diff_panel', 'diff_shown', [-0.3, -0.6]]], 'menu_end': 'diff_rerun_click', 'result': 'diff_panel'},
 {'id': '3', 'kind': 'app', 'take': 'V', 'step': 1, 'path': 'Clashes since the last version  ▸  NEW', 'tag': 'newpair', 'need': ['V.DIFF', 'V.NEWPAIR'], 'say': ['M: This one is new: something now sits inside a wall.'], 'proof': '§TAKE_V_TINT + §ZOOM_SET + §FILM_FIT beat=3 kind=pair',
  'win': [['V', 'new_click', 'new_click', [-0.4, 0.4]], ['V', 'new_close', 'new_held', [-1.6, 0.0]]], 'menu_end': 'new_click', 'result': 'new_close'},
 {'id': '4', 'kind': 'app', 'take': 'V', 'step': 1, 'path': 'Issues  ▸  Export BCF', 'tag': 'bcf', 'need': ['V.BCF', 'V.BCFTC'], 'say': ['F: The issue goes out, and comes back the same.'], 'proof': '§TAKE_V_BCF + §TAKE_V_BCF_TC (bcf_leaves.py)',
  'win': [['V', 'bcf_menu', 'bcf_exported', [-0.2, 0.3]], ['V', 'bcf_back', 'bcf_held', [-0.4, -0.7]]], 'menu_end': 'bcf_menu', 'result': 'bcf_back'},
 {'id': '5', 'kind': 'app', 'take': 'M', 'step': 2, 'path': 'Export  ▸  Check against IDS…', 'tag': 'ids', 'need': ['M.IDS'], 'say': ["M: The client's rules check the model, and agree with the reference checker."], 'proof': '§TAKE_M_IDS (W-IDS-APP rule, live)',
  'win': [['M', 'ids_menu', 'ids_menu', [0.0, 0.6]], ['M', 'ids_row_click', 'ids_row_click', [-0.3, 0.3]], ['M', 'ids_report', 'ids_report', [-0.2, 1.0]], ['M', 'ids_select', 'ids_select', [-1.2, 0.2]]], 'menu_end': 'ids_row_click', 'result': 'ids_report'},
 {'id': '6', 'kind': 'app', 'take': 'M', 'step': 3, 'path': 'Export  ▸  2D drawings  ▸  Compose sheet', 'tag': 'ghost', 'need': ['M.SHEET', 'M.GHOST'], 'say': ['F: The drawing is the model, cut at a height.'], 'proof': '§TAKE_M_SHEET + §FILM_GHOST (±3 px)',
  'win': [['M', 'sheet_menu', 'sheet_menu', [0.0, 0.8]], ['M', 'sheet_compose_click', 'sheet_compose_click', [-0.4, 0.5]], ['M', 'ghost_frame', 'ghost_held', [0.0, 0.0]]], 'split': 'ghost_frame', 'result': 'ghost_frame'},
 {'id': '7', 'kind': 'app', 'take': 'M', 'step': 3, 'path': 'Sheet  ▸  PDF', 'tag': 'pdf', 'need': ['M.SHEET'], 'say': ['M: And it prints as a vector PDF.'], 'proof': '§TAKE_M_SHEET (pdfinfo / pdftotext / pdfimages)',
  'win': [['M', 'pdf_menu', 'sheet_pdf', [-0.4, 0.3]]], 'result': 'sheet_pdf'},
 {'id': '7b', 'kind': 'card', 'card': 'sheetpdf', 'step': 3, 'say': [], 'proof': 'take M sheet.pdf (pdftoppm)', 'min': 3.2, 'need': ['M.SHEET']},
 {'id': '8', 'kind': 'app', 'take': 'R', 'step': 4, 'path': 'Open  ▸  DXF  ·  Convert', 'tag': 'convert', 'need': ['R.CONVERT'], 'vafter': 'last', 'say': ['F: Drawings back in: the model again.'], 'proof': '§TAKE_R_CONVERT (live) + take M ghost_frame (the original, same camera angle)',
  'win': [['R', 'rt_menu', 'rt_chosen', [-0.1, 0.2]], ['R', 'rt_convert_press', 'rt_convert_press', [-0.3, 0.5]], ['R', 'rt_split', 'rt_split_end', [0.0, 0.0]]], 'split2': ['M', 'ghost_frame'], 'result': 'rt_split'},
 {'id': '8b', 'kind': 'card', 'card': 'checklist', 'step': 4, 'say': ['M: Class by class, all pass.'], 'proof': '§TAKE_R_RT (W-ROUNDTRIP-CLOSED re-run inside take R)', 'min': 6.0, 'need': ['R.RT']},
 {'id': '9', 'kind': 'card', 'card': 'lap', 'step': 4, 'say': ['M: Move one wall: only its line moves.'], 'proof': '§TAKE_R_LAP + §TAKE_R_LAP_PIXELS', 'min': 6.0, 'need': ['R.LAP']},
 {'id': '10', 'kind': 'app', 'take': 'M', 'step': 5, 'path': 'Palette  ▸  Find on…', 'tag': 'find', 'need': ['M.FIND'], 'say': ["M: Find on opens a public library's own page."], 'proof': '§TAKE_M_FIND (W-PALETTE-LINKOUT rule, live)', 'vafter': 'last',
  'win': [['M', 'find_menu', 'find_menu', [-0.1, 0.9]], ['M', 'find_field', 'find_done', [-0.2, 0.3]]], 'result': 'find_done'},
 {'id': '10b', 'kind': 'card', 'card': 'newsince_closed', 'say': ([f'F: {words(len(demo)).capitalize()} of the {words(len(NS))}, shown live today.'] if demo and NS else []), 'proof': 'facts.py newsince.demonstrated (the takes\' verdicts)', 'min': 4.5},
 {'id': '11', 'kind': 'card', 'card': 'honest', 'say': ([f'M: The clinic reaches about {words(clinic)} percent; what is left is named.'] if clinic else []), 'proof': 'W-ROUNDTRIP-CLOSED Clinic rows (take_R_witness.log)', 'min': 9.0},
 {'id': '12', 'kind': 'card', 'card': 'front_after', 'say': ([f"M: The front moves: about {words(after_pct)} percent of Revit's ground."] if after_pct else []), 'proof': 'revit_gap_chart.py landed(green) — prewit logs', 'min': 8.0},
 {'id': '13', 'kind': 'card', 'card': 'teaser', 'say': ['F: Next: the vault.'], 'proof': 'FILM_REVIT_LONG_MARCH §PART VII', 'min': 4.0},
 {'id': '14', 'kind': 'closing', 'say': [], 'proof': 'take R rt_orbit_start..rt_orbit_end, then the map', 'min': 6.0},
 {'id': '15', 'kind': 'card', 'card': 'trial', 'say': ['M: Still on trial. Testers are welcome.'], 'proof': 'house style', 'min': 4.0},
 {'id': '16', 'kind': 'card', 'card': 'last', 'say': [], 'proof': 'house style', 'min': 11.0},
]
cut = []
for b in BEATS:
    b['pron'] = PRON
    bad = [k for k in b.get('need', []) if VER.get(k) is not True]
    if bad: b['cut'] = 'the take did not assert ' + ','.join(bad); cut.append(b['id'])
json.dump({'beats': BEATS}, open(os.path.join(W, 'cues.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§CUES beats={len(BEATS)} voiced={sum(1 for b in BEATS if b["say"])} cut={cut} verdicts={VER}')
for b in BEATS: print(f'§CUE {b["id"]} {b["kind"]} {b.get("card", b.get("take", ""))} | ' + ' / '.join(b['say']) + f' | proof: {b["proof"]}' + (f' | CUT: {b["cut"]}' if b.get('cut') else ''))
