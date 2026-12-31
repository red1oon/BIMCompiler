#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — FILM FACTORY: the help page, the panel's one-line tip and the film's description, from the same rows as the film. Never edited by hand: edit the lesson. READ §PAGE.
# Each step's picture is the take's own last picture of that step. A film's link is shown only when films.json holds one. usage: python3 page.py <lesson.json> <work>   writes <work>/page/{index.md,NN.jpg,tip.json,youtube.txt}
import json, os, sys, shutil
from PIL import Image, ImageDraw
L, W = json.load(open(sys.argv[1])), sys.argv[2]; O = W + '/page'; shutil.rmtree(O, ignore_errors=True); os.makedirs(O); T = json.load(open(W + '/take/take.json')); FL = json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/../films.json')); ST = {s['i']: s for s in T['steps']}; URL = 'https://red1oon.github.io/BIMCompiler/course/' + L['slug'] + '/'
o = ['# ' + L['title'], '', '*%s*' % (L['sub'][0].upper() + L['sub'][1:] + '.'), '', '**After this page:** ' + L['outcome'], '']; n = 0
if FL.get(L['slug']): o += ['**Watch it first:** [the film](%s)' % FL[L['slug']], '']
if L.get('address'): o += ['**Open the Modeller:** [%s](https://%s/)' % (L['address'], L['address']), '']
for i, s in enumerate(L['steps'], 1):
    if not s.get('book'): continue
    n += 1; o += ['**%d.** %s' % (n, s['book']), '']
    if s.get('see'): o += ['You should see: %s.' % s['see'].rstrip('.'), '']
    im = Image.open(W + '/take/frames/' + ST[i]['picture']).convert('RGB'); m = [e for e in T['events'] if e['k'] != 'key' and ST[i]['t0'] - 1e-6 <= e['t'] <= ST[i]['t1'] + 1e-6]
    im.resize((1280, 560), Image.LANCZOS).save('%s/%02d.jpg' % (O, n), quality=86); o += ['![Step %d: %s](%02d.jpg)' % (n, s.get('see', s['book']).replace('*', '').rstrip('.'), n), '']
o += ['**In one line:** ' + L['tip'], '', '[The whole Modeller guide](../../ModellerGuide.md)', '']; open(O + '/index.md', 'w').write('\n'.join(o)); json.dump({'slug': L['slug'], 'title': L['title'], 'tip': L['tip'], 'page': URL}, open(O + '/tip.json', 'w'), indent=1)
open(O + '/youtube.txt', 'w').write('%s | The Modeller, step by step, %d\n\n%s\n\nTry it: https://%s/\nThis lesson, step by step with pictures: %s\nThe whole guide: https://red1oon.github.io/BIMCompiler/ModellerGuide/\n\nOpen source, MIT licence. Voices are synthetic. Waiting times are cut.\n' % (L['title'], L['unit'], L['outcome'], L.get('address', 'red1oon.github.io/bim-ootb/modeller'), URL))
print('§PAGE steps=%d pictures=%d film_link=%s' % (n, n, bool(FL.get(L['slug']))))
