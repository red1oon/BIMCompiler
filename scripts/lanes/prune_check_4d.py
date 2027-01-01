#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
# ⚠ DO NOT REMOVE — SCOPE: the cut of prompts/4D_MODEL_INTEGRITY.md of 2027-01-01. Read the §PRUNE_CHECK line, not the exit code.
# ISSUE: a long working file is cut down and a line, or a section that code comments cite, is gone without anybody noticing.
# PROVES: every line of the original stands in the new file or an archive file, as often as it did; each archive file keeps the original order;
#         every cited section name is a heading of the new file, or a row of its table that points at the right line of an archive file.
# USE: prune_check_4d.py <ref>:<path> <new file> <archive A> <archive B> <archive C> [--red]     (--red takes one line out of an archive, in memory: must FAIL)
import collections, os, re, subprocess, sys
red = '--red' in sys.argv
a = [x for x in sys.argv[1:] if x != '--red']
if len(a) < 3: sys.exit('usage: prune_check_4d.py <ref>:<path> <new file> <archive file ...> [--red]')
HERE = os.path.dirname(os.path.abspath(__file__))
OOTB = os.environ.get('BIM_OOTB', os.path.expanduser('~/bim-ootb'))
NAME = 'prompts/4D_MODEL_INTEGRITY'

def git(repo, *args):
    r = subprocess.run(['git', '-C', repo, *args], capture_output=True, text=True, errors='replace')
    if r.returncode > 1 or (r.returncode and args[0] != 'grep'): sys.exit('§PRUNE_CHECK verdict=INCONCLUSIVE git: ' + r.stderr.strip())
    return r.stdout
def lines(t): return t[:-1].split('\n') if t.endswith('\n') else t.split('\n')

orig = lines(git(HERE, 'show', a[0]))
new = lines(open(a[1], encoding='utf8').read())
arch = [lines(open(p, encoding='utf8').read()) for p in a[2:]]
if red:
    k = max(range(3, len(arch[0])), key=lambda i: len(arch[0][i])); print('red control, line taken out:', arch[0][k][:90]); del arch[0][k]

# 1. lines
have = collections.Counter(new)
for f in arch: have.update(f)
lost = collections.Counter(orig) - have
for l in list(lost)[:10]: print('LOST x%d: %s' % (lost[l], l[:140]))

# 2. order: after its 3 header lines an archive file is the original with lines left out
disorder = 0
for p, f in zip(a[2:], arch):
    it = iter(orig)
    for n, l in enumerate(f[3:], 4):
        if not any(l == o for o in it): disorder += 1; print('OUT OF ORDER OR NOT IN THE ORIGINAL: %s:%d' % (os.path.basename(p), n)); break

# 3. cited names: on lines that name the file (both repos), and every §Q.n of bim-ootb; only names the original carries as a heading or a bold lead
TOK = re.compile(r'§\s?([A-Z](?:\.\d+[a-zR]?)+(?![A-Za-z_])|[A-Z](?![A-Za-z0-9_])|[A-Z][A-Z0-9_\-]{2,})')
def heads(ls):
    out, fence = {}, False
    for i, l in enumerate(ls, 1):
        if l.startswith('```'): fence = not fence
        if fence: continue
        m = re.match(r'#{1,4} (.*)', l) or re.match(r'(?:- )?\*\*(§?[A-Z]\.\d.*)', l)
        if not m: continue
        t = re.sub(r'^[^\w§]*', '', m.group(1)); t = re.sub(r'^([A-Z]\.\d)', r'§\1', t)
        for x in TOK.findall(t[:60])[:1] if t.startswith('§') else []: out.setdefault(x, i)
    return out
known, live = heads(orig), heads(new)
table = collections.defaultdict(list)
for l in new:
    m = re.match(r'\| (.*) \| ([A-Z]):(\d+) \| (.*) \|$', l)
    if not m: continue
    for x in TOK.findall(m[1])[:1] if m[1].startswith(('§', '✅', '⛔')) else []: table[x].append((m[2], int(m[3])))
    for x, n in re.findall(r'§(\S+) (\d+)', m[4]): table[x].append((m[2], int(n)))
text = git(HERE, 'grep', '-hI', '4D_MODEL_INTEGRITY', 'origin/master', '--', '.', ':!' + NAME + '.md') + git(OOTB, 'grep', '-hI', '4D_MODEL_INTEGRITY', 'origin/main')
cites = set(TOK.findall(text)) | {x for x in TOK.findall(git(OOTB, 'grep', '-hIE', r'§Q\.[0-9]', 'origin/main')) if x.startswith('Q.')}
cited = sorted(x for x in cites if x in known)
missing = []
for x in cited:
    if x in live: continue
    ok = any(ord(k) - 65 < len(arch) and n <= len(arch[ord(k) - 65]) and x in arch[ord(k) - 65][n - 1] for k, n in table.get(x, []))
    if not ok: missing.append(x)
if missing: print('CITED BUT NOT FOUND:', ' '.join('§' + x for x in missing))
bad = [(x, k, n) for x, v in table.items() for k, n in v if x not in arch[ord(k) - 65][n - 1]]
for b in bad[:5]: print('TABLE ROW POINTS AT THE WRONG LINE: §%s %s:%d' % b)
print('names cited beside the file that it never had as a heading:', ' '.join(sorted('§' + x for x in cites if x not in known)))
long_ = sum(len(l) > 400 for l in new if l not in set(orig))
ok = not lost and not disorder and not missing and not bad and not long_
verdict = 'INCONCLUSIVE' if not orig or not cited else 'PASS' if ok else 'FAIL'
print('§PRUNE_CHECK lines=%d lost=%d cited=%d missing=%d order_breaks=%d table=%d wrong_rows=%d own_lines_over_400=%d verdict=%s'
      % (len(orig), sum(lost.values()), len(cited), len(missing), disorder, sum(map(len, table.values())), len(bad), long_, verdict))
sys.exit(verdict != 'PASS')
