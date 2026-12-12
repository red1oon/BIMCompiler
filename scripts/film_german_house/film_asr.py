# ⚠ DO NOT REMOVE — film "A scanned house, measured" (prompts/FILM_GERMAN_HOUSE.md §BUILD SPEC v1; PLAYBOOK D 7 + house style K2 + §PRIV + §FILM_GUIDE). Can say FAIL / INCONCLUSIVE.
#  A  whole-film ASR per card slot: each key phrase FOUND inside its card's slot (train.log §TRAIN_SLOT), else MISSING / OUT_OF_SLOT.
#  K2 each typed card: no word heard between its first key and its return key; the voice's first turn starts after the return; the key track is audible (peak dBFS).
#  P  §PRIV: no word of the scan's real file name, and no title-block word, in the cue sheet, the terminal texts or the subtitles.
#  G  §FILM_GUIDE: the guide link answers HTTP 200.
# usage: film_asr.py <film.mp4> <train.log> <work dir>
import sys, re, subprocess, json, os, glob, urllib.request, numpy as np
from faster_whisper import WhisperModel
film, TL, W = sys.argv[1], open(sys.argv[2]).read(), sys.argv[3]
KEY = [('measure a 2d|measure a two d', 0), ('build its own model', 1), ('seven sheets|7 sheets', 2), ('second opinion', 3), ('stay yellow', 3), ('you decide', 4),
       ('door', 5), ('nothing blocking', 6), ('matched by size', 7), ('room by room', 8), ('each says why', 9), ('testers are welcome', 10)]
slots = {int(m.group(1)): (float(m.group(2)), float(m.group(3))) for m in re.finditer(r'§TRAIN_SLOT (\d+) play=([\d.]+)-([\d.]+)', TL)}
vat = {int(m.group(1)): float(m.group(2)) for m in re.finditer(r'§TRAIN_VOICE_AT card=(\d+) turn_start=([\d.]+)', TL)}
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', film, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
a = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8'); words = []
for k, (s0, s1) in sorted(slots.items()):
    segs, _ = m.transcribe(a[int(s0 * 16000):int(s1 * 16000)], beam_size=5, word_timestamps=True, condition_on_previous_text=False)
    ws = [(s0 + w.start, w.word.strip().lower().strip('.,?!:;')) for sg in segs for w in sg.words]; words += ws
    print(f'§FILM_ASR_SLOT {k} ' + ' '.join(w for _, w in ws))
ok = 0
for ph, card in KEY:
    s0, s1 = slots[card]; hits = [t for alt in ph.split('|') for i, (t, _) in enumerate(words) if ' '.join(w for _, w in words[i:i + len(alt.split())]).startswith(alt)]
    inside = [t for t in hits if s0 <= t <= s1]
    if inside: ok += 1; print(f'§FILM_ASR FOUND "{ph}" at {inside[0]:.1f}s card={card} slot={s0:.1f}-{s1:.1f}')
    else: print(f'§FILM_ASR {"OUT_OF_SLOT" if hits else "MISSING"} "{ph}" hits={[round(t, 1) for t in hits]} card={card}')
print(f'§FILM_ASR_SUMMARY {ok}/{len(KEY)} key phrases inside their slots · words={len(words)}')
# K2: the voice-only track, rebuilt from the voiced wavs at the times train.py put them (§TRAIN_VOICE_AT + each turn's own offset is inside the wav)
import soundfile as sf
VI = json.load(open(os.path.join(W, 'voice', 'voice_index.json'))); VOICE_ONLY = np.zeros_like(a)
for k, t0 in vat.items():
    v, sr = sf.read(VI[str(k)]['wav'], dtype='float32'); v = np.interp(np.arange(0, len(v), sr / 16000), np.arange(len(v)), v).astype(np.float32)
    st = VI[str(k)]['turns'][0]['start']; i0 = int((t0 - st) * 16000); VOICE_ONLY[i0:i0 + len(v)] += v[:max(0, len(VOICE_ONLY) - i0)]
bad = n = 0; peaks = []
for kj in sorted(glob.glob(os.path.join(W, 'comp', 'card*_keys.json'))):
    card = int(re.search(r'card(\d+)_keys', kj).group(1)); keys = json.load(open(kj)); s0 = slots[card][0]
    first = s0 + min(k['t'] for k in keys); ret = s0 + max(k['t'] for k in keys if k['k'] == 'r'); n += 1
    spoken = [(round(t, 2), w) for t, w in words if first <= t <= ret]
    vo = VOICE_ONLY[int(first * 16000):int(ret * 16000)]; vin = VOICE_ONLY[int(vat.get(card, ret) * 16000):int((vat.get(card, ret) + 2) * 16000)]
    rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9) if len(x) else -200; gap = rms(vin) - rms(vo); seg = a[int(first * 16000):int(ret * 16000)]; pk = 20 * np.log10(np.abs(seg).max() + 1e-9); peaks.append(pk)
    good = gap >= 30 and vat.get(card, 0) >= ret - 0.01; bad += 0 if good else 1   # judged on the VOICE-ONLY track (whisper word times drift at a turn's start)
    print(f'§K2 {"OK  " if good else "FAIL"} card={card} typing {first:.2f}-{ret:.2f}s voice-only track: {rms(vo):.1f} dB in typing vs {rms(vin):.1f} dB in voice (gap {gap:.1f}) voice_start={vat.get(card)} keys_peak={pk:.1f} dBFS | asr words in window (info) {spoken}')
aud = bool(peaks) and np.mean(peaks) > -25
print('§K2_VERDICT ' + ('INCONCLUSIVE no typed card' if not n else ('PASS' if not bad and aud else 'FAIL')) + f' typed_cards={n} bad={bad} keys_audible={aud}')
# P
real = [os.path.basename(p) for p in glob.glob(os.path.expanduser('~/Projects/DeutchesHaus/source/*.pdf'))]
toks = sorted({t.lower() for r in real for t in re.split(r'[^A-Za-z]+', r) if len(t) >= 4 and t.lower() != 'pdf'})
texts = [os.path.join(W, 'cues.json'), os.path.join(W, 'voice', 'train_subs.ass')] + glob.glob(os.path.join(W, 'term', '*')) + [os.path.join(W, 'run', 'scan2dxf.log')]
hits = [(os.path.basename(f), t) for f in texts if os.path.exists(f) for t in toks if t in open(f, encoding='utf8', errors='replace').read().lower()]
print(f'§PRIV tokens_checked={len(toks)} files={len(texts)} hits={hits} verdict=' + ('INCONCLUSIVE no token' if not toks else ('PASS' if not hits else 'FAIL')))
# G
url = json.load(open(os.path.join(W, 'cues.json')))['guide']
try: code = urllib.request.urlopen(url, timeout=20).status
except Exception as e: code = str(e)[:60]
print(f'§FILM_GUIDE url={url} http={code}')
