#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit Reusability CH 0": the committed, COUNTS-ONLY excerpt of each take's private log (the full logs stay in ~/.cache/film_jebel_rvt/logs_private: they carry file hashes, element ids and the second
# project's names). Keeps the § lines the film's numbers come from; masks file hashes, ElementIds (6-7 digit runs) and GlobalIds. usage: python3 excerpt_logs.py <logs_private dir> <out dir>
import sys, os, re
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
KEEP = re.compile(r'^§(TAKE_(C1|C2)_(OPEN|SCENE|SAVED_BY_NAME|SAVE|REOPEN|YELLOW|PROPS|FIND_BEFORE|FIND_AFTER|WALK|SAVEBACK|EDITED|PRIVACY|RESULT|CTXLOST)|TAKE_MARK|TAKE_X|TAKE_GL|TAKE_REC|VAULT_LISTEN|TERM_CMD|TERM_OUT)')
def mask(l):
    l = re.sub(r'sha256=[0-9a-f]+', 'sha256=(hidden)', l); l = re.sub(r'"sha":"[0-9a-f]+"', '"sha":"(hidden)"', l); l = re.sub(r'\b\d{6,7}\b', '•••••••', l)
    l = re.sub(r'/ho' + r'me/[^/ ]+', '~', l); return l[:420]
for tag in ('C1', 'C2'):
    p = os.path.join(src, f'take_{tag}.log')
    if not os.path.exists(p): continue
    rows = [mask(l.rstrip('\n')) for l in open(p, errors='replace') if KEEP.match(l)]
    rows = [r for r in rows if not re.match(r'^§TAKE_MARK \w+ (bar|stream) ', r)]
    open(os.path.join(out, f'take_{tag}.excerpt.log'), 'w').write('\n'.join(rows) + '\n'); print(f'§EXCERPT take={tag} lines={len(rows)}')
