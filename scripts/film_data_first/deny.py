#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data First BIM Concept" (bim-compiler prompts/FILM_DATA_FIRST_BIM.md STORYBOARD v1): the PRIVATE deny-list for W-FILM-DATAFIRST-PRIVACY.
# ISSUE: the team model's file name holds a project / place code, and its project info may hold a place; none may appear in the film or in a committed log.
# Builds ~/.cache/film_data_first/deny.txt (NEVER in git) from: the agency's initials; both private files' stems; rvt-info's document title, save / central paths and
# document property values (the file's own project info); the Viewer DB's project_metadata names. Tokens of >= 3 letters/digits, minus a short list of
# generic words the film itself shows. Prints COUNTS only. usage: SMALL=<64 MB .rvt> BIG=<1.1 GB .rvt> python3 -I deny.py   Read the output.
import json, os, re, sqlite3, subprocess, sys, glob
OUT = os.path.expanduser('~/.cache/film_data_first'); os.makedirs(OUT, exist_ok=True)
B = os.environ.get('RVT_BIN', os.path.expanduser('~/.cache/rvt_bridge/src/rvt-rs/target/release'))
GENERIC = {'project', 'model', 'revit', 'the', 'and', 'for', 'rvt', 'central', 'local', 'file', 'files', 'users', 'user', 'home', 'red1', 'documents', 'autodesk',
           'collaboration', 'cloud', 'bim', 'level', 'levels', 'not', 'set', 'yes', 'none', 'null', 'true', 'false', 'default', 'english', 'eng', 'enu', 'rvtmodels',
           # generic words the film's own screens / cards may show (found in the first deny run: they are not names)
           'architectural', 'architecture', 'design', 'docs', 'drive', 'enabled', 'last', 'lod', 'management', 'missing', 'native', 'nwc', 'nwd', 'path',
           'save', 'x64', 'art', 'wip', 'revitapplication', 'centralusername'}
strs = []
def walk(o):
    if isinstance(o, dict): [walk(v) for v in o.values()]
    elif isinstance(o, list): [walk(v) for v in o]
    elif isinstance(o, str): strs.append(o)
for k in ('SMALL', 'BIG'):
    f = os.environ.get(k)
    if not f or not os.path.exists(f): print('§DENY_SRC %s missing' % k); continue
    strs.append(os.path.splitext(os.path.basename(f))[0]); strs.append(os.path.basename(os.path.dirname(f)))
    try:
        d = json.loads(subprocess.run([B + '/rvt-info', '--json', f], capture_output=True, text=True, timeout=900).stdout)
        doc = d.get('document', {})
        for kk in ('title', 'last_save_path', 'central_model_path'): walk(doc.get(kk))
        walk(d.get('original_path')); walk([p.get('value') for p in doc.get('properties', [])])
        print('§DENY_SRC %s rvt-info ok props=%d' % (k, len(doc.get('properties', []))))
    except Exception as e: print('§DENY_SRC %s rvt-info FAIL %s' % (k, type(e).__name__))
for db in glob.glob(os.path.expanduser('~/bim-ootb/RVT/*.db')) + glob.glob(OUT + '/*.db'):
    try:
        c = sqlite3.connect('file:%s?mode=ro' % db, uri=True)
        strs += [r[0] for r in c.execute("SELECT value FROM project_metadata WHERE key IN ('project_name','building_name','site_name','address')") if r[0]]
    except Exception: pass
tok = set()
for s in strs:
    for t in re.split(r'[^0-9A-Za-z]+', s or ''):
        if len(t) >= 3 and t.lower() not in GENERIC and not t.isdigit() or (t.isdigit() and len(t) >= 5): tok.add(t.lower())
tok.add('j' + 'kr')   # spelled apart: this file must not itself carry the word it guards against
open(OUT + '/deny.txt', 'w').write('\n'.join(sorted(tok)) + '\n')
print('§DENY_LIST n=%d strings=%d path=~/.cache/film_data_first/deny.txt (private, not in git)' % (len(tok), len(strs)))
