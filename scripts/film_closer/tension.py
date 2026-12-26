#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — THE CLOSER's sound (owner 2026-12-26: "a good background sound effect building tension during the last beats"). Made here by arithmetic: no sample, no licence, except the
# mouse click (CC0 recording). The times are closer.py's own. ISSUE it answers: does the level really climb to the collapse, drop to a hush, and does the hit land on the click? Read the §TENSION lines.
# usage: python3 tension.py <silent closer.mp4> <out.mp4> [seconds the card stays, default 3]
import sys, os, subprocess, wave, tempfile
import numpy as np
V, OUT = sys.argv[1:3]; LAST = float(sys.argv[3]) if len(sys.argv) > 3 else 3.0; SR = 48000
if os.path.exists(OUT): sys.exit('§TENSION_FAIL the output exists: ' + OUT)
t2 = 4.5; t3 = t2 + 2.0; t4 = t3 + 1.0; t5 = t4 + 1.4; press = t5 - .3; TOT = t5 + 1 + LAST
n = int(TOT * SR); t = np.arange(n) / SR; rng = np.random.default_rng(7); mix = np.zeros((n, 2))
ramp = lambda a, b: np.clip((t - a) / (b - a), 0, 1)
def add(x, at, g, pan=0.0):
    i = int(at * SR); x = x[:max(0, n - i)]; mix[i:i + len(x), 0] += x * g * (1 - max(0, pan)); mix[i:i + len(x), 1] += x * g * (1 + min(0, pan))
def smooth(x, k): return np.convolve(x, np.ones(k) / k, 'same')
def thump(f0=120, f1=46, d=.6): u = np.arange(int(d * SR)) / SR; f = f1 + (f0 - f1) * np.exp(-u * 22); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * 6)
gate = 1 - ramp(t3 - .12, t3 + .05)                                                  # everything stops as the tiles vanish
drone = sum(np.sin(2 * np.pi * f * t + p) for f, p in ((41.2, 0), (55, 0), (55.4, 1), (82.4, 2))) / 4 * (.09 + .34 * ramp(0, t3) ** 1.5) * gate
mix += np.stack([drone, np.roll(drone, 240)], 1)
high = sum(np.sin(2 * np.pi * f * t) for f in (440, 466.2, 698.5)) / 3 * (1 + .5 * np.sin(2 * np.pi * 6 * t)) * .05 * ramp(0, t3) ** 2 * gate; mix += high[:, None]
k = 0.0; beats = 0                                                                     # the pulse: half a second apart, then faster and faster into the collapse
while k < t3 - .15:
    g = .34 + .62 * (k / t3); add(thump(), k, g); beats += 1; k += max(.11, .55 - .45 * k / t3)
r = ramp(0, t3); ph = 2 * np.pi * np.cumsum(110 * 2 ** (3 * r)) / SR; rise = (np.sin(ph) + .5 * np.sin(1.007 * ph)) * .08 * r ** 2 * gate; mix += rise[:, None]
ns = rng.normal(0, 1, n); air = (ns - smooth(ns, 40)) * .07 * r ** 3 * gate; mix += np.stack([air, np.roll(air, 4000)], 1)
u = np.arange(int(3.2 * SR)) / SR; boom = np.sin(2 * np.pi * np.cumsum(34 + 70 * np.exp(-u * 6)) / SR) * np.exp(-u * 1.1) + .18 * smooth(rng.normal(0, 1, len(u)), 60) * 6 * np.exp(-u * 5); add(boom, press, 1.25)
c = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.expanduser('~/.local/share/film_narration/mouse_cc0/mouseclick.wav'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, '<f4'); add(c / np.abs(c).max(), press - .03, .5)
tail = sum(np.sin(2 * np.pi * f * t) for f in (110, 164.8, 220)) / 3 * .10 * ramp(press + .2, press + 1.4) * (1 - ramp(TOT - 1.6, TOT)); mix += tail[:, None]
mix = np.tanh(mix * 1.6); mix *= .84 / np.abs(mix).max()   # the drive adds overtones, so a small speaker still hints at the low notes
w = tempfile.mktemp('.wav'); f = wave.open(w, 'wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((mix * 32767).astype('<i2').tobytes()); f.close()
rc = subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-i', w, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', OUT]).returncode; os.remove(w)
db = lambda a, b: 20 * np.log10(np.sqrt((mix[int(a * SR):int(b * SR)] ** 2).mean()) + 1e-9)
L = [db(0, 1.6), db(1.6, 3.2), db(3.2, 4.8), db(4.8, t3 - .15)]; hush = db(t3 + .3, press - .1); hit = db(press, press + .4)
print('§TENSION levels_db=%s climbs=%s hush_db=%.1f hit_db=%.1f pulses=%d peak=%.2f' % (['%.1f' % x for x in L], L == sorted(L), hush, hit, beats, np.abs(mix).max()))
S = np.abs(np.fft.rfft(mix.mean(1))) ** 2; fq = np.fft.rfftfreq(n, 1 / SR); print('§TENSION_BASS under_120hz_share=%.3f under_250hz_share=%.3f' % (S[fq < 120].sum() / S.sum(), S[fq < 250].sum() / S.sum()))
print('§TENSION_VERDICT %s mux_exit=%d' % ('PASS' if L == sorted(L) and hush < L[0] - 6 and hit > L[1] and rc == 0 else 'FAIL', rc))
