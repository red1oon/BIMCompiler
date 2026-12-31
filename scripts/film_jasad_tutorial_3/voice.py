#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: JASAD tutorial 09 / 10 (copied from scripts/film_m2d_user_pov/voice.py). Voices each card's dialogue ("say": ["F: …", "M: …"]) with Kokoro v1.0 on the CPU,
# house voices af_heart (F) / am_michael (M) as in FILM_NARRATION.md PLAYBOOK. One wav per card + its turn timings (json) for subtitles.
# Run with the narration venv: ~/.local/share/film_narration/venv/bin/python voice.py <cues.json> <workdir>   — read the §VOICE lines after every run.
import sys, os, json, hashlib, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
K = os.path.expanduser('~/.local/share/film_narration/kokoro/')
VOX = {'F': 'af_heart', 'M': 'am_michael'}; SR = 24000
SPEED = {'F': float(os.environ.get('SPEED_F', 1.10)), 'M': float(os.environ.get('SPEED_M', 1.10))}   # fast documentary: +8 % on M, +2 % on F (PLAYBOOK fit allows <= 10 %)
def gap(prev):   # beat between turns, set by how the last turn ended (FILM_NARRATION.md fitter rule)
    p = prev.rstrip(); return float(os.environ.get('GAP', 0.0)) + (0.40 if p.endswith('?') else 0.35 if p.endswith('...') else 0.28 if p.endswith('!') else 0.24)   # GAP: more room between two lines, for a viewer who reads the screen as well
def trim(a):
    n = len(a)
    while n > 0 and abs(a[n - 1]) < 0.01: n -= 1
    s = 0
    while s < n and abs(a[s]) < 0.01: s += 1
    return a[max(0, s - int(0.02 * SR)):min(len(a), n + int(0.06 * SR))]
def main():
    cues = json.load(open(sys.argv[1])); work = sys.argv[2]; os.makedirs(work, exist_ok=True)
    k = None; meta = {}
    for i, c in enumerate(cues['beats']):
        say = c.get('say') or []
        if not say: continue
        pron = c.get('pron', {})   # spoken-only respellings (e.g. letters said one by one); subtitles keep the written text
        key = hashlib.sha1(json.dumps([say, VOX, SPEED, pron, os.environ.get('GAP', '')]).encode()).hexdigest()[:10]
        wav = f'{work}/voice{i:02d}_{key}.wav'; js = wav[:-4] + '.json'
        if not os.path.exists(js):
            if k is None: k = Kokoro(K + 'kokoro-v1.0.onnx', K + 'voices-v1.0.bin')
            parts, turns, t = [], [], 0.0
            for j, line in enumerate(say):
                spk, text = line.split(':', 1); spk = spk.strip(); text = text.strip()
                spoken = text
                for w_, r_ in pron.items(): spoken = spoken.replace(w_, r_)
                a, sr = k.create(spoken, voice=VOX[spk], speed=SPEED[spk], lang='en-us'); a = trim(np.asarray(a, dtype=np.float32))
                if j: g = np.zeros(int(gap(say[j - 1]) * SR), np.float32); parts.append(g); t += len(g) / SR
                turns.append({'spk': spk, 'text': text, 'start': round(t, 3), 'end': round(t + len(a) / SR, 3)})
                parts.append(a); t += len(a) / SR
            sf.write(wav, np.concatenate(parts), SR)
            json.dump({'wav': wav, 'dur': round(t, 3), 'turns': turns}, open(js, 'w'))
        m = json.load(open(js)); meta[i] = m
        print(f'§VOICE card={i} turns={len(m["turns"])} dur={m["dur"]:.2f}s')
    json.dump(meta, open(f'{work}/voice_index.json', 'w'))
    print(f'§VOICE_DONE cards={len(meta)} total={sum(m["dur"] for m in meta.values()):.1f}s')
main()
