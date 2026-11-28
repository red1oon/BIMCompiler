# ⚠ DO NOT REMOVE — pronunciation PROBE for the acronym ERP in the film voice (owner 2026-11-29: "pronounce ERP clearly"). Same engine and voice as the films (Kokoro am_michael, speed 0.97, en-us), the closing line of both films as the probe.
# For each candidate spelling: duration of the sentence, and what a LOCAL faster-whisper (base.en, cached model, offline) hears. The bare "ERP" is the slurred baseline. READ THE LOG. usage: venv/python voice_erp_probe.py <outdir>
import sys, os, re, soundfile as sf, numpy as np
def bursts(x, t_end):   # voiced bursts in the audio before the word after the acronym: a slurred word is 1-2, three letters are 3 (envelope 10 ms RMS, 12% of peak, gaps < 30 ms merged)
    a = x[:int(t_end * 16000)]; w = 160; env = np.array([np.sqrt((a[i:i + w] ** 2).mean()) for i in range(0, len(a) - w, w)]); on = env > 0.12 * env.max(); runs = []; i = 0
    while i < len(on):
        if on[i]:
            j = i
            while j < len(on) and on[j]: j += 1
            runs.append((i, j)); i = j
        else: i += 1
    m = []
    for r in runs:
        if m and r[0] - m[-1][1] < 3: m[-1] = (m[-1][0], r[1])
        else: m.append(r)
    return len(m)
os.environ['HF_HUB_OFFLINE'] = '1'
from kokoro_onnx import Kokoro; from faster_whisper import WhisperModel
K = '/home/red1/.local/share/film_narration/kokoro/'; k = Kokoro(K + 'kokoro-v1.0.onnx', K + 'voices-v1.0.bin'); M = WhisperModel('base.en', device='cpu', compute_type='int8', local_files_only=True)
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
LINE = '%s is now a utility, no longer a luxury. It is granted free.'
CAND = [('bare', 'ERP'), ('syllable', 'urp'), ('E R P', 'E R P'), ('E. R. P.', 'E. R. P.'), ('E-R-P', 'E-R-P'), ('ee ar pee', 'ee ar pee'), ('E, R, P', 'E, R, P')]
base = None
for name, sp in CAND:
    t = LINE % sp; a, sr = k.create(t, voice='am_michael', speed=0.97, lang='en-us'); f = f'{out}/probe_{CAND.index((name, sp))}.wav'; sf.write(f, a, sr)
    a16 = __import__('subprocess').run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-ar', '16000', '-ac', '1', f + '.16k.wav'], check=True); x, _ = sf.read(f + '.16k.wav', dtype='float32')
    seg, _ = M.transcribe(x, language='en', word_timestamps=True, beam_size=5); ws = [(w.word.strip(), round(w.start, 2), round(w.end, 2)) for s in seg for w in s.words]
    isw = [w for w in ws if w[0].lower().strip('.,') == 'is'][0]; nb = bursts(x, isw[1])
    first = ' '.join(w[0] for w in ws[:5]); d = len(a) / sr; base = d if name == 'bare' else base
    print(f'§ERP_PROBE cand="{name}" voiced="{t}" dur={d:.2f}s delta_vs_bare={d - base:+.2f}s acr_audio={isw[1]:.2f}s bursts={nb} heard_first_words="{first}" first_word_span={ws[0][1]}-{ws[0][2] if ws else None}' + (f' acr_span={ws[2][2]-ws[0][1]:.2f}s' if len(ws) > 2 else ''), flush=True)
