# ⚠ DO NOT REMOVE — POSTSCRIPT voice-over check (prompts/FILM_GERMAN_HOUSE.md §PS v2 VO): each line transcribed from the MIXED film inside its own start..end
# (ps_vo.log §VO lines); OK when >= 80 % of its words are heard. usage: PY ps_vo_asr.py <film.mp4> <ps_vo.log>
import sys, re, subprocess, numpy as np
from faster_whisper import WhisperModel
f, lg = sys.argv[1], open(sys.argv[2]).read()
L = [(float(m.group(1)), float(m.group(2)), m.group(3)) for m in re.finditer(r'§VO line=\d+ \w start=([\d.]+) dur=([\d.]+) .*? \| (.*)', lg)]
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8'); ok = 0
NUM = {'4': 'four', '8': 'eight', '11': 'eleven', '77': 'seventy seven', '2': 'two'}
def norm(s):
    s = re.sub(r'\d+', lambda x: NUM.get(x.group(0), x.group(0)), s.lower()).replace('-', ' ').replace('catalog ', 'catalogue ')
    return re.sub(r'[^a-z0-9 ]', '', s)
for st, d, t in L:
    h = ' '.join(s.text for s in m.transcribe(a[int((st - 0.2) * 16000):int((st + d + 0.3) * 16000)], beam_size=5, condition_on_previous_text=False)[0]).strip()
    w = set(norm(t).split()); hw = set(norm(h).split()); share = len(w & hw) / max(1, len(w)); good = share >= 0.8; ok += good
    print(f'§VO_ASR {"OK  " if good else "MISS"} {st:.2f}s words_heard={share:.0%}\n  said : {t}\n  heard: {h}')
print(f'§VO_ASR_SUMMARY {ok}/{len(L)} lines heard in their own segment')
