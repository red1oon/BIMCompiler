# ⚠ DO NOT REMOVE — FILM 8 rc2 EVENTS (audio half): (a1) every cue of rec/keys.json (typed key k, return r, click c, press p, release u) has its sound onset in work/keys.wav within 25 ms of the cue (the recordings' own attack time); (a2) that track sits in the finished mp4's audio (voice + keys mixed) at a measured lag (cross-correlation of the film's audio with keys.wav):
# the sounds in the film are the track at that lag, so cue + lag is where each sound is heard. Prints §EVAUDIO lines and a JSON verdict line. Usage: python check_events_audio.py <keys.json> <keys.wav> <film.mp4>
import json, sys, subprocess, numpy as np
cues = json.load(open(sys.argv[1])); wavf = sys.argv[2]; mp4 = sys.argv[3]; SR = 48000; TOL = 25.0   # ms: the REAL recordings have their own attack (measured mean 8 ms typed, 10 ms return; worst 22.9 ms), so the sound is placed AT the cue (keys.py) and is heard within 25 ms (0.6 of a 24 fps frame) of it
def dec(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vn', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, dtype='<f4').astype(np.float64)
k = dec(wavf); a = dec(mp4)
# (a1) onsets in the key track: first sample after each cue whose |x| exceeds 5 % of the cue's own local peak (window 200 ms), minus the cue time
bad = 0; worst = 0.0; per = {}
for c in cues:
    i = int(round(c['t'] * SR)); w = np.abs(k[i:i + int(0.2 * SR)])
    if len(w) == 0 or w.max() < 1e-4: bad += 1; continue
    j = int(np.argmax(w > 0.05 * w.max())); ms = j / SR * 1000.0; worst = max(worst, ms); per.setdefault(c['k'], []).append(ms)
    if ms > TOL: bad += 1
print('§EVAUDIO a1 cues=%d onset_after_cue_ms: worst=%.2f %s tolerance=%.1f bad=%d' % (len(cues), worst, {kk: round(float(np.mean(v)), 2) for kk, v in per.items()}, TOL, bad))
# (a2) lag of the key track inside the mixed film audio: FFT cross-correlation of the film audio with the track (both high-passed by a first difference so the voice's low band does not swamp the transients)
n = min(len(k), len(a)); d1 = np.diff(k[:n]); d2 = np.diff(a[:n]); L = 1 << int(np.ceil(np.log2(2 * n)))
cc = np.fft.irfft(np.fft.rfft(d2, L) * np.conj(np.fft.rfft(d1, L)), L); lags = np.concatenate([cc[-4000:], cc[:4000]]); ax = np.concatenate([np.arange(-4000, 0), np.arange(0, 4000)])
pk = int(np.argmax(lags)); lag_ms = ax[pk] / SR * 1000.0; peak = float(lags[pk]); rest = np.abs(np.delete(lags, np.arange(max(0, pk - 50), min(len(lags), pk + 50)))); ratio = peak / (float(rest.max()) or 1.0)
print('§EVAUDIO a2 key_track_in_film_audio lag_ms=%.2f peak_over_next_ms_window=%.2f' % (lag_ms, ratio))
ok = bad == 0 and abs(lag_ms) <= 25.0 and ratio >= 2.0 and len(cues) > 0
print('§EVAUDIO_JSON ' + json.dumps({'cues': len(cues), 'worst_onset_ms': round(worst, 2), 'bad': bad, 'lag_ms': round(float(lag_ms), 2), 'ratio': round(ratio, 2), 'ok': bool(ok)}))
sys.exit(0 if ok else 1)
