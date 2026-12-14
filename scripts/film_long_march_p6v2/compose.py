#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy" v2 (PART VI v2 STORYBOARD: the step bar, a menu-call chip + ONE result caption per app beat, split frames, the ghost; copied from Part IV; prompts/FILM_REVIT_LONG_MARCH.md PART V
# STORYBOARD v1; FILM_NARRATION.md PLAYBOOK C + FAST DOCUMENTARY + house styles). Builds the film: the opening (the West Point map, public domain: a push along
# the printed Force line at a fixed screen speed (Part VI: north up, take V's camera still), a soft vignette, no line drawn on it), the title over the moving map, the
# MORPH (the arrow's line on screen → take V's model axis, both drifting at the track's speed: the match cut) → take V's footage, the drawn cards (the progress card typed on row by row with its voice), the app beats cut from takes C / D / H (each beat =
# its mark window(s), frames by the browser's own clock), overlays drawn from the takes' own marks / § lines (a zoom inset on a typed field, chips with the takes'
# numbers), the closing image (the grown railing, then still 2) — then ONE voice track (Kokoro, each line after its beat's return key), ONE key track (real
# recorded presses at the takes' own key times, keys.py), burned subtitles. CPU only.
# Logs: §CUT · §VOICE_AT · §KEYS · §MIX · §OPENING · §MORPH_PLAY. Read the log after every run; the exit code is not evidence.
# usage: python3 compose.py <work dir> <out.mp4>
import sys, os, json, subprocess, re
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import stepbar as SB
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
for tg in ('V', 'M', 'R'):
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
        if tf is None and tt is not None: tf = 0.0
        if tf is not None and t >= tf and (tt is None or t < tt + (until if until is not None else 0.4)): inset(im, (mark(tk, name + '_field').get('state') or {}).get('field'), at, k)
    # house rule (owner 2026-12-14: "Details goes into the guide. Films are to dramatize the highlights."): one plain chip per beat, at most ONE number,
    # the one that carries the story; algorithm names, ms, byte counts, PR numbers and file names live in the guide (the last card points to it)
    def panel(nm, key, at, k):
        st = mark(tk, nm).get('state') or {}; r = st.get(key)
        if r: inset(im, r, at, k)
    BLUE_F = tuple(MO.get('blue') or [40, 90, 200])
    def caption(txt, t0):
        if t0 is not None and t >= t0 and txt:
            a = min(1.0, (t - t0) / 0.3); f = SANSB(34); bb = d.textbbox((960, 790), txt, font=f, anchor='mm')
            d.rounded_rectangle([bb[0] - 22, bb[1] - 14, bb[2] + 22, bb[3] + 14], 14, fill=(11, 15, 23, int(225 * a))); d.text((960, 790), txt, font=f, fill=BLUE + (int(255 * a),), anchor='mm')
    tres = rel(b['result']) if b.get('result') else None
    if tag == 'diff':
        DF = F.get('diff') or {}
        if tres is not None and t >= tres + 0.2: panel('diff_shown', 'panel', (1380, 200), 1.6)
        caption(f'{DF.get("new")} new, {DF.get("resolved")} resolved' if DF else None, tres)
    if tag == 'newpair':
        PC = F.get('pair') or {}; caption(f'new: {word(PC.get("x"))} inside a wall' if PC else None, tres)
    if tag == 'bcf':
        TC = F.get('bcf_tc') or {}
        if tres is not None and t >= tres and TC:
            a = min(1.0, (t - tres) / 0.35); d.rectangle([0, 0, VW, VH], fill=(11, 15, 23, int(170 * a)))
            for k, (lab, src) in enumerate([('as sent', TC['sent']), ('as read back', TC['back'])]):
                X0 = 200 + k * 800; d.rounded_rectangle([X0, 300, X0 + 720, 640], 18, fill=(20, 28, 42, int(240 * a)), outline=(GREEN if src == TC['sent'] or k == 0 else CORAL) + (int(255 * a),), width=3)
                d.text((X0 + 36, 336), lab.upper(), font=SANSB(26), fill=CORAL + (int(255 * a),), anchor='la')
                for j, ln in enumerate(wrap(d, src.get('title') or '', SANSB(34), 650)[:2]): d.text((X0 + 36, 400 + 46 * j), ln, font=SANSB(34), fill=OFFW + (int(255 * a),), anchor='la')
                for j, ln in enumerate(wrap(d, '“' + (src.get('comment') or '') + '”', SANS(30), 650)[:3]): d.text((X0 + 36, 512 + 40 * j), ln, font=SANS(30), fill=GREY + (int(255 * a),), anchor='la')
        caption('same title, same comment' if TC and TC.get('sent') == TC.get('back') else None, tres)
    if tag == 'ids': caption('same as the reference checker', tres)
    if tag == 'pdf': caption(f'{F.get("paper", "")}, vector' if F.get('paper') else None, tres)
    if tag == 'find':
        tf_ = rel('find_field')
        if tf_ is not None and t >= tf_: inset(im, (mark(tk, 'find_done').get('state') or {}).get('field'), (960, 300), 2.2)
        caption("opens the library's own page", tres)
    if tag == 'ghost': caption('the drawing is the model, cut', tres)
    if tag == 'convert': caption('rebuilt from its own drawings', tres)
    # the menu call: the path chip, from the beat's start until its result
    if b.get('path') and (tres is None or t < tres + 0.2): chip(d, (40, 96), b['path'], OFFW, 30, 'la', bg=(11, 15, 23, 230))
    if b.get('step'): SB.draw(d, b['step'], BLUE_F)

WORDS = {'IfcFlowTerminal': 'a terminal', 'IfcElectricAppliance': 'an appliance', 'IfcLightFixture': 'a light fitting', 'IfcOutlet': 'an outlet', 'IfcSwitchingDevice': 'a switch',
         'IfcFlowController': 'a controller', 'IfcFlowSegment': 'a cable run', 'IfcFlowFitting': 'a fitting', 'IfcDistributionControlElement': 'a control', 'IfcBuildingElementProxy': 'a fitting'}
def word(c): return WORDS.get(c or '', 'a ' + (c or 'part').replace('Ifc', '').lower())

# v2 split frames: a take frame's LEFT / RIGHT half beside another picture (the composed sheet; the original model from take M)
SHEETIM = None
def sheet_im():
    global SHEETIM
    if SHEETIM is None:
        sp = os.path.join(W, 'takeM', 'sheet.png'); s_ = Image.open(sp).convert('RGB') if os.path.exists(sp) else Image.new('RGB', (900, 640), (240, 240, 240)); s_.thumbnail((900, 700)); SHEETIM = s_
    return SHEETIM
GH = json.load(open(os.path.join(W, 'takeM', 'ghost.json'))) if os.path.exists(os.path.join(W, 'takeM', 'ghost.json')) else None
def split_frame(b, im, t, t_split):
    """beat 6: the fitted model (take M, the LEFT half) + plan 1's lines laid over it (computed in take M, §FILM_GHOST), the composed sheet appearing on the RIGHT.
       beat 8: the original (take M ghost_frame, LEFT half) beside the rebuilt model (take R, framed the same way in its left half, pasted on the right)."""
    u = t - t_split; out = Image.new('RGB', (VW, VH), BG)
    if b['tag'] == 'ghost':
        out.paste(im.crop((0, 0, 960, VH)), (0, 0)); d = ImageDraw.Draw(out, 'RGBA')
        if GH:
            a = int(255 * min(1.0, max(0.0, (u - 0.3) / 0.6)) * max(0.0, min(1.0, (1.9 - (u - 2.2)) / 0.6 if u > 2.2 else 1.0)))
            for pl in GH['walls']:
                if len(pl) >= 2: d.line([tuple(p) for p in pl], fill=(255, 240, 200, int(a * 0.85)), width=2)
            for g in GH['ghost']: d.line([tuple(g['a']), tuple(g['b'])], fill=CORAL + (a,), width=3)
        sh = sheet_im(); k = min(1.0, max(0.0, u / 0.5)); X = 960 + int((1 - k) * 200) + (960 - sh.width) // 2; Y = (VH - sh.height) // 2 + 20
        ov = Image.new('RGBA', sh.size); ov.paste(sh); out.paste(Image.blend(Image.new('RGB', sh.size, BG), sh, k), (X, Y))
        d = ImageDraw.Draw(out, 'RGBA'); d.line([(960, 120), (960, 980)], fill=GREY + (120,), width=2)
        chip(d, (480, 150), 'the model', OFFW, 26, 'ma'); chip(d, (1440, 150), 'plan 1 on the sheet', OFFW, 26, 'ma')
    else:
        left = load(frame_path('M', mark('M', 'ghost_frame')['t'] + 0.5)).crop((0, 0, 960, VH)); out.paste(left, (0, 0)); out.paste(im.crop((0, 0, 960, VH)), (960, 0))   # take R framed its model in ITS left half (the same framing as take M's original)
        d = ImageDraw.Draw(out, 'RGBA'); d.line([(960, 120), (960, 980)], fill=GREY + (120,), width=2); chip(d, (480, 150), 'the original', OFFW, 26, 'ma'); chip(d, (1440, 150), 'from its drawings', OFFW, 26, 'ma')
    return out

def app_beat(i, b):
    segs = windows(b); P = sum(t1 - t0 for _, t0, t1 in segs); K = keys_in(segs)
    v = VI.get(str(i)); vd = v['dur'] if v else 0
    rets = [k['t'] for k in K if k['k'] == 'r']
    vs = VLEAD if not rets else (rets[-1] if b.get('vafter') == 'last' else rets[0]) + KGAP
    if not rets and K and b.get('vafter') == 'last': vs = K[-1]['t'] + 0.1 + KGAP   # a typed run with no return (a search box): the voice after its last key (K2)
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
    t_split = None
    if b.get('split') or b.get('split2'):
        acc = 0.0
        for tk_, t0_, t1_ in segs[:-1]: acc += t1_ - t0_
        t_split = acc
    def make(t):
        k = min(int(round(t * FPS)), n - 1); im = load(src[k]).copy()
        if t_split is not None and t >= t_split: im = split_frame(b, im, t, t_split)
        overlays(b, im, min(t, P - 1e-3), segs, P); return im
    return D, make, K, vs, P

# ── cards ──
def card_img(b):
    name = b['card'] if b['card'] != 'ch' else ('ch_' + b['kicker'].replace(' ', ''))
    return Image.open(os.path.join(W, 'cards', name + '.png')).convert('RGB')
PROG = [('Before', 'Parts I–IV: walls, floors, roofs and their types; doors, windows, furniture and railings sized by a rule read off the part; levels, joins, edit tools.'),
        ('Now', 'Speed: every part a bill of materials, one engine from a bay to a baluster, every rule naming where it comes from.'),
        ('Next', 'Part VI, Normandy: drawings to model and back, closed. Part VII, the vault: the real family rules.')]
def census_line():   # the measured line under the card: the takes' own numbers
    RD, BY = F.get('read') or {}, F.get('bay') or {}
    if not RD or not BY: return None
    return f'measured on the takes: {RD["parts"]:,} parts read at once'
def wrap(d, txt, font, maxw):
    out, cur = [], ''
    for w_ in txt.split(' '):
        tt = (cur + ' ' + w_).strip()
        if d.textlength(tt, font=font) <= maxw: cur = tt
        else: out.append(cur); cur = w_
    return out + [cur]
def progress_beat(i, b):   # 16: typed on row by row; row k starts with the voice's turn k (its own start time in the voice wav)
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
def newsince_beat(i, b):   # 1b: NEW SINCE PART V typed on group by group (house style, as Part V's progress card); held ≈ 1 s per line + 2 s
    v = VI.get(str(i)); vd = v['dur'] if v else 0; vs = VLEAD + 0.3; LAY = json.load(open(os.path.join(W, 'cards', 'newsince_layout.json')))
    nl = sum(len(g['rows']) for g in LAY); starts, t0 = [], vs + vd + 0.2
    for g in LAY: starts.append(t0); t0 += 1.0 * len(g['rows'])
    D = max(b.get('min', 0), t0 + 2.0); full = card_img(b); bgim = Image.new('RGB', (VW, VH), BG); CPS = 60.0
    log(f'§NEWSINCE groups={len(LAY)} lines={nl} starts={[round(x, 2) for x in starts]} D={D:.2f}')
    def make(t):
        im = bgim.copy(); im.paste(full.crop((0, 0, VW, 170)), (0, 0))   # the title band at once
        for g, st in zip(LAY, starts):
            if t < st: break
            y0 = g['y']; h = 48 * len(g['rows']) + 34; band = full.crop((0, y0, VW, y0 + h)); n = int((t - st) * CPS); tot = sum(len(r) for r in g['rows'])
            if n >= tot + 4: im.paste(band, (0, y0)); continue
            frac = n / max(1, tot); xcut = int(620 + 1200 * frac); m_ = Image.new('L', band.size, 0); ImageDraw.Draw(m_).rectangle([0, 0, min(VW, max(600, xcut)), h], fill=255); im.paste(band, (0, y0), m_)
        return Image.blend(bgim, im, min(1.0, t / 0.4)) if t < 0.4 else im
    return D, make, [], vs, D
def checklist_beat(i, b):   # 8b: the class checklist ticking green one row at a time (take R's own §TAKE_R_RT rows)
    v = VI.get(str(i)); vd = v['dur'] if v else 0; vs = VLEAD + 0.3; import importlib.util
    rows = [r for r in (F.get('rt_rows') or []) if r['row'] not in ('lap-2 grid', 'second lap')]; dt = 0.42; D = max(b.get('min', 0), vs + vd + VTAIL + 0.4, 0.6 + dt * len(rows) + 1.6)
    spec = importlib.util.spec_from_file_location('cardsmod_ck', os.path.join(HERE, 'cards.py'))
    log(f'§CHECKLIST rows={len(rows)} tick every {dt}s from 0.6s D={D:.2f}')
    frames = {}
    def make(t):
        k = max(0, min(len(rows), int((t - 0.6) / dt) + 1 if t >= 0.6 else 0))
        if k not in frames:
            im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); CKM(d, rows, k); SB.draw(ImageDraw.Draw(im, 'RGBA'), b['step'], tuple(MO.get('blue') or [40, 90, 200])); frames[k] = im
        return frames[k]
    return D, make, [], vs, D
def CKM(d, rows, n):   # the same drawing as cards.py checklist()
    import re as _re
    w = sum(d.textlength(c, font=SANSB(32)) for c in 'DRAWINGS  →  MODEL  ·  CLASS BY CLASS') + 6 * 36; x = 960 - w / 2
    for c in 'DRAWINGS  →  MODEL  ·  CLASS BY CLASS': d.text((x, 120), c, font=SANSB(32), fill=CORAL, anchor='lm'); x += d.textlength(c, font=SANSB(32)) + 6
    for k, r in enumerate(rows):
        yy = 200 + k * 64; mm = _re.match(r'(\d+/\d+)', r['m'])
        d.text((700, yy), r['row'], font=SANSB(40), fill=OFFW, anchor='lm'); d.text((1080, yy), mm.group(1) if mm else '', font=SANS(36), fill=GREY, anchor='lm')
        if k < n: d.text((640, yy), '✓' if r['v'] == 'PASS' else '✗', font=SANSB(44), fill=GREEN if r['v'] == 'PASS' else (255, 120, 120), anchor='mm')
def card_beat(i, b):
    if b['card'] == 'progress': return progress_beat(i, b)
    if b['card'] == 'newsince': return newsince_beat(i, b)
    if b['card'] == 'checklist': return checklist_beat(i, b)
    im = card_img(b); v = VI.get(str(i)); vd = v['dur'] if v else 0; D = max(b.get('min', 0), (VLEAD + vd + VTAIL + 0.4) if v else 0) or 3.6
    if b.get('step'): im = im.copy(); SB.draw(ImageDraw.Draw(im, 'RGBA'), b['step'], tuple(MO.get('blue') or [40, 90, 200]))
    bgim = Image.new('RGB', (VW, VH), BG); fade = 0.4
    def make(t): return Image.blend(bgim, im, min(1.0, t / fade)) if fade and t < fade else im
    return D, make, [], VLEAD + 0.3, D

# ── the map push, the title over it, the morph (the match cut), the closing image ──
RNG = np.random.default_rng(20261214)
def grain(g, s=5):
    a = np.asarray(g, dtype=np.int16); a = a + RNG.normal(0, s, a.shape[:2]).astype(np.int16)[..., None]; return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
Image.MAX_IMAGE_PIXELS = None; MAPIM = Image.open(MO['map']).convert('RGB')
U, S_ = np.array(MO['u']), MO['S']; Z = MO['Z']   # Part VI: the push speed and zoom fixed in morph.py (take V's camera is still; the map is 1265 px wide)
ROLL = 0.0                                          # north up: the Force lines run down to the beaches as printed
HEAD_AT = np.array(MO['B'][-1], float)              # at the morph's start the Force line's head sits on take V's model base
VIG = None
def vignette():
    global VIG
    if VIG is None: yy, xx = np.mgrid[0:VH, 0:VW]; r = np.hypot((xx - VW / 2) / (VW / 2), (yy - VH / 2) / (VH / 2)); VIG = np.clip(1.0 - 0.35 * np.clip(r - 0.55, 0, 1) ** 1.4, 0.55, 1.0)[..., None]
    return VIG
T_M = None   # the map clock's morph start (set by the opening beat: its length + the title hold)
def mapview(tau):
    """the map at map-clock tau: the view centre moves along the arrow at S_/Z map px per second; at tau = T_M the head is at HEAD_AT on screen"""
    R = np.radians(-ROLL); cr, sr = np.cos(R), np.sin(R)
    off = (HEAD_AT - np.array([VW / 2, VH / 2])) / Z; off_map = np.array([cr * off[0] + sr * off[1], -sr * off[0] + cr * off[1]])   # screen offset → map (inverse roll)
    c_end = np.array(MO['head']) - off_map; c = c_end + U * (S_ / Z) * (tau - T_M)
    half = int(np.hypot(VW, VH) / Z / 2) + 4
    crop = MAPIM.crop((int(c[0] - half), int(c[1] - half), int(c[0] + half), int(c[1] + half))).rotate(ROLL, resample=Image.BICUBIC, fillcolor=(245, 245, 245))
    sz = int(round(2 * half * Z)); crop = crop.resize((sz, sz), Image.BICUBIC); x0, y0 = (sz - VW) // 2, (sz - VH) // 2
    v = crop.crop((x0, y0, x0 + VW, y0 + VH)); a = (np.asarray(v, np.float32) * vignette()).astype(np.uint8); return Image.fromarray(a), c
def map_px(p, c):   # a map point → screen at view centre c
    R = np.radians(ROLL); cr, sr = np.cos(R), np.sin(R); q = (np.array(p, float) - c) * Z; return np.array([VW / 2 + cr * q[0] + sr * q[1], VH / 2 - sr * q[0] + cr * q[1]])
CAPM = 'Allied invasion force, 6 June 1944 · West Point atlas (USMA History Dept), public domain'
def opening_beat(i, b):   # 0a: the map, a slow push along the printed arrow (the view rolled so it runs level)
    global T_M
    v = VI.get(str(i)); vd = v['dur']; D = max(b.get('min', 0), 0.8 + vd + 1.2); T_M = D + 1.8
    def make(t):
        im, c = mapview(t); im = grain(im); a = min(1.0, t / 0.8); im = Image.blend(Image.new('RGB', (VW, VH), BG), im, a) if a < 1 else im
        if t > 0.6: ImageDraw.Draw(im, 'RGBA').text((40, 40), CAPM, font=SANS(24), fill=(30, 30, 40, int(220 * min(1.0, (t - 0.6) / 0.5))), anchor='la')
        return im
    log(f'§OPENING the map 0-{D:.2f}s: push along the arrow at {S_:.1f} px/s on screen (fixed), zoom {Z:.3f}, roll {ROLL:.1f}° (north up), the question {0.8:.2f}-{0.8 + vd:.2f}s')
    return D, make, [], 0.8, D
def poly(d, P, col, w):
    d.line([tuple(map(float, p)) for p in P], fill=col, width=w, joint='curve')
def morph_beat(i, b):   # 0b: the title over the moving map (1.8 s) → the Force line → take V's model axis, the map → take V's footage
    T_TITLE, T_I = 1.8, 2.6; D0 = T_M - T_TITLE
    title = Image.open(os.path.join(W, 'cards', 'title_rgba.png')).convert('RGBA')
    t0s = mark('V', 'open_view')['t']; pxs = np.array(MO['pxs'], float)
    N = MO['N']; Bs = np.array(MO['B'], float)
    def arrow_line(c): tl, hd = map_px(MO['tail'], c), map_px(MO['head'], c); s_ = np.linspace(0, 1, N)[:, None]; return tl + (hd - tl) * s_
    def ease(u): u = min(max(u, 0.0), 1.0); return u * u * (3 - 2 * u)
    def make(t):
        tau = D0 + t
        if t < T_TITLE:
            im, c = mapview(tau); im = grain(im); al = min(1.0, t / 0.35, (T_TITLE - t) / 0.35) if t < T_TITLE else 0
            dim = Image.blend(im, Image.new('RGB', (VW, VH), BG), 0.55 * al); dim.paste(title, (0, 0), Image.eval(title.getchannel('A'), lambda x: int(x * al))); return dim
        u = (t - T_TITLE) / T_I; e = ease(u); m_, c = mapview(tau); m_ = grain(m_); fr = load(frame_path('V', t0s + (t - T_TITLE))).copy()
        e2 = ease((u - 0.45) / 0.55)   # v2: the line lands on the step bar first (① lit), then the map gives way to the fitted model
        im = Image.blend(m_, fr, e2); A_ = arrow_line(c); d = ImageDraw.Draw(im, 'RGBA'); P_ = A_ + (BAR - A_) * ease(u / 0.6)
        if u > 0.35: SB.draw(d, 1, tuple(MO.get('blue') or [40, 90, 200]), int(255 * min(1.0, (u - 0.35) / 0.3)))
        poly(d, P_, tuple(MO.get('blue') or [40, 90, 200]) + (int(255 * (1 - max(0, u - 0.6) / 0.4)),), 6); return im
    bp = SB.bar_points(ImageDraw.Draw(Image.new('RGB', (VW, VH)))); BAR = np.c_[np.linspace(bp[0][0], bp[-1][0], N), np.full(N, bp[0][1])]
    log(f'§MORPH_BAR the Force line ({N} pts) lands on the step bar y={bp[0][1]:.0f} x={bp[0][0]:.0f}..{bp[-1][0]:.0f} (① lit), then take V\'s fitted model')
    D = T_TITLE + T_I + 0.6; _, cM = mapview(T_M); hd = map_px(MO['head'], cM)
    log(f'§MORPH_ARROW at the morph start the printed Force line\'s head is on screen at {hd.round(1).tolist()} (want take V\'s model base {HEAD_AT.round(1).tolist()})')
    log(f'§MORPH_PLAY title over the moving map {T_TITLE}s · the arrow line ({N} pts) → take V\'s model axis (top → base), drift {pxs.tolist()} px/s, {T_I}s · then the chart card (beat 1) · D={D:.2f}s')
    return D, make, [], 0.0, D
def closing_beat(i, b):   # 16: the round-tripped Duplex turning (take R's last frames), then the map
    a, z = mark('R', 'rt_orbit_start')['t'], mark('R', 'rt_orbit_end')['t']; P = z - a; XF, HOLD = 1.0, 2.2; D = P + XF + HOLD
    last = load(frame_path('R', z)).copy(); end = grain(mapview(T_M + 2.0)[0])
    def make(t):
        if t < P: return load(frame_path('R', a + t)).copy()
        if t < P + XF: return Image.blend(last, end, (t - P) / XF)
        al = min(1.0, max(0.0, (D - t) / 0.6)); return Image.blend(Image.new('RGB', (VW, VH), BG), end, al)
    log(f'§CLOSING the round-tripped Duplex turning {P:.2f}s (take R rt_orbit_start..rt_orbit_end) → the map {XF + HOLD:.1f}s')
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
