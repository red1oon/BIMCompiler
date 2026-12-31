#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
# ⚠ DO NOT REMOVE — WITNESS W-PAGE-MARKS (prompts/JASAD_ROADMAP.md AC). Read the § line, not the exit code.
# ISSUE it proves or disproves: "an old page does not say it is old, or its mark points nowhere".
# HOW: the BUILT site is read (given as argument), never the hook's own answer; the table is read by itself. Red: five bad rows must each be refused.
# PROVES: hooks/page_marks.py, hooks/page_marks.yml, overrides/main.html
# RUN: python3 scripts/tests/witness_page_marks.py <built site>
import datetime, os, re, sys
REPO = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); sys.path.insert(0, os.path.join(REPO, 'hooks'))
import yaml, page_marks as P
site = sys.argv[1] if len(sys.argv) > 1 else ''; docs = os.path.join(REPO, 'docs'); marks = yaml.safe_load(open(os.path.join(REPO, 'hooks', 'page_marks.yml')))
if not os.path.isfile(os.path.join(site, 'index.html')) or not marks: print('§PAGE_MARKS_W verdict=INCONCLUSIVE no built site or no rows'); sys.exit(3)
bad = []; links = 0; langs = [''] + [l for l in ('es', 'fr', 'de', 'id', 'ja', 'zh', 'ms') if os.path.isdir(os.path.join(site, l))]   # every language's copy: a lookup that knew English names only broke the full build, 2026-12-31
for lang in langs:
  top = os.path.join(site, lang)
  for page, m in marks.items():
    f = os.path.join(top, page[:-3], 'index.html'); t = open(f, encoding='utf-8').read() if os.path.exists(f) else ''; name = (lang + '/' if lang else '') + page
    boxes = re.findall(r'<div class="admonition \w+ page-mark">.*?</div>', t, re.S)
    if len(boxes) != 1: bad.append('%s shows %d marks' % (name, len(boxes))); continue
    b = boxes[0]
    if m.get('since') and ('No longer watched since %d ' % m['since'].day) not in b: bad.append(name + ' lacks its date')
    got = re.findall(r'href="([^"]+)"', b); want = (m.get('instead') or []) + (m.get('also') or [])
    if len(got) != len(want): bad.append('%s: %d links for %d pages' % (name, len(got), len(want)))
    for h, w in zip(got, want):
        links += 1; to = os.path.normpath(os.path.join(os.path.dirname(f), h, 'index.html'))
        if to != os.path.normpath(os.path.join(top, w[:-3], 'index.html')) or not os.path.exists(to): bad.append('%s: link %s does not reach %s' % (name, h, w))
marked = {os.path.relpath(os.path.dirname(os.path.join(r, f)), site) + '.md' for r, _, fs in os.walk(site) for f in fs if f == 'index.html' and 'page-mark">' in open(os.path.join(r, f), encoding='utf-8', errors='replace').read()}
stray = sorted(p for p in marked if p not in marks and not re.match(r'(es|fr|de|id|ja|zh|ms)/', p))
red = {'no such page': {'Gone.md': {'also': ['index.md']}}, 'target gone': {'RED_PILL.md': {'instead': ['Gone.md']}}, 'names itself': {'RED_PILL.md': {'also': ['RED_PILL.md']}},
       'says nothing': {'RED_PILL.md': {'why': 'x'}}, 'date too late': {'RED_PILL.md': {'since': datetime.date(2099, 1, 1)}}}
caught = [k for k, r in red.items() if P.faults(r, docs)]
clean = not P.faults(marks, docs)
for x in bad + ['stray mark on ' + s for s in stray]: print('  BAD ' + x)
ok = not bad and not stray and clean and len(caught) == len(red)
print('§PAGE_MARKS_W rows=%d languages=%d links=%d stray=%d table_clean=%s red=%d/%d verdict=%s' % (len(marks), len(langs), links, len(stray), clean, len(caught), len(red), 'PASS' if ok else 'FAIL')); sys.exit(not ok)
