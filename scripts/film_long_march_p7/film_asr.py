#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VII "Inside Man" v1 (copied from Part VI v2; PLAYBOOK D 7: a whole-film ASR pass). Each voiced beat's key phrase must be HEARD inside that beat's slot of the cut
# list (compose.log §CUT start + D), else MISSING / OUT_OF_SLOT. faster-whisper small.en on the CPU, per slot. Can say FAIL.
# usage: ~/.local/share/film_narration/venv/bin/python film_asr.py <film.mp4> <compose.log>
import sys, re, subprocess, numpy as np
from faster_whisper import WhisperModel
film, CL = sys.argv[1], open(sys.argv[2]).read()
KEY = {'1': 'only one key', '2': 'family rules', '3': 'eight files of eight|8 files of 8', '4': 'four gigabyte wall|4 gigabyte wall', '5': 'local instrument', '6': 'rail and panel', '7': 'check bytes', '8': 'ordinary pages',
       '9': 'catches it', '10': 'our first exit', '11': 'checked twice', '12': 'front door', '13': 'not claimed'}
slots = {m.group(1): (float(m.group(2)), float(m.group(2)) + float(m.group(3))) for m in re.finditer(r'§CUT beat=(\S+) kind=\S+ start=([\d.]+) D=([\d.]+)', CL)}
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', film, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
a = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8'); ok = n = 0
for bid, ph in KEY.items():
    if bid not in slots: print(f'§FILM_ASR SKIP beat={bid} (not in the cut)'); continue
    n += 1; s0, s1 = slots[bid]
    segs, _ = m.transcribe(a[int(s0 * 16000):int(s1 * 16000)], beam_size=5, word_timestamps=True, condition_on_previous_text=False)
    ws = [(s0 + w.start, w.word.strip().lower().strip('.,?!:;-')) for sg in segs for w in sg.words]; txt = ' '.join(w for _, w in ws); hit = None
    for alt in ph.split('|'):
        L = len(alt.split())
        for i in range(len(ws)):
            if ' '.join(w for _, w in ws[i:i + L]) == alt: hit = ws[i][0]; break
        if hit is not None: break
    if hit is not None: ok += 1; print(f'§FILM_ASR FOUND beat={bid} "{ph}" at {hit:.2f}s slot={s0:.2f}-{s1:.2f} | heard: {txt}')
    else: print(f'§FILM_ASR MISSING beat={bid} "{ph}" slot={s0:.2f}-{s1:.2f} | heard: {txt}')
print(f'§FILM_ASR_VERDICT {"PASS" if ok == n and n else "FAIL"} {ok}/{n} key phrases inside their beats')
