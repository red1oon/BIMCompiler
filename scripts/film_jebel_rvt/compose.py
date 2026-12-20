#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit Reusability CH 0" (bim-compiler prompts/FILM_JEBEL_RVT_TOUR.md FINAL SCRIPT), the cut. House rules: split screen + REAL key sounds, the voice AFTER the return key, subtitles burned,
# waits CUT. The app beats are cut from each take's OWN x11grab recording (frame times = wall clock = the clock of the take's marks and key stamps); the typed-command beat is drawn from the take's REAL terminal record.
# THE EDIT RULE (owner 2026-12-19): the progress bar of every open / save / reopen stays on screen as ONE held frame; the waiting frames are CUT; the recorded seconds are CAPTIONED on the held frame and stated by
# the voice, read from the take's own § lines. Every cut is listed: §EDIT_CUT (log) + edit_list.tsv (take, kind, cut from, cut to, real seconds removed, caption), so a stated time is never mistaken for screen time.
# Logs: §CUT · §CLIP · §HOLD · §EDIT_CUT · §VOICE_AT · §KEYS · §SUBS · §MIX · §FILM_LEN. CPU only. Read the log; the exit code is not evidence.
# usage: python3 compose.py <work dir> <out.mp4>
import sys, os, json, subprocess, wave, glob, re
import numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import cards as CD
W, OUTF = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__)); FPS = 24; VW, VH = 1920, 1080
APP_W, APP_H, APP_X, APP_Y = 1600, 900, 160, 58
CUES = json.load(open(os.path.join(W, 'cues.json')))['beats']; VI = json.load(open(os.path.join(W, 'voice', 'voice_index.json')))
F = json.load(open(os.path.join(W, 'figures.json')))['figures']
SEG = os.path.join(W, 'seg'); os.makedirs(SEG, exist_ok=True); HOME = os.path.expanduser('~')
FD = '/usr/share/fonts/truetype/dejavu/'; SANS = lambda n: ImageFont.truetype(FD + 'DejaVuSans.ttf', n); SANSB = lambda n: ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', n); MONO = lambda n: ImageFont.truetype(FD + 'DejaVuSansMono.ttf', n)
BG, CORAL, OFFW, GREY, BLUE, AMBER, GREEN = CD.BG, CD.CORAL, CD.OFFW, CD.GREY, CD.BLUE, CD.AMBER, CD.GREEN
EDITS = []
def log(s): s = s.replace(HOME, '~'); print(s, flush=True)
# ── the takes ──
TAKES = {}
def take(tag):
    if tag not in TAKES:
        d = os.path.join(W, 'take' + tag); j = json.load(open(os.path.join(d, f'take_{tag}.json'))); mkv = os.path.join(d, f'take_{tag}.mkv')
        j['_mkv'] = mkv; j['_T0'] = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=start_time', '-of', 'csv=p=0', mkv], capture_output=True, text=True).stdout.strip()); TAKES[tag] = j
    return TAKES[tag]
def marks(tag, name): return [m for m in take(tag)['marks'] if m['name'] == name]
def mark(tag, name):
    """a mark's time. 'x@y' selectors: 'bar@o1' = the bar mark with the most progress between o1_picked and o1_converted; 'stream@o1' = the loading-percentage status mark nearest the middle between o1_converted and o1_ready"""
    if name.startswith('bar:'):   # 'bar:<from mark>:<to mark>' = the bar mark with the most progress between them (any bar: open, save back)
        _, a, b = name.split(':'); a, b = mark(tag, a), mark(tag, b); ms = [m for m in marks(tag, 'bar') if a <= m['t'] <= b]
        if not ms: raise SystemExit(f'§MARK_MISSING take {tag} selector {name}: no bar mark in [{a:.1f},{b:.1f}]')
        ms2 = [m for m in ms if (m.get('state') or {}).get('now') not in (None, '')] or ms; return max(ms2, key=lambda m: float((m['state'] or {}).get('now') or 0))['t']
    if name.startswith('key1:'):   # 'key1:<mark>' = the first key stamp after that mark (the typed path starts there)
        a = mark(tag, name[5:]); ks = [k['t'] for k in take(tag)['keys'] if k['t'] >= a]
        if not ks: raise SystemExit(f'§MARK_MISSING take {tag} selector {name}: no key stamp after the mark')
        return ks[0]
    if name.startswith('stream:'):   # 'stream:<from>:<to>' = the loading-percentage status mark in the middle between two marks
        _, a, b = name.split(':'); a, b = mark(tag, a), mark(tag, b); ms = [m for m in marks(tag, 'stream') if a <= m['t'] <= b]
        if not ms: raise SystemExit(f'§MARK_MISSING take {tag} selector {name}: no stream mark in [{a:.1f},{b:.1f}]')
        return ms[len(ms) // 2]['t']
    if '@' in name:
        kind, oo = name.split('@'); a = mark(tag, oo + '_' + ('picked' if kind == 'bar' else 'converted')); b = mark(tag, oo + '_' + ('converted' if kind == 'bar' else 'ready'))
        ms = [m for m in marks(tag, kind) if a <= m['t'] <= b]
        if not ms: raise SystemExit(f'§MARK_MISSING take {tag} selector {name}: no {kind} mark in [{a:.1f},{b:.1f}]')
        if kind == 'bar':
            ms = [m for m in ms if (m.get('state') or {}).get('now') not in (None, '')] or ms; return max(ms, key=lambda m: float((m['state'] or {}).get('now') or 0))['t']
        return ms[len(ms) // 2]['t']
    m = marks(tag, name)
    if not m: raise SystemExit(f'§MARK_MISSING take {tag} mark {name}')
    return m[0]['t']
_FC = {}
def still(tag, t, size, crop=None):
    k = (tag, round(t, 2), size, crop)
    if k not in _FC:
        T = take(tag); vf = ([f'crop={crop[2] - crop[0]}:{crop[3] - crop[1]}:{crop[0]}:{crop[1]}'] if crop else []) + ([f'scale={size[0]}:{size[1]}:force_original_aspect_ratio=decrease', f'pad={size[0]}:{size[1]}:(ow-iw)/2:(oh-ih)/2:color=0x0b0f17'] if crop else [f'scale={size[0]}:{size[1]}'])
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{max(t - T["_T0"], 0):.3f}', '-i', T['_mkv'], '-frames:v', '1', '-vf', ','.join(vf), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
        if len(_FC) > 60: _FC.clear()
        _FC[k] = Image.frombytes('RGB', size, raw) if len(raw) == size[0] * size[1] * 3 else Image.new('RGB', size, BG)
    return _FC[k]
def frames(tag, t0, t1, speed, size, crop=None):
    """the take's own frames from wall time t0 to t1, played at `speed`, 24 fps, as PIL images (a generator: a beat may be a minute long)"""
    T = take(tag); dur = t1 - t0; vf = [f'setpts=(PTS-STARTPTS)/{speed}', f'fps={FPS}'] + ([f'crop={crop[2] - crop[0]}:{crop[3] - crop[1]}:{crop[0]}:{crop[1]}'] if crop else []) + ([f'scale={size[0]}:{size[1]}:force_original_aspect_ratio=decrease', f'pad={size[0]}:{size[1]}:(ow-iw)/2:(oh-ih)/2:color=0x0b0f17'] if crop else [f'scale={size[0]}:{size[1]}'])
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{max(t0 - T["_T0"], 0):.3f}', '-t', f'{dur:.3f}', '-i', T['_mkv'], '-vf', ','.join(vf), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    n = size[0] * size[1] * 3
    try:
        while True:
            b = p.stdout.read(n)
            if len(b) < n: break
            yield Image.frombytes('RGB', size, b)
    finally:
        p.kill(); p.stdout.close(); p.wait()   # killed first: no 'broken pipe' noise from an ffmpeg still writing to a closed pipe
def chip(d, xy, txt, col=OFFW, size=30, anchor='ra'):
    f = SANSB(size); b = d.textbbox(xy, txt, font=f, anchor=anchor); d.rounded_rectangle([b[0] - 14, b[1] - 9, b[2] + 14, b[3] + 9], 10, fill=(11, 15, 23, 230)); d.text(xy, txt, font=f, fill=col, anchor=anchor)
CARDS = {os.path.basename(p)[:-4]: Image.open(p).convert('RGB') for p in glob.glob(os.path.join(W, 'cards', '*.png'))}
def vdur(i): v = VI.get(str(i)); return v['dur'] if v else 0.0
def fmt(s, **kw): return s.format(**kw, **{k: (f'{v:.1f}' if isinstance(v, float) else v) for k, v in F.items() if not isinstance(v, (list, dict, bool))})
# ── a beat = a list of segments → frames; D = max(segments, voice) with the last frame held ──
def seg_plan(b, i):
    """plans the beat's segments without decoding a frame: each gets its exact frame count; returns (plan, keys, lead)"""
    plan = []; keys = []; t = 0.0; segs = b['segs']; fixed = 0.0; lead = 0.6
    for s in segs:
        if s['type'] == 'clip' and s.get('speed') != 'fit': fixed += (mark(s['take'], s['to']) + s.get('o1', 0) - mark(s['take'], s['from']) - s.get('o0', 0)) / s.get('speed', 1.0)
        elif s['type'] == 'hold': fixed += s['dur']
    first_clip = next((x for x in segs if x['type'] == 'clip'), None); SEG_T[b['id']] = []
    for s in segs:
        SEG_T[b['id']].append(t)   # v2.1: where each segment starts on the beat clock (a voice turn may be pinned to it: cue 'turn_at')
        if s['type'] == 'clip':
            tag = s['take']; a = mark(tag, s['from']) + s.get('o0', 0); z = mark(tag, s['to']) + s.get('o1', 0); sp = s.get('speed', 1.0)
            if z <= a: raise SystemExit(f'§CLIP_EMPTY beat {b["id"]} {s}')
            if sp == 'fit':
                need = max(b.get('min', 0), 0.6 + vdur(i) + 0.9) - fixed; sp = min(max(1.0, (z - a) / max(need, 1.0)), b.get('maxspeed', 4.0))
            n = int(round((z - a) / sp * FPS)); lab = fmt(s['label']) if s.get('label') else None
            if s.get('keys'):   # the take's own key stamps inside the clips flagged keys (the typed chooser path / the typed instrument); (the chooser's typed path), placed on the film clock; the voice starts after the last one
                ks = [k for k in take(tag)['keys'] if a <= k['t'] <= z]; keys += [{'t': round(t + (k['t'] - a) / sp, 4), 'k': k['k']} for k in ks]
            plan.append({'type': 'clip', 'tag': tag, 'a': a, 'z': z, 'sp': sp, 'n': n, 'lab': lab, 'crop': tuple(s['crop']) if s.get('crop') else None, 'from': s['from'], 'to': s['to'], 't': t})
            log(f'§CLIP beat={b["id"]} take={tag} {s["from"]}→{s["to"]} real={z - a:.2f}s speed=x{sp:.2f} film={t:.2f}-{t + n / FPS:.2f}s' + (f' label="{lab}"' if lab else '')); t += n / FPS
        elif s['type'] == 'hold':
            tag = s['take']; at = mark(tag, s['at']) + s.get('o', 0); lab = fmt(s['label']); n = int(round(s['dur'] * FPS))
            plan.append({'type': 'hold', 'tag': tag, 'at': at, 'n': n, 'lab': lab, 'badge': s.get('badge'), 'crop': tuple(s['crop']) if s.get('crop') else None}); log(f'§HOLD beat={b["id"]} take={tag} at={s["at"]} dur={s["dur"]:.2f}s label="{lab}"'); t += n / FPS
        elif s['type'] == 'cut':   # the logged cut between two clips: the real seconds removed (a→b of the take) and why
            tag = s['take']; a = mark(tag, s['from']) + s.get('o0', 0); z = mark(tag, s['to']) + s.get('o1', 0)
            if z <= a: log(f'§EDIT_CUT_EMPTY beat={b["id"]} {s["from"]}→{s["to"]}: nothing to remove ({z - a:.1f}s)'); continue
            EDITS.append({'beat': b['id'], 'take': tag, 'kind': s['kind'], 'from_mark': s['from'], 'to_mark': s['to'], 'cut_s': round(z - a, 1), 'caption': fmt(s['caption']), 'film_t': round(t, 2)})
            log(f'§EDIT_CUT beat={b["id"]} take={tag} kind={s["kind"]} cut={s["from"]}→{s["to"]} removed={z - a:.1f}s of real time; film_t={t:.2f}s caption="{fmt(s["caption"])}"')
    return plan, keys, lead
def iter_plan(plan):
    for p in plan:
        if p['type'] == 'clip':
            c = 0; last = None
            for im in frames(p['tag'], p['a'], p['z'], p['sp'], (APP_W, APP_H), p['crop']):
                if c >= p['n']: break
                if p['lab'] or p['sp'] > 1.4:
                    im = im.copy(); d = ImageDraw.Draw(im, 'RGBA'); chip(d, (APP_W - 20, 20), (p['lab'] + ('  ·  x%.0f' % p['sp'] if p['sp'] > 1.4 else '')) if p['lab'] else 'sped up x%.0f' % p['sp'], AMBER, 26, 'ra')
                last = im; c += 1; yield im
            while c < p['n'] and last is not None: c += 1; yield last
        else:
            im = still(p['tag'], p['at'], (APP_W, APP_H), p['crop']).copy(); d = ImageDraw.Draw(im, 'RGBA'); chip(d, (APP_W // 2, 56), p['lab'], AMBER, 34, 'ma')
            if p.get('badge'):   # v2: BEFORE / AFTER, large, on the two snapshots that replace each other (owner 2026-12-20)
                col = (255, 120, 90) if p['badge'] == 'BEFORE' else (110, 230, 140); f2 = SANSB(96); bb = d.textbbox((60, 130), p['badge'], font=f2, anchor='la'); d.rounded_rectangle([bb[0] - 26, bb[1] - 18, bb[2] + 26, bb[3] + 18], 16, fill=(11, 15, 23, 235), outline=col, width=5); d.text((60, 130), p['badge'], font=f2, fill=col, anchor='la')
            for _ in range(p['n']): yield im
SEG_T = {}
def turn_slots(i, b, lead):
    """v2.1 (W-FILM-SPOT-SYNC): each voice turn's (start on the beat clock, wav from, wav to). Default = the beat's voice as one piece from lead.
    cue 'turn_at' {turn index: segment index} pins a turn to the start of that segment (never before the previous turn's end + 0.3 s), so a sentence
    plays over the frames it describes; an unpinned turn keeps its gap to the turn before it. (v2 run: the spot beat's 'Before… After…' was said
    during the zoom, then 18.2 s of BEFORE / AFTER frames ran silent: §CHK_SILENCE FAIL 241.96-260.15.)"""
    v = VI.get(str(i))
    if not v: return []
    T = v['turns']; pins = {int(k): int(x) for k, x in (b.get('turn_at') or {}).items()}; out = []; prev_end = None
    for k, tu in enumerate(T):
        w0 = tu['start']; w1 = T[k + 1]['start'] if k + 1 < len(T) else v['dur']
        if k == 0 and k not in pins: at = lead
        elif k in pins: at = max(SEG_T[b['id']][pins[k]], (prev_end + 0.3) if prev_end is not None else lead)
        else: at = prev_end + (tu['start'] - T[k - 1]['end'])
        out.append((round(at, 3), w0, w1, tu)); prev_end = at + (tu['end'] - tu['start'])
    return out
def beat_app(i, b):
    plan, keys, lead = seg_plan(b, i); need = lead + vdur(i) + 0.9
    if keys: lead = max(lead, keys[-1]['t'] + 0.5); need = lead + vdur(i) + 0.9
    if b.get('turn_at'): sl = turn_slots(i, b, lead); need = max(need, max(a + (tu['end'] - tu['start']) for a, w0, w1, tu in sl) + 0.9)
    tot = sum(p['n'] for p in plan); D = max(tot / FPS, need, b.get('min', 0)); n = int(round(D * FPS))
    def gen():
        c = 0; last = None
        for im in iter_plan(plan):
            if c >= n: break
            f = Image.new('RGB', (VW, VH), BG); f.paste(im, (APP_X, APP_Y)); last = f; c += 1; yield f
        while c < n and last is not None: c += 1; yield last
    return n / FPS, gen, keys, lead
def beat_card(i, b):
    C = CARDS[b['card']]; lead = b.get('lead', 0.6); D = max(b.get('min', 0), lead + vdur(i) + 0.8); n = int(round(D * FPS))
    def gen():
        for k in range(n):
            t = k / FPS; a = min(1.0, t / 0.5, (D - t) / 0.5); yield (Image.blend(Image.new('RGB', (VW, VH), BG), C, max(0.0, a)) if a < 1 else C)
    return n / FPS, gen, [], lead
# the terminal beat: the take's one REAL command (the instrument), typed with the take's own key stamps, the page beside / below it
TL, TT, TR_, TB_ = 40, 30, 1880, 340
def draw_term(im, shown, outs, cursor_on):
    d = ImageDraw.Draw(im, 'RGBA'); d.rounded_rectangle([TL, TT, TR_, TB_], 14, fill=(13, 17, 23), outline=(60, 70, 90), width=2); d.rectangle([TL + 2, TT + 2, TR_ - 2, TT + 40], fill=(28, 34, 46))
    for j, c in enumerate(((255, 95, 86), (255, 189, 46), (39, 201, 63))): d.ellipse([TL + 18 + j * 30, TT + 12, TL + 34 + j * 30, TT + 28], fill=c)
    d.text((TL + 130, TT + 21), 'terminal  ·  the local instrument, started on this computer', font=SANS(20), fill=GREY, anchor='lm')
    f = MONO(25); cw = d.textlength('M', font=f); ncol = int((TR_ - TL - 50) / cw); lh = 34; x = TL + 24; y = TT + 56
    rows = [('$ ' + shown[k:k + ncol - 2], 'cmd', k == 0) for k in range(0, max(len(shown), 1), ncol - 2)] if shown is not None else []
    for o in outs: rows += [(o[k:k + ncol], 'out', False) for k in range(0, len(o), ncol)]
    rows = rows[-int((TB_ - TT - 64) / lh):]
    for txt, kind, first in rows:
        if kind == 'cmd' and first: d.text((x, y), '$ ', font=f, fill=GREEN, anchor='la'); d.text((x + 2 * cw, y), txt[2:], font=f, fill=OFFW, anchor='la')
        elif kind == 'cmd': d.text((x, y), txt, font=f, fill=OFFW, anchor='la')
        else: d.text((x, y), txt, font=f, fill=BLUE if txt.startswith('§') else OFFW, anchor='la')
        y += lh
    if cursor_on and rows:
        last = rows[-1][0]; d.rectangle([x + len(last) * cw + 2, y - lh + 3, x + len(last) * cw + 14, y - lh + 28], fill=OFFW)
def beat_term(i, b):
    tag = b['take']; rec = take(tag)['term'][0]; T0 = rec['t_type'] - 0.3; vd = vdur(i)
    ks = [x for x in take(tag)['keys'] if rec['t_type'] - 0.01 <= x['t'] <= rec['t_ret'] + 0.01]; nk = sum(1 for x in ks if x['k'] == 'k')
    if nk != len(rec['shown']): log(f'§TERM_KEYS_MISMATCH keys={nk} chars={len(rec["shown"])}')
    kt = [x['t'] - T0 for x in ks if x['k'] == 'k']; t_ret = rec['t_ret'] - T0; outs = [(l['t'] - T0, l['text']) for l in rec['lines'] if l['t'] - T0 < t_ret + 30]
    lead = t_ret + 0.45; D = max(lead + vd + 0.8, outs[-1][0] + 1.5 if outs else 0); keys = [{'t': round(x['t'] - T0, 4), 'k': x['k']} for x in ks]; n = int(round(D * FPS))
    log(f'§TERM_REPLAY beat={b["id"]} take={tag} typed {nk} chars (the take\'s own key stamps) return at {t_ret:.2f}s, output lines {len(outs)}, voice from {lead:.2f}s, D={D:.2f}s')
    PW = 1120; PH = 630; PX = (VW - PW) // 2; PY = 360
    fr_it = frames(tag, rec['t_type'] - 0.3, rec['t_type'] - 0.3 + D, 1.0, (PW, PH))
    def gen():
        lastp = None
        for k in range(n):
            lastp = next(fr_it, lastp)
            t = k / FPS; im = Image.new('RGB', (VW, VH), BG); m = sum(1 for x in kt if x <= t); o = [txt for (x, txt) in outs if x <= t] if t >= t_ret else []
            draw_term(im, rec['shown'][:m], o, int(t * 2) % 2 == 0); im.paste(lastp, (PX, PY)) if lastp is not None else None; d = ImageDraw.Draw(im, 'RGBA'); d.rectangle([PX - 1, PY - 1, PX + PW, PY + PH], outline=(60, 70, 90), width=2); yield im
    return n / FPS, gen, keys, lead
def encode(path, n, gen):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{VW}x{VH}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', str(FPS), path], stdin=subprocess.PIPE)
    c = 0
    for im in gen(): p.stdin.write(im.convert('RGB').tobytes()); c += 1
    p.stdin.close(); p.wait(); return c
def ass_time(t): return f'{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}'
def main():
    t, plan, keys, ev, vplace, chapters = 0.0, [], [], [], [], {}
    for i, b in enumerate(CUES):
        if b.get('cut'): log(f'§CUT beat={b["id"]} CUT ({b["cut"]})'); continue
        kind = b['kind']; D, gen, K, vs = {'card': beat_card, 'app': beat_app, 'term': beat_term}[kind](i, b); n = int(round(D * FPS)); path = os.path.join(SEG, f'b{i:02d}_{b["id"]}.mp4')
        if not os.environ.get('NOENC'): encode(path, n, gen)
        plan.append(path)
        for k in K: keys.append({'t': round(t + k['t'], 4), 'k': k['k']})
        v = VI.get(str(i))
        if v and b.get('turn_at'):
            for k, (at, w0, w1, tu) in enumerate(turn_slots(i, b, vs)):
                a0 = t + at; vplace.append((a0, v['wav'], b['id'], w0, w1))
                if not b.get('nosub'): ev.append(f"Dialogue: 0,{ass_time(a0)},{ass_time(a0 + tu['end'] - tu['start'] + 0.25)},{tu['spk']},,0,0,0,,{tu['text']}")
                seg = {int(x): int(y) for x, y in b['turn_at'].items()}.get(k)
                log(f'§VOICE_TURN_AT beat={b["id"]} turn={k} start={a0:.2f} dur={tu["end"] - tu["start"]:.2f} end={a0 + tu["end"] - tu["start"]:.2f} ' + (f'pinned=seg{seg}@{t + SEG_T[b["id"]][seg]:.2f}' if seg is not None else 'follows'))
            log(f'§VOICE_AT beat={b["id"]} start={t + vs:.2f} dur={v["dur"]:.2f} end={a0 + tu["end"] - tu["start"]:.2f} (beat {t:.2f}+{vs:.2f}) turns_pinned={len(b["turn_at"])}')
        elif v:
            a0 = t + vs; vplace.append((a0, v['wav'], b['id'], 0.0, v['dur']))
            for tu in v['turns']:
                if b.get('nosub'): continue
                ev.append(f"Dialogue: 0,{ass_time(a0 + tu['start'])},{ass_time(a0 + tu['end'] + 0.25)},{tu['spk']},,0,0,0,,{tu['text']}")
            log(f'§VOICE_AT beat={b["id"]} start={a0:.2f} dur={v["dur"]:.2f} end={a0 + v["dur"]:.2f} (beat {t:.2f}+{vs:.2f})')
        if b.get('ch') and b['ch'] not in chapters: chapters[b['ch']] = t
        log(f'§CUT beat={b["id"]} kind={kind} start={t:.3f} D={n / FPS:.3f} keys={len(K)} voice={(v or {}).get("dur")} ch={b.get("ch", "")}'); t += n / FPS
    T = t; log(f'§FILM_LEN {T:.3f}s beats={len(plan)}'); log('§CHAPTERS ' + ' '.join(f'{c}={chapters[c]:.1f}s' for c in sorted(chapters)))
    with open(os.path.join(W, 'edit_list.tsv'), 'w') as fh:
        fh.write('beat\ttake\tkind\tcut_from_mark\tcut_to_mark\treal_seconds_removed\tfilm_t\tcaption\n')
        for e in EDITS: fh.write(f"{e['beat']}\t{e['take']}\t{e['kind']}\t{e['from_mark']}\t{e['to_mark']}\t{e['cut_s']}\t{e['film_t']}\t{e['caption']}\n")
    log(f'§EDIT_LIST cuts={len(EDITS)} real_seconds_removed={sum(e["cut_s"] for e in EDITS):.1f} file={os.path.join(W, "edit_list.tsv")}')
    lst = os.path.join(SEG, 'concat.txt'); open(lst, 'w').write(''.join(f"file '{p}'\n" for p in plan)); pic = os.path.join(W, 'picture.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', pic], check=True)
    SR = 48000; V = np.zeros(int((T + 1) * SR))
    for a0, wav, bid, w0, w1 in vplace:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
        a = np.frombuffer(raw, dtype='<f4').astype(np.float64)[int(w0 * SR):int(w1 * SR)]; i0 = int(a0 * SR); V[i0:i0 + len(a)] += a[:len(V) - i0]
    V = V[:int(T * SR)]
    def wr(path, x): w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
    vraw = os.path.join(W, 'voice_raw.wav'); wr(vraw, V / (np.abs(V).max() or 1) * 0.7); vtrack = os.path.join(W, 'voice_track.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vraw, '-af', 'loudnorm=I=-16:TP=-2:LRA=11', '-ar', str(SR), '-ac', '1', vtrack], check=True)
    kj = os.path.join(W, 'keys.json'); json.dump(keys, open(kj, 'w')); ktrack = os.path.join(W, 'keys_track.wav')
    r = subprocess.run(['python3', os.path.join(HERE, 'keys.py'), kj, f'{T:.3f}', ktrack], capture_output=True, text=True); log(r.stdout.strip().replace('\n', ' | '))
    mix = os.path.join(W, 'mix.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vtrack, '-i', ktrack, '-filter_complex', '[0:a]aresample=48000[v];[1:a]aresample=48000,volume=-2dB[k];[v][k]amix=inputs=2:normalize=0,alimiter=limit=0.95:level=disabled[a]', '-map', '[a]', '-ar', '48000', '-ac', '2', mix], check=True)
    ass = os.path.join(W, 'film.ass'); open(ass, 'w').write(open(os.path.join(HERE, 'ass_head.txt')).read() + '\n'.join(ev) + '\n'); log(f'§SUBS lines={len(ev)} file={ass}')
    vo = os.path.join(W, 'voice_only.mp4'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pic, '-i', vtrack, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', vo], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pic, '-i', mix, '-vf', f'subtitles=filename={ass}', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', f'{T:.3f}', OUTF], check=True)
    log(f'§MIX out={OUTF} voice_only={vo} T={T:.3f}'); open(os.path.join(W, 'compose_plan.json'), 'w').write(json.dumps({'T': T, 'keys': keys, 'voice': vplace, 'chapters': chapters}, indent=0))
main()
