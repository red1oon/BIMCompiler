#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART II (copied from Part I; prompts/FILM_REVIT_LONG_MARCH.md PART II STORYBOARD v1; FILM_NARRATION.md PLAYBOOK C + FAST
# DOCUMENTARY + house styles). Builds the film: the opening still (Edgar Snow's 1936 portrait: grain, slow push-in, no caption), the drawn cards, and the app
# beats cut from the takes' screencasts (each beat = its mark window(s), frames chosen by the browser's own clock), overlays drawn from the take's own
# marks / § lines (a zoom inset on a typed field, the commit time chip, the OFFLINE header) — then ONE voice track (Kokoro, each line after its beat's
# return key), ONE key track (real recorded presses at the take's own key times, keys.py), burned subtitles. CPU only.
# Logs: §CUT (the cut list: every beat's start, picture, duration) · §VOICE_AT · §KEYS · §MIX. Read the log after every run; the exit code is not evidence.
# usage: python3 compose.py <work dir> <out.mp4>
import sys, os, json, subprocess, math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
W, OUTF = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__)); FPS = 24; VW, VH = 1920, 1080
VLEAD, VTAIL, KGAP = 0.2, 0.35, 0.25          # voice lead into a beat, tail after it, gap after the return key
CUES = json.load(open(os.path.join(W, 'cues.json')))['beats']; VI = json.load(open(os.path.join(W, 'voice', 'voice_index.json')))
F = json.load(open(os.path.join(W, 'figures.json')))
SEG = os.path.join(W, 'seg'); os.makedirs(SEG, exist_ok=True)
FD = '/usr/share/fonts/truetype/dejavu/'; SANS = lambda n: ImageFont.truetype(FD + 'DejaVuSans.ttf', n); SANSB = lambda n: ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', n)
BG, CORAL, OFFW, GREY, BLUE = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255)
LOG = []
def log(s): print(s, flush=True); LOG.append(s)
TAKES = {}
for tag, d in [('P', 'takeP'), ('P2', 'takeP'), ('Q', 'takeQ')]:
    p = os.path.join(W, d, 'take_' + tag + '.json')
    if os.path.exists(p):
        TAKES[tag] = dict(json.load(open(p)), dir=os.path.join(W, d)); fj = os.path.join(W, d, 'flash_' + tag + '.json')
        # §FLASH (flash.py): single paints where the canvas showed a part-drawn scene are not picked — the frame before them stands (finding reported)
        TAKES[tag]['skip'] = set(json.load(open(fj))) if os.path.exists(fj) else set()
        log(f'§COMPOSE_TAKE {tag} frames={len(TAKES[tag]["frames"])} flash_skipped={len(TAKES[tag]["skip"])}')
def mark(tag, name):
    for m in TAKES[tag]['marks']:
        if m['name'] == name: return m
    raise KeyError(tag + ':' + name)
_cache = {}
def frame_path(tag, ts):
    Fr = TAKES[tag]['frames']; lo, hi = 0, len(Fr) - 1
    while lo < hi:
        m = (lo + hi + 1) // 2
        if Fr[m]['ts'] <= ts: lo = m
        else: hi = m - 1
    while lo > 0 and Fr[lo]['file'] in TAKES[tag]['skip']: lo -= 1
    return os.path.join(TAKES[tag]['dir'], 'frames', Fr[lo]['file'])
def load(p):
    if p not in _cache:
        if len(_cache) > 40: _cache.clear()
        _cache[p] = Image.open(p).convert('RGB').resize((VW, VH)) if Image.open(p).size != (VW, VH) else Image.open(p).convert('RGB')
    return _cache[p]

def chip(d, xy, txt, col=OFFW, size=30, anchor='ra', bg=(11, 15, 23, 215)):
    f = SANSB(size); b = d.textbbox(xy, txt, font=f, anchor=anchor); d.rounded_rectangle([b[0] - 14, b[1] - 9, b[2] + 14, b[3] + 9], 10, fill=bg); d.text(xy, txt, font=f, fill=col, anchor=anchor)
def inset(im, rect, at, k=2.6, label=None):   # a zoom of a DOM rect of the same frame (house style 5: the part that changes, large)
    if not rect: return
    x, y, w, h = rect['x'] - 8, rect['y'] - 6, rect['w'] + 16, rect['h'] + 12
    c = im.crop((int(x), int(y), int(x + w), int(y + h))).resize((int(w * k), int(h * k)), Image.LANCZOS)
    d = ImageDraw.Draw(im, 'RGBA'); X, Y = at[0] - c.width // 2, at[1]
    d.rounded_rectangle([X - 8, Y - 8, X + c.width + 8, Y + c.height + 8], 10, fill=(11, 15, 23, 230), outline=CORAL, width=3); im.paste(c, (X, Y))
    if label: chip(d, (at[0], Y + c.height + 22), label, GREY, 24, 'ma')
def ms_of(line):
    import re; m = re.search(r' ms=(\d+)', line or ''); return int(m.group(1)) if m else None

# ── the beats ──
def windows(b):
    W_ = b.get('win') or [[b['take'], b['a'], b['b']]]
    out = []
    for t, a, z, *o in W_:
        off = o[0] if o else [0, 0]; t0 = mark(t, a)['t'] + off[0]; t1 = mark(t, z)['t'] + off[1]; out.append((t, t0, t1))
    return out
def keys_in(segs):
    K, acc = [], 0.0
    for t, t0, t1 in segs:
        for k in TAKES[t].get('keys', []):
            if t0 <= k['t'] < t1: K.append({'t': round(acc + k['t'] - t0, 4), 'k': k['k']})
        acc += t1 - t0
    return K

def overlays(b, im, t, segs, P):
    """draw the beat's overlays on the app frame at beat time t (each value from the take's marks / § lines, via figures.json)"""
    d = ImageDraw.Draw(im, 'RGBA'); tag = b.get('tag'); Wt, Dt, MS = F.get('W') or {}, F.get('D') or {}, F.get('p_ms') or {}
    def rel(name, take='P'):   # beat-relative time of a take mark (within the windows), or None
        acc = 0.0; mt = mark(take, name)['t']
        for tk, t0, t1 in segs:
            if tk == take and t0 <= mt <= t1 + 1e-6: return acc + mt - t0
            acc += t1 - t0
        return None
    lab = {'add': "Duplex · Palette ▸ Add this model's types", 'clear': 'Clear: a new, empty model', 'walls': 'Palette ▸ a wall type of Duplex ▸ the Wall tool',
           'door': 'Palette ▸ a door type of Duplex ▸ click a wall', 'floorroof': 'Slab ▸ Floor ▸ Pick walls · Roof ▸ Pick walls', 'type': f'Edit type: layer 1 = {(F.get("L1") or [None])[0]} m',
           'undo': 'Ctrl+Z · Ctrl+Y', 'export': 'Export ▸ IFC (IFC4)', 'offline': ''}.get(tag)
    if lab: chip(d, (40, 92), lab, OFFW, 28, 'la')
    if tag == 'add':
        ta = rel('add_done'); bc = F.get('add_byclass') or {}
        if ta is not None and t >= ta - 1.4 and F.get('add_entries'):
            chip(d, (40, 152), f'{F["add_entries"]} types added · {bc.get("IfcWallType", 0)} wall types · {bc.get("IfcDoorType", 0)} door types' + (f' · {MS.get("add")} ms' if MS.get('add') is not None else ''), BLUE, 28, 'la')
    if tag == 'clear':
        tc = rel('clear_done'); c = (F.get('clear') or {})
        if tc is not None and t >= tc - 1.2 and c.get('meshes') == 0: chip(d, (40, 152), f'0 elements · the palette keeps its {c["pal"][1]} entries', BLUE, 28, 'la')
    if tag == 'walls':
        st = mark('P', 'walls_typesel')['state']; ts = rel('walls_typesel'); tc = rel('walls_done')
        if ts is not None and t >= ts and (tc is None or t < tc - 1.6): inset(im, st.get('sel'), (960, 150), 1.8)
        if tc is not None and t >= tc - 1.2 and MS.get('walls') is not None: chip(d, (1880, 92), f'"{Wt.get("name")}" · 4 walls · {Wt.get("t")} m = Σ layers · {MS["walls"]} ms', BLUE, 26)
    if tag == 'door':
        td = rel('door_done')
        if td is not None and t >= td - 1.2 and MS.get('door') is not None: chip(d, (1880, 92), f'door type "{Dt.get("name")}" · door + opening + link · one gesture · {MS["door"]} ms', BLUE, 26)
    if tag == 'floorroof':
        tf = rel('floor_done'); tr = rel('roof_done')
        if tf is not None and t >= tf - 0.6: chip(d, (1880, 92), f'floor {MS.get("floor")} ms', BLUE, 28)
        if tr is not None and t >= tr - 1.2: chip(d, (1880, 152), f'hip roof {MS.get("roof")} ms', BLUE, 28)
    if tag == 'type':
        st = mark('P', 'type_typed')['state']; inset(im, st.get('inset'), (960, 150), 2.6)
        tt = rel('type_typed'); h = mark('P', 'type_done')['state'].get('hist')
        if tt is not None and t >= tt:
            chip(d, (1880, 92), f'all 4 walls {Wt.get("t")} → {F.get("T1")} m · {MS.get("type")} ms', BLUE, 28)
            import re as _re; n0 = _re.match(r'(\d+)/', h[0] or ''); n1 = _re.match(r'(\d+)/', h[1] or '')
            if n0 and n1: chip(d, (1880, 152), f'history {n0.group(1)} → {n1.group(1)}: one row', OFFW, 28)
    if tag == 'undo':
        tu = rel('undo_done'); tr = rel('redo_done'); th = F.get('thick') or {}
        s = f'walls {th.get("redo"):.3f} m' if th.get('redo') else ''
        if tu is not None and t >= tu: s = f'Ctrl+Z · walls {th.get("undo"):.3f} m' if th.get('undo') else 'Ctrl+Z'
        if tr is not None and t >= tr - 0.9: s = f'Ctrl+Y · walls {th.get("redo"):.3f} m' if th.get('redo') else 'Ctrl+Y'
        if s: chip(d, (1880, 92), s, BLUE, 32)
    if tag == 'export':
        if segs[0][0] == 'P' and t < segs[0][2] - segs[0][1]:
            st = mark('P', 'export_done')['state']; te = rel('export_done')
            if te is not None and t >= te - 0.3 and st.get('bytes'): chip(d, (1880, 92), f'{st["file"]} · {st["bytes"]:,} bytes', BLUE, 28)
        else:
            J = F.get('ifcos') or {}; T = next((x for x in J.get('wallTypes', []) if x['name'] == Wt.get('name')), None); DT = next((x for x in J.get('doorTypes', []) if x['name'] == Dt.get('name')), None)
            chip(d, (40, 92), 'a fresh page ▸ Open ▸ the .ifc', OFFW, 28, 'la')
            if T: chip(d, (1880, 92), f'IfcOpenShell: IfcWallType · {len(T["walls"])} walls · layers ' + ' / '.join(f'{x:g}' for x in T['layers']), BLUE, 26)
            if DT: chip(d, (1880, 150), f'IfcDoorType "{DT["name"]}" · {DT["n"]} door' + (' · GlobalId kept from Duplex' if F.get('guid_same') else ''), BLUE, 26)
            ro = F.get('reopen') or {}
            if ro.get('doors') == 1: chip(d, (1880, 208), f're-opened: {ro.get("walls")} walls · floor · roof · {ro.get("doors")} door of its type', BLUE, 26)
    if tag == 'offline':   # house style OFFLINE: line A + its sub-line, shown only when the take's own check passed (outside requests 0, no failure)
        if F.get('q_outside') == 0 and (F.get('v_Q') or '').endswith('/ 0 FAIL'):
            d.rectangle([0, 0, VW, 120], fill=(11, 15, 23, 225)); d.text((960, 42), 'OFFLINE MODE  ·  Protected from network intrusion', font=SANSB(40), fill=CORAL, anchor='mm')
            d.text((960, 92), 'No server  ·  0 outside requests  ·  the palette from the browser', font=SANS(28), fill=OFFW, anchor='mm')

def app_beat(i, b):
    segs = windows(b); P = sum(t1 - t0 for _, t0, t1 in segs); K = keys_in(segs)
    v = VI.get(str(i)); vd = v['dur'] if v else 0
    rets = [k['t'] for k in K if k['k'] == 'r']
    vs = VLEAD if not rets else rets[0] + KGAP
    D = max(P, vs + vd + VTAIL) if v else P
    n = int(round(D * FPS)); src = []
    # the TEMPORAL MEDIAN pick (take D paints a part-drawn scene in 21 % of its frames, §FLASH): for film time t, of the take frames within
    # [ts - 0.08, ts + 0.04] the one closest (L1, 64x36 grey) to the per-pixel median of the take frames within ±0.25 s of the same window stands
    TH = {}
    def th(p):
        if p not in TH: TH[p] = np.asarray(Image.open(p).convert('L').resize((64, 36)), dtype=np.float32)
        return TH[p]
    def pick(tk, ts, lo, hi):
        Fr = TAKES[tk]['frames']; D_ = TAKES[tk]['dir']; SK = TAKES[tk]['skip']
        near = [f for f in Fr if max(lo, ts - 0.25) <= f['ts'] <= min(hi, ts + 0.25) and f['file'] not in SK]
        cand = [f for f in near if ts - 0.08 <= f['ts'] <= ts + 0.04]
        if len(near) < 3 or not cand: return frame_path(tk, ts)
        med = np.median(np.stack([th(os.path.join(D_, 'frames', f['file'])) for f in near]), axis=0)
        best = min(cand, key=lambda f: float(np.abs(th(os.path.join(D_, 'frames', f['file'])) - med).mean()))
        return os.path.join(D_, 'frames', best['file'])
    for k in range(n):
        t = min(k / FPS, P - 1e-3); acc = 0.0
        for tk, t0, t1 in segs:
            if t < acc + (t1 - t0): src.append(pick(tk, t0 + t - acc, t0, t1)); break
            acc += t1 - t0
        else: src.append(src[-1])
    # then the §FLASH rule on the PICKED frames (24 fps): a run of 1..3 unlike both neighbours (> 5) whose neighbours agree (< 0.35 of that) -> the frame before it stands
    dd = lambda a, b: float(np.abs(th(src[a]) - th(src[b])).mean()); fixed = 0
    for kk in (1, 2, 3):
        for i0 in range(1, len(src) - kk):
            m = [min(dd(j, i0 - 1), dd(j, i0 + kk)) for j in range(i0, i0 + kk)]
            if min(m) > 5 and dd(i0 - 1, i0 + kk) < 0.35 * min(m):
                for j in range(i0, i0 + kk): src[j] = src[i0 - 1]; fixed += 1
    # a beat's FIRST picked frames (1..3) unlike the settled frames right after them -> the settled one stands
    if len(src) > 5 and dd(3, 4) < 1.5:   # the first 1..3 picked frames unlike the settled ones after them -> those stand
        for j in (2, 1, 0):
            if dd(j, 3) > 5: src[j] = src[3]; fixed += 1
    log(f'§DEFLICKER beat={b["id"]} frames={n} replaced={fixed}')
    def make(t):
        k = min(int(round(t * FPS)), n - 1); im = load(src[k]).copy()
        overlays(b, im, min(t, P - 1e-3), segs, P); return im
    return D, make, K, vs, P

def card_img(b):
    name = {'title': 'title', 'title_hold': 'title_hold', 'speed': 'speed', 'honest': 'honest', 'trial': 'trial', 'prior': 'prior', 'last': 'last'}.get(b['card']) or ('ch_' + b['kicker'].replace(' ', ''))
    return Image.open(os.path.join(W, 'cards', name + '.png')).convert('RGB')
def card_beat(i, b):
    im = card_img(b); v = VI.get(str(i)); vd = v['dur'] if v else 0; D = max(b.get('min', 0), (VLEAD + vd + VTAIL + 0.4) if v else 0) or 3.6
    bgim = Image.new('RGB', (VW, VH), BG); fade = 0.4 if b['card'] != 'title_hold' else 0.0
    def make(t): return Image.blend(bgim, im, min(1.0, t / fade)) if fade and t < fade else im
    return D, make, [], VLEAD + (0.3 if fade else 0), D

def opening_beat(i, b):   # 0a: Edgar Snow's 1936 portrait (Commons, public domain), fitted to the height on the dark ground, slow push-in toward the face, film grain; no caption, no date
    C = os.path.expanduser('~/.cache/film_long_march/commons')
    m = Image.open(os.path.join(C, 'mao1936_snow.png')).convert('L')
    k0 = VH / m.height * 1.04; M = m.resize((int(m.width * k0 * 1.45), int(m.height * k0 * 1.45)), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.8))
    v = VI.get(str(i)); vd = v['dur']; D = max(b.get('min', 0), 0.8 + vd + 1.2)
    rng = np.random.default_rng(20261213)
    def grain(im):
        a = np.asarray(im, dtype=np.int16) + rng.normal(0, 10, (VH, VW)).astype(np.int16); return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    def frame(t):
        u = min(1.0, t / D); e = u * u * (3 - 2 * u); kk = (1.0 + 0.30 * e) / 1.45   # 1.00 → 1.30 of the fitted size
        w, h = int(M.width * kk), int(M.height * kk); im = M.resize((w, h), Image.BICUBIC)
        cy = int(h * (0.5 - 0.16 * e)); top = cy - VH // 2   # drift up toward the face
        g = Image.new('L', (VW, VH), 11); g.paste(im, ((VW - w) // 2, -top)); return g
    def make(t):
        g = ImageEnhance.Brightness(frame(t)).enhance(0.86)
        a = min(1.0, t / 0.8, max(0.0, (D - t) / 0.5)); g = grain(g)
        return Image.blend(Image.new('L', (VW, VH), 11), g, a).convert('RGB')
    log(f'§OPENING the 1936 still 0-{D:.2f}s (the question {0.8:.2f}-{0.8 + vd:.2f}s), push-in 1.00→1.30, no caption, no date')
    return D, make, [], 0.8, D, None

def encode(path, D, make):
    n = int(round(D * FPS))
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{VW}x{VH}', '-r', str(FPS), '-i', '-', '-frames:v', str(n),
                          '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', str(FPS), path], stdin=subprocess.PIPE)
    for k in range(n): p.stdin.write(make(k / FPS).tobytes())
    p.stdin.close(); p.wait(); return n

def ass_time(t): return f'{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}'
def main():
    t, plan, keys, ev, vplace = 0.0, [], [], [], []
    ONLY = os.environ.get('ONLY')
    for i, b in enumerate(CUES):
        if b.get('cut'): log(f'§CUT beat={b["id"]} CUT ({b["cut"]})'); continue
        if b['kind'] == 'app': D, make, K, vs, P = app_beat(i, b); sub_end = None
        elif b['kind'] == 'card': D, make, K, vs, P = card_beat(i, b); sub_end = None
        else: D, make, K, vs, P, sub_end = opening_beat(i, b)
        n = int(round(D * FPS)); D = n / FPS
        path = os.path.join(SEG, f'b{i:02d}_{b["id"]}.mp4')
        if not ONLY or b['id'] in ONLY.split(','): encode(path, D, make)
        plan.append(path)
        for k in K: keys.append({'t': round(t + k['t'], 4), 'k': k['k']})
        v = VI.get(str(i))
        if v:
            a0 = t + vs; vplace.append((a0, v['wav'], b['id']))
            for tu in v['turns']:
                txt = tu['text'] + (b.get('sub_extra') or '')
                ev.append(f"Dialogue: 0,{ass_time(a0 + tu['start'])},{ass_time(a0 + tu['end'] + 0.25)},{tu['spk']},,0,0,0,,{txt}")
            log(f'§VOICE_AT beat={b["id"]} start={a0:.2f} dur={v["dur"]:.2f} end={a0 + v["dur"]:.2f} (beat {t:.2f}+{vs:.2f})')
        log(f'§CUT beat={b["id"]} kind={b["kind"]} start={t:.3f} D={D:.3f} picture={P:.3f} keys={len(K)} voice={(v or {}).get("dur")} card={b.get("card", "")}')
        t += D
    T = t; log(f'§FILM_LEN {T:.3f}s beats={len(plan)}')
    lst = os.path.join(SEG, 'concat.txt'); open(lst, 'w').write(''.join(f"file '{p}'\n" for p in plan))
    pic = os.path.join(W, 'picture.mp4'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', pic], check=True)
    # the voice-only track (48 kHz mono), each line at its cue, the whole track to -16 LUFS
    SR = 48000; V = np.zeros(int((T + 1) * SR))
    for a0, wav, bid in vplace:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
        a = np.frombuffer(raw, dtype='<f4').astype(np.float64); i0 = int(a0 * SR); V[i0:i0 + len(a)] += a[:len(V) - i0]
    V = V[:int(T * SR)]; import wave
    def wr(path, x): w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
    vraw = os.path.join(W, 'voice_raw.wav'); wr(vraw, V / (np.abs(V).max() or 1) * 0.7)
    vtrack = os.path.join(W, 'voice_track.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vraw, '-af', 'loudnorm=I=-16:TP=-2:LRA=11', '-ar', str(SR), '-ac', '1', vtrack], check=True)
    kj = os.path.join(W, 'keys.json'); json.dump(keys, open(kj, 'w')); ktrack = os.path.join(W, 'keys_track.wav')
    r = subprocess.run(['python3', os.path.join(HERE, 'keys.py'), kj, f'{T:.3f}', ktrack], capture_output=True, text=True); log(r.stdout.strip().replace('\n', ' | '))
    mix = os.path.join(W, 'mix.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vtrack, '-i', ktrack, '-filter_complex', '[0:a]aresample=48000[v];[1:a]aresample=48000,volume=-2dB[k];[v][k]amix=inputs=2:normalize=0,alimiter=limit=0.95:level=disabled[a]', '-map', '[a]', '-ar', '48000', '-ac', '2', mix], check=True)
    ass = os.path.join(W, 'film.ass')
    head = open(os.path.join(HERE, 'ass_head.txt')).read()
    open(ass, 'w').write(head + '\n'.join(ev) + '\n'); log(f'§SUBS lines={len(ev)} file={ass}')
    vo = os.path.join(W, 'voice_only.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pic, '-i', vtrack, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', vo], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pic, '-i', mix, '-vf', f'subtitles=filename={ass}', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium',
                    '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', f'{T:.3f}', OUTF], check=True)
    log(f'§MIX out={OUTF} voice_only={vo} T={T:.3f}')
    open(os.path.join(W, 'compose_plan.json'), 'w').write(json.dumps({'T': T, 'keys': keys, 'voice': vplace}, indent=0))
main()
