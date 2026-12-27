# ⚠ DO NOT REMOVE — film "Working with the network off" (copied from scripts/film_author_on_the_fly), check K2 (house style 2: no voice over the typing, the key track audible), adapted from
# scripts/film_cli_in_action/k2.py to a film whose keys are typed into the app's own fields. Can say FAIL / INCONCLUSIVE.
# Typed runs = the film's key cues grouped by gaps < 1.0 s (compose_plan.json, the take's own key times). For each run: (a) no voice line is placed over
# [first key, last key + 0.1 s] (compose.py §VOICE_AT); (b) on the VOICE-ONLY track the run's window is >= 30 dB under the voice's own level; (c) on the
# finished film the run's window peaks above -25 dBFS (the keys are heard).
# usage: python3 k2.py <work dir> <voice_only.mp4> <film.mp4>   READ THE LOG.
import json, subprocess, sys, os
import numpy as np
W, voice, mixed = sys.argv[1:4]; SR = 16000
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, dtype='<i2').astype(np.float64) / 32768
P = json.load(open(os.path.join(W, 'compose_plan.json'))); K = sorted(P['keys'], key=lambda k: k['t'])
VD = []; idx = json.load(open(os.path.join(W, 'voice', 'voice_index.json')))
for pv in P['voice']:   # v2.1: (a0, wav, beat, wav_from, wav_to): a beat's voice may be placed in pieces (compose.py cue 'turn_at'); each piece is its own span
    a0, wav, bid = pv[:3]; d = (pv[4] - pv[3]) if len(pv) >= 5 else next(v['dur'] for v in idx.values() if v['wav'] == wav); VD.append((bid, a0, a0 + d))
runs = []
for k in K:
    if runs and k['t'] - runs[-1][-1]['t'] < 1.0: runs[-1].append(k)
    else: runs.append([k])
v, mx = pcm(voice), pcm(mixed); rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
vlev = np.mean([rms(v[int(a * SR):int(b * SR)]) for _, a, b in VD])
bad = 0; peaks = []
for r in runs:
    a, b = r[0]['t'], r[-1]['t'] + 0.1; over = sorted({bid for bid, s, e in VD if s < b and e > a}) or []
    tdb = rms(v[int(a * SR):int(b * SR)]); gap = vlev - tdb; pk = 20 * np.log10(np.abs(mx[int(a * SR):int((b + 0.25) * SR)]).max() + 1e-9); peaks.append(pk)
    ok = not over and gap >= 30 and pk > -25; bad += 0 if ok else 1
    print('§K2 %s run %.2f-%.2f keys=%d returns=%d | voice over it: %s | voice-only track there %.1f dB vs voice %.1f dB (gap %.1f) | film peak %.1f dBFS'
          % ('OK  ' if ok else 'FAIL', a, b, len(r), sum(1 for x in r if x['k'] == 'r'), over or 'none', tdb, vlev, gap, pk))
n = len(runs)
print('§K2_VERDICT ' + ('INCONCLUSIVE no typed run' if not n else ('PASS' if not bad else 'FAIL')) + ' runs=%d bad=%d mean_key_peak=%.1f dBFS' % (n, bad, np.mean(peaks) if peaks else -99))
sys.exit(2 if not n else (0 if not bad else 1))
