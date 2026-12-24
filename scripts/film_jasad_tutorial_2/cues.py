#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — JASAD tutorial 09 / 10: lessonNN.py -> cues for voice.py, and out/epNN/script.tsv (the words that go to the repo). usage: python3 cues.py <09|10> <work>
import json, sys, os, importlib
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); EP, W = sys.argv[1:3]; N = importlib.import_module('lesson' + EP); json.dump({'beats': [dict(id=b['id'], say=b['say'], pron=N.PRON) for b in N.BEATS]}, open(f'{W}/cues{EP}.json', 'w'))
with open(f'{H}/out/ep{EP}/script.tsv', 'w') as f:
    f.write('beat\tline\tspoken\tmeans\n')
    for b in N.BEATS:
        for i, s in enumerate(b['say']): L = (b.get('look') or [None] * 9)[i]; f.write('\t'.join([b['id'], str(i), s, ' = '.join(L['band']) if isinstance(L, dict) and L.get('band') else '']) + '\n')
print('§CUES ep=%s beats=%d lines=%d words=%d' % (EP, len(N.BEATS), sum(len(b['say']) for b in N.BEATS), sum(len(x.split()) - 1 for b in N.BEATS for x in b['say'])))
