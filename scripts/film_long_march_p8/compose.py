#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption" v1 (prompts/FILM_REVIT_LONG_MARCH.md "PART VIII STORYBOARD v1"; FILM_NARRATION.md PLAYBOOK D + the house rules:
# split screen + REAL key sounds, the voice AFTER the return key, subtitles burned). Builds the film from: our cards (cards.py); the owner's stills held full-frame with the owner's card line
# (FINAL STILLS ORDER = intermissions); the app beats cut from each take's OWN screencast frames between its marks (frame ts = the page clock = the clock of the marks and key stamps),
# sped up only to fit the voice and then LABELLED; the terminal beats drawn from the REAL terminal records (take A term[], take C term.json), typed with the take's own key stamps
# (take C: seeded typing times, as Part VII), every output line at its real offset after the return key, the take's page beside it. ONE voice track (Kokoro), ONE key track (keys.py).
# Logs: §CUT · §CLIP · §VOICE_AT · §TERM_REPLAY · §KEYS · §SUBS · §MIX · §FILM_LEN. CPU only. Read the log; the exit code is not evidence.
# usage: python3 compose.py <work dir> <out.mp4>
import sys, os, json, subprocess, wave, glob, bisect
import numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import cards as CD
W, OUTF = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__)); FPS = 24; VW, VH = 1920, 1080
APP_W, APP_H, APP_X, APP_Y = 1600, 900, 160, 58
CUES = json.load(open(os.path.join(W, 'cues.json')))['beats']; VI = json.load(open(os.path.join(W, 'voice', 'voice_index.json')))
FG = json.load(open(os.path.join(W, 'figures.json'))); F = FG['figures']
STILLS = os.path.expanduser(os.environ.get('STILLS', '~/.cache/film_vault/shawshank'))
SEG = os.path.join(W, 'seg'); os.makedirs(SEG, exist_ok=True); HOME = os.path.expanduser('~')
FD = '/usr/share/fonts/truetype/dejavu/'; SANS = lambda n: ImageFont.truetype(FD + 'DejaVuSans.ttf', n); SANSB = lambda n: ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', n); MONO = lambda n: ImageFont.truetype(FD + 'DejaVuSansMono.ttf', n)
BG, CORAL, OFFW, GREY, BLUE, AMBER, GREEN = CD.BG, CD.CORAL, CD.OFFW, CD.GREY, CD.BLUE, CD.AMBER, CD.GREEN
def log(s): s = s.replace(HOME, '~'); print(s, flush=True)
ease = lambda u: (lambda u: u * u * (3 - 2 * u))(min(max(u, 0.0), 1.0))
# ── the takes ──
TAKES = {}
def take(tag):
    if tag not in TAKES:
        d = {'A': 'takeA', 'B': 'takeB', 'D': 'takeD', 'D2': 'takeD', 'D3': 'takeD', 'D4': 'takeD', 'E': 'takeE'}[tag]
        j = json.load(open(os.path.join(W, d, f'take_{tag}.json'))); fr = sorted(j['frames'], key=lambda x: x['ts'])
        j['_dir'] = os.path.join(W, d, 'frames'); j['_ts'] = [x['ts'] for x in fr]; j['_fr'] = fr; TAKES[tag] = j
    return TAKES[tag]
def mark(tag, name):
    m = next((m for m in take(tag)['marks'] if m['name'] == name), None)
    if m is None: raise SystemExit(f'§MARK_MISSING take {tag} mark {name}')
    return m['t']
_IC = {}
def frame_at(tag, t, size, crop=None):
    T = take(tag); i = max(0, bisect.bisect_right(T['_ts'], t) - 1); f = T['_fr'][i]['file']; k = (tag, f, size, crop)
    if k not in _IC:
        if len(_IC) > 160: _IC.clear()
        im = Image.open(os.path.join(T['_dir'], f)).convert('RGB')
        if crop: im = im.crop(tuple(crop))
        if size[0] == 'h':   # fit by height (the phone)
            h = size[1]; im = im.resize((int(im.size[0] * h / im.size[1]), h), Image.BICUBIC)
        else: im = im.resize(size, Image.BICUBIC)
        _IC[k] = im
    return _IC[k]
STRIP = {i: Image.open(os.path.join(W, 'cards', f'strip{i}.png')).convert('RGB') for i in range(1, 11)}
CARDS = {n: Image.open(os.path.join(W, 'cards', n + '.png')).convert('RGB') for n in ['title', 'credit'] + [os.path.basename(p)[:-4] for p in sorted(glob.glob(os.path.join(W, 'cards', 'priorart*.png')))]}
def chip(d, xy, txt, col=OFFW, size=30, anchor='ra'):
    f = SANSB(size); b = d.textbbox(xy, txt, font=f, anchor=anchor); d.rounded_rectangle([b[0] - 14, b[1] - 9, b[2] + 14, b[3] + 9], 10, fill=(11, 15, 23, 225)); d.text(xy, txt, font=f, fill=col, anchor=anchor)
def base(ch):
    im = Image.new('RGB', (VW, VH), BG)
    if ch: im.paste(STRIP[ch], (0, 0))
    return im
def vdur(i): v = VI.get(str(i)); return v['dur'] if v else 0.0
# ── beats ──
def beat_title(i, b):
    D = max(b.get('min', 0), 0.6 + vdur(i) + 0.9); C = CARDS['title']
    def make(t): a = min(1.0, t / 0.6, (D - t) / 0.4); return Image.blend(Image.new('RGB', (VW, VH), BG), C, max(0.0, a)) if a < 1 else C
    return D, make, [], 0.6
_SC = {}
def still_img(name):
    if name not in _SC: _SC[name] = Image.open(os.path.join(STILLS, name)).convert('RGB')
    return _SC[name]
def beat_still(i, b):
    lead = 0.6; D = max(b.get('min', 0), lead + vdur(i) + 0.8); im0 = still_img(b['still']); w0, h0 = im0.size
    line = CD.card_line(b['card']) if b.get('card') else None
    def make(t):
        z = 1.0 + 0.05 * (t / max(D, 0.1)); w, h = w0 / z, h0 / z; box = (w0 / 2 - w / 2, h0 / 2 - h / 2, w0 / 2 + w / 2, h0 / 2 + h / 2)
        sh = VH; sw = int(w0 * sh / h0)
        if sw > VW: sw = VW; sh = int(h0 * sw / w0)
        pic = im0.resize((sw, sh), Image.BICUBIC, box=box); im = Image.new('RGB', (VW, VH), (0, 0, 0)); im.paste(pic, ((VW - sw) // 2, (VH - sh) // 2))
        a = min(1.0, t / 0.4, (D - t) / 0.3)
        if a < 1: im = Image.blend(Image.new('RGB', (VW, VH), (0, 0, 0)), im, max(0.0, a))
        if line is not None and t >= lead - 0.3:
            r = line.im.copy(); al = ease((t - lead + 0.3) / 0.5) * min(1.0, max(0.0, (D - t) / 0.3)); r.putalpha(r.getchannel('A').point(lambda x: int(x * al)))
            o = im.convert('RGBA'); o.alpha_composite(r, (0, 30)); im = o.convert('RGB')
        return im
    return D, make, [], lead
def clip_plan(b, need):
    """the clips' film plan: [(tag, t0, t1, speed, label)] + D. 'fit' clips share one speed >= 1 so the clips fill the voice span"""
    cl = []
    for c in b['clips']:
        tag, m0, m1, o0, o1, sp = c[:6]; t0 = mark(tag, m0) + o0; t1 = mark(tag, m1) + o1
        if t1 <= t0: raise SystemExit(f'§CLIP_EMPTY beat {b["id"]} {c}')
        cl.append([tag, t0, t1, sp, c[6] if len(c) > 6 else None, tuple(c[7]) if len(c) > 7 and c[7] else None])
    fixed = sum((c[2] - c[1]) / c[3] for c in cl if c[3] != 'fit'); fitn = sum(c[2] - c[1] for c in cl if c[3] == 'fit')
    s = max(1.0, fitn / max(need - fixed, 1.0)) if fitn else 1.0
    for c in cl:
        if c[3] == 'fit': c[3] = s
    D = max(need, sum((c[2] - c[1]) / c[3] for c in cl), b.get('min', 0))
    return cl, D
def beat_app(i, b):
    lead = 0.6; need = lead + vdur(i) + 0.9; keys = []
    if b.get('keys'):   # typed in the app: the take's own key stamps inside the clip; the voice starts after the last key
        cl, D = clip_plan(b, need); tag, t0, t1, sp = cl[0][:4]
        ks = [k for k in take(b['keys'])['keys'] if t0 <= k['t'] <= t1]; keys = [{'t': round((k['t'] - t0) / sp, 4), 'k': k['k']} for k in ks]
        lead = max(lead, (keys[-1]['t'] + 0.5) if keys else lead); need = lead + vdur(i) + 0.9
    cl, D = clip_plan(b, need); starts = []; acc = 0.0
    for c in cl: starts.append(acc); acc += (c[2] - c[1]) / c[3]
    phone = b.get('phone'); ch = b.get('ch')
    for c, s0 in zip(cl, starts): log(f'§CLIP beat={b["id"]} take={c[0]} real={c[2] - c[1]:.2f}s speed=x{c[3]:.2f} film={s0:.2f}-{s0 + (c[2] - c[1]) / c[3]:.2f}s' + (f' label="{c[4]}"' if c[4] else '') + (f' zoom={c[5]}' if c[5] else ''))
    def make(t):
        k = max(j for j in range(len(cl)) if starts[j] <= t) if t >= 0 else 0; c = cl[k]; tt = min(c[1] + (t - starts[k]) * c[3], c[2])
        im = base(ch)
        if phone:
            fr = frame_at(c[0], tt, ('h', APP_H - 20)); x = (VW - fr.size[0]) // 2; d = ImageDraw.Draw(im)
            d.rounded_rectangle([x - 16, APP_Y - 6, x + fr.size[0] + 16, APP_Y + fr.size[1] + 26], 28, fill=(30, 34, 44), outline=(80, 88, 104), width=3); im.paste(fr, (x, APP_Y + 10))
            d.text((x + fr.size[0] + 60, APP_Y + 60), 'phone (Pixel 7 size)', font=SANS(26), fill=GREY, anchor='la')
        elif c[5]:   # a zoom on a region of the take's frame (logged in §CLIP), letterboxed
            cw_, ch_ = c[5][2] - c[5][0], c[5][3] - c[5][1]; sc = min(APP_W / cw_, APP_H / ch_); sz = (int(cw_ * sc), int(ch_ * sc)); fr = frame_at(c[0], tt, sz, c[5])
            im.paste(fr, (APP_X + (APP_W - sz[0]) // 2, APP_Y + (APP_H - sz[1]) // 2))
        else: im.paste(frame_at(c[0], tt, (APP_W, APP_H)), (APP_X, APP_Y))
        if c[3] > 1.5 or c[4]:
            d = ImageDraw.Draw(im, 'RGBA'); lab = (c[4] or 'sped up x{sp:.0f}').format(secs=f"{F.get('convert_s') or 0:.0f}", sp=c[3])
            if c[4] and c[3] > 1.5: lab += f'  ·  x{c[3]:.0f}'
            chip(d, (APP_X + APP_W - 20, APP_Y + 20), lab, AMBER, 28, 'ra')
        return im
    return D, make, keys, lead
# the terminal beats
TA = take('A')['term'] if os.path.exists(os.path.join(W, 'takeA', 'take_A.json')) else []
TC = json.load(open(os.path.join(W, 'takeC', 'term.json')))
TL, TT, TR_, TB = 20, 150, 1130, 930; PGX, PGW = 1150, 750; PGH = int(PGW * 9 / 16)
def wrapc(txt, n):
    return [txt[i:i + n] for i in range(0, len(txt), n)] or ['']
def draw_term(im, hist, cur_shown, cur_out, cursor_on, title):
    d = ImageDraw.Draw(im, 'RGBA'); d.rounded_rectangle([TL, TT, TR_, TB], 14, fill=(13, 17, 23), outline=(60, 70, 90), width=2); d.rectangle([TL + 2, TT + 2, TR_ - 2, TT + 44], fill=(28, 34, 46))
    for j, c in enumerate(((255, 95, 86), (255, 189, 46), (39, 201, 63))): d.ellipse([TL + 18 + j * 30, TT + 14, TL + 34 + j * 30, TT + 30], fill=c)
    d.text((TL + 130, TT + 23), title, font=SANS(20), fill=GREY, anchor='lm')
    f = MONO(21); cw = d.textlength('M', font=f); ncol = int((TR_ - TL - 50) / cw); lh = 31; x = TL + 24
    rows = []
    for cmd, outs in hist + [(cur_shown, cur_out)]:
        if cmd is None: continue
        for k, part in enumerate(wrapc('$ ' + cmd, ncol)): rows.append((part, 'cmd', k == 0))
        for o in outs:
            for part in wrapc(o, ncol): rows.append((part, 'out', False))
    maxr = int((TB - TT - 70) / lh); rows = rows[-maxr:]; y = TT + 62
    for txt, kind, first in rows:
        if kind == 'cmd' and first: d.text((x, y), '$ ', font=f, fill=GREEN, anchor='la'); d.text((x + 2 * cw, y), txt[2:], font=f, fill=OFFW, anchor='la')
        elif kind == 'cmd': d.text((x, y), txt, font=f, fill=OFFW, anchor='la')
        else: d.text((x, y), txt, font=f, fill=GREEN if txt.endswith(': OK') or 'unchanged' in txt else (AMBER if 'refused' in txt else (BLUE if txt.startswith('§') else OFFW)), anchor='la')
        y += lh
    if cursor_on:
        last = rows[-1][0] if rows else '$ '; cx = x + len(last) * cw; cy = y - lh
        if not rows: cx, cy = x, TT + 62
        d.rectangle([cx + 2, cy + 3, cx + 12, cy + 25], fill=OFFW)
DLG = (640, 390, 1280, 690)   # the Vault dialog's box in take A's 1920x1080 frame (measured on the frames, the dialog is centred)
def page_box(im, tag, t, caption, crop=None):
    sz = (PGW, int(PGW * (crop[3] - crop[1]) / (crop[2] - crop[0]))) if crop else (PGW, PGH)
    fr = frame_at(tag, t, sz, crop); y = TT + 40; im.paste(fr, (PGX, y)); d = ImageDraw.Draw(im, 'RGBA'); d.rectangle([PGX - 1, y - 1, PGX + PGW, y + sz[1]], outline=(60, 70, 90), width=2)
    d.text((PGX, y + sz[1] + 22), caption, font=SANSB(24), fill=OFFW, anchor='la')
def beat_term(i, b):
    vd = vdur(i); ch = b.get('ch')
    if b['cmd'] == 'C':
        shown = TC['shown']; outs = TC['lines']; title = "terminal  ·  the Modeller's save-back request, sent by hand"; cap = 'the same request as Export ▸ Save back to Revit…'
        pt = mark('B', b['page_mark']) + 0.6
        if b['phase'] == 'ask':
            lead = 0.6; D = lead + vd + 0.7
            def make(t):
                im = base(ch); draw_term(im, [], None, [], int(t * 2) % 2 == 0, title); page_box(im, 'B', pt, cap); return im
            return D, make, [], lead
        rng = np.random.default_rng(20261216); keys = []; tt = 0.5; times = []
        for c_ in shown: tt += float(rng.uniform(0.05, 0.11)) + (0.05 if c_ in ' /' else 0.0); times.append(tt); keys.append({'t': round(tt, 4), 'k': 'k'})
        t_ret = tt + 0.45; keys.append({'t': round(t_ret, 4), 'k': 'r'}); outt = [(t_ret + o['t'], o['text']) for o in outs]; last = max(x[0] for x in outt)
        lead = outt[1][0] + 0.1 if len(outt) > 1 else last + 0.3; D = max(lead + vd + 0.8, last + 0.8)   # the voice answers as the refusal prints (no typing then)
        log(f'§TERM_REPLAY beat={b["id"]} take=C typed {len(shown)} chars (seeded times) return at {t_ret:.2f}s, output lines {len(outt)} at real offsets {outt[0][0]:.2f}-{last:.2f}s (real run {TC["real_seconds"]}s, not sped up), voice from {lead:.2f}s')
        def make(t):
            im = base(ch); n = sum(1 for x in times if x <= t); o = [txt for (x, txt) in outt if x <= t]
            draw_term(im, [], shown[:n], o, (int(t * 2) % 2 == 0), title); page_box(im, 'B', pt, cap); return im
        return D, make, keys, lead
    # take A: the k-th real command; the earlier ones stay above it (the terminal's scrollback)
    k = b['cmd']; rec = TA[k]; T0 = rec['t_type'] - 0.25
    ks = [x for x in take('A')['keys'] if rec['t_type'] - 0.01 <= x['t'] <= rec['t_ret'] + 0.01]
    nk = sum(1 for x in ks if x['k'] == 'k')
    if nk != len(rec['shown']): log(f'§TERM_KEYS_MISMATCH cmd={k} keys={nk} chars={len(rec["shown"])}')
    kt = [x['t'] - T0 for x in ks if x['k'] == 'k']; t_ret = rec['t_ret'] - T0
    outs = [(l['t'] - T0, l['text']) for l in rec['lines'] if '§VAULT_CONVERT' not in l['text']]   # the convert line prints 110 s later: shown in beat 5's own label, not here
    endr = (rec.get('t_end') or rec['t_ret']) - T0; last = max([endr] + [o[0] for o in outs])
    lead = t_ret + 0.45; D = max(lead + vd + 0.6, last + 0.4) if b['say'] else last + 0.25   # the voice right AFTER the return key (the command runs under it; no typing then)
    nxt = (TA[k + 1]['t_type'] - 0.25 - T0) if k + 1 < len(TA) else None
    hist = [(r['shown'], [l['text'] for l in r['lines'] if '§VAULT_CONVERT' not in l['text']]) for r in TA[:k]]
    keys = [{'t': round(x['t'] - T0, 4), 'k': x['k']} for x in ks]
    log(f'§TERM_REPLAY beat={b["id"]} take=A cmd={k} typed {nk} chars (the take\'s own key stamps) return at {t_ret:.2f}s, output lines {len(outs)} at {[round(o[0], 2) for o in outs]}s, voice from {lead:.2f}s, D={D:.2f}s')
    t_allow = mark('A', 'install_clicked') + 0.6   # the dialog's own words right after Install (rvt_open.js: "… choose Allow …"; replaced by the wait counter 2 s later)
    if k == len(TA) - 1: log(f'§TERM_ALLOW beat={b["id"]} the voice holds take A frame at install_clicked+0.6 s (the dialog text with "choose Allow") from {lead:.2f}s')
    def make(t):
        im = base(ch); n = sum(1 for x in kt if x <= t); o = [txt for (x, txt) in outs if x <= t] if t >= t_ret else []
        draw_term(im, hist, rec['shown'][:n], o, (int(t * 2) % 2 == 0), 'terminal  ·  the instrument: downloaded, checked, run')
        if k == len(TA) - 1 and t >= lead - 0.2: page_box(im, 'A', t_allow, 'the Vault dialog, after Install', DLG)
        else: pt = T0 + (min(t, nxt) if nxt is not None else t); page_box(im, 'A', min(pt, mark('A', 'helper_found') - 0.3), 'the page: the Vault dialog, waiting', DLG)
        return im
    return D, make, keys, lead
def beat_interm(i, b): return beat_still(i, b)
def beat_card(i, b, name):
    D = b.get('min', 9.0); C = CARDS[name]
    def make(t): a = min(1.0, t / 0.5, (D - t) / 0.6); return Image.blend(Image.new('RGB', (VW, VH), BG), C, max(0.0, a)) if a < 1 else C
    return D, make, [], 0.0
def encode(path, D, make):
    n = int(round(D * FPS))
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{VW}x{VH}', '-r', str(FPS), '-i', '-', '-frames:v', str(n), '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', str(FPS), path], stdin=subprocess.PIPE)
    for k in range(n): p.stdin.write(make(k / FPS).convert('RGB').tobytes())
    p.stdin.close(); p.wait(); return n
def ass_time(t): return f'{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}'
def main():
    t, plan, keys, ev, vplace, chapters = 0.0, [], [], [], [], {}
    for i, b in enumerate(CUES):
        if b.get('cut'): log(f'§CUT beat={b["id"]} CUT ({b["cut"]})'); continue
        kind = b['kind']
        if kind == 'priorart':   # one beat per prior-art card
            names = sorted(n for n in CARDS if n.startswith('priorart'))
            for n in names:
                D, make, K, vs = beat_card(i, b, n); nfr = int(round(D * FPS)); D = nfr / FPS; path = os.path.join(SEG, f'b{i:02d}_{n}.mp4')
                if not os.environ.get('NOENC'): encode(path, D, make)
                plan.append(path); log(f'§CUT beat={b["id"]}{n[-1]} kind=priorart start={t:.3f} D={D:.3f} keys=0 voice=None'); t += D
            continue
        fn = {'title': beat_title, 'still': beat_still, 'interm': beat_interm, 'app': beat_app, 'term': beat_term}.get(kind)
        D, make, K, vs = fn(i, b) if fn else beat_card(i, b, 'credit')
        n = int(round(D * FPS)); D = n / FPS; path = os.path.join(SEG, f'b{i:02d}_{b["id"]}.mp4')
        if not os.environ.get('NOENC'): encode(path, D, make)
        plan.append(path)
        for k in K: keys.append({'t': round(t + k['t'], 4), 'k': k['k']})
        v = VI.get(str(i))
        if v:
            a0 = t + vs; vplace.append((a0, v['wav'], b['id']))
            for tu in v['turns']:
                if kind in ('title', 'still') and (tu['text'] == b.get('card') or kind == 'title'): continue   # the owner's line is ON the card: no second copy as a subtitle
                ev.append(f"Dialogue: 0,{ass_time(a0 + tu['start'])},{ass_time(a0 + tu['end'] + 0.25)},{tu['spk']},,0,0,0,,{tu['text']}")
            log(f'§VOICE_AT beat={b["id"]} start={a0:.2f} dur={v["dur"]:.2f} end={a0 + v["dur"]:.2f} (beat {t:.2f}+{vs:.2f})')
        if b.get('ch'): chapters.setdefault(b['ch'], t)
        log(f'§CUT beat={b["id"]} kind={kind} start={t:.3f} D={D:.3f} keys={len(K)} voice={(v or {}).get("dur")} ch={b.get("ch", "")}')
        t += D
    T = t; log(f'§FILM_LEN {T:.3f}s beats={len(plan)}'); log('§CHAPTERS ' + ' '.join(f'{c}={chapters[c]:.1f}s' for c in sorted(chapters)))
    lst = os.path.join(SEG, 'concat.txt'); open(lst, 'w').write(''.join(f"file '{p}'\n" for p in plan))
    pic = os.path.join(W, 'picture.mp4'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', pic], check=True)
    SR = 48000; V = np.zeros(int((T + 1) * SR))
    for a0, wav, bid in vplace:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
        a = np.frombuffer(raw, dtype='<f4').astype(np.float64); i0 = int(a0 * SR); V[i0:i0 + len(a)] += a[:len(V) - i0]
    V = V[:int(T * SR)]
    def wr(path, x): w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
    vraw = os.path.join(W, 'voice_raw.wav'); wr(vraw, V / (np.abs(V).max() or 1) * 0.7)
    vtrack = os.path.join(W, 'voice_track.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vraw, '-af', 'loudnorm=I=-16:TP=-2:LRA=11', '-ar', str(SR), '-ac', '1', vtrack], check=True)
    kj = os.path.join(W, 'keys.json'); json.dump(keys, open(kj, 'w')); ktrack = os.path.join(W, 'keys_track.wav')
    r = subprocess.run(['python3', os.path.join(HERE, 'keys.py'), kj, f'{T:.3f}', ktrack], capture_output=True, text=True); log(r.stdout.strip().replace('\n', ' | '))
    mix = os.path.join(W, 'mix.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vtrack, '-i', ktrack, '-filter_complex', '[0:a]aresample=48000[v];[1:a]aresample=48000,volume=-2dB[k];[v][k]amix=inputs=2:normalize=0,alimiter=limit=0.95:level=disabled[a]', '-map', '[a]', '-ar', '48000', '-ac', '2', mix], check=True)
    ass = os.path.join(W, 'film.ass'); open(ass, 'w').write(open(os.path.join(HERE, 'ass_head.txt')).read() + '\n'.join(ev) + '\n'); log(f'§SUBS lines={len(ev)} file={ass}')
    vo = os.path.join(W, 'voice_only.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pic, '-i', vtrack, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', vo], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pic, '-i', mix, '-vf', f'subtitles=filename={ass}', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', f'{T:.3f}', OUTF], check=True)
    log(f'§MIX out={OUTF} voice_only={vo} T={T:.3f}'); open(os.path.join(W, 'compose_plan.json'), 'w').write(json.dumps({'T': T, 'keys': keys, 'voice': vplace, 'chapters': chapters}, indent=0))
main()
