# ⚠ DO NOT REMOVE — build check (b) of the ERP pronunciation rule (owner 2026-11-29: "pronounce ERP clearly"). Local faster-whisper (base.en, cached model, offline, CPU; nothing from the network, no paid or cloud service) transcribes every FITTED row wav that says ERP, with word timestamps.
# HONEST LIMITS (measured in voice_erp_probe.py and in the first build of this check): (1) whisper writes "ERP" for the slurred word AND for the spelled letters, so its TRANSCRIPT cannot tell them apart; (2) its word timestamps are too loose to count the letters of ONE occurrence reliably
# (a sentence-final ERP and an unfitted clip gave tokens that were not found or a 0.60 s span of 3 bursts for the OLD form). Both are therefore printed as SUPPORTING evidence only (heard= span= bursts=). The measure that DECIDES is the DURATION DELTA of the same engine, voice and speed (unfitted),
# per row: the row with the acronym spelled (new) is longer than the same row with the bare "ERP" (old) by >= DMIN s per occurrence (letters take clearly longer; measured +0.41 s on the closing line), and the same row with ERP replaced by ONE syllable ("urp") is NOT longer than the old by that much
# (CONTROL: the check can fail). Whole rows, never the lone word (a lone word is padded by some engines). Also keeps both wavs of every row in <outdir>/work/erp_old_<row>.wav / erp_new_<row>.wav. no ERP row = INCONCLUSIVE.   usage: python voice_erp_asr.py <outdir>
import sys, os, re, json, soundfile as sf, numpy as np, subprocess
os.environ['HF_HUB_OFFLINE'] = '1'
OD = os.path.abspath(sys.argv[1]); W = OD + '/work'; DMIN = 0.30
from faster_whisper import WhisperModel
M = WhisperModel('base.en', device='cpu', compute_type='int8', local_files_only=True)
CAP = {l.split('\t')[0]: l.rstrip('\n').split('\t')[1] for l in open(W + '/narration_en_cap.tsv')}; VOICE = {l.split('\t')[0]: l.rstrip('\n').split('\t')[5] for l in open(W + '/narration_en.tsv')}
rows = [i for i, t in CAP.items() if re.search(r'(?<![A-Za-z])ERP(?![A-Za-z])', t)]
def to16(wav):
    p = wav + '.16k.tmp.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-ar', '16000', '-ac', '1', p], check=True); x, _ = sf.read(p, dtype='float32'); os.remove(p); return x
def words(x):
    seg, _ = M.transcribe(x, language='en', word_timestamps=True, beam_size=5); return [(w.word.strip(), w.start, w.end) for s in seg for w in s.words]
def bursts(x, t0, t1):
    a = x[int(max(0, t0) * 16000):int(t1 * 16000)]; w = 160
    if len(a) < 2 * w: return 0
    env = np.array([np.sqrt((a[i:i + w] ** 2).mean()) for i in range(0, len(a) - w, w)]); on = env > 0.12 * env.max(); runs = []; i = 0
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
def measure(x):   # the ERP-looking token(s): (span s, bursts, heard); whisper writes the letters either as one token ("ERP") or as three ("E.", "R.", "P.")
    ws = words(x); heard = ' '.join(w[0] for w in ws[:9]); out = []; i = 0
    while i < len(ws):
        w = ws[i]
        if re.match(r'^e\W*r\W*p\W*$', w[0].lower()): out.append((w[2] - w[1], bursts(x, w[1], w[2]), heard)); i += 1; continue
        if i + 2 < len(ws) and [re.sub(r'\W', '', ws[i + k][0].lower()) for k in range(3)] == ['e', 'r', 'p']: out.append((ws[i + 2][2] - ws[i][1], bursts(x, ws[i][1], ws[i + 2][2]), heard)); i += 3; continue
        i += 1
    return out
def good(m): return len(m) > 0 and all(s >= SPAN_MIN and b >= B_MIN for s, b, _ in m)
if not rows: print('§VOICE_ERP_ASR INCONCLUSIVE no row says ERP'); print('§VOICE_ERP_ASR_VERDICT INCONCLUSIVE rows=0'); sys.exit(2)
from kokoro_onnx import Kokoro; K = '/home/red1/.local/share/film_narration/kokoro/'; k = Kokoro(K + 'kokoro-v1.0.onnx', K + 'voices-v1.0.bin')
fails = 0
for i in rows:
    wav = f'{W}/fit/en_{i}.wav'
    if not os.path.exists(wav): print(f'§VOICE_ERP_ASR row={i} FAIL no fitted clip {wav}'); fails += 1; continue
    m = measure(to16(wav)); print(f'§VOICE_ERP_ASR row={i} heard="{m[0][2] if m else "(whisper did not write an ERP token: " + " ".join(w[0] for w in words(to16(wav))[:9]) + ")"}" fitted_clip={sf.info(wav).duration:.2f}s ' + ' '.join(f'span={float(s):.2f}s bursts={b}' for s, b, _ in m) + ' (supporting only)', flush=True)
turns = lambda t: ' '.join(x.strip()[2:].strip() for x in t.split(' | ') if x.strip().startswith('M:'))
def synth(t, path):
    a, sr = k.create(t, voice='am_michael', speed=0.97, lang='en-us'); sf.write(path, a, sr); return len(a) / sr
ctl_bad = 0; row_bad = 0
for i0 in rows:
    old_t = turns(CAP[i0]); n = len(re.findall(r'(?<![A-Za-z])ERP(?![A-Za-z])', old_t)); new_t = turns(VOICE[i0]); urp_t = re.sub(r'(?<![A-Za-z])ERP(?![A-Za-z])', 'urp', old_t)
    if n == 0: print(f'§VOICE_ERP_OLDNEW row={i0} ERP is in a speaker turn other than M: not measured here'); continue
    od = synth(old_t, f'{W}/erp_old_{i0}.wav'); nd = synth(new_t, f'{W}/erp_new_{i0}.wav'); ud = synth(urp_t, f'{W}/erp_urp_{i0}.wav'); dn = (nd - od) / n; du = (ud - od) / n
    ok = dn >= DMIN; cok = du < DMIN; row_bad += 0 if ok else 1; ctl_bad += 0 if cok else 1
    print(f'§VOICE_ERP_OLDNEW row={i0} occurrences={n} old_dur={od:.2f}s new_dur={nd:.2f}s delta_per_occurrence={dn:+.2f}s (need >= +{DMIN}) one_syllable_control_delta={du:+.2f}s (must stay < +{DMIN}) ok={ok} control_ok={cok} (files work/erp_old_{i0}.wav, work/erp_new_{i0}.wav; old text "{old_t[:50]}")', flush=True)
fails += row_bad + ctl_bad
print(f'§VOICE_ERP_ASR_CONTROL the one-syllable replacement is not accepted as spelled on any row: {ctl_bad == 0}; the spelled form is longer by >= +{DMIN} s per occurrence on every row: {row_bad == 0}')
print(f'§VOICE_ERP_ASR_VERDICT {"PASS" if not fails else "FAIL"} rows={len(rows)} failed={fails} (decided by the duration delta; whisper writes "ERP" for both forms, so its transcript is supporting only)'); sys.exit(1 if fails else 0)
