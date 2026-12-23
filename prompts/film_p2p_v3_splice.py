# ⚠ DO NOT REMOVE — Scope: ERP_DEPTH_FILM.md §FILM-P2P v3. NO RECUT: opening card + the v2 film's own video packets (stream copy) + closing cards.
#   Every card line is held in the strings below; each has its source in the §FILM-P2P v3 record. READ the §P2PV3 lines (frames, hashes, durations, loudness).
# usage: python3 film_p2p_v3_splice.py <v2.mp4> <v2_phone.mp4> <out.mp4> <out_phone.mp4> <workdir>
import sys, os, re, subprocess, array, wave, hashlib
from PIL import Image, ImageDraw, ImageFont

V2, V2P, OUT, OUTP, W = [os.path.abspath(a) for a in sys.argv[1:6]]
H = os.path.dirname(os.path.abspath(__file__)); PY = os.path.expanduser('~/.local/share/film_narration/venv/bin/python')
FPS, SR, SPF, TARGET = 24, 48000, 2000, -17.0
os.makedirs(W, exist_ok=True); os.chdir(W)
for o in (OUT, OUTP):
    if os.path.exists(o): sys.exit('§P2PV3 refuse: exists ' + o)
def run(*c): return subprocess.run(['nice', '-n', '10', *c], capture_output=True, text=True, check=True)
def font(sz, bold=False): return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf' % ('-Bold' if bold else ''), sz)

# ---------------- cards (house two-colour chapter style: FILM_NARRATION PLAYBOOK C) ----------------
BG, CORAL, OFF, DIM, RULE = (11, 15, 23), (255, 107, 120), (243, 238, 232), (170, 178, 190), (60, 68, 82)
shown = {}
def card(name):
    im = Image.new('RGB', (1920, 1080), BG); d = ImageDraw.Draw(im); shown[name] = []
    def t(x, y, text, f, fill, centre=False):
        w = d.textlength(text, font=f)
        if centre: x = (1920 - w) / 2
        assert x >= 60 and x + w <= 1860 and y + f.size <= 920, (name, text, x, w, y)   # below 920 is the subtitle band
        d.text((x, y), text, font=f, fill=fill); shown[name].append(text)
    return im, d, t

im, d, t = card('open')
t(0, 330, 'CH 0', font(34, True), CORAL, True)
t(0, 420, 'iDempiere Is Now A Kernel', font(108, True), OFF, True)
t(0, 610, 'We are migrating a bloated ERP completely to a lightweight serverless PWA', font(40), CORAL, True)
im.save('card_open.png')

im, d, t = card('stands')
t(110, 70, 'What this project stands on', font(64, True), OFF)
t(110, 182, 'Stands on', font(28, True), CORAL); t(660, 182, 'What it gives', font(28, True), CORAL); t(1430, 182, 'Licence', font(28, True), CORAL)
d.line((110, 228, 1810, 228), fill=CORAL, width=2)
ROWS = [('iDempiere', 'the ERP: its dictionary, windows and processes', 'GPL-2.0'),
        ('Compiere → ADempiere', 'the open ERP line: 1999, community fork 2006', 'GPL-2.0'),
        ('Application Dictionary', 'metadata that defines the system itself', 'GPL-2.0'),
        ('sql.js (SQLite, WebAssembly)', 'a real database inside the browser tab', 'MIT · public domain'),
        ('Service Worker · IndexedDB', 'works offline, installs; storage in the tab', 'web standards'),
        ('Local-first (Ink & Switch, 2019)', '“the network is optional”', 'prior art, credited'),
        ('BIM OOTB (this project)', 'the kernel and the SQLite twin', 'MIT')]
y = 248
for a, b, c in ROWS:
    t(110, y, a, font(30, True), OFF); t(660, y, b, font(28), DIM); t(1430, y, c, font(28, True), CORAL if c == 'MIT' else OFF); y += 56
d.line((110, y + 8, 1810, y + 8), fill=RULE, width=2); y += 32
t(110, y, 'Licensing', font(30, True), CORAL)
t(660, y, 'MIT for this project’s own code.', font(28), OFF); y += 44
t(660, y, 'The ERP parts ported from iDempiere stay GPL-2.0, as their origin requires.', font(28), OFF); y += 62
t(660, y, 'github.com/red1oon/bim-ootb (LICENSE)  ·  red1org@gmail.com', font(28, True), OFF)
im.save('card_stands.png')

im, d, t = card('cred')
t(110, 70, 'Credentials', font(64, True), OFF)
t(110, 180, 'Redhuan D. Oon (red1)  ·  Kuala Lumpur, Malaysia', font(38, True), CORAL)
y = 252
for ln in ('Led ADempiere (2006), paved the way for iDempiere (2010)', 'Author, Open Source ERP (Pearson Malaysia, 2010)', 'Two decades of ERP manufacturing BOM expertise'):
    t(110, y, ln, font(32), OFF); y += 50
d.line((110, y + 14, 1810, y + 14), fill=RULE, width=2); y += 50
t(110, y, 'Red1’s three lines', font(30, True), CORAL); y += 60
for ln in ('Information is free — you have to know.', 'People are not — you have to pay.', 'Contributors are priceless — you have to be.'):
    t(110, y, ln, font(46, True), OFF); y += 68
y += 20
t(110, y, 'Guide: red1oon.github.io/BIMCompiler/ERPUserGuide/#6-purchase-order-receipt-vendor-invoice-match', font(25), DIM); y += 40
t(110, y, 'Voices: AI-generated (Kokoro, local)', font(25), DIM)
im.save('card_cred.png')
for n, lines in shown.items():
    for l in lines: print(f'§P2PV3 text card={n} | {l}')

# ---------------- voice for the two closing cards (the Civil Works closing line, FILM commit 731159bc8), film's own fitter ----------------
VOICE = [('c1', 'F: And what does all this stand on? | M: Open source, named on screen.'),
         ('c2', 'M: And three lines he has kept since the ADempiere days. Information is free. People are not. Contributors are priceless.')]
open('ass_head.txt', 'w').write(open(f'{H}/film_narration_ass_head.txt').read())
open('cards.tsv', 'w').write(''.join(f'{i}\t{k * 100}\t{k * 100 + 95}\t731159bc8 beats_plan4d.py prior\t{v}\t{v}\n' for k, (i, v) in enumerate(VOICE)))
r = subprocess.run(['nice', '-n', '10', PY, f'{H}/film_narration_fit_kokoro_v3.py', 'cards.tsv', 'v', '1.15'], capture_output=True, text=True, env=dict(os.environ, FILM_SEC='300'))
open('voice.log', 'w').write(r.stdout + r.stderr); r.check_returncode()
for l in r.stdout.split('\n'):
    if l.startswith(('§NARR_FIT', '§NARR_TONE')): print(l)
def secs(f): return float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f).stdout)
LEAD = 0.8
MIN = {'c1': 11.0, 'c2': 11.0}   # reading time for a dense card (the Civil Works card held 9 s)
frames = {'open': 86}           # 3.6 s silent chapter card (narr.js cover hold 3.6; §FILM_CUE cover frames=86)
for i, _ in VOICE: frames[i] = round(max(LEAD + secs(f'v_{i}.wav') + 1.2, MIN[i]) * FPS)

# ---------------- card audio: silence / voice at the film's level ----------------
def pcm(f, extra=()):
    a = array.array('h'); a.frombytes(subprocess.run(['nice', '-n', '10', 'ffmpeg', '-v', 'error', '-i', f, *extra, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout); return a
def wav(path, a):
    with wave.open(path, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(a.tobytes())
def lufs(f):
    e = subprocess.run(['nice', '-n', '10', 'ffmpeg', '-hide_banner', '-nostats', '-i', f, '-map', '0:a', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True, check=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1])
track = {'open': array.array('h', [0]) * (frames['open'] * SPF)}
for i, _ in VOICE:
    voice = pcm(f'v_{i}.wav'); n = frames[i] * SPF; lead = int(LEAD * SR)
    assert lead + len(voice) <= n
    a = array.array('h', [0]) * n; a[lead:lead + len(voice)] = voice; wav(f'a_{i}_raw.wav', a)
    gain = TARGET - lufs(f'a_{i}_raw.wav')
    for _ in range(3):   # gain to the film's level, peaks held at -1.5 dBFS by the limiter
        run('ffmpeg', '-v', 'error', '-y', '-i', f'a_{i}_raw.wav', '-af', f'volume={gain:.2f}dB,alimiter=limit=0.84:level=false:latency=true', '-ar', str(SR), '-ac', '1', '-c:a', 'pcm_s16le', f'a_{i}.wav')
        got = lufs(f'a_{i}.wav'); print(f'§P2PV3 voice {i} gain_db={gain:.2f} lufs={got}')
        if abs(got - TARGET) <= 0.3: break
        gain += TARGET - got
    a = pcm(f'a_{i}.wav')[:n]; a.extend([0] * (n - len(a))); wav(f'a_{i}.wav', a); track[i] = a
wav('a_open.wav', track['open'])

# ---------------- subtitles for the closing cards (same style as the film) ----------------
def ts(x): return f'{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}'
def sec(s): h, m, x = s.split(':'); return int(h) * 3600 + int(m) * 60 + float(x)
ass = open('v.ass').read(); head = ass.split('Format: Layer')[0] + 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'
for k, (i, _) in enumerate(VOICE):
    ev = []
    for l in ass.split('\n'):
        m = re.match(r'Dialogue: 0,([^,]+),([^,]+),([FM]),(' + i + r'#\d+),(.*)$', l)
        if m: ev.append(f'Dialogue: 0,{ts(sec(m.group(1)) - k * 100 + LEAD)},{ts(sec(m.group(2)) - k * 100 + LEAD)},{m.group(3)},{m.group(4)},{m.group(5)}')
    assert ev, i
    open(f'sub_{i}.ass', 'w').write(head + '\n'.join(ev) + '\n')

# ---------------- card video: the film's own x264 settings, so the streams join by copy ----------------
CARDS = [('open', 'card_open.png'), ('c1', 'card_stands.png'), ('c2', 'card_cred.png')]
def enc(i, png, phone):
    dur = frames[i] / FPS; vf = []
    if i == 'open': vf.append(f'fade=t=in:st=0:d=0.4,fade=t=out:st={dur - 0.4:.4f}:d=0.4')
    else: vf.append(f'fade=t=in:st=0:d=0.4,ass=sub_{i}.ass')
    if phone: vf.append('scale=1280:720')
    vf.append('format=yuv420p,setsar=1')   # setsar=1 makes the card's SPS byte-equal to the film's
    out = f'{i}{"_phone" if phone else ""}.mp4'
    run('ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', str(FPS), '-i', png, '-vf', ','.join(vf), '-frames:v', str(frames[i]),
        '-c:v', 'libx264', '-crf', '24' if phone else '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-an', out)
    return out

# ---------------- splice ----------------
def nframes(f): return int(run('ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', f).stdout.strip())
def md5s(f, tag):
    run('ffmpeg', '-v', 'error', '-y', '-i', f, '-map', '0:v', '-f', 'framemd5', f'{tag}.framemd5')
    return [l.split(',')[-1].strip() for l in open(f'{tag}.framemd5') if not l.startswith('#')]
def sdur(f, s): return float(run('ffprobe', '-v', 'error', '-select_streams', s, '-show_entries', 'stream=duration', '-of', 'csv=p=0', f).stdout.strip())
def sps(f): return re.sub(r'\s+', ' ', run('ffprobe', '-v', 'error', '-select_streams', 'v', '-show_data', '-show_entries', 'stream=extradata', f).stdout)

for src, out, phone in ((V2, OUT, False), (V2P, OUTP, True)):
    tag = 'phone' if phone else 'main'
    parts = [enc(i, png, phone) for i, png in CARDS]
    for p in parts: print(f'§P2PV3 {tag} part={p} frames={nframes(p)} extradata_same_as_v2={sps(p) == sps(src)}')
    run('ffmpeg', '-v', 'error', '-y', '-i', src, '-map', '0:v', '-c', 'copy', f'film_{tag}.mp4')
    open(f'list_{tag}.txt', 'w').write(''.join(f"file '{p}'\n" for p in (parts[0], f'film_{tag}.mp4', parts[1], parts[2])))
    run('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'list_{tag}.txt', '-c', 'copy', f'video_{tag}.mp4')
    n2 = nframes(src)
    film = pcm(src, ('-map', '0:a')); want = n2 * SPF
    print(f'§P2PV3 {tag} v2_frames={n2} v2_audio_samples_decoded={len(film)} want={want} trimmed_or_padded={len(film) - want}')
    film = film[:want] + array.array('h', [0]) * max(0, want - len(film))
    full = track['open'] + film + track['c1'] + track['c2']; wav(f'audio_{tag}.wav', full)
    run('ffmpeg', '-v', 'error', '-i', f'video_{tag}.mp4', '-i', f'audio_{tag}.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
        '-c:a', 'aac', '-b:a', '96k' if phone else '192k', '-ar', str(SR), '-ac', '1', '-movflags', '+faststart', out)
    total = frames['open'] + n2 + frames['c1'] + frames['c2']
    a, b = md5s(src, f'v2_{tag}'), md5s(out, f'v3_{tag}')
    o = frames['open']; same = sum(x == y for x, y in zip(a, b[o:o + n2]))
    print(f'§P2PV3 {tag} frames v3={len(b)} want={total} (open={o} + v2={len(a)} + c1={frames["c1"]} + c2={frames["c2"]})')
    print(f'§P2PV3 {tag} middle_equals_v2 {same}/{len(a)} framemd5 {"PASS" if same == len(a) == n2 and len(b) == total else "FAIL"}')
    vd, ad = sdur(out, 'v'), sdur(out, 'a')
    print(f'§P2PV3 {tag} dur video={vd:.6f} audio={ad:.6f} want={total / FPS:.6f} diff_ms={(vd - ad) * 1000:.3f}')
    got = pcm(out, ('-map', '0:a'))[o * SPF:o * SPF + want]
    num = sum((x - y) ** 2 for x, y in zip(got, film)); den = sum(x * x for x in film)
    import math
    print(f'§P2PV3 {tag} middle_audio_reencode_error_db={10 * math.log10(num / den):.1f} (relative to the v2 audio)')
    wav(f'mid_{tag}.wav', got); wav(f'v2a_{tag}.wav', film)
    print(f'§P2PV3 {tag} loudness v2={lufs(src)} v3={lufs(out)} v3_middle={lufs(f"mid_{tag}.wav")} card_c1={lufs("a_c1.wav")} card_c2={lufs("a_c2.wav")} card_open=silent peak={max(map(abs, track["open"]))}')
    print(f'§P2PV3 {tag} out={out} bytes={os.path.getsize(out)}')
