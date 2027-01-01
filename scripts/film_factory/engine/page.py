#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — FILM FACTORY: the help page, the panel's one-line tip and the film's description, from the same rows as the film. Never edited by hand: edit the lesson. READ §PAGE.
# An app is a row of apps.json. Where the row says "crop", a picture is the part of the page the close-up showed, with a line round what the step spoke of; {name} in a text is a number read in the run ({name:2} = two decimals).
# Each step's picture is the take's own last picture of that step; a lesson with no film has its pictures from `run.js … stills`. A film's link is shown only when films.json holds one. usage: python3 page.py <lesson.json> <work>   writes <work>/page/{index.md,NN.jpg,tip.json,youtube.txt}
import json, os, re, sys, shutil
from PIL import Image, ImageDraw
L, W = json.load(open(sys.argv[1])), sys.argv[2]; O = W + '/page'; shutil.rmtree(O, ignore_errors=True); os.makedirs(O); E = os.path.dirname(os.path.abspath(__file__)); A = json.load(open(E + '/apps.json'))[L.get('app', 'modeller')]; TK = W + ('/take' if os.path.exists(W + '/take/take.json') else '/stills'); T = json.load(open(TK + '/take.json')); G = A['guide']; UP = '../' * (A['course'].count('/') + 2); FL = json.load(open(E + '/../films.json')); ST = {s['i']: s for s in T['steps']}; URL = 'https://red1oon.github.io/BIMCompiler/' + A['course'] + '/' + L['slug'] + '/'
def say(t): return re.sub(r'\{(\w+)(?::(\d))?\}', lambda m: ('%.*f' % (int(m[2]), float(T['facts'][m[1]]))) if m[2] else str(T['facts'][m[1]]), t)
AT = L.get('address', A['address'])   # a page's own address (….html) takes no slash after it
o = ['# ' + L['title'], '', '*%s*' % (L['sub'][0].upper() + L['sub'][1:] + '.'), '', '**After this page:** ' + L['outcome'], '']; n = 0
if FL.get(L['slug']): o += ['**Watch it first:** [the film](%s)' % FL[L['slug']], '']
if A.get('driver'): o += ['**Open the ERP:** [%s](https://%s). %s' % (A['address'], A['address'], L.get('start', '')), '']
elif L.get('address'): o += ['**Open the Modeller:** [%s](https://%s/)' % (L['address'], L['address']), '']
for i, s in enumerate(L['steps'], 1):
    if not s.get('book'): continue
    n += 1; o += ['**%d.** %s' % (n, say(s['book'])), '']
    if s.get('see'): o += ['You should see: %s.' % say(s['see']).rstrip('.'), '']
    if s.get('picture') is False: continue
    im = Image.open(TK + '/frames/' + ST[i]['picture']).convert('RGB'); m = [e for e in T['events'] if e['k'] != 'key' and ST[i]['t0'] - 1e-6 <= e['t'] <= ST[i]['t1'] + 1e-6]
    if A.get('crop'):
        z = T['dsf']; x, y, w = ST[i]['win']; b = ST[i].get('box')
        if b: ImageDraw.Draw(im).rounded_rectangle([b[0] * z - 7, b[1] * z - 7, b[2] * z + 7, b[3] * z + 7], 12, outline=(225, 40, 62), width=max(4, round(w * z / 320)))
        im = im.crop([round(v * z) for v in (x, y, x + w, y + w * T['view'][1] / T['view'][0])])
    im.resize((1280, 560), Image.LANCZOS).save('%s/%02d.jpg' % (O, n), quality=86); o += ['![Step %d: %s](%02d.jpg)' % (n, say(s.get('see', s['book'])).replace('*', '').rstrip('.'), n), '']
o += ['**In one line:** ' + L['tip'], '', '[%s](%s%s)' % (G['label'], UP, G['file']), '']; open(O + '/index.md', 'w').write('\n'.join(o)); json.dump({'slug': L['slug'], 'title': L['title'], 'tip': L['tip'], 'page': URL}, open(O + '/tip.json', 'w'), indent=1)
open(O + '/youtube.txt', 'w').write('%s | %s, %d\n\n%s\n\nTry it: https://%s\nThis lesson, step by step with pictures: %s\nThe whole guide: %s\n\nOpen source, MIT licence. Voices are synthetic. Waiting times are cut.\n' % (L['title'], A['series'], L['unit'], L['outcome'], AT + ('' if AT.endswith('.html') else '/'), URL, G['url']))
bad = [f for f in ('index.md', 'youtube.txt', 'tip.json') if re.search(r'\.html/', open(O + '/' + f).read())]   # a link that leads nowhere
if bad: print('§PAGE_FAIL a slash stands after .html in %s' % bad); sys.exit(1)
print('§PAGE steps=%d pictures=%d film_link=%s' % (n, n, bool(FL.get(L['slug']))))
