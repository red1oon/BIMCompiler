# ⚠ DO NOT REMOVE — W-NO-LAUNDER (bim-ootb prompts/DXF2BIM_ARCHITECT_REVIEW.md §D117 R3; PDF2BIM_VECTOR_PROBE.md §82.0). Read the log after every run; exit code is not evidence.
# THE ISSUE THIS PROVES OR DISPROVES: a sheet writer that reads the defaults registry and writes the value as a stated marking hides a guess as a fact (no yellow on the page).
# Only the Modeller's dxf2defaults.js resolves a default. A 2D sheet writer may NAME the building type; it must never read element_defaults.json, nor ask dxf2defaults.js for a value to write (§D118).
# Usage: python3 -P witness_no_launder.py   (expected RED until PDF2BIM §82.1 lands: catalogue_emit.py and raster_emit.py read the registry today)
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
WRITERS = ['catalogue_emit.py', 'raster_emit.py', 'scan2dxf.py']   # the 2D lane's sheet writers (gen_werkplan_*_families.py write LIBRARY rows, not sheets: out of R3)
READ = re.compile(r'element_defaults\.json|dxf2defaults\.js')   # DXF2BIM §D118: asking the resolver for a value to write as a stated marking launders it just the same
KEY = re.compile(r"""reg v?\(\s*['"]([a-z][a-z0-9_.]+)['"]|regv\(\s*['"]([a-z][a-z0-9_.]+)['"]""", re.X)
fails = judged = 0
def ok(i, c, m=''):
    global fails, judged
    judged += 1; print(('§PASS ' if c else '§FAIL ') + i + ('  ' + m if m else ''), flush=True); fails += 0 if c else 1
def scan(text):
    """-> (reads the registry, [registry keys it takes]) for one writer's source"""
    keys = sorted({a or b for a, b in KEY.findall(text)})
    return bool(READ.search(text)), keys
found = {}
for w in WRITERS:
    p = os.path.join(HERE, w)
    if not os.path.exists(p): print(f'§NL_SKIP {w} absent'); continue
    found[w] = scan(open(p, encoding='utf-8').read())
ok('N0 not vacuous: the writers exist', len(found) >= 2, f'{sorted(found)}')
for w, (reads, keys) in sorted(found.items()):
    ok(f'N1 {w} does not read element_defaults.json', not reads, f'reads it, takes {keys}' if reads else 'clean')
# falsifiers: the scan must catch a writer that reads the registry, and pass one that names only the type
ok('F1 a writer that opens the registry is caught', scan("REG = json.load(open(os.path.join(R, 'modeller', 'element_defaults.json')))\nH = reg('wall.height')")[0])
ok('F3 a writer that asks the resolver (dxf2defaults.js) for a value is caught (§D118)', scan("v = run(['node', '-e', js, os.path.join(O, 'modeller', 'dxf2defaults.js')])\nH = reg('wall.height')")[0])
ok('F2 a writer that only names the building type passes', not scan("marks.append('@DEFAULT=building.type,German Einfamilienhaus')")[0])
print(f'§RESULT judged={judged} fails={fails} {"FAIL" if fails else "PASS"}')
sys.exit(1 if fails else 0)
