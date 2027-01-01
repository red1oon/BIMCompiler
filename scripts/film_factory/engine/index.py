#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — FILM FACTORY: the course's index and the way from lesson to lesson, from the lesson files alone. Never edited by hand. READ §INDEX.
# Lists only a lesson whose page stands in docs/course/<slug>/ (no "coming soon"). Writes docs/course/index.md and the foot of every lesson page. usage: python3 index.py [app: modeller, erp]
import json, os, sys, glob
E = os.path.dirname(os.path.abspath(__file__)); A = json.load(open(E + '/apps.json'))[sys.argv[1] if len(sys.argv) > 1 else 'modeller']; D = os.path.abspath(E + '/../../../docs/' + A['course']); FL = json.load(open(E + '/../films.json')); MARK = '<!-- lessons: written by film_factory/engine/index.py -->'
L = [x for x in sorted((json.load(open(f)) for f in glob.glob(E + '/../' + A['lessons'] + '/*.json')), key=lambda x: x['unit']) if os.path.exists(D + '/' + x['slug'] + '/index.md')]
at = A['address']; o = ['# ' + A['series'], '', A['intro'], '', '**Open %s:** [%s](https://%s%s)' % (A['name'], at, at, '' if at.endswith('.html') else '/'), '', '| | Lesson | After it | |', '|---|---|---|---|']
for x in L:
    p = sorted(glob.glob(D + '/' + x['slug'] + '/[0-9]*.jpg'))[-1]; f = FL.get(x['slug'])
    o.append('| [![%s](%s/%s){ width="220" }](%s/index.md) | **%d. [%s](%s/index.md)** | %s | %s |' % (x['title'], x['slug'], os.path.basename(p), x['slug'], x['unit'], x['title'], x['slug'], x['outcome'], '[Film](%s)' % f if f else ''))
o += ['', '[%s](%s%s)' % (A['guide']['label'], '../' * (A['course'].count('/') + 1), A['guide']['file']), '']; open(D + '/index.md', 'w').write('\n'.join(o))
for i, x in enumerate(L):
    p = D + '/' + x['slug'] + '/index.md'; s = open(p).read().split(MARK)[0].rstrip(); w = []
    if i: w.append('← [%d. %s](../%s/index.md)' % (L[i - 1]['unit'], L[i - 1]['title'], L[i - 1]['slug']))
    w.append('[All lessons](../index.md)')
    if i + 1 < len(L): w.append('[%d. %s](../%s/index.md) →' % (L[i + 1]['unit'], L[i + 1]['title'], L[i + 1]['slug']))
    open(p, 'w').write(s + '\n\n' + MARK + '\n' + ' · '.join(w) + '\n')
print('§INDEX course=' + A['course'] + ' lessons=%d films=%d %s' % (len(L), sum(bool(FL.get(x['slug'])) for x in L), [x['slug'] for x in L]))
