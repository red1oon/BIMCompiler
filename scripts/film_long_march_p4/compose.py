#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART IV "The railing that grows" (+ the Part V act; copied from Part III; prompts/FILM_REVIT_LONG_MARCH.md PART IV
# STORYBOARD v1; FILM_NARRATION.md PLAYBOOK C + FAST DOCUMENTARY + house styles). Builds the film: the opening (two Kremlin.ru CC BY 4.0 stills via Commons: Xi
# Jinping reviewing PLA ranks, then the 2025 Beijing parade's ranks; grain, a slow push, a cross-dissolve; each captioned with its own file's description), the
# title card with the MORPH under its fade (edge map of still 2 → its rank line → interpolated to take C's railing top line, projected by the take → the railing's
# face drops → take C's own footage), the drawn cards (the progress card typed on row by row with its voice), the app beats cut from takes C / D / H (each beat =
# its mark window(s), frames by the browser's own clock), overlays drawn from the takes' own marks / § lines (a zoom inset on a typed field, chips with the takes'
# numbers), the closing image (the grown railing, then still 2) — then ONE voice track (Kokoro, each line after its beat's return key), ONE key track (real
# recorded presses at the takes' own key times, keys.py), burned subtitles. CPU only.
# Logs: §CUT · §VOICE_AT · §KEYS · §MIX · §OPENING · §MORPH_PLAY. Read the log after every run; the exit code is not evidence.
# usage: python3 compose.py <work dir> <out.mp4>
import sys, os, json, subprocess, re
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
W, OUTF = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__)); FPS = 24; VW, VH = 1920, 1080
VLEAD, VTAIL, KGAP = 0.2, 0.35, 0.25
CUES = json.load(open(os.path.join(W, 'cues.json')))['beats']; VI = json.load(open(os.path.join(W, 'voice', 'voice_index.json')))
F = json.load(open(os.path.join(W, 'figures.json'))); MO = json.load(open(os.path.join(W, 'morph.json')))
SEG = os.path.join(W, 'seg'); os.makedirs(SEG, exist_ok=True)
FD = '/usr/share/fonts/truetype/dejavu/'; SANS = lambda n: ImageFont.truetype(FD + 'DejaVuSans.ttf', n); SANSB = lambda n: ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', n)
BG, CORAL, OFFW, GREY, BLUE, AMBER, GREEN = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (255, 183, 77), (120, 220, 150)
LOG = []
def log(s): print(s, flush=True); LOG.append(s)
f2 = lambda v: (f'{v:.3f}'.rstrip('0').rstrip('.') if isinstance(v, (int, float)) else 'n/a')
TAKES = {}
for tg in ('C', 'D', 'H'):
    d_ = os.path.join(W, 'take' + tg); TAKES[tg] = dict(json.load(open(os.path.join(d_, 'take_' + tg + '.json'))), dir=d_); fj = os.path.join(d_, 'flash_' + tg + '.json')
    TAKES[tg]['skip'] = set(json.load(open(fj))) if os.path.exists(fj) else set()
    log(f'§COMPOSE_TAKE {tg} frames={len(TAKES[tg]["frames"])} flash_skipped={len(TAKES[tg]["skip"])}')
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
        im = Image.open(p).convert('RGB'); _cache[p] = im if im.size == (VW, VH) else im.resize((VW, VH))
    return _cache[p]
def chip(d, xy, txt, col=OFFW, size=30, anchor='ra', bg=(11, 15, 23, 215)):
    f = SANSB(size); b = d.textbbox(xy, txt, font=f, anchor=anchor); d.rounded_rectangle([b[0] - 14, b[1] - 9, b[2] + 14, b[3] + 9], 10, fill=bg); d.text(xy, txt, font=f, fill=col, anchor=anchor)
def inset(im, rect, at, k=2.6, label=None):
    if not rect: return
    x, y, w, h = rect['x'] - 8, rect['y'] - 6, rect['w'] + 16, rect['h'] + 12
    c = im.crop((int(x), int(y), int(x + w), int(y + h))).resize((int(w * k), int(h * k)), Image.LANCZOS)
    d = ImageDraw.Draw(im, 'RGBA'); X, Y = at[0] - c.width // 2, at[1]
    d.rounded_rectangle([X - 8, Y - 8, X + c.width + 8, Y + c.height + 8], 10, fill=(11, 15, 23, 230), outline=CORAL, width=3); im.paste(c, (X, Y))
    if label: chip(d, (at[0], Y + c.height + 22), label, GREY, 24, 'ma')

# ── app beats: windows of take R ──
def windows(b):
    out = []
    for t, a, z, *o in (b.get('win') or [[b['take'], b['a'], b['b']]]):
        off = o[0] if o else [0, 0]; out.append((t, mark(t, a)['t'] + off[0], mark(t, z)['t'] + off[1]))
    return out
def keys_in(segs):
    K, acc = [], 0.0
    for t, t0, t1 in segs:
        for k in TAKES[t].get('keys', []):
            if t0 <= k['t'] < t1: K.append({'t': round(acc + k['t'] - t0, 4), 'k': k['k']})
        acc += t1 - t0
    return K
def overlays(b, im, t, segs, P):
    d = ImageDraw.Draw(im, 'RGBA'); tag = b.get('tag'); tk = b['take']
    def rel(name, take=None):
        take = take or tk; acc = 0.0; mt = mark(take, name)['t']
        for tq, t0, t1 in segs:
            if tq == take and t0 <= mt <= t1 + 1e-6: return acc + mt - t0
            acc += t1 - t0
        return None
    def field(name, until=None, at=(960, 150), k=2.6):
        tf = rel(name + '_field'); tt = rel(name + '_typed')
        if tf is None and tt is not None: tf = 0.0   # the window starts after the field's mark (a cut wait): the inset from the window's start
        if tf is not None and t >= tf and (tt is None or t < tt + (until if until is not None else 0.4)): inset(im, mark(tk, name + '_typed')['state'].get('field'), at, k)
    G, RL, CP = F.get('grow') or {}, F.get('rail') or {}, F.get('copy') or {}
    if tag == 'grow':
        chip(d, (40, 92), "Clinic · its own level guard rail selected", OFFW, 28, 'la'); field('grow'); tt = rel('grow_typed')
        if tt is not None and t >= tt and G:
            chip(d, (1880, 92), f'w {f2(G["w0"])} → {f2(G["w1"])} m · {G["n0"]} → {G["n1"]} balusters · {F.get("grow_ms")} ms', BLUE, 30)
            chip(d, (1880, 152), f'the same pitch {G["P"]:.3f} m · copies of its own baluster · end posts kept', OFFW, 28)
    if tag == 'undo':
        tu = rel('undo_done'); tr = rel('redo_done'); s = ''
        if tu is not None and t >= tu - 0.3: s = f'Ctrl+Z · {G.get("n0")} balusters, the railing byte for byte'
        if tr is not None and t >= tr - 0.9: s = f'Ctrl+Y · {G.get("n1")} again'
        if s: chip(d, (1880, 92), s, BLUE, 30)
    if tag == 'refuse':
        chip(d, (40, 92), "Duplex · its guard rail climbs the stair", OFFW, 28, 'la'); field('refuse'); tt = rel('refuse_typed'); RF = F.get('refuse') or {}
        if tt is not None and t >= tt: chip(d, (1880, 92), f'w = {RF.get("value")}: refused ({RF.get("reason")}) · 0 rows', CORAL, 30); chip(d, (1880, 152), 'sloped faces cross the stretch: a stair rail needs a slope rule', OFFW, 28)
    if tag == 'copy':
        tp = rel('copy_shown'); chip(d, (40, 92), 'Ctrl+C · Ctrl+V · click beside it', OFFW, 28, 'la')
        if tp is not None and t >= tp: chip(d, (1880, 92), f'the copy: {G.get("n1")} balusters, one gesture', BLUE, 30)
    if tag == 'copyw':
        field('copyw'); tt = rel('copyw_typed')
        if tt is not None and t >= tt and CP: chip(d, (1880, 92), f'the copy: w {f2(CP.get("w"))} m · {CP.get("n")} balusters · {F.get("copy_ms")} ms', BLUE, 30); chip(d, (1880, 152), f'the first railing {CP.get("src")}: {G.get("n1")}', OFFW, 28)
    if tag == 'section':
        SC = F.get('section') or {}; tp = rel('section_press'); tc = rel('section_click1')
        if tc is not None and t >= tc: chip(d, (40, 92), f'Section ▸ Plan · one cut at z = {f2(SC.get("cut"))} m', OFFW, 28, 'la')
        if tp is not None and t >= tp and SC: chip(d, (1880, 92), f'the click selects #{SC.get("sel")} below the cut, not #{SC["above"]["fid"]} above it', BLUE, 28)
    if tag == 'room':
        RM = F.get('room') or {}; chip(d, (40, 92), 'Slab ▸ Room ▸ Pick walls', OFFW, 28, 'la'); td = rel('room_done')
        if td is not None and t >= td - 1.2 and RM: chip(d, (1880, 92), f'room {RM["area"]:.4f} m² = ({f2(RM["a"])} − 0.25) × ({f2(RM["b"])} − 0.25) · {F.get("room_ms")} ms', BLUE, 28)
    if tag == 'wallcopy':
        WC = F.get('wallcopy') or {}; chip(d, (40, 92), '4 walls selected · Ctrl+C · Ctrl+V · click 12 m east', OFFW, 28, 'la'); tp = rel('copy_shown')
        if tp is not None and t >= tp and WC: chip(d, (1880, 92), f'one gesture: {WC["n"] - WC["riders"]} walls of the same type + the door + its hole', BLUE, 28)
    if tag == 'sched':
        SD = F.get('schedule') or {}; tt = rel('sched_typed')
        if tt is not None and t >= tt and SD: chip(d, (40, 92), f'the cell wrote {{path: w, value: {SD["R2"]["value"]}}} — byte for byte the row typing it writes · {F.get("sched_ms")} ms', BLUE, 26, 'la')
    if tag == 'lvl3':
        HS = F.get('hosp') or {}; chip(d, (40, 92), f'Hospital · {F.get("el_H"):,} elements · Wall ▸ Level 3', OFFW, 28, 'la'); td = rel('lvl3_click2')
        if td is not None and t >= td + 1.0 and HS: chip(d, (1880, 92), f'the wall stands at z {HS["zmin"]:.3f} m = Level 3 in the IFC ({HS["ifc"]:.3f})', BLUE, 28)
    if tag == 'lvl':
        LV = F.get('level') or {}; chip(d, (40, 92), 'level "L-W": 4 walls and a door on it', OFFW, 28, 'la'); field('lvl'); tt = rel('lvl_typed')
        if tt is not None and t >= tt and LV: chip(d, (1880, 92), f'L-W {f2(LV["z0"])} → {f2(LV["z1"])} m · {LV["bound"]} elements moved · one row · {LV["ms"]} ms', BLUE, 28)
    if tag == 'lvlundo':
        tu = rel('lvlundo_done'); tr = rel('lvlredo_done'); LV = F.get('level') or {}; s = ''
        if tu is not None and t >= tu - 0.3: s = f'Ctrl+Z · back to {f2(LV.get("z0"))} m, byte for byte'
        if tr is not None and t >= tr - 0.9: s = f'Ctrl+Y · {f2(LV.get("z1"))} m again'
        if s: chip(d, (1880, 92), s, BLUE, 30)
    if tag == 'joinL':
        chip(d, (40, 92), "a second wall, a separate gesture, from the first one's end", OFFW, 28, 'la'); td = rel('jB_done')
        if td is not None and t >= td - 0.8: chip(d, (1880, 92), 'L join: no gap, no overlap (volume of the pair = the sum)', BLUE, 28)
    if tag == 'joinT':
        chip(d, (40, 92), "a wall drawn across another's end", OFFW, 28, 'la'); td = rel('jC_done')
        if td is not None and t >= td - 0.8: chip(d, (1880, 92), 'T join: the stem stops at the face · Save: no clash between them', BLUE, 28)
    if tag == 'jmove':
        chip(d, (40, 92), 'M · → (1 m)', OFFW, 28, 'la'); td = rel('jmove_moved')
        if td is not None and t >= td - 0.5: chip(d, (1880, 92), 'the other wall grows to meet it: still joined', BLUE, 28)
    if tag == 'corner':
        chip(d, (40, 92), 'two walls selected · J', OFFW, 28, 'la'); td = rel('corner_done')
        if td is not None and t >= td - 1.2: chip(d, (1880, 92), f'one row: both trimmed / extended to the corner · {F.get("corner_ms")} ms', BLUE, 28)
    if tag == 'offset':
        field('offset'); tt = rel('offset_typed')
        if tt is not None and t >= tt: chip(d, (1880, 92), 'o=0.5: the wall moves 0.5 m along its normal · the corner follows', BLUE, 28)
    if tag == 'export':
        chip(d, (40, 92), 'Export ▸ IFC (IFC4)', OFFW, 28, 'la'); te = rel('export_done'); X = F.get('export') or {}
        if te is not None and t >= te - 0.4 and X:
            chip(d, (1880, 92), f'{F.get("export_bytes"):,} bytes · read back by IfcOpenShell', BLUE, 28)
            chip(d, (1880, 150), f'IfcSpace "Room {X["room"]}" NetFloorArea {X["nfa"][0]:.4f} m²', BLUE, 28)
            chip(d, (1880, 208), f'IfcBuildingStorey "L-W" at {f2(X["storey"]["z"])} m · holds {X["contained"]} of {X["of"]}: its walls and the door', BLUE, 28)

def app_beat(i, b):
    segs = windows(b); P = sum(t1 - t0 for _, t0, t1 in segs); K = keys_in(segs)
    v = VI.get(str(i)); vd = v['dur'] if v else 0
    rets = [k['t'] for k in K if k['k'] == 'r']
    vs = VLEAD if not rets else (rets[-1] if b.get('vafter') == 'last' else rets[0]) + KGAP
    D = max(P, vs + vd + VTAIL) if v else P
    n = int(round(D * FPS)); src = []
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
    dd = lambda a, b: float(np.abs(th(src[a]) - th(src[b])).mean()); fixed = 0
    for kk in (1, 2, 3):
        for i0 in range(1, len(src) - kk):
            m = [min(dd(j, i0 - 1), dd(j, i0 + kk)) for j in range(i0, i0 + kk)]
            if min(m) > 5 and dd(i0 - 1, i0 + kk) < 0.35 * min(m):
                for j in range(i0, i0 + kk): src[j] = src[i0 - 1]; fixed += 1
    if len(src) > 5 and dd(3, 4) < 1.5:
        for j in (2, 1, 0):
            if dd(j, 3) > 5: src[j] = src[3]; fixed += 1
    log(f'§DEFLICKER beat={b["id"]} frames={n} replaced={fixed}')
    def make(t):
        k = min(int(round(t * FPS)), n - 1); im = load(src[k]).copy()
        overlays(b, im, min(t, P - 1e-3), segs, P); return im
    return D, make, K, vs, P

# ── cards ──
def card_img(b):
    name = b['card'] if b['card'] != 'ch' else ('ch_' + b['kicker'].replace(' ', ''))
    return Image.open(os.path.join(W, 'cards', name + '.png')).convert('RGB')
PROG = [('Before', 'Parts I–III: walls, floors, roofs and their types; doors, windows and furniture sized by a rule read off the part.'),
        ('Now', 'Parts that gain pieces as they grow: a railing counts its balusters. Section cuts, rooms, wall copies, an editable schedule — and levels, joins, edit tools.'),
        ('Next', 'Mirror and split, joins for rotated and curved walls, then stairs and curtain walls, stair rails along the slope.')]
def census_line():   # the measured line under the card: the takes' own numbers
    G, LV = F.get('grow') or {}, F.get('level') or {}
    if not G or not LV: return None
    return f'measured: Clinic railing {G["n0"]} → {G["n1"]} balusters at {G["P"]:.3f} m · Duplex level L-W {f2(LV["z0"])} → {f2(LV["z1"])} m, {LV["bound"]} elements in one row'
def wrap(d, txt, font, maxw):
    out, cur = [], ''
    for w_ in txt.split(' '):
        tt = (cur + ' ' + w_).strip()
        if d.textlength(tt, font=font) <= maxw: cur = tt
        else: out.append(cur); cur = w_
    return out + [cur]
def progress_beat(i, b):   # 24: typed on row by row; row k starts with the voice's turn k (its own start time in the voice wav)
    v = VI.get(str(i)); vd = v['dur']; turns = v['turns']; vs = VLEAD + 0.3; D = max(b.get('min', 0), vs + vd + VTAIL + 1.2)
    starts = [vs + tu['start'] for tu in turns]; CPS = 55.0; cl = census_line()
    probe = ImageDraw.Draw(Image.new('RGB', (10, 10))); fb = SANS(40)
    rows = [(k, wrap(probe, t, fb, 1300)) for k, t in PROG]
    log(f'§PROGRESS rows={len(rows)} row_starts={[round(s, 2) for s in starts]} census="{cl}"')
    def make(t):
        im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im)
        a = min(1.0, t / 0.4)
        spaced_title = 'WHAT THIS MEANS'; f = SANSB(34); w = sum(d.textlength(c, font=f) for c in spaced_title) + 7 * (len(spaced_title) - 1); x = 960 - w / 2
        for c in spaced_title: d.text((x, 110), c, font=f, fill=CORAL, anchor='lm'); x += d.textlength(c, font=f) + 7
        y = 210
        for r, (kick, lines) in enumerate(rows):
            st = starts[r] if r < len(starts) else starts[-1]; n = int(max(0, t - st) * CPS)
            if t >= st - 0.05: d.text((180, y + 22), kick, font=SANSB(40), fill=CORAL if r == 1 else GREY, anchor='lm')
            used = 0
            for ln in lines:
                show = ln[:max(0, n - used)]; used += len(ln) + 1
                d.text((470, y + 22), show, font=fb, fill=OFFW, anchor='lm'); y += 56
            y += 34
        if cl and t >= starts[1] + 0.5: d.text((960, y + 30), cl, font=SANS(28), fill=GREY, anchor='mm')
        return Image.blend(Image.new('RGB', (VW, VH), BG), im, a) if a < 1 else im
    return D, make, [], vs, D
def card_beat(i, b):
    if b['card'] == 'progress': return progress_beat(i, b)
    im = card_img(b); v = VI.get(str(i)); vd = v['dur'] if v else 0; D = max(b.get('min', 0), (VLEAD + vd + VTAIL + 0.4) if v else 0) or 3.6
    bgim = Image.new('RGB', (VW, VH), BG); fade = 0.4
    def make(t): return Image.blend(bgim, im, min(1.0, t / fade)) if fade and t < fade else im
    return D, make, [], VLEAD + 0.3, D

# ── the stills, the morph, the closing image ──
RNG = np.random.default_rng(20261214)
def grain(g, s=7):
    a = np.asarray(g, dtype=np.int16); a = a + RNG.normal(0, s, a.shape[:2]).astype(np.int16)[..., None] if a.ndim == 3 else a + RNG.normal(0, s, a.shape).astype(np.int16)
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
CDIR = os.path.expanduser('~/.cache/film_long_march/commons_p4')
def cover(path, hi=1.5):   # the still fitted to cover the frame, kept at 1.5x for a sharp push
    im = Image.open(path).convert('RGB'); k = max(VW / im.width, VH / im.height) * hi; return im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
S1, S2 = cover(os.path.join(CDIR, 'parade_review_20260520.jpg')), cover(os.path.join(CDIR, 'parade_ranks_20250903.jpg'))
def view(S, z, u, v):   # a crop: zoom z (1 = cover), centre at (u, v) in 0..1 of the still, returned at 1920x1080
    cw, ch = VW * 1.5 / z, VH * 1.5 / z; cx = min(max(u * S.width, cw / 2), S.width - cw / 2); cy = min(max(v * S.height, ch / 2), S.height - ch / 2)
    return S.crop((int(cx - cw / 2), int(cy - ch / 2), int(cx + cw / 2), int(cy + ch / 2))).resize((VW, VH), Image.BICUBIC)
CAP1 = 'Xi Jinping and Putin inspected the PLA troops, Beijing, 20 May 2026 · Kremlin.ru, CC BY 4.0'
CAP2 = 'The 2025 Victory Day Parade in Beijing · Kremlin.ru, CC BY 4.0'
def opening_beat(i, b):   # 0a: still 1 (a slow push along the rank of rifles), a cross-dissolve, still 2 (a slow push along the ranks); the question over both
    v = VI.get(str(i)); vd = v['dur']; D = max(b.get('min', 0), 0.8 + vd + 1.4); T1, XF = D * 0.48, 1.0
    def make(t):
        e1 = min(1.0, t / (T1 + XF)); e1 = e1 * e1 * (3 - 2 * e1); a1 = view(S1, 1.0 + 0.10 * e1, 0.50 + 0.10 * e1, 0.42)
        if t < T1: im = a1
        else:
            u = min(1.0, (t - T1) / (D - T1)); e2 = u * u * (3 - 2 * u); a2 = view(S2, 1.05 + 0.12 * e2, 0.40 + 0.18 * e2, 0.45)
            im = Image.blend(a1, a2, min(1.0, (t - T1) / XF))
        im = grain(ImageEnhance.Brightness(im).enhance(0.92)); a = min(1.0, t / 0.8, max(0.0, (D - t) / 0.5)); im = Image.blend(Image.new('RGB', (VW, VH), BG), im, a)
        if t > 0.6: ImageDraw.Draw(im, 'RGBA').text((40, 40), CAP1 if t < T1 + XF / 2 else CAP2, font=SANS(24), fill=(235, 235, 235, int(210 * a)), anchor='la')
        return im
    log(f'§OPENING still 1 0-{T1 + XF:.2f}s (push 1.00→1.10), cross-dissolve {XF}s, still 2 to {D:.2f}s (push 1.05→1.17); the question {0.8:.2f}-{0.8 + vd:.2f}s; captions = each file\'s own description + licence')
    return D, make, [], 0.8, D
def poly(d, P, col, w):
    d.line([tuple(map(float, p)) for p in P], fill=col, width=w, joint='curve')
def morph_beat(i, b):
    T_TITLE, T_X, T_I, T_R, FT = 1.6, 0.6, 2.5, 0.7, 1.4   # title hold · title → edge map · the interpolation · the railing's face drops · take C footage
    title = Image.open(os.path.join(W, 'cards', 'title.png')).convert('RGB')
    edges = np.asarray(Image.open(MO['edges']).convert('L'), dtype=np.float32) / 255.0
    still_dim = np.asarray(Image.open(MO['still']).convert('L'), dtype=np.float32)
    edge_img = Image.fromarray(np.clip(11 + still_dim * 0.10 + edges * 70, 0, 255).astype(np.uint8)).convert('RGB')   # the parade faded, only its lines left (dim)
    t0m = mark('C', 'morph_target')['t']; tgt = load(frame_path('C', t0m + 0.05)).copy()
    A, B = np.array(MO['crest']), np.array(MO['target']); FP = np.array(MO['facePx'], dtype=np.float64)   # base lo, base hi, top hi, top lo (projected by take C)
    t0f = T_TITLE + T_X + T_I + T_R; D = t0f + FT
    def ease(u): u = min(max(u, 0.0), 1.0); return u * u * (3 - 2 * u)
    def make(t):
        if t < T_TITLE: return Image.blend(Image.new('RGB', (VW, VH), BG), title, min(1.0, t / 0.4))
        if t < T_TITLE + T_X:
            u = (t - T_TITLE) / T_X; im = Image.blend(title, edge_img, ease(u)); d = ImageDraw.Draw(im, 'RGBA'); poly(d, A, CORAL + (int(255 * ease(u)),), 5); return im
        if t < T_TITLE + T_X + T_I:
            u = ease((t - T_TITLE - T_X) / T_I); im = Image.blend(edge_img, Image.blend(Image.new('RGB', (VW, VH), BG), tgt, 0.35), u); d = ImageDraw.Draw(im, 'RGBA'); poly(d, A + (B - A) * u, CORAL, 5); return im
        if t < t0f:
            v = ease((t - T_TITLE - T_X - T_I) / T_R); im = Image.blend(Image.blend(Image.new('RGB', (VW, VH), BG), tgt, 0.35), tgt, v); d = ImageDraw.Draw(im, 'RGBA')
            bot_hi, bot_lo = FP[2] + (FP[1] - FP[2]) * v, FP[3] + (FP[0] - FP[3]) * v   # the face drops from the top rail to the floor
            d.polygon([tuple(FP[3]), tuple(FP[2]), tuple(bot_hi), tuple(bot_lo)], fill=(255, 107, 120, int(50 * (1 - v)))); poly(d, [FP[3], FP[2], bot_hi, bot_lo, FP[3]], CORAL + (int(255 * (1 - v * 0.6)),), 4); return im
        return load(frame_path('C', t0m + 0.05 + (t - t0f))).copy()
    log(f'§MORPH_PLAY title 0-{T_TITLE}s · title→edges {T_X}s · the rank line → the railing\'s top line {T_I}s ({len(A)} points each, line to line) · the face drops {T_R}s · take C footage {FT}s · D={D:.2f}s')
    return D, make, [], 0.0, D
def closing_beat(i, b):   # 26: the grown railing (take C's last frames, the selection cleared), then still 2 again
    a, z = mark('C', 'close_start')['t'], mark('C', 'close_end')['t']; P = z - a; XF, HOLD = 1.0, 2.2; D = P + XF + HOLD
    last = load(frame_path('C', z)).copy(); end = grain(ImageEnhance.Brightness(view(S2, 1.17, 0.58, 0.45)).enhance(0.92))
    def make(t):
        if t < P: return load(frame_path('C', a + t)).copy()
        if t < P + XF: return Image.blend(last, end, (t - P) / XF)
        al = min(1.0, max(0.0, (D - t) / 0.6)); return Image.blend(Image.new('RGB', (VW, VH), BG), end, al)
    log(f'§CLOSING the railing {P:.2f}s (take C close_start..close_end, {(F.get("grow") or {}).get("n1")} balusters) → still 2 {XF + HOLD:.1f}s')
    return D, make, [], 0.0, D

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
        if b['kind'] == 'app': D, make, K, vs, P = app_beat(i, b)
        elif b['kind'] == 'card': D, make, K, vs, P = card_beat(i, b)
        elif b['kind'] == 'morph': D, make, K, vs, P = morph_beat(i, b)
        elif b['kind'] == 'closing': D, make, K, vs, P = closing_beat(i, b)
        else: D, make, K, vs, P = opening_beat(i, b)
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
