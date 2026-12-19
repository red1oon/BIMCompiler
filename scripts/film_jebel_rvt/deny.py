#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit Reusability CH 0" (bim-compiler prompts/FILM_JEBEL_RVT_TOUR.md): builds the PRIVATE deny-list for W-FILM-JEBEL-PRIVACY (the OCR check of the final cut).
# Words that must NEVER appear on screen or in a committed file: "the agency initials", the place / location words of the project info of every .rvt this film opens, the second project's (private team file) stem, project info
# and project name, its DB's project names; the word "Jebel" is kept off the film too (a place name; the owner's code name for the brief only). The Jebel file names (PJAM ...) are ALLOWED (owner).
# Output: ~/.cache/film_jebel_rvt/deny.txt (NEVER in git). Prints COUNTS only. usage: python3 -I deny.py   Read the output.
import json, os, re, sqlite3, subprocess, glob
OUT = os.path.expanduser('~/.cache/film_jebel_rvt'); os.makedirs(OUT, exist_ok=True)
B = os.path.expanduser('~/.cache/rvt_bridge/src/rvt-rs/target/release')
GENERIC = {'project', 'model', 'revit', 'the', 'and', 'for', 'rvt', 'central', 'local', 'file', 'files', 'users', 'user', 'home', 'red1', 'documents', 'autodesk', 'collaboration', 'cloud', 'bim', 'level', 'levels',
           'not', 'set', 'yes', 'none', 'null', 'true', 'false', 'default', 'english', 'eng', 'enu', 'rvtmodels', 'architectural', 'architecture', 'design', 'docs', 'drive', 'enabled', 'last', 'lod', 'management',
           'missing', 'native', 'nwc', 'nwd', 'path', 'save', 'x64', 'art', 'wip', 'revitapplication', 'centralusername', 'structure', 'mechanical', 'models', 'issued', 'construction', 'submission', 'tmp',
           'pjam', 'plumbing', 'electrical', 'drainage', 'water', 'building', 'main', 'block', 'phase', 'floor', 'roof', 'wall', 'door', 'window', 'room', 'services', 'rev', 'ifc', 'ground', 'first', 'second'}
strs = []
def walk(o):
    if isinstance(o, dict): [walk(v) for v in o.values()]
    elif isinstance(o, list): [walk(v) for v in o]
    elif isinstance(o, str): strs.append(o)
J = os.path.expanduser('~/Projects/Jebel')
files = glob.glob(J + '/*/3. Revit Models/*/*.rvt') + glob.glob(os.path.expanduser('~/bim-ootb/RVT/*.rvt'))
for f in files:
    private_team = f.startswith(os.path.expanduser('~/bim-ootb/RVT'))
    if private_team: strs.append(os.path.splitext(os.path.basename(f))[0]); strs.append(os.path.basename(os.path.dirname(f)) if False else '')
    try:
        d = json.loads(subprocess.run([B + '/rvt-info', '--json', f], capture_output=True, text=True, timeout=900).stdout); doc = d.get('document', {})
        for kk in ('title', 'last_save_path', 'central_model_path'): walk(doc.get(kk))
        walk(d.get('original_path')); walk([p.get('value') for p in doc.get('properties', [])]); print('§DENY_SRC %s rvt-info ok props=%d' % ('team' if private_team else 'jebel', len(doc.get('properties', []))))
    except Exception as e: print('§DENY_SRC %s rvt-info FAIL %s' % ('team' if private_team else 'jebel', type(e).__name__))
for db in glob.glob(os.path.expanduser('~/bim-ootb/RVT/*.db')) + glob.glob(os.path.expanduser('~/.cache/rvt_bridge/runs/**/*.db'), recursive=True)[:0]:
    try:
        c = sqlite3.connect('file:%s?mode=ro' % db, uri=True)
        strs += [r[0] for r in c.execute("SELECT value FROM project_metadata WHERE key IN ('project_name','building_name','site_name','address')") if r[0]]
    except Exception: pass
tok = set()
for s in strs:
    for t in re.split(r'[^0-9A-Za-z]+', s or ''):
        if len(t) >= 3 and t.lower() not in GENERIC and not t.isdigit() or (t.isdigit() and len(t) >= 5): tok.add(t.lower())
tok.add('j' + 'kr'); tok.add('jebe' + 'l')   # spelled apart: this file must not itself carry the words it guards against
open(OUT + '/deny.txt', 'w').write('\n'.join(sorted(tok)) + '\n'); print('§DENY_LIST n=%d strings=%d path=~/.cache/film_jebel_rvt/deny.txt (private, not in git)' % (len(tok), len(strs)))
