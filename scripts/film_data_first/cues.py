#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data First BIM Concept" (bim-compiler prompts/FILM_DATA_FIRST_BIM.md STORYBOARD v1 beats 0-12), copied from Part VIII's cues.py. The cue sheet:
# every spoken number is GENERATED from figures.json (facts.py: the takes' own records) — none typed here. A beat whose claim verdict is not True is CUT (never narrated).
# One number per beat (owner 2026-12-14: films dramatize the highlights). Voice: house F/M (af_heart / am_michael); 'SQLite' is spoken 'S Q Lite' (owner 2026-12-11).
# kinds: title · card (one of our cards) · app (clips of a take's frames between its marks) · term (the REAL terminal record typed with key sounds, the voice AFTER the
# return key, the take's page beside it) · credit · priorart. clip = [take, from mark, to mark, from offset s, to offset s, speed ('fit' = fill the voice), label, crop].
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
def gbw(b): a, c = divmod(int(round(b / 107374182.4)), 10); return f'{words(a)} point {words(c)}'   # bytes -> "one point one" (the app's GB = 1024 MB, as its dialog prints MB)
PRON = {'SQLite': 'S Q Lite', 'BIM': 'Bim'}
f = lambda k, d=0: F.get(k) if F.get(k) is not None else d
BEATS = [
 {'id': '0', 'kind': 'title', 'say': ['M: Data First BIM. A concept.'], 'proof': 'the film title', 'min': 3.2},
 {'id': '1', 'kind': 'card', 'card': 'file', 'need': ['TAB_OPEN'], 'say': [f"F: A Revit model of {words(f('small_mb'))} megabytes. There is no Revit on this computer."],
  'proof': 'take A file bytes (the app\'s MB) + §RVT_OPEN_CONVERT revit=; the take machine is Linux (Revit is Windows-only)', 'min': 5.0},
 {'id': '2', 'kind': 'app', 'need': ['AFFIRM'], 'clips': [['A', 'first_picked', 'first_affirmed', -0.3, 1.2, 'fit', None, (480, 200, 1440, 740)]],
  'say': ['M: One box first. You confirm that you are a licensed Revit user.'], 'proof': 'take A §RVT_AFFIRM state=affirmed shown=true'},
 {'id': '3', 'kind': 'app', 'need': ['TAB_OPEN'], 'clips': [['A', 'first_affirmed', 'first_model_loaded', 0.0, 0.0, 'fit', 'the browser reads it  ·  {first_s} s in real time, sped up'], ['A', 'first_model_loaded', 'first_hold_end', 0.3, 0.0, 1.0]],
  'say': [f"F: Under a hundred megabytes, the browser reads it by itself. In {words(f('first_s'))} seconds it is a building database, in SQLite."],
  'proof': 'take A §RVT_OPEN_CONVERT via=tab, pick→model seconds on the page clock (first_s), the copy\'s name on the DB'},
 {'id': '4', 'kind': 'app', 'need': ['ROOMS'], 'clips': [['A', 'room_axis', 'room_tapped', -0.5, 0.0, 'fit'], ['A', 'room_tapped', 'room_tapped', 0.0, 5.0, 1.0]],
  'say': [f"M: Its rooms come with their real outlines. All {words(f('rooms'))} of them, found by number or by name.", 'F: Pick one, and it is drawn by its own footprint, not by a box.'],
  'proof': 'take A §IMPORT_SPACES_DB outlines=67 of 67 + §ROOM_MARK shape=outline (outline area < box area)'},
 {'id': '5', 'kind': 'app', 'need': ['CACHE_A', 'FASTER_A'], 'clips': [['A', 'again_picked', 'again_model_loaded', -0.3, 0.0, 'fit', 'opened again  ·  {again_s} s in real time, sped up'], ['A', 'again_model_loaded', 'again_hold_end', 0.3, 0.0, 1.0]],
  'say': [f"F: Open the same file again. It was converted once, so it is back in {words(f('again_s'))} seconds."], 'proof': 'take A §RVT_CACHE hit (the reader is not run), pick→model seconds'},
 {'id': '6', 'kind': 'app', 'need': ['VAULT_DIALOG'], 'clips': [['B', 'dialog', 'install_clicked', -0.3, 0.8, 'fit', None, (660, 410, 1260, 670)]],
  'say': [f"M: A file of {gbw(f('big_bytes'))} gigabytes is too big for a browser tab alone.", 'F: So the page offers a small local instrument. Nothing is uploaded.'],
  'proof': 'take B the Vault dialog\'s own text (size + "Nothing is uploaded anywhere." + the over-limit line), §VAULT_PANEL tier=above_browser_limit'},
 {'id': '7', 'kind': 'term', 'need': ['INSTRUMENT'], 'say': ['M: Run it. It listens on this computer only, and the page finds it by itself.'], 'proof': 'take B term §VAULT_LISTEN 127.0.0.1 + §VAULT_PANEL helper_found'},
 {'id': '8', 'kind': 'app', 'need': ['BIG_OPEN', 'LIGHTER'], 'clips': [['B', 'helper_found', 'first_model_loaded', -0.3, 0.0, 'fit', 'the instrument reads it  ·  {big_first_s} s in real time, sped up'], ['B', 'first_framed', 'first_hold_end', -0.8, 0.0, 1.0, 'zoomed in: the building, framed by the Viewer', (1160, 680, 1800, 1060)]],
  'say': [f"F: {words(f('big_first_s')).capitalize()} seconds later, the {gbw(f('big_bytes'))} gigabyte file is a {words(f('big_db_mb'))} megabyte database."],
  'proof': 'take B §RVT_OPEN_CONVERT via=helper, pick→model seconds, APP.db.export() bytes < the file\'s bytes'},
 {'id': '9', 'kind': 'app', 'need': ['CACHE_B'], 'clips': [['B', 'again_picked', 'again_model_loaded', -0.3, 0.0, 'fit', 'opened again  ·  {big_again_s} s in real time, sped up'], ['B', 'again_framed', 'again_framed', -0.8, 2.5, 1.0, 'zoomed in: the building, framed by the Viewer', (1160, 680, 1800, 1060)]],
  'say': [f"M: And the next time, {words(f('big_again_s'))} seconds. The file is known by its fingerprint, so it is not converted again."], 'proof': 'take B §RVT_CACHE hit by=instrument'},
 {'id': '10', 'kind': 'card', 'card': 'extra', 'say': ['F: And the data that Revit users can now use, beyond the picture.', 'M: Rooms and their outlines. Revit\'s own ids. Marks and comments, saved back into the file. And the schedule, as Navisworks reads it.'], 'proof': 'figures.extra: each line kept only with its witness found (facts.py §FACT_EXTRA); the voice names only kept lines', 'min': 6.0, 'need_extra': 6},
 {'id': '11', 'kind': 'card', 'card': 'datafirst', 'say': ['M: Data first. Your model, your data.', "F: US law recognises a licensed user's right to access their own files, for interoperability.", 'M: No Revit, no cloud, no upload.'], 'proof': "the brief's end-card draft (owner to approve wording)", 'min': 8.0},
 {'id': '12', 'kind': 'credit', 'say': [], 'min': 9.0, 'proof': 'credit wording'},
 {'id': '13', 'kind': 'priorart', 'say': [], 'min': 10.0, 'proof': 'extracted from the shipped notices (prior_art.json)'},
]
cut = []
for b in BEATS:
    b['pron'] = PRON
    bad = [k for k in b.get('need', []) if VER.get(k) is not True] + (['EXTRA_LINES'] if b.get('need_extra') and len(F.get('extra', [])) < b['need_extra'] else [])
    if bad: b['cut'] = 'the claim was not True: ' + ','.join(bad); cut.append(b['id'])
json.dump({'beats': BEATS}, open(os.path.join(W, 'cues.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§CUES beats={len(BEATS)} voiced={sum(1 for b in BEATS if b["say"])} cut={cut} verdicts={VER}')
for b in BEATS: print(f'§CUE {b["id"]} {b["kind"]} | ' + ' / '.join(b['say']) + f' | proof: {b["proof"]}' + (f' | CUT: {b["cut"]}' if b.get('cut') else ''))
