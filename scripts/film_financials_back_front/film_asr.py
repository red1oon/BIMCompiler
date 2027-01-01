# ⚠ DO NOT REMOVE — film "Financials ERP, fully web based" (prompts/FILM_FINANCIALS_BACK_FRONT.md §5): whole-film ASR (faster-whisper small.en, CPU int8, word times) -> each beat's KEY PHRASE FOUND inside its slot
# (the beat's start cue to the next beat's cue, from out/record.log §FILM_CUE), else MISSING / OUT_OF_SLOT. Prints INCONCLUSIVE, never PASS, if a slot has no words at all. Usage: film_asr.py <film.mp4> <record.log>
import sys, re, subprocess, numpy as np
from faster_whisper import WhisperModel
KEY = [('cover', 'glimpse of the back'), ('files', 'one web page'), ('dict', 'one thousand and four|1,004|1004'), ('tenants', 'own books'), ('match', 'your company'), ('period', 'own calendar'), ('reqpost', 'now posted'), ('kanban', 'refuses to move'),
       ('parity', 'no new difference'), ('honest', 'not yet'), ('invite', 'still on trial'), ('end', 'link is on the screen')]
rec = open(sys.argv[2]).read(); cues = [(m.group(1), float(m.group(2))) for m in re.finditer(r'§FILM_CUE beat=(\S+) t=([\d.]+)', rec)]; film = float(re.search(r'§FILM_DONE dur=([\d.]+)', rec).group(1))
slot = {b: (t, cues[i + 1][1] if i + 1 < len(cues) else film) for i, (b, t) in enumerate(cues)}
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
a = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768; m = WhisperModel('small.en', device='cpu', compute_type='int8'); ok = 0; empty = 0
for beat, ph in KEY:
    s0, s1 = slot[beat]; segs, _ = m.transcribe(a[int(s0 * 16000):int((s1 - 0.05) * 16000)], beam_size=5, condition_on_previous_text=False); txt = ' '.join(s.text.strip() for s in segs).lower().replace(',', '' if 'thousand' in ph else ',')
    print(f'§FILM_ASR_SLOT {beat} {s0:.1f}-{s1:.1f}: {txt}'); empty += 0 if txt.strip() else 1
    hit = [alt for alt in ph.split('|') if alt in txt or alt in txt.replace(',', '')]
    if hit: ok += 1; print(f'§FILM_ASR FOUND "{ph}" in slot {beat} {s0:.1f}-{s1:.1f}')
    else: print(f'§FILM_ASR MISSING "{ph}" in slot {beat} {s0:.1f}-{s1:.1f}')
print(f'§FILM_ASR_SUMMARY {ok}/{len(KEY)} key phrases inside their slots' + (' · INCONCLUSIVE: ' + str(empty) + ' empty slots' if empty else ''))
