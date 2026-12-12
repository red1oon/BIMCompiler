# ⚠ DO NOT REMOVE — film "A scanned house, measured" (prompts/FILM_GERMAN_HOUSE.md STORYBOARD v3 + §BUILD SPEC v1). The cue sheet: kicker · headline · receipt ·
# picture · dialogue (F asks, M = red1). Every number is read from figures.json (figures.py), never typed here; spoken numbers are generated (words()).
# usage: python3 gen_cues.py <work dir>  -> <work>/cues.json ; read §CUES.
import sys, json, os
W = sys.argv[1]; F = json.load(open(os.path.join(W, 'figures.json'))); C = os.path.join(W, 'comp')
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n):
    n = int(n)
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ('' if n % 10 == 0 else '-' + ONES[n % 10])
    return ONES[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' and ' + words(n % 100))
def cap(s): return s[0].upper() + s[1:]
PRON = {'2D': 'two D', 'CAD': 'cad'}
GUIDE = 'https://red1oon.github.io/BIMCompiler/DXF2BIMGuide/'
V = lambda i: {'type': 'video', 'path': f'{C}/card{i:02d}.mp4', 't': 'auto'}
cards = [
 {'kicker': 'STEAMBOAT BILL, JR.  ·  1928', 'headline': 'Measured to miss him', 'source': 'Source: Reisner & Keaton, United Artists, 1928 · public domain (Wikimedia Commons)',
  'media': {'type': 'video', 'path': os.path.expanduser('~/Videos/film_assets/ai_think_pd/keaton_facade.mp4'), 't': 'auto'}, 'voice_after': 7.0,
  'say': ['M: It is not difficult to measure a 2D drawing.', 'F: Measuring it right is what keeps the house off your head.']},
 {'kicker': 'THE GERMAN HOUSE  ·  2D → 3D', 'headline': 'A scanned house, measured',
  'source': f'Source: a real {F["scan_pages"]}-page house plan set, scanned at 200 dpi; the owner lets us use it as a test bed, the scan stays private',
  'media': V(1), 'say': [f'F: {cap(words(F["scan_pages"]))} scanned pages of a German house, and no CAD file.', 'M: Can the drawing build its own model?']},
 {'kicker': 'ONE COMMAND', 'headline': f'{F["scan_pages"]} pages in, {F["scan_sheets"]} sheets out',
  'source': f'Source: scan2dxf.py, run 2026-12-12 · {F["scan_steps"]} steps · shown sped up (the run took {F["scan_real_min"]} min)',
  'media': V(2), 'say': [f'M: One command reads it: walls, doors, windows, stairs and rooms. {cap(words(F["scan_steps"]))} steps, {words(F["scan_sheets"])} sheets.',
                          'F: And the scan itself?', 'M: It stays private. Only the sheets it wrote are shown.']},
 {'kicker': 'A SECOND OPINION', 'headline': 'Measure, then compare with what is printed',
  'source': f'Source: the reader\'s own log, 2026-12-12 · {F["chains_green"]} printed chains read whole, {F["chains_yellow"]} left yellow',
  'media': V(3), 'say': ['F: How do you know it read the sizes right?',
                          f'M: Every printed size is a second opinion. {cap(words(F["chains_green"]))} chains of printed parts add up to their printed totals, to the millimetre.',
                          'F: And where it cannot read a number?', f'M: It says so. {cap(words(F["chains_yellow"]))} chains stay yellow.']},
 {'kicker': 'THE YELLOW LIST', 'headline': 'What is not printed gets a default, with its source',
  'source': 'Source: the Modeller on the public sheets (samples/german_house_scan), recorded 2026-12-12',
  'media': V(4), 'say': ["M: What the drawing never prints, like a door's height or the wall height, gets a default with its source.", 'F: Yellow means: our best guess, you decide.']},
 {'kicker': 'KEEP OR SWITCH', 'headline': 'Window 36 becomes a door',
  'source': f'Source: the same take · windows 22 → {F["door36_windows"]}, doors 13 → {F["door36_doors"]} · witness W-L59-PAGE {F["kind_judged"]} / 0 (bim-ootb #3963)',
  'media': V(5), 'say': ['F: And if the guess is wrong?', 'M: Switch it. One click makes window thirty-six a door, and the model follows.']},
 {'kicker': 'ARRANGE  ·  CHECK', 'headline': f'{F["take_steps"]} placing steps, then the gate: qualifies',
  'source': f'Source: witness W-L41-PAGE {F["page_judged"]} / {F["page_fails"]} · {F["take_blocking"]} blocking · {F["accepted"]} markings accepted',
  'media': V(6), 'say': ['M: The sheets are put together like a building set, then checked.', 'F: Qualifies. Nothing blocking.']},
 {'kicker': 'CONVERT', 'headline': f'{F["inserts"]} elements, {F["cuts"]} openings cut and filled',
  'source': f'Source: W-L41-PAGE P2, P3 · library ca2eefeaaa93 (live) · {F["fills"]} of {F["cuts"]} openings filled with library parts',
  'media': V(7), 'say': [f'M: Doors and windows are real library parts, matched by size. {cap(words(F["inserts"]))} elements, {words(F["cuts"])} openings cut and filled.']},
 {'kicker': 'ROOMS  ·  THE WALK', 'headline': f'{F["rooms"]} rooms, power placed room by room',
  'source': f'Source: Walk ALL on the page: ELEC {F["walk_elec"]}, ACMV {F["walk_acmv"]}, 0 provisional · the {F["fixtures_drawn"]} drawn fixtures kept · W-S75c {F["ws75c_judged"]} / 0',
  'media': V(8), 'say': ['F: And inside?', f'M: {cap(words(F["rooms"]))} rooms from the drawing, each a yellow name you can change. Power is placed room by room: {words(F["walk_elec"])} points, none provisional.']},
 {'kicker': 'UNSEEN HOUSES', 'headline': f'{F["cat_convert"]} of {F["cat_total"]} convert; the rest say why',
  'source': f'Source: the regression run of 2026-12-12 · {F["cat_blocked"]} blocked at the gate, rows named · {F["cat_reader_stop"]} stopped by the reader, reason logged',
  'media': V(9), 'say': ['F: Does it work on a house it has never seen?', f'M: On {words(F["cat_total"])} catalogue houses, {words(F["cat_convert"])} convert. The other {words(F["cat_total"] - F["cat_convert"])} stop, and each says why.']},
 {'kicker': 'STILL ON TRIAL', 'headline': '', 'source': '',
  'media': {'type': 'text', 'lines': [['Still on trial.', 64, '#F3EEE8'], ['Testers are welcome.', 64, '#F3EEE8'], ['Please contact red1org@gmail.com', 40, '#FF6B78']]}, 'hold': 3.0,
  'say': ['M: Still on trial. Testers are welcome.']},
 {'kicker': 'CREDITS', 'headline': 'Hard when doing without AI runtime', 'source': '', 'hold': 12.0,
  'media': {'type': 'text', 'lines': [
   ['What this learned from (read, each used):', 26, '#FF6B78'],
   ['DIN 1356 drawing notation (opening units, decimals) · DIN 18101 door sizes (1260 / 1510 double leaf)', 21, '#F3EEE8'],
   ["DIN 4172 window widths (the plausible band) · the makers' printed catalogues (door height 2.21, roof pitch)", 21, '#F3EEE8'],
   ['Credentials, 2026-12-12:', 26, '#FF6B78'],
   [f'one command {F["scan_steps"]} steps · page W-L41-PAGE {F["page_judged"]} / 0 · kind switch W-L59-PAGE {F["kind_judged"]} / 0 (bim-ootb #3963)', 21, '#F3EEE8'],
   [f'walk W-S75c {F["ws75c_judged"]} / 0 · take: 0 page errors · catalogue {F["cat_convert"]} of 8 (nightly)', 21, '#F3EEE8'],
   [f'Guide: {GUIDE}', 21, '#8fd3ff'],
   ['Opening: Steamboat Bill, Jr. (1928), Reisner & Keaton, public domain · keys: eklee / qubodup, CC BY 3.0', 19, '#8a94a6'],
   ['Voices: Kokoro (synthetic) · Licence: MIT · red1org@gmail.com', 21, '#F3EEE8']]}},
]
for c in cards: c['pron'] = PRON
CP = os.path.join(W, 'comp.json')   # compose.py measured where each typed line's return key falls: the voice starts there
if os.path.exists(CP):
    for k, v in json.load(open(CP)).items():
        if v.get('voice_after'): cards[int(k)]['voice_after'] = v['voice_after']
json.dump({'cards': cards, 'guide': GUIDE}, open(os.path.join(W, 'cues.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§CUES cards={len(cards)} voiced={sum(1 for c in cards if c.get("say"))}')
for i, c in enumerate(cards): print(f'§CUE {i} {c["kicker"]} | ' + ' / '.join(c.get('say', [])))
