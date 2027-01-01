#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — FILM FACTORY: speaks a lesson's lines on this machine (Kokoro, F = af_heart, M = am_michael), one file for each line, kept by its own text: an unchanged line is never spoken again. READ §VOICE.
# usage: ~/.local/share/film_narration/venv/bin/python voice.py <lesson.json> <work>
import sys, os, json, hashlib, numpy as np, soundfile as sf
L, W = json.load(open(sys.argv[1])), sys.argv[2] + '/voice'; os.makedirs(W, exist_ok=True); C = os.path.expanduser('~/.cache/film_factory/lines/'); os.makedirs(C, exist_ok=True)
K = os.path.expanduser('~/.local/share/film_narration/kokoro/'); VOX = {'F': 'af_heart', 'M': 'am_michael'}; SR = 24000; SPEED = 1.05; PRON = {'IFC': 'I F C', 'SQLite': 'S Q Lite', 'HQ': 'H Q', 'GardenAdmin': 'Garden Admin'}; k = None; idx = {}; new = 0
def trim(a):
    q = np.where(np.abs(a) >= .01)[0]; return a[max(0, q[0] - int(.02 * SR)):min(len(a), q[-1] + int(.06 * SR))]
for s in L.get('cover', []) + [x for st in L['steps'] for x in st.get('say', [])] + L.get('end', []):
    who, text = s[0], s[2:].strip(); spoken = text
    for a, b in PRON.items(): spoken = spoken.replace(a, b)
    f = C + hashlib.sha1(json.dumps([VOX[who], SPEED, spoken]).encode()).hexdigest()[:16] + '.wav'
    if not os.path.exists(f):
        if k is None:
            from kokoro_onnx import Kokoro
            k = Kokoro(K + 'kokoro-v1.0.onnx', K + 'voices-v1.0.bin')
        a, _ = k.create(spoken, voice=VOX[who], speed=SPEED, lang='en-us'); sf.write(f, trim(np.asarray(a, np.float32)), SR); new += 1
    idx[s] = {'wav': f, 'dur': round(sf.info(f).duration, 3), 'names': [a for a in PRON if a in text]}
json.dump(idx, open(W + '/index.json', 'w')); json.dump({str(i): v for i, v in enumerate(idx.values())}, open(W + '/voice_index.json', 'w'));   # the second one is what k2.py reads
print('§VOICE lines=%d spoken_now=%d total_s=%.1f' % (len(idx), new, sum(v['dur'] for v in idx.values())))
