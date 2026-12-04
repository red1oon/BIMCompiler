# ⚠ DO NOT REMOVE — SCOPE: Film 7 (FILM 7 RULE, check S word-timed half): the WORD timestamps of the FITTED voice, per beat, by faster-whisper small.en on the CPU, fed raw 16 kHz samples (its own decoder mis-reads the fit's WAVs, FILM_NARRATION Malay note).
# usage (cwd = the fit dir that holds en_plan.tsv and en_<beat>.wav): python align.py <out words.json>. Writes {beat: {start: abs s of the clip, words: [[word, abs_start, abs_end], ...]}}. READ the §ALIGN lines.
import sys, json, subprocess, os
import numpy as np
from faster_whisper import WhisperModel
out = sys.argv[1]; rows = [l.split('\t') for l in open('en_plan.tsv').read().split('\n') if l]
m = WhisperModel('small.en', device='cpu', compute_type='int8'); res = {}
for bid, a, f in rows:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f.strip(), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, dtype='<f4'); segs, _ = m.transcribe(x, language='en', word_timestamps=True, beam_size=5, vad_filter=False)
    words = [[w.word.strip(), round(float(a) + w.start, 3), round(float(a) + w.end, 3)] for s in segs for w in s.words]
    res[bid] = {'start': float(a), 'words': words}; print('§ALIGN beat=%s clip_start=%.2f words=%d first=%s last=%s' % (bid, float(a), len(words), words[0][1] if words else None, words[-1][2] if words else None), flush=True)
json.dump(res, open(out, 'w'), indent=0); print('§ALIGN_DONE beats=%d -> %s' % (len(res), out))
