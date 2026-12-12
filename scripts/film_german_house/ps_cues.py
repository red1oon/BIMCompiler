# ⚠ DO NOT REMOVE — POSTSCRIPT "Unseen houses" (prompts/FILM_GERMAN_HOUSE.md §PS SPEC): figures from the take / nightly / reader logs, then the cue sheet.
# Every number is parsed here (§PSFIG), never typed; a missing figure stops the build. usage: python3 ps_cues.py <work dir> -> <work>/ps_cues.json, ps_figures.json
import sys, os, re, json
W = sys.argv[1]; F = {}; miss = []
def lg(h): return open(os.path.join(W, 'logs', f'ps_{h}.log'), encoding='utf8', errors='replace').read()
NAMES = {'compact-42': 'Compact 42', 'compact-45': 'Compact 45', 'compact-60': 'Compact 60', 'ambience-bungalows-110-v2': 'Ambience 110 V2',
         'ambience-bungalows-209-satteldach': 'Ambience 209 Satteldach', 'ambience-bungalows-77-v2': 'Ambience 77 V2', 'ambience-bungalows-100-v2': 'Ambience 100 V2', 'ambience-bungalows-88-v2': 'Ambience 88 V2'}
for h in ['compact-42', 'compact-45', 'ambience-bungalows-110-v2', 'compact-60']:
    m = re.search(r'§PS_CONVERTED \{"inserts":(\d+),"cuts":(\d+)', lg(h)); g = re.search(r'§PS_GATE \{"ok":true,"verdict":"qualifies","blocking":0', lg(h))
    if not (m and g): miss.append(h); print(f'§PSFIG MISSING convert {h}'); continue
    F[h] = {'inserts': int(m.group(1)), 'cuts': int(m.group(2))}; print(f'§PSFIG {h} qualifies inserts={m.group(1)} cuts={m.group(2)}')
m = re.search(r'§PS_WALK (\{.*\})', lg('compact-60'))
if m:
    w = json.loads(m.group(1)); F['walk'] = {'placed': sum(v['all'] - v['prov'] for v in w['walks'].values()), 'prov': sum(v['prov'] for v in w['walks'].values()), 'discs': sorted(w['walks']), 'status': w['status']}
    print(f'§PSFIG walk {F["walk"]}')
else: miss.append('walk')
m = re.search(r'§PS_THRU (\{.*\})', lg('compact-60')); F['thru'] = json.loads(m.group(1)) if m else None; print(f'§PSFIG thru {F["thru"]}')
for h in ['ambience-bungalows-209-satteldach', 'ambience-bungalows-77-v2']:
    m = re.search(r'§PS_GATE (\{.*)', lg(h)); t = m.group(1) if m else ''
    b = re.search(r'"blocking":(\d+)', t); c = re.search(r'"codes":(\{[^}]*\})', t)
    if not (b and c and '"ok":false' in t): miss.append(h); print(f'§PSFIG MISSING blocked {h}'); continue
    F[h] = {'blocking': int(b.group(1)), 'codes': json.loads(c.group(1))}; print(f'§PSFIG {h} blocked {F[h]}')
r = open(os.path.join(W, 'term', 'ps_t5.txt'), encoding='utf8').read(); F['reader_stops'] = len(re.findall(r'overall size not read', r)); print(f'§PSFIG reader_stops={F["reader_stops"]}')
c8 = open(os.path.expanduser('~/.cache/bim-nightly/runs/2026-12-12-02-32/catalogue_eight.log')).read(); F['convert'] = int(re.search(r'converting=(\d+) of 8', c8).group(1)); print(f'§PSFIG convert={F["convert"]} of 8')
json.dump(F, open(os.path.join(W, 'ps_figures.json'), 'w'), indent=1)
if miss: print(f'§PSFIG_DONE MISSING {miss}'); sys.exit(1)
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n): return ONES[n] if n < 20 else TENS[n // 10] + ('' if n % 10 == 0 else '-' + ONES[n % 10])
C = os.path.join(W, 'ps_comp'); V = lambda i: {'type': 'video', 'path': f'{C}/card{i:02d}.mp4', 't': 'auto'}
wk = F['walk']; b209, b77 = F['ambience-bungalows-209-satteldach'], F['ambience-bungalows-77-v2']
PRON = {}
# owner 2026-12-12: "Need not go thru all the other motions and narrative. Just strictly arrange, convert, walk, alt-s for some" -> captions, one spoken line (the owner's own)
conv = lambda h: f'Source: the Modeller, plan + roof · {F[h]["inserts"]} elements, {F[h]["cuts"]} openings · local library (sizes not published)'
cards = [
 {'kicker': 'POSTSCRIPT', 'headline': 'If you want to see those other houses, and up close', 'source': 'Source: Compact 60 (Bien-Zenker catalogue), converted, an Alt+S still in the Viewer, 2026-12-12',
  'media': V(0), 'say': ['M: Postscript. If you want to see those other houses, and up close.']},
 {'kicker': 'COMPACT 42', 'headline': 'Arrange · Convert', 'source': conv('compact-42'), 'media': V(1)},
 {'kicker': 'COMPACT 45', 'headline': 'Arrange · Convert', 'source': conv('compact-45'), 'media': V(2)},
 {'kicker': 'AMBIENCE 110 V2', 'headline': 'Arrange · Convert', 'source': conv('ambience-bungalows-110-v2'), 'media': V(3)},
 {'kicker': 'COMPACT 60', 'headline': f'Arrange · Convert · Walk ({wk["placed"]} placed) · up close', 'source': conv('compact-60') + f' · Walk ALL: {wk["status"]}', 'media': V(4)},
 {'kicker': 'ALT+S', 'headline': 'Compact 60 · Compact 42 · Ambience 110 V2', 'source': 'Source: the Viewer\'s Alt+S bounce still on each exported house, NVIDIA GPU, 2026-12-12', 'media': V(5)},
 {'kicker': 'AMBIENCE 209 SATTELDACH', 'headline': f'Arrange · blocked: {b209["blocking"]} rows, each zooms to its marking',
  'source': 'Source: Verdict ▸ Blocking · ' + ', '.join(f'{k.replace("GAP:", "")} {v}' for k, v in b209['codes'].items()), 'media': V(6)},
 {'kicker': 'AMBIENCE 77 V2', 'headline': f'Arrange · blocked: {b77["blocking"]} rows, each zooms to its marking',
  'source': 'Source: Verdict ▸ Blocking · ' + ', '.join(f'{k.replace("GAP:", "")} {v}' for k, v in b77['codes'].items()), 'media': V(7)},
 {'kicker': 'AMBIENCE 100 V2  ·  AMBIENCE 88 V2', 'headline': 'Stopped by the reader: no overall size it can read', 'source': "Source: the reader's own log, 2026-12-12 · nothing written, so nothing reaches the Modeller",
  'media': V(8)},
 {'kicker': 'CREDITS', 'headline': 'Postscript', 'source': '', 'hold': 5.0, 'media': {'type': 'text', 'lines': [
   ["Plans: the maker's public catalogue (Bien-Zenker), read by our reader", 22, '#F3EEE8'],
   ['Sizes: a local library built from those plans, not yet published', 22, '#F3EEE8'],
   ['Modeller · walker · Alt+S as shipped · runs of 2026-12-12 · voice: Kokoro (synthetic) · MIT · red1org@gmail.com', 19, '#8a94a6']]}},
]
for c in cards: c['pron'] = PRON
CP = os.path.join(W, 'ps_comp.json')
if os.path.exists(CP):
    for k, v in json.load(open(CP)).items():
        if v.get('voice_after'): cards[int(k)]['voice_after'] = v['voice_after']
json.dump({'cards': cards}, open(os.path.join(W, 'ps_cues.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§PSCUES cards={len(cards)}'); [print(f'§PSCUE {i} {c["kicker"]} | {c["headline"]} | ' + ' / '.join(c.get('say', []))) for i, c in enumerate(cards)]
