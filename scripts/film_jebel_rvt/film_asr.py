#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data First BIM Concept" (copied from Part VIII; PLAYBOOK D 7: a whole-film ASR pass). Each voiced beat's key phrase must be HEARD inside that beat's slot of the
# cut list (compose.log §CUT start + D), else MISSING. faster-whisper small.en on the CPU, per slot. Can say FAIL.
# usage: ~/.local/share/film_narration/venv/bin/python film_asr.py <film.mp4> <compose.log>
import sys, re, subprocess, numpy as np
from faster_whisper import WhisperModel
film, CL = sys.argv[1], open(sys.argv[2]).read()
KEY = {'cover': 'edited revit files', 'ch1': 'chapter one', '1_instrument': 'local instrument', '2_blank': 'blank viewer', '3_arch': 'progress bar', '4_struct': 'the viewer asks', '5_plumb': 'one canvas', '6_yellow': 'third party reader',
       '7_data': 'named rooms', '8_savedb': 'save the merged scene', '9_reopen': 'reopen that database', 'ch2': 'chapter two', '12_open2': 'second project', '13_props': 'properties panel', '14_find_before': 'before the walk',
       '15_walk': 'rooms that have none', '16_find_after': 'find again', '17_saveback': 'save back', '18_reopen2': 'fresh page', '10_card1': 'open work', '11_card2': 'licensed user'}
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
