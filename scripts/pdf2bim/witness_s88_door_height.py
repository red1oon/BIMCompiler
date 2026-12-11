# ⚠ DO NOT REMOVE — W-S88 (bim-ootb prompts/PDF2BIM_VECTOR_PROBE.md §88). Read the log after every run; exit code is not evidence.
# THE ISSUE THIS PROVES OR DISPROVES: catalogue_emit.py gave a door with no printed size the plan's most common printed full height and
# wrote it as a STATED schedule row, so the Modeller showed no yellow for a value nobody printed (43 doors on 7 plans; ambience 77 at 2.71 m).
# Judges one house: the BEFORE run folder (master) against the AFTER run folder (§88), both holding emit.log, page.log, std/, work/.
# Usage: python3 -P witness_s88_door_height.py <before dir> <after dir> [<expected registry height mm, default 2210>]
import os, re, sys, json
B, A = sys.argv[1], sys.argv[2]; EXP = int(sys.argv[3]) if len(sys.argv) > 3 else 2210
fails = judged = 0
def ok(i, c, m=''):
    global fails, judged
    judged += 1; print(('§PASS ' if c else '§FAIL ') + i + ('  ' + m if m else ''), flush=True); fails += 0 if c else 1
def rd(d, f):
    p = os.path.join(d, f); return open(p, encoding='utf-8', errors='replace').read() if os.path.exists(p) else ''
def doors(d):   # §CE_OPENING #i door ... label=None ... height=<h>
    return [(int(m.group(1)), m.group(2) == 'None', m.group(3)) for m in re.finditer(r'§CE_OPENING #(\d+) door +\S+ .*?label=(\S+?)(?:\)|\s).*? height=(\S+) ', rd(d, 'emit.log'))]
def marks(d, sheet):   # the DXF2BIM-MARK texts of one sheet
    t = rd(os.path.join(d, 'std'), sheet); return re.findall(r'\n(@[A-Z]+=[^\n]*)', t)
def page(d):
    t = rd(d, 'page.log'); c = re.search(r'§CONVERTED (\{.*\})', t); g = re.search(r'"verdict":"(\w+)","blocking":(\d+)', t); p12 = re.search(r'P12 .*', t)
    return (json.loads(c.group(1)) if c else None), (g.groups() if g else None), (p12.group(0) if p12 else '')
db, da = doors(B), doors(A)
un_b = [x for x in db if x[1]]; un_a = [x for x in da if x[1]]
print(f'§S88_DOORS before: {len(db)} doors, unlabelled {len(un_b)} heights {sorted({x[2] for x in un_b})} | after: {len(da)} doors, unlabelled {len(un_a)} heights {sorted({x[2] for x in un_a})}')
if not un_b: print('§S88_VERDICT INCONCLUSIVE (VACUOUS: no unlabelled door on this plan)'); sys.exit(0)
ok('A0 same openings found before and after (only heights may differ)', [(i, u) for i, u, _ in db] == [(i, u) for i, u, _ in da], f'{len(db)} vs {len(da)}')
ok('A1 every unlabelled door has no height in the writer (§88 rule 1)', all(h == 'None' for _, _, h in un_a), str(sorted({h for _, _, h in un_a})))
ok('A2 the labelled doors keep their printed heights', [x for x in db if not x[1]] == [x for x in da if not x[1]])
pb, pa = [m for m in marks(B, 'plan_eg.dxf')], [m for m in marks(A, 'plan_eg.dxf')]
gone = sorted(set(pb) - set(pa)); new = sorted(set(pa) - set(pb))
ok('A3 the plan only LOSES door tags / schedule rows (nothing new written)', not new and all(m.startswith(('@TAG=door', '@SCHEDULE=')) for m in gone), f'gone {len(gone)} new {new}')
rb, ra = marks(B, 'roof.dxf'), marks(A, 'roof.dxf')
ok('A4 the roof names the maker: + @DEFAULT=building.style,Bien-Zenker, nothing else', sorted(set(ra) - set(rb)) == ['@DEFAULT=building.style,Bien-Zenker'] and not set(rb) - set(ra), f'+{sorted(set(ra) - set(rb))} -{sorted(set(rb) - set(ra))}')
pd = os.path.join(A, 'work', 'parts_doors_default.json'); J = json.load(open(pd)) if os.path.exists(pd) else {}
ok('A5 work/parts_doors_default.json holds the unlabelled doors and the stated pairs', len(J.get('doors', [])) == len(un_a) and ['building.style', 'Bien-Zenker'] in J.get('stated', []), f"{len(J.get('doors', []))} doors, stated {J.get('stated')}")
cb, gb, _ = page(B); ca, ga, p12 = page(A)
if not ca: print('§S88_PAGE INCONCLUSIVE (no page run after: the house did not reach Convert)')
else:
    ok('B1 the gate verdict is not worse', ga is not None and (ga[0] == 'qualifies' or ga == gb), f'{gb} -> {ga}')
    ok(f'B2 door.height is yellow at {EXP / 1000:g} from the building style (P12 lists it, source type)', f'door.height={EXP / 1000:g} (type)' in p12, p12[-200:])
    ok('B3 Convert counts equal to before', cb == ca, f'{cb} -> {ca}')
print(f'§S88_VERDICT judged={judged} fails={fails} {"FAIL" if fails else "PASS"}')
sys.exit(1 if fails else 0)
