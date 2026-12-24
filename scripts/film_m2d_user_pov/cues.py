#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film M2D user POV: narration.py -> cues.json for voice.py (main cut and the alternate cut share it), and script.tsv (the text that goes to the repo). usage: python3 cues.py <work>
import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import narration as N
W = sys.argv[1]; json.dump({'beats': [dict(id=b['id'], say=b['say'], pron=N.PRON) for b in N.BEATS]}, open(W + '/cues.json', 'w'))
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'script.tsv'), 'w') as f:
    f.write('beat\tcut\tshot\tspoken\tevidence\n')
    for b in N.BEATS: f.write('\t'.join([b['id'], 'alternate' if b.get('alt') else 'both', b.get('card') or ' '.join(s[0] for s in b['shot']), ' | '.join(b['say']), b.get('src', '')]) + '\n')
w = sum(len(x.split()) - 1 for b in N.BEATS for x in b['say']); print('§CUES beats=%d voiced=%d words=%d' % (len(N.BEATS), sum(1 for b in N.BEATS if b['say']), w))
