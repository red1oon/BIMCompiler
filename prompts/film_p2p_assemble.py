# ⚠ DO NOT REMOVE — Scope: ERP_DEPTH_FILM.md §FILM-P2P. Puts the two screencasts of scripts/film_erp_p2pcycle.js side by side (legacy left, twin right), lays the cards over the held beats,
#   adds the cover card, the real key sounds at the typed instants, and the narration. READ the §P2PASM lines (frames, loudness, silences, K2 = no voice over typing).
# usage: python3 film_p2p_assemble.py <take_dir> <dialogue.tsv> <out.mp4>
import sys, os, re, json, subprocess, wave, array, random
from PIL import Image, ImageDraw, ImageFont
take, tsv, out = [os.path.abspath(a) for a in sys.argv[1:4]]
H = os.path.dirname(os.path.abspath(__file__)); PY = os.path.expanduser('~/.local/share/film_narration/venv/bin/python')
KEYDIR = os.path.expanduser('~/.local/share/film_narration/keys_eklee')
W = os.path.join(take, 'asm'); os.makedirs(W, exist_ok=True)
COVER = 4.0
def run(*c, **k): return subprocess.run(list(c), capture_output=True, text=True, check=True, **k)
def dur(f): return float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f).stdout)
def nframes(f): return int(run('ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', f).stdout.split()[0])
def font(bold, sz): return ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoSans-%s.ttf' % ('Bold' if bold else 'Regular'), sz)
def centred(d, x, w, y, text, f, fill): d.text((x + (w - d.textlength(text, font=f)) / 2, y), text, font=f, fill=fill)
bar = Image.new('RGB', (1920, 80), (0, 0, 0)); d = ImageDraw.Draw(bar)
centred(d, 0, 960, 20, 'Legacy iDempiere · web UI', font(True, 32), (79, 195, 247)); centred(d, 960, 960, 20, 'SQLite twin · in the browser', font(True, 32), (123, 216, 143))
d.rectangle([958, 0, 961, 80], fill=(70, 70, 70)); bar.save(f'{W}/bar.png')
cov = Image.new('RGB', (1920, 1080), (0, 0, 0)); d = ImageDraw.Draw(cov)
centred(d, 0, 1920, 300, 'SQLITE ERP  ·  PARITY WITH iDEMPIERE', font(True, 34), (255, 107, 120))
centred(d, 0, 1920, 390, 'Purchase to Payment', font(True, 118), (255, 255, 255))
centred(d, 0, 1920, 570, 'Purchase Order · Material Receipt · Vendor Invoice · Payment', font(False, 40), (170, 178, 186))
centred(d, 0, 1920, 640, 'keyed into both systems at once, books compared', font(False, 40), (170, 178, 186))
cov.save(f'{W}/cover.png')
log = open(f'{take}/erp_film.log').read()
B = {m.group(1): float(m.group(2)) for m in re.finditer(r'§ERP_FILM_BEAT id=(\S+) t=([\d.]+)', log)}
V = dur(f'{take}/legacy.mp4')
# ── cut the server waits: keep every held beat whole and a window round every action on either side; both screens and the keys are cut with ONE list, so they stay in step
FPS = 24
keep = []
for a in json.load(open(f'{take}/acts.json')): keep.append((a - 0.12, a + 0.4))
for k in json.load(open(f'{take}/keys.json')): keep.append((k - 0.1, k + 0.3))
for i, t in B.items():
    if not i.startswith('q_') and i != 'end': keep.append((t - 0.3, B.get('q_' + i, t + 3) + 0.2))
merged = []
for a, b in sorted((max(0, a), min(V, b)) for a, b in keep if b > 0 and a < V):
    if merged and a <= merged[-1][1] + 0.15: merged[-1][1] = max(merged[-1][1], b)
    else: merged.append([a, b])
merged = [(round(a * FPS), round(b * FPS)) for a, b in merged if b - a > 0.05]
def warp(t):
    out_f = 0
    for a, b in merged:
        if t * FPS < a: return out_f / FPS
        if t * FPS <= b: return (out_f + t * FPS - a) / FPS
        out_f += b - a
    return out_f / FPS
KEPT = sum(b - a for a, b in merged) / FPS
print(f'§P2PASM waits_cut recorded={V:.1f}s kept={KEPT:.1f}s segments={len(merged)}')
sel = '+'.join(f'between(n,{a},{b - 1})' for a, b in merged)
for side in ('legacy', 'twin'):
    run('ffmpeg', '-v', 'error', '-y', '-i', f'{take}/{side}.mp4', '-vf', f"select='{sel}',setpts=N/{FPS}/TB", '-r', str(FPS), '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', f'{W}/{side}.mp4')
B = {i: warp(t) for i, t in B.items()}
V = dur(f'{W}/legacy.mp4'); TOT = round(V + COVER, 3)
cards = [('card_books', 'p6'), ('card_verdict', 'p7'), ('card_cost', 'p8'), ('card_method', 'p9')]
inputs = ['-f', 'lavfi', '-t', f'{V}', '-i', 'color=c=black:s=1920x1080:r=24', '-i', f'{W}/legacy.mp4', '-i', f'{W}/twin.mp4', '-i', f'{W}/bar.png']
for n, _ in cards: inputs += ['-i', f'{take}/{n}.png']
inputs += ['-loop', '1', '-t', f'{COVER}', '-framerate', '24', '-i', f'{W}/cover.png']
f = '[0:v][1:v]overlay=0:80:eof_action=repeat[a];[a][2:v]overlay=960:80:eof_action=repeat[b];[b][3:v]overlay=0:0[c0];[c0]drawbox=x=958:y=80:w=3:h=800:color=0x464646:t=fill[c1]'
last = 'c1'
for i, (n, bid) in enumerate(cards):
    t0 = B[bid]; t1 = B.get(cards[i + 1][1], V + 1) if i + 1 < len(cards) else V + 1     # a card stays until the next one, so the panels never flash between them
    f += f';[{last}][{4 + i}:v]overlay=0:0:enable=\'gte(t,{t0})*lt(t,{t1})\'[c{i + 2}]'; last = f'c{i + 2}'
f += f';[{4 + len(cards)}:v]fps=24,format=yuv420p,setsar=1[cv];[{last}]format=yuv420p,setsar=1[main];[cv][main]concat=n=2:v=1:a=0[v]'
silent = f'{W}/silent.mp4'
run('ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', f, '-map', '[v]', '-t', f'{TOT}', '-r', '24', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', silent)
print(f'§P2PASM silent dur={dur(silent):.2f} want={TOT} frames={nframes(silent)}')
# key sounds: one real recorded press per typed character, at the instant it was typed
SR = 48000; samples = []
for fn in sorted(os.listdir(KEYDIR)):
    if fn.endswith('.flac'):
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{KEYDIR}/{fn}', '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
        a = array.array('h'); a.frombytes(raw); samples.append(a)
keys = [warp(k) + COVER for k in json.load(open(f'{take}/keys.json')) if k >= 0]
mix = array.array('i', [0]) * int(TOT * SR + SR); rnd = random.Random(7)
for k in keys:
    s = samples[rnd.randrange(len(samples))]; at = int(k * SR)
    for i, v in enumerate(s[: int(0.25 * SR)]): mix[at + i] += v
track = array.array('h', (max(-32767, min(32767, int(v * 0.55))) for v in mix[: int(TOT * SR)]))
with wave.open(f'{W}/keys.wav', 'wb') as wf: wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes(track.tobytes())
print(f'§P2PASM keys n={len(keys)} samples={len(samples)} peak={max(abs(v) for v in track)}')
# lines spoken while a step is keyed in: rows f<step><a|b> are placed, in order, in the stretches where nothing is being typed
m = run(PY, f'{H}/film_narration_poly.py', tsv, 'measure', f'{W}/measure', '900')
spoken = {i: float(d) for i, d in re.findall(r'§POLY_DUR id=(\S+) dur=([\d.]+)', m.stdout)}
step_window = {'1': 'q_p1', '2': 'q_p2', '3': 'q_p3', '4': 'q_p4'}
ids = list(B); marks = {i: t + COVER for i, t in B.items()}; placed = 0; wanted = 0; cursor = 0.0
for rid in sorted(i for i in spoken if i.startswith('f')):
    wanted += 1; a = marks[step_window[rid[1]]]; b = marks[ids[ids.index(step_window[rid[1]]) + 1]]; d = spoken[rid] + 0.8; s = max(a + (b - a) * {'a': 0.02, 'b': 0.34, 'c': 0.64, 'd': 0.82}[rid[2]], cursor)
    while s + d <= b:
        hit = [k for k in keys if s - 0.1 < k < s + d]
        if not hit: break
        s = max(hit) + 0.15
    if s + d <= b: marks[rid] = s; marks['q_' + rid] = s + d; cursor = s + d + 0.1; placed += 1
    else:   # no key-free room after the target: search from the window's start
        s = max(a, cursor)
        while s + d <= b:
            hit = [k for k in keys if s - 0.1 < k < s + d]
            if not hit: break
            s = max(hit) + 0.15
        if s + d <= b: marks[rid] = s; marks['q_' + rid] = s + d; cursor = s + d + 0.1; placed += 1
        else: print(f'§P2PASM fill_no_room id={rid} need={d:.1f} window={b - a:.1f}')
print(f'§P2PASM fill placed={placed} of {wanted}')
rows_in = {l.split('\t')[0] for l in open(tsv) if l.strip()}
use = f'{W}/dialogue.tsv'; open(use, 'w').write(''.join(l for l in open(tsv) if l.strip() and (not l.startswith('f') or l.split('\t')[0] in marks)))
beats = ''.join(f'§ERP_FILM_BEAT id={i} t={t:.2f}\n' for i, t in sorted(marks.items(), key=lambda x: x[1]))
open(f'{W}/beats.log', 'w').write(beats)
r = run(PY, f'{H}/film_narration_poly.py', use, f'{W}/beats.log', f'{W}/fit', str(TOT), env=dict(os.environ, POLY_CREDIT=' ')); open(f'{W}/fit.log', 'w').write(r.stdout + r.stderr)
print('§P2PASM fit', ' '.join(re.findall(r'§POLY_TONE [^\n]*', r.stdout)), 'detail=%d of %d' % (len(re.findall(r'pick=DETAIL', r.stdout)), len(re.findall(r'§POLY_FIT', r.stdout))))
if os.path.exists(out): sys.exit('§P2PASM refuse: exists ' + out)
env = dict(os.environ, FILM_SEC=str(TOT), SFX_WAV=f'{W}/keys.wav', SFX_VOL=os.environ.get('SFX_VOL', '0.8'))
r = run('python3', f'{H}/film_narration_mux.py', 'poly', silent, out, cwd=f'{W}/fit', env=env); print(r.stdout.strip())
# witnesses of the film itself
print(f'§P2PASM out frames={nframes(out)} master={nframes(silent)} dur={dur(out):.2f}')
e = subprocess.run(['ffmpeg', '-hide_banner', '-i', out, '-af', 'ebur128,silencedetect=n=-40dB:d=2', '-f', 'null', '-'], capture_output=True, text=True).stderr
print('§P2PASM loudness', (re.findall(r'I:\s+(-[\d.]+) LUFS', e) or ['?'])[-1], 'LUFS  silences', re.findall(r'silence_duration: ([\d.]+)', e))
# K2: no voice over the typing
spans = []
for line in open(f'{W}/fit/poly_plan.tsv').read().split('\n'):
    if not line: continue
    _, cue, wav = line.split('\t'); p = wav.strip() if os.path.isabs(wav.strip()) else f'{W}/fit/{wav.strip()}'
    spans.append((float(cue), float(cue) + dur(p)))
over = [(round(k, 2), round(a, 2), round(b, 2)) for k in keys for a, b in spans if a < k < b]
print(f'§P2PASM K2 voice_clips={len(spans)} keys={len(keys)} keys_under_voice={len(over)}', 'PASS' if spans and keys and not over else ('INCONCLUSIVE' if not spans or not keys else 'FAIL ' + str(over[:3])))
