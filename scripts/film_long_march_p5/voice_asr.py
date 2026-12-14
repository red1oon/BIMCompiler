# ⚠ DO NOT REMOVE — Scope: prompts/FILM_REVIT_LONG_MARCH.md PART V "Blitzkrieg" (copied from Part IV) (copied from scripts/film_german_house/). §VOICE_ASR: transcribe each voiced card's wav (faster-whisper small.en, CPU)
# and print it beside the written lines (+ voice_words.json: every heard word's time, for diagrams.py), so a mangled word is found by reading the log, not by listening. Usage: voice_asr.py <workdir>
import sys, json, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
work = sys.argv[1]; idx = json.load(open(f'{work}/voice_index.json'))
m = WhisperModel('small.en', device='cpu', compute_type='int8'); WORDS = {}
for k in sorted(idx, key=int):
    a, sr = sf.read(idx[k]['wav'], dtype='float32')   # this venv's av is too new for faster-whisper's decoder: read + resample to 16 kHz here
    a16 = np.interp(np.arange(0, len(a), sr / 16000), np.arange(len(a)), a).astype(np.float32)
    for j, t in enumerate(idx[k]['turns']):   # per turn: a whole-card transcribe can stop early (film 4, cards 6/7; here cards 7/8)
        seg = a16[int(t['start'] * 16000):int(t['end'] * 16000) + 1600]
        segs = list(m.transcribe(seg, beam_size=5, condition_on_previous_text=False, word_timestamps=True)[0])
        heard = ' '.join(s.text.strip() for s in segs)
        WORDS.setdefault(k, []).extend([round(t['start'] + w.start, 3), j, w.word.strip()] for s in segs for w in s.words)   # seconds from the card wav's start
        print(f'§VOICE_ASR_TURN card={k}.{j} {t["spk"]}\n  said : {t["text"]}\n  heard: {heard}')
json.dump(WORDS, open(f'{work}/voice_words.json', 'w'))   # diagrams.py places each event on the word the voice says it (§V2)
print(f'§VOICE_WORDS cards={len(WORDS)} words={sum(len(v) for v in WORDS.values())}')
