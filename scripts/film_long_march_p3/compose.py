#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART III "Scale the Great Wall" (copied from Part II; prompts/FILM_REVIT_LONG_MARCH.md PART III STORYBOARD v1; FILM_NARRATION.md
# PLAYBOOK C + FAST DOCUMENTARY + house styles). Builds the film: the opening still (the Commons battle at the Great Wall: grain, a slow push along the wall's crest —
# the crest is the one morph.py computed), the title card with the MORPH under its fade (edge map → the crest → interpolated to take R's drawn wall, projected by
# the take → the wall rises → take R's own footage: the walls, a palette door in with its hole), the drawn cards (the progress card typed on row by row with its
# voice), the app beats cut from take R's screencast (each beat = its mark window(s), frames by the browser's own clock), overlays drawn from the take's own
# marks / § lines (a zoom inset on a typed field, chips with the take's numbers), the closing image (D1 in its wall, then the still) — then ONE voice track
# (Kokoro, each line after its beat's return key), ONE key track (real recorded presses at the take's own key times, keys.py), burned subtitles. CPU only.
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
p = os.path.join(W, 'takeR', 'take_R.json')
TAKES['R'] = dict(json.load(open(p)), dir=os.path.join(W, 'takeR')); fj = os.path.join(W, 'takeR', 'flash_R.json')
TAKES['R']['skip'] = set(json.load(open(fj))) if os.path.exists(fj) else set()
log(f'§COMPOSE_TAKE R frames={len(TAKES["R"]["frames"])} flash_skipped={len(TAKES["R"]["skip"])}')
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
    d = ImageDraw.Draw(im, 'RGBA'); tag = b.get('tag')
    def rel(name, take='R'):
        acc = 0.0; mt = mark(take, name)['t']
        for tk, t0, t1 in segs:
            if tk == take and t0 <= mt <= t1 + 1e-6: return acc + mt - t0
            acc += t1 - t0
        return None
    def segi():
        acc = 0.0
        for i, (tk, t0, t1) in enumerate(segs):
            if t < acc + (t1 - t0): return i
            acc += t1 - t0
        return len(segs) - 1
    def field(name, until=None, at=(960, 150), k=2.6):
        tf = rel(name + '_field'); tt = rel(name + '_typed')
        if tf is not None and t >= tf and (tt is None or t < tt + (until if until is not None else 0.4)): inset(im, mark('R', name + '_typed')['state'].get('field'), at, k)
    Dn = (F.get('D') or {}).get('name'); FX = F.get('flex') or {}; B0, B1 = FX.get('before') or {}, FX.get('after') or {}; TY = F.get('type') or {}; TN = F.get('type_name')
    if tag == 'setup':
        i = segi(); Wt = (F.get('W') or {}).get('name')
        lab = ["Duplex · Palette ▸ Add this model's types", 'Clear: a new, empty model', f'Palette ▸ the wall type "{Wt}" ▸ a rectangle', f'Palette ▸ the door type "{Dn}" ▸ click the wall', f'the same door type ▸ click the wall'][i]
        chip(d, (40, 92), lab, OFFW, 28, 'la')
        ta, tp = rel('add_click'), rel('door2_press')
        if i == 0 and ta is not None and t >= ta + 0.4: chip(d, (40, 152), f'{F.get("add_entries")} types added from Duplex', BLUE, 28, 'la')
        if i == 4 and tp is not None and t >= tp + 0.5: chip(d, (1880, 92), f'2 doors · one type "{Dn}" · each with its hole', BLUE, 28)
    if tag == 'flex':
        field('flex')
        tt = rel('flex_typed')
        if tt is not None and t >= tt and B0 and B1:
            chip(d, (1880, 92), f'w {f2(B0["w"])} → {f2(B1["w"])} m · {F.get("flex_ms")} ms', BLUE, 30)
            chip(d, (1880, 152), f'frame {f2(B0["pw"][1])} m kept · the leaf and the hole follow', OFFW, 28)
    if tag == 'undo':
        tu = rel('undo_done'); tr = rel('redo_done'); s = ''
        if tu is not None and t >= tu - 0.3: s = 'Ctrl+Z · the harvested door again, byte for byte'
        if tr is not None and t >= tr - 0.9: s = f'Ctrl+Y · w {f2(B1.get("w"))} m again'
        if s: chip(d, (1880, 92), s, BLUE, 30)
    if tag == 'refuse':
        field('refuse'); tt = rel('refuse_typed'); RF = F.get('refuse') or {}
        if tt is not None and t >= tt: chip(d, (1880, 92), f'w = {RF.get("value")}: refused ({RF.get("reason")}) · 0 rows', CORAL, 30)
    if tag == 'tnew':
        field('tnew'); tt = rel('tnew_typed')
        if tt is not None and t >= tt: chip(d, (1880, 92), f'new type "{TN}" · this door moved to it', BLUE, 30)
    if tag == 'tw2':
        field('tw2'); tt = rel('tw2_typed'); d1, d2 = TY.get('d1') or [None] * 3, TY.get('d2') or [None] * 3
        if tt is not None and t >= tt: chip(d, (1880, 92), f'the type: w {f2(d1[1])} m · its door follows', BLUE, 30); chip(d, (1880, 152), f'the other door (not of it): {f2(d2[0])} m', OFFW, 28)
    if tag == 'retype':
        st = mark('R', 'retype_start')['state']; tr = rel('retype_done'); d2 = TY.get('d2') or [None] * 3
        if tr is not None and t >= tr - 0.2: chip(d, (1880, 92), f'the other door → "{TN}": {f2(d2[1])} m', BLUE, 30); chip(d, (1880, 152), 'amber: the other door of the selected one\'s type', AMBER, 28)
    if tag == 'set':
        cs = mark('R', 'click_done')['state']; tf = rel('tw4_field'); tt = rel('tw4_typed'); d1, d2 = TY.get('d1') or [None] * 3, TY.get('d2') or [None] * 3
        if tf is not None and t < tf: inset(im, cs.get('statRect'), (960, 150), 1.6)
        field('tw4')
        if tt is not None and t >= tt:
            chip(d, (1880, 92), f'the type: w {f2(d1[2])} m · both doors {f2(d1[2])} / {f2(d2[2])} m · one row · {F.get("type_ms")} ms', BLUE, 28)
            chip(d, (1880, 152), 'blue: the door you selected · amber: the rest of its type', AMBER, 28)
    if tag == 'winw':
        Wn = (F.get('window') or {}); WB, WA = Wn.get('before') or {}, Wn.get('after') or {}
        if segi() == 0: chip(d, (40, 92), f'Palette ▸ the window type "{Wn.get("name")}" ▸ click the north wall', OFFW, 28, 'la')
        field('winw'); tt = rel('winw_typed')
        if tt is not None and t >= tt and WB: chip(d, (1880, 92), f'w {f2(WB.get("w"))} → {f2(WA.get("w"))} m · the frame kept', BLUE, 30)
    if tag == 'winh':
        Wn = (F.get('window') or {}); WB, WA = Wn.get('before') or {}, Wn.get('after') or {}
        field('winh'); tt = rel('winh_typed')
        if tt is not None and t >= tt and WB: chip(d, (1880, 92), f'h {f2(WB.get("h"))} → {f2(WA.get("h"))} m · frame kept on both axes · the hole follows', BLUE, 28)
    if tag == 'other':
        O = F.get('other') or {}
        chip(d, (40, 92), 'the opened Duplex, before Clear: a piece of its furniture', OFFW, 28, 'la')
        field('other'); tt = rel('other_typed')
        if tt is not None and t >= tt and O: chip(d, (1880, 152), f'w {f2(O.get("w0"))} → {f2(O.get("w1"))} m · every plane stays or moves by the change · {F.get("other_ms")} ms', BLUE, 28)
    if tag == 'export':
        chip(d, (40, 92), 'Export ▸ IFC (IFC4)', OFFW, 28, 'la'); te = rel('export_done'); X = F.get('export') or {}
        if te is not None and t >= te - 0.4 and X:
            chip(d, (1880, 92), f'{X["file"]} · {F.get("export_bytes"):,} bytes', BLUE, 28)
            chip(d, (1880, 150), f'IfcDoorType {", ".join(X["types"])} · 2 IfcDoor: OverallWidth {f2(X["d1"]["ow"])} / {f2(X["d2"]["ow"])}', BLUE, 28)
            if X.get('win'): chip(d, (1880, 208), f'IfcWindow: {f2(X["win"]["ow"])} × {f2(X["win"]["oh"])} m', BLUE, 28)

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
PROG = [('Before', 'Part I — walls, floors, roofs by type. Part II — the types of your own models.'),
        ('Now', 'The parts inside the walls take sizes too: a door, a window, furniture — sized by a rule read off the part, no family editor.'),
        ('Next', 'Everything left on the Revit list reuses what is now proven: types, the palette, one-row edits. The rest is mopping up.')]
def census_line():
    c = F.get('census') or {}; g = lambda k: c.get(k) or {}
    if not c: return None
    fit = g('IfcFlowFitting')
    return (f'Duplex: {g("IfcDoor").get("all3")} of {g("IfcDoor").get("designs")} door designs, {g("IfcWindow").get("all3")} of {g("IfcWindow").get("designs")} windows, '
            f'{g("IfcFurnishingElement").get("all3")} of {g("IfcFurnishingElement").get("designs")} furniture accepted' + ('; round fittings refused' if fit.get('designs') and fit.get('all3') == 0 else ''))
def wrap(d, txt, font, maxw):
    out, cur = [], ''
    for w_ in txt.split(' '):
        tt = (cur + ' ' + w_).strip()
        if d.textlength(tt, font=font) <= maxw: cur = tt
        else: out.append(cur); cur = w_
    return out + [cur]
def progress_beat(i, b):   # 14b: typed on row by row; row k starts with the voice's turn k (its own start time in the voice wav)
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

# ── the still, the morph, the closing image ──
RNG = np.random.default_rng(20261213)
def grain(g, s=9):
    a = np.asarray(g, dtype=np.int16) + RNG.normal(0, s, (g.height, g.width)).astype(np.int16); return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
STILL = Image.open(os.path.expanduser('~/.cache/film_long_march/commons/greatwall_chajianling_1937.jpg')).convert('L')
FIT = MO['fit']; HI = 1.5   # the still at 1.5x the frame-cover scale, so the push stays sharp
STILL_HI = STILL.resize((round(STILL.width * FIT['k'] * HI), round(STILL.height * FIT['k'] * HI)), Image.LANCZOS)
CREST = np.array(MO['crest'])
def crest_y(x): return float(np.interp(x, CREST[:, 0], CREST[:, 1]))
def still_view(z, cx, cy):   # a crop of the still in frame-cover coords (cx, cy = centre, z = zoom), returned at 1920x1080
    w, h = VW / z, VH / z; cx = min(max(cx, w / 2), VW - w / 2); cy = min(max(cy, h / 2), VH - h / 2)
    x0, y0 = (FIT['ox'] + cx - w / 2) * HI, (FIT['oy'] + cy - h / 2) * HI
    return STILL_HI.crop((int(x0), int(y0), int(x0 + w * HI), int(y0 + h * HI))).resize((VW, VH), Image.BICUBIC)
def opening_beat(i, b):   # 0a: the battle at the wall (Commons, public domain), grain, a slow push along the crest from the left tower to the right
    v = VI.get(str(i)); vd = v['dur']; D = max(b.get('min', 0), 0.8 + vd + 1.2)
    def make(t):
        u = min(1.0, t / D); e = u * u * (3 - 2 * u); z = 1.0 + 0.22 * e; cx = 0.42 * VW + 0.22 * VW * e; cy = crest_y(cx) + 0.16 * VH / z
        g = ImageEnhance.Brightness(still_view(z, cx, cy)).enhance(0.9); g = grain(g)
        a = min(1.0, t / 0.8, max(0.0, (D - t) / 0.5)); im = Image.blend(Image.new('L', (VW, VH), 11), g, a).convert('RGB')
        if t > 0.8: ImageDraw.Draw(im, 'RGBA').text((40, 40), 'Great Wall, Laiyuan, Hebei, autumn 1937 · Sha Fei · Wikimedia Commons, public domain', font=SANS(24), fill=(230, 230, 230, int(200 * a)), anchor='la')
        return im
    log(f'§OPENING still 0-{D:.2f}s (the question {0.8:.2f}-{0.8 + vd:.2f}s), push 1.00→1.22 along the crest x {0.42 * VW:.0f}→{0.64 * VW:.0f} px, caption = the file\'s own description')
    return D, make, [], 0.8, D
def poly(d, P, col, w):
    d.line([tuple(map(float, p)) for p in P], fill=col, width=w, joint='curve')
def morph_beat(i, b):
    T_TITLE, T_X, T_I, T_R = 1.6, 0.6, 2.5, 0.6   # title hold · title → edge map · the interpolation · the rise
    title = Image.open(os.path.join(W, 'cards', 'title.png')).convert('RGB')
    edges = np.asarray(Image.open(MO['edges']).convert('L'), dtype=np.float32) / 255.0
    still_dim = np.asarray(Image.open(MO['still']).convert('L'), dtype=np.float32)
    edge_img = Image.fromarray(np.clip(11 + still_dim * 0.10 + edges * 70, 0, 255).astype(np.uint8)).convert('RGB')   # the battle faded, only its lines left (dim)
    empty = load(frame_path('R', mark('R', 'walls_empty')['t'] + 0.05)).copy()
    A, B = np.array(MO['crest']), np.array(MO['target']); FP = np.array(MO['facePx'], dtype=np.float64)   # base0, base1, top1, top0 (projected by take R)
    # the footage: the walls appear (commit) and the first palette door goes in with its hole, take R's own frames
    s1 = [('R', mark('R', 'walls_click2')['t'] - 0.1, mark('R', 'walls_click2')['t'] + 0.6), ('R', mark('R', 'door1_press')['t'] - 0.2, mark('R', 'door1_press')['t'] + 0.9)]
    FT = sum(z - a for _, a, z in s1); HOLD = 0.4; t0f = T_TITLE + T_X + T_I + T_R; D = t0f + FT + HOLD
    def footage(t):
        acc = 0.0
        for tk, a, z in s1:
            if t < acc + (z - a): return load(frame_path(tk, a + t - acc)).copy()
            acc += z - a
        return load(frame_path(s1[-1][0], s1[-1][2])).copy()
    def ease(u): u = min(max(u, 0.0), 1.0); return u * u * (3 - 2 * u)
    def make(t):
        if t < T_TITLE: return Image.blend(Image.new('RGB', (VW, VH), BG), title, min(1.0, t / 0.4))
        if t < T_TITLE + T_X:
            u = (t - T_TITLE) / T_X; im = Image.blend(title, edge_img, ease(u)); d = ImageDraw.Draw(im, 'RGBA'); poly(d, A, CORAL + (int(255 * ease(u)),), 5); return im
        if t < T_TITLE + T_X + T_I:
            u = ease((t - T_TITLE - T_X) / T_I); im = Image.blend(edge_img, empty, u); d = ImageDraw.Draw(im, 'RGBA'); poly(d, A + (B - A) * u, CORAL, 5); return im
        if t < t0f:
            v = ease((t - T_TITLE - T_X - T_I) / T_R); im = empty.copy(); d = ImageDraw.Draw(im, 'RGBA')
            top1, top0 = FP[1] + (FP[2] - FP[1]) * v, FP[0] + (FP[3] - FP[0]) * v
            d.polygon([tuple(FP[0]), tuple(FP[1]), tuple(top1), tuple(top0)], fill=(255, 107, 120, 40), outline=CORAL); poly(d, [FP[0], FP[1], top1, top0, FP[0]], CORAL, 4); return im
        return footage(min(t - t0f, FT - 1e-3))
    log(f'§MORPH_PLAY title 0-{T_TITLE}s · title→edges {T_X}s · crest→the drawn wall\'s base line {T_I}s ({len(A)} points each, outline to outline) · the face rises {T_R}s · take R footage {FT:.2f}s (walls commit + the first palette door) · hold {HOLD}s · D={D:.2f}s')
    return D, make, [], 0.0, D
def closing_beat(i, b):   # 16: D1 in its wall (take R's last frames, the selection cleared), then the battle still again
    a, z = mark('R', 'close_start')['t'], mark('R', 'close_end')['t']; P = z - a; XF, HOLD = 1.0, 2.2; D = P + XF + HOLD
    last = load(frame_path('R', z)).copy()
    end = Image.blend(Image.new('L', (VW, VH), 11), ImageEnhance.Brightness(still_view(1.0, VW / 2, VH / 2)).enhance(0.9), 1.0)
    def make(t):
        if t < P: return load(frame_path('R', a + t)).copy()
        if t < P + XF: return Image.blend(last, grain(end).convert('RGB'), (t - P) / XF)
        al = min(1.0, max(0.0, (D - t) / 0.6)); return Image.blend(Image.new('RGB', (VW, VH), BG), grain(end).convert('RGB'), al)
    log(f'§CLOSING D1 in its wall {P:.2f}s (take R close_start..close_end, D1 w={F.get("type", {}).get("d1", [None]*3)[2]}) → the still {XF + HOLD:.1f}s')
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
