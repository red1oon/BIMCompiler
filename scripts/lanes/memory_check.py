#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
# ⚠ DO NOT REMOVE — SPEC: prompts/JASAD_ROADMAP.md AB5. Read the §MEMORY line, not the exit code. It reads the memory folder; it never edits it.
# ISSUE: memory only grows, and nothing says when a note is lost, points nowhere, or the part loaded at every start gets longer.
# USE: memory_check.py [--dir <folder>] [--show] | --accept (keeps lower numbers) | --accept-higher <count> "why" | --selftest (red control)
import sys, os, re, glob, json, shutil, tempfile, datetime, subprocess
HOME = os.path.expanduser('~'); A = sys.argv[1:]
opt = lambda k: A[A.index(k) + 1] if k in A else None
DIR = opt('--dir') or HOME + '/.claude/projects/-home-red1-bim-compiler/memory'
BASE = os.environ.get('MEMORY_BASE') or HOME + '/.local/share/bim-lanes/memory_ratchet.json'
START = [HOME + '/.claude/CLAUDE.md', HOME + '/bim-compiler/CLAUDE.md']
key = lambda x: x.strip().strip('"').replace('_', '-').lower()

def measure(d):
    idx = os.path.join(d, 'MEMORY.md')
    if not os.path.exists(idx): return None, {}
    read = lambda f: open(f, errors='replace').read()
    notes = {os.path.basename(f): read(f) for f in glob.glob(d + '/*.md') if not f.endswith('/MEMORY.md')}
    if not notes: return None, {}
    index = read(idx); reach, todo = set(), [index]                       # reached = named by MEMORY.md, or by an index note that is itself reached
    while todo:
        t = todo.pop()
        for l in re.findall(r'\]\(([^)#]+)\)', t):
            if l in notes and l not in reach:
                reach.add(l)
                if re.match(r'reference_.*(index|_log)', l): todo.append(notes[l])
    names = {key(f[:-3]) for f in notes} | {key(m.group(1)) for t in notes.values() for m in [re.search(r'^name: *(.+)$', t, re.M)] if m}
    linked = {key(x) for f, t in notes.items() for x in re.findall(r'\[\[([^\]|]+)', t)}
    lost = sorted(set(notes) - reach)
    dead = sorted({l for l in re.findall(r'\]\(([^)#]+)\)', index) if '/' not in l and l not in notes})
    nowhere = sorted(linked - names)
    m = {'notes': len(notes), 'lost': len(lost), 'dead_index_links': len(dead), 'links_to_no_note': len(nowhere),
         'start_bytes': len(index.encode()) + sum(os.path.getsize(f) for f in START if os.path.exists(f)), 'longest_index_line': max(map(len, index.split('\n')))}
    return m, {'lost': lost, 'dead_index_links': dead, 'links_to_no_note': nowhere}

# 2026-12-31: sessions had loaded an old CLAUDE.md for months (the checkout stands on another branch): six rules the owner had approved were not in it.
def rules_state(loaded, master): return 'NOT-CHECKED' if master is None or loaded is None else 'SAME' if loaded.strip() == master.strip() else 'OLD'
def rules_now():
    f = HOME + '/bim-compiler/CLAUDE.md'; r = subprocess.run(['git', '-C', HOME + '/bim-compiler', 'show', 'origin/master:CLAUDE.md'], capture_output=True, text=True)
    return rules_state(open(f).read() if os.path.exists(f) else None, r.stdout if r.returncode == 0 else None)

def judge(m, base): return [k for k in m if k in base and m[k] > base[k]]

if '--selftest' in A:
    d = tempfile.mkdtemp(); ok = []
    try:
        w = lambda f, t: open(os.path.join(d, f), 'w').write(t)
        ok.append(('empty folder is not judged', measure(d)[0] is None))
        w('MEMORY.md', '[a](a.md)\n'); w('a.md', '---\nname: a\n---\nsee [[a]]\n'); b, _ = measure(d); ok.append(('clean', b['lost'] == b['dead_index_links'] == b['links_to_no_note'] == 0))
        w('b.md', '---\nname: b\n---\n[[ghost]]\n'); w('MEMORY.md', '[a](a.md) [c](gone.md) and a longer line\n'); m, _ = measure(d)
        for k in ('notes', 'lost', 'dead_index_links', 'links_to_no_note', 'longest_index_line'): ok.append(('planted ' + k + ' is caught', k in judge(m, b)))
        ok += [('an old CLAUDE.md is caught', rules_state('a', 'a\nb') == 'OLD'), ('the same one passes', rules_state('a\n', 'a') == 'SAME'), ('no master to compare is not SAME', rules_state('a', None) == 'NOT-CHECKED')]
    finally: shutil.rmtree(d)
    for n, r in ok: print('  ' + ('ok  ' if r else 'BAD ') + n)
    print('§MEMORY_W claims=%d failed=%d verdict=%s' % (len(ok), sum(not r for _, r in ok), 'PASS' if all(r for _, r in ok) else 'FAIL')); sys.exit(not all(r for _, r in ok))
m, lists = measure(DIR)
if m is None: print('§MEMORY dir=%s verdict=INCONCLUSIVE no notes to judge' % DIR); sys.exit(3)
B = json.load(open(BASE)) if os.path.exists(BASE) else {'counts': {}, 'raised': []}
old = B['counts']; day = datetime.date.today().isoformat(); write = False
if '--accept' in A:
    for k, v in m.items():
        if k not in old or v < old[k]: old[k] = v; write = True
if '--accept-higher' in A:
    i = A.index('--accept-higher'); k, why = A[i + 1], (A[i + 2] if len(A) > i + 2 else '')
    if k not in m or not why.strip(): sys.exit('--accept-higher <count> "why": a known count and a reason')
    B['raised'].append({'count': k, 'from': old.get(k), 'to': m[k], 'why': why, 'at': day}); old[k] = m[k]; write = True
if write: B['at'] = day; os.makedirs(os.path.dirname(BASE), exist_ok=True); json.dump(B, open(BASE, 'w'), indent=1)
up = judge(m, old)
if '--show' in A:
    for k, l in lists.items(): print(k + ': ' + (', '.join(l) or 'none'))
R = rules_now(); print('§RULES loaded_claude_md=%s against=origin/master%s' % (R, '' if R == 'SAME' else ' (bring ~/bim-compiler/CLAUDE.md and prompts/rules/ up to master, or fetch)'))
print('§MEMORY ' + ' '.join('%s=%d%s' % (k, v, '' if k not in old or old[k] == v else '(was %d)' % old[k]) for k, v in m.items()) + ' verdict=' + ('NO-BASELINE' if not old else 'FAIL rose: ' + ','.join(up) if up else 'PASS')); sys.exit(1 if up or R == 'OLD' else 0)
