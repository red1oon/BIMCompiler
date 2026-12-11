# ⚠ DO NOT REMOVE — Scope: prompts/FILM_HOW_DOES_AI_THINK.md §BUILD v1 (PLAYBOOK D 7; from film 6's film_asr.py, key phrases replaced). Whole-film ASR (faster-whisper small.en, word times) → each key phrase
# FOUND inside its card's slot (from train.log §TRAIN_SLOT), else MISSING / OUT_OF_SLOT. Usage: film_asr.py <film.mp4> <train.log>
import sys, re, subprocess, numpy as np
from faster_whisper import WhisperModel
KEY = [('without understanding', 'TERENCE TAO'), ('cannot see', 'BIM-OOTB'), ('instruments alone', 'THE BLIND FLIGHT'), ('seat of their pants', 'ARTIFICIAL HORIZON'),
       ('geometry hell', 'THE SUGGESTION'), ('apollo', 'GEOMETRY HELL'), ('six minutes|6 minutes', 'THE UNIT WAR'), ('nail', 'BUSTER KEATON'),
       ('holding the phone', 'FEEL A TURN'), ('must measure', 'THE TURN'), ('48,428|forty-eight thousand|forty eight thousand', 'ROSETTA'),
       ('no debugging', 'THE LOG THAT SAW'), ('dion', 'WHERE THE HELL'), ('ceiling', 'COHERENT IN BONSAI'), ('broke it', 'OUR ROAD'), ('two different roads', "DION'S ROAD"), ('browser tab', 'TWO SIDES'), ('without validation', 'TAO, AGAIN'),
       ('jump to the browser', 'THE PATTERN')]   # (phrase, card kicker)
TL = open(sys.argv[2]).read()
slots = {int(m.group(1)): (float(m.group(2)), float(m.group(3))) for m in re.finditer(r'§TRAIN_SLOT (\d+) play=([\d.]+)-([\d.]+)', TL)}
kick = {int(m.group(1)): m.group(2) for m in re.finditer(r'§TRAIN_SLOT (\d+) play=\S+ kicker="([^"]*)"', TL)}
card_of = lambda k: next(i for i, v in kick.items() if k in v)
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
a = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8'); words = []
for k, (s0, s1) in sorted(slots.items()):   # per slot: one long transcribe stops early (seen per card here)
    segs, _ = m.transcribe(a[int(s0 * 16000):int(s1 * 16000)], beam_size=5, word_timestamps=True, condition_on_previous_text=False)
    for sg in segs:
        for w in sg.words: words.append((s0 + w.start, w.word.strip().lower()))
    print(f'§FILM_ASR_SLOT {k} ' + ' '.join(w for t, w in words if s0 <= t <= s1))
for i in range(len(words) - 1, 0, -1):   # film 8: also '48' ',428' (a thousands split). whisper splits decimals ("1" ".4"): join a token that starts with "." to the one before
    if words[i][1][:1] in '.,' and words[i][1][1:2].isdigit(): words[i - 1] = (words[i - 1][0], words[i - 1][1] + words[i][1]); del words[i]
ok = 0
for ph, kk in KEY:
    card = card_of(kk)
    hits = [t for alt in ph.split('|') for i, (t, _) in enumerate(words) if ' '.join(w for _, w in words[i:i + len(alt.split())]).startswith(alt.lower())]   # '|' = the same words, digits or spelled
    s0, s1 = slots[card]; inside = [t for t in hits if s0 <= t <= s1]
    if inside: ok += 1; print(f'§FILM_ASR FOUND "{ph}" at {inside[0]:.1f}s card={card} slot={s0:.1f}-{s1:.1f}')
    else: print(f'§FILM_ASR {"OUT_OF_SLOT" if hits else "MISSING"} "{ph}" hits={[round(t, 1) for t in hits]} card={card} slot={s0:.1f}-{s1:.1f}')
print(f'§FILM_ASR_SUMMARY {ok}/{len(KEY)} key phrases inside their slots · words={len(words)}')
