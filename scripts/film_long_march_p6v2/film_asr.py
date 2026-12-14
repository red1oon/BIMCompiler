# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy" (copied from Part V; PLAYBOOK D 7: a whole-film ASR pass). Each beat's key phrase must be HEARD inside that beat's slot
# of the cut list (compose.log §CUT start + D), else MISSING / OUT_OF_SLOT. faster-whisper small.en on the CPU, per slot. Can say FAIL.
# usage: ~/.local/share/film_narration/venv/bin/python film_asr.py <film.mp4> <compose.log>
import sys, re, subprocess, numpy as np
from faster_whisper import WhisperModel
film, CL = sys.argv[1], open(sys.argv[2]).read()
KEY = {'0a': 'one plan', '1': 'objectives', '1b': 'new since part five|new since part 5', '2': 'run again', '3': 'inside a wall', '4': 'comes back the same', '5': 'reference checker',
       '6': 'cut at a height', '7': 'vector', '8': 'model again', '8b': 'all pass', '9': "only its line|only it's line", '10': "library's own page|libraries own page|library own page",
       '10b': 'shown live', '11': 'ninety-eight|98', '12': 'front moves', '13': 'the vault', '15': 'testers are welcome'}   # v2 beat ids (cues.py)
slots = {m.group(1): (float(m.group(2)), float(m.group(2)) + float(m.group(3))) for m in re.finditer(r'§CUT beat=(\S+) kind=\S+ start=([\d.]+) D=([\d.]+)', CL)}
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', film, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
a = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8'); ok = n = 0
for bid, ph in KEY.items():
    if bid not in slots: print(f'§FILM_ASR SKIP beat={bid} (not in the cut)'); continue
    n += 1; s0, s1 = slots[bid]
    segs, _ = m.transcribe(a[int(s0 * 16000):int(s1 * 16000)], beam_size=5, word_timestamps=True, condition_on_previous_text=False)
    ws = [(s0 + w.start, w.word.strip().lower().strip('.,?!:;-')) for sg in segs for w in sg.words]; txt = ' '.join(w for _, w in ws)
    hit = None
    for alt in ph.split('|'):
        L = len(alt.split())
        for i in range(len(ws)):
            if ' '.join(w for _, w in ws[i:i + L]) == alt: hit = ws[i][0]; break
        if hit is not None: break
    if hit is not None: ok += 1; print(f'§FILM_ASR FOUND beat={bid} "{ph}" at {hit:.2f}s slot={s0:.2f}-{s1:.2f} | heard: {txt}')
    else: print(f'§FILM_ASR MISSING beat={bid} "{ph}" slot={s0:.2f}-{s1:.2f} | heard: {txt}')
print(f'§FILM_ASR_VERDICT {"PASS" if ok == n and n else "FAIL"} {ok}/{n} key phrases inside their beats')
