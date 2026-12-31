#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — FILM FACTORY: the course's index and the way from lesson to lesson, from the lesson files alone. Never edited by hand. READ §INDEX.
# Lists only a lesson whose page stands in docs/course/<slug>/ (no "coming soon"). Writes docs/course/index.md and the foot of every lesson page. usage: python3 index.py
import json, os, glob
E = os.path.dirname(os.path.abspath(__file__)); D = os.path.abspath(E + '/../../../docs/course'); FL = json.load(open(E + '/../films.json')); MARK = '<!-- lessons: written by film_factory/engine/index.py -->'
L = [x for x in sorted((json.load(open(f)) for f in glob.glob(E + '/../lessons/*.json')), key=lambda x: x['unit']) if os.path.exists(D + '/' + x['slug'] + '/index.md')]
o = ['# The Modeller, step by step', '', 'Short lessons on a real house. Each is a page with every step in pictures, and a film of about a minute where a link stands beside it. Start at the first, or open the one you need.', '', '**Open the Modeller:** [%s](https://%s/)' % (L[0]['address'], L[0]['address']), '', '| | Lesson | After it | |', '|---|---|---|---|']
for x in L:
    p = sorted(glob.glob(D + '/' + x['slug'] + '/[0-9]*.jpg'))[-1]; f = FL.get(x['slug'])
    o.append('| [![%s](%s/%s){ width="220" }](%s/index.md) | **%d. [%s](%s/index.md)** | %s | %s |' % (x['title'], x['slug'], os.path.basename(p), x['slug'], x['unit'], x['title'], x['slug'], x['outcome'], '[Film](%s)' % f if f else ''))
o += ['', '[The whole Modeller guide](../ModellerGuide.md)', '']; open(D + '/index.md', 'w').write('\n'.join(o))
for i, x in enumerate(L):
    p = D + '/' + x['slug'] + '/index.md'; s = open(p).read().split(MARK)[0].rstrip(); w = []
    if i: w.append('← [%d. %s](../%s/index.md)' % (L[i - 1]['unit'], L[i - 1]['title'], L[i - 1]['slug']))
    w.append('[All lessons](../index.md)')
    if i + 1 < len(L): w.append('[%d. %s](../%s/index.md) →' % (L[i + 1]['unit'], L[i + 1]['title'], L[i + 1]['slug']))
    open(p, 'w').write(s + '\n\n' + MARK + '\n' + ' · '.join(w) + '\n')
print('§INDEX lessons=%d films=%d %s' % (len(L), sum(bool(FL.get(x['slug'])) for x in L), [x['slug'] for x in L]))
