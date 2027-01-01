#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
# ⚠ DO NOT REMOVE — SPEC: prompts/SQLiteIDEMPIERE.md §WHERE A SECTION WENT. Read the §PRUNE_CHECK line, not the exit code. It edits nothing.
# ISSUE: a long working file is cut to a short one; a line lost on the way, or a cited heading that now stands nowhere, is not seen by reading the short file.
# USE:   prune_check.py <ref:path of the original> <new file> <archive file> ... [--cites <repo>:<ref>] ... [--show] [--drop <n>]
#        lines:  every line of the original that is not blank stands in the new file or an archive file, at least as often as it did, and an archive keeps the order.
#        cited:  every heading of the original that another file names near the file's own name is a heading of the new file,
#                or a row of its table, under the name of the archive file that holds that heading.
#        --drop <n> is the red control: it takes the original's line <n> out of the new and archive files (in memory) and the verdict must be FAIL.
import sys, os, re, subprocess
from collections import Counter
A = sys.argv[1:]; cites = []; show = False; drop = None; pos = []
while A:
    a = A.pop(0)
    if a == '--cites': cites.append(A.pop(0))
    elif a == '--show': show = True
    elif a == '--drop': drop = int(A.pop(0))
    else: pos.append(a)
if len(pos) < 3: sys.exit(__doc__ or 'usage: prune_check.py <ref:path> <new file> <archive> ... [--cites <repo>:<ref>] [--show] [--drop <n>]')
run = lambda c: subprocess.run(c, capture_output=True, text=True, errors='replace')
r = run(['git', 'show', pos[0]])
orig = r.stdout.split('\n'); base = os.path.basename(pos[0].split(':', 1)[1]); stem = base.rsplit('.', 1)[0]
files = {f: open(f, encoding='utf8', errors='replace').read().split('\n') for f in pos[1:]}; new = pos[1]
if r.returncode or not any(x.strip() for x in orig):
    print(f'§PRUNE_CHECK original={pos[0]} not read: {r.stderr.strip()[:120]} verdict=INCONCLUSIVE'); sys.exit(2)
if drop:
    gone = orig[drop - 1]
    if not gone.strip(): sys.exit(f'line {drop} is blank: take another')
    files = {f: [x for x in t if x != gone] for f, t in files.items()}

want = Counter(x for x in orig if x.strip()); have = Counter(x for t in files.values() for x in t)
lost = {x: n - have[x] for x, n in want.items() if have[x] < n}
breaks = 0                                                            # an archive's lines that are the original's, read in order, go forward only
where = {}
for i, x in enumerate(orig): where.setdefault(x, []).append(i)
for f in pos[2:]:
    at = -1
    for x in files[f]:
        if not x.strip() or x not in where or x == '---': continue
        nxt = next((i for i in where[x] if i > at), None)
        if nxt is None: breaks += 1; show and print('order', f, x[:100])
        else: at = nxt

def heads(t):
    out, fence = [], False
    for x in t:
        if x.startswith('```'): fence = not fence
        elif not fence and re.match(r'#{1,6} ', x): out.append(x)
    return out
names = lambda tok, text: re.search(r'(?<![\w§])' + re.escape(tok) + r'(?![A-Za-z0-9])', text)
H = heads(orig); held = {f: heads(files[f]) for f in pos[1:]}
TOK = re.compile(r'§[A-Za-z0-9][\w.-]*\w|§\w|\bG\d+\b|\bTHE LIST\b|(?:NEXT SESSION STARTS|RESUME) HERE|\b[A-Z]{5,}TH session|CARDINAL RULE')
cited = {}; outside = set(); lines_read = 0
for c in cites:
    repo, ref = c.rsplit(':', 1)
    g = run(['git', '-C', os.path.expanduser(repo), 'grep', '-n', '-I', stem, ref])
    for l in g.stdout.split('\n'):
        m = l.split(':', 3)
        if len(m) < 4 or os.path.basename(m[1]) == base: continue
        lines_read += 1
        for k in re.finditer(re.escape(stem), m[3]):
            left = re.split(r'\w\.md\b', m[3][max(0, k.start() - 150):k.start()])[-1]
            right = re.split(r'\w\.md\b', m[3][k.end() + 3:k.end() + 200])[0]
            for t in TOK.findall(left + ' \n ' + right):
                hit = t if any(names(t, h) for h in H) else None
                up = t
                while not hit and '.' in up:                          # §21.5 stands inside §21
                    up = up.rsplit('.', 1)[0]; hit = up if any(names(up, h) for h in H) else None
                if hit: cited.setdefault(hit, m[1])
                else: outside.add(t)
rows, cur = {}, None                                                  # the table: a heading names the archive file, the rows under it name its sections
for x in files[new]:
    if x.startswith('#'): cur = next((f for f in pos[2:] if os.path.basename(f) in x), None)
    elif cur and x.startswith('- '): rows.setdefault(cur, []).append(x)
def found(t):
    return any(names(t, h) for h in held[new]) or any(names(t, x) for f, rs in rows.items() for x in rs if any(names(t, h) for h in held[f]))
missing = {t: f for t, f in cited.items() if not found(t)}
if show or len(lost) < 20:
    for x, n in list(lost.items())[:200]: print(f'lost {n}x', x[:160])
for t, f in missing.items(): print('missing', t, 'cited by', f)
if show: print('cited', sorted(cited)); print('named near it, no heading of this file', sorted(outside))
bad = bool(lost or missing or breaks); empty = bool(cites) and not cited
size = lambda t: len('\n'.join(t).encode())
print(f'§PRUNE_CHECK lines={sum(want.values())} lost={sum(lost.values())} cited={len(cited)} missing={len(missing)} order_breaks={breaks} citing_lines={lines_read} '
      f'bytes={size(orig)}->{size(files[new])} archives={len(pos) - 2} largest={max(size(files[f]) for f in pos[2:])} verdict={"FAIL" if bad else "INCONCLUSIVE" if empty else "PASS"}')
sys.exit(1 if bad else 2 if empty else 0)
