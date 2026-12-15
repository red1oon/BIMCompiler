#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VII "Inside Man" v1 (prompts/FILM_REVIT_LONG_MARCH.md "PART VII STORYBOARD v1"; FILM_NARRATION.md PLAYBOOK D + the house rules). Builds the film from: the owner's
# green card; ONE trailer still per beat (frames.py), held under the narration with a slow push; OUR diagram cards (cards.py) that the stills dissolve into on beats 7 and 9; the split screen of beat 8 = the REAL terminal
# run (term_run.json: every output line at the wall-clock time it printed, replayed x4, labelled) typed with REAL recorded key presses, the voice AFTER the return key; the ledger and credit cards over a dimmed still.
# Then ONE voice track (Kokoro), ONE key track (keys.py), burned subtitles. CPU only. Logs: §CUT · §VOICE_AT · §TERM_REPLAY · §KEYS · §SUBS · §MIX · §FILM_LEN. Read the log; the exit code is not evidence.
# usage: python3 compose.py <work dir> <out.mp4>
import sys, os, json, subprocess, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import cards as CD
W, OUTF = sys.argv[1], sys.argv[2]; sys.argv = [sys.argv[0], W]
HERE = os.path.dirname(os.path.abspath(__file__)); FPS = 24; VW, VH = 1920, 1080; PIC_W, PIC_H = 1920, 824; PIC_Y = (VH - PIC_H) // 2
CUES = json.load(open(os.path.join(W, 'cues.json')))['beats']; VI = json.load(open(os.path.join(W, 'voice', 'voice_index.json'))); VWD = json.load(open(os.path.join(W, 'voice', 'voice_words.json')))
FG = json.load(open(os.path.join(W, 'figures.json'))); F = FG['figures']; TR = json.load(open(os.path.join(W, 'term_run.json')))
SEG = os.path.join(W, 'seg'); os.makedirs(SEG, exist_ok=True); LOG = []
FD = '/usr/share/fonts/truetype/dejavu/'; SANS = lambda n: ImageFont.truetype(FD + 'DejaVuSans.ttf', n); SANSB = lambda n: ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', n); MONO = lambda n: ImageFont.truetype(FD + 'DejaVuSansMono.ttf', n)
BG, CORAL, OFFW, GREY, BLUE, AMBER, GREEN = CD.BG, CD.CORAL, CD.OFFW, CD.GREY, CD.BLUE, CD.AMBER, CD.GREEN
HOME = os.path.expanduser('~')
def log(s): s = s.replace(HOME, '~'); print(s, flush=True); LOG.append(s)
STILL = {k: Image.open(os.path.join(W, 'frames', f'still_{k}.png')).convert('RGB') for k in [str(i) for i in range(1, 15)]}
ease = lambda u: (lambda u: u * u * (3 - 2 * u))(min(max(u, 0.0), 1.0))
def kb(still, t, D, pan=(1, 0)):
    """the still, a slow push (1.00 -> 1.06) with a slight drift, in the 1920x824 picture window"""
    im = STILL[still]; w0, h0 = im.size; z = 1.0 + 0.06 * (t / max(D, 0.1)); w, h = w0 / z, h0 / z; cx = w0 / 2 + pan[0] * (w0 - w) * 0.25 * (t / max(D, 0.1)); cy = h0 / 2
    box = (cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2); return im.resize((PIC_W, PIC_H), Image.BICUBIC, box=box)
def canvas(pic=None, dim=1.0):
    im = Image.new('RGB', (VW, VH), BG)
    if pic is not None: im.paste(pic if dim >= 1 else Image.blend(Image.new('RGB', pic.size, BG), pic, dim), (0, PIC_Y))
    return im
def chip(d, xy, txt, col=OFFW, size=32, anchor='ra', alpha=255):
    f = SANSB(size); b = d.textbbox(xy, txt, font=f, anchor=anchor)
    if b[2] - b[0] > 1500: raise SystemExit(f'§CHIP_OVERFLOW {txt}')
    d.rounded_rectangle([b[0] - 16, b[1] - 10, b[2] + 16, b[3] + 10], 10, fill=(11, 15, 23, int(225 * alpha / 255))); d.text(xy, txt, font=f, fill=col + (alpha,), anchor=anchor)
def overlay(im, rgba, a):
    if a <= 0: return im
    r = rgba.copy(); r.putalpha(r.getchannel('A').point(lambda x: int(x * min(a, 1.0)))); out = im.convert('RGBA'); out.alpha_composite(r); return out.convert('RGB')
CARD = {n: Image.open(os.path.join(W, 'cards', n + '.png')) for n in ('green', 'dialog', 'title')}
def card_over(bg, c, a=1.0):   # draw our card's non-background pixels over a dimmed picture
    arr = np.asarray(c.im.convert('RGB'), np.int16); m = (np.abs(arr - np.array(BG)).max(axis=2) > 10); al = Image.fromarray((m * 255 * a).astype(np.uint8)); out = bg.copy(); out.paste(c.im.convert('RGB'), (0, 0), al); return out
def word_t(i, wd):   # the time (in the card's voice wav) of the first heard word that contains wd
    for t, j, w in VWD.get(str(i), []):
        if wd in w.lower(): return t
    raise SystemExit(f'§WORD_MISSING beat {i} "{wd}"')
# ── beats ──
def beat_green(i, b):
    D = b['min']; G = CARD['green']
    def make(t): a = min(1.0, t / 0.5, (D - t) / 0.4); return Image.blend(Image.new('RGB', (VW, VH), BG), G.convert('RGB'), max(0, a)) if a < 1 else G.convert('RGB')
    return D, make, [], 0.0
def beat_still(i, b):
    v = VI.get(str(i)); vd = v['dur']; lead = b.get('lead', 0.6); D = max(b.get('min', 0), lead + vd + 0.8); k = b['still']; pan = (1, 0) if int(k) % 2 else (-1, 0)
    then = b.get('then'); chipt = b.get('chip_show'); dlg = b.get('dialog'); ttl = b.get('title')
    st = {}
    if then:
        stl = b['still_s']; dis = stl + 0.5   # dissolve window stl..dis
        if then == 'seal':
            t2 = max(lead + word_t(i, 'check') - 0.1, dis + 0.4); t3 = max(lead + word_t(i, 'seal') - 0.1, t2 + 1.6); n = 3
        else:
            t2 = max(lead + word_t(i, 'flip') - 0.1, dis + 0.4); t3 = max(lead + word_t(i, 'catches') - 0.1, t2 + 1.6); n = 3
        D = max(D, t3 + 2.0); st = {'stl': stl, 'dis': dis, 't2': t2, 't3': t3}; log(f'§STAGES beat={b["id"]} still 0-{stl:.2f}s dissolve to {then} card {stl:.2f}-{dis:.2f}s, stage2 at {t2:.2f}s (voice word), stage3 at {t3:.2f}s, held {D - t3:.2f}s')
        cmk = (CD.seal if then == 'seal' else CD.tamper)
        stages = {s_: np.asarray(cmk(s_, F).im.convert('RGB')) for s_ in (1, 2, 3)}
    def make(t):
        pic = canvas(kb(k, t, D, pan))
        if then and t >= st['stl']:
            sg = 1 if t < st['t2'] else (2 if t < st['t3'] else 3); card = Image.fromarray(stages[sg])
            if sg == 2 and t < st['t2'] + 0.35: card = Image.blend(Image.fromarray(stages[1]), card, ease((t - st['t2']) / 0.35))
            if sg == 3 and t < st['t3'] + 0.35: card = Image.blend(Image.fromarray(stages[2]), card, ease((t - st['t3']) / 0.35))
            pic = Image.blend(pic, card, ease((t - st['stl']) / 0.5)) if t < st['dis'] else card
        im = pic
        d = ImageDraw.Draw(im, 'RGBA')
        if chipt and not then:
            a = int(255 * min(1.0, max(0.0, (t - (lead + 1.0)) / 0.3))); 
            if a: chip(d, (VW - 60, PIC_Y + 24), chipt, AMBER, 34, 'ra', a)
        if chipt and then and False: pass
        if dlg:
            ta = lead + 1.5; a = min(1.0, max(0.0, (t - ta) / 0.35))
            im = overlay(im, CARD['dialog'].convert('RGBA'), a)
        if ttl:
            a = min(1.0, t / 0.5, max(0.0, (lead - 0.2 - t) / 0.4) if t > lead - 0.6 else 1.0); im = overlay(im, CARD['title'].convert('RGBA'), a)
        return im
    return D, make, [], lead
CMD = 'python3 scripts/rvt_bridge/w_rvt_pages_verify.py "${SET1[@]}"'; SPEEDUP = 4.0
def beat_split(i, b):
    v = VI.get(str(i)); vd = v['dur']; rng = np.random.default_rng(20261215); keys = []; t = 0.8; times = []
    for ch in CMD:
        t += float(rng.uniform(0.05, 0.11)) + (0.05 if ch in ' /' else 0.0); times.append(t); keys.append({'t': round(t, 4), 'k': 'k' if ch != ' ' or True else 'k'})
    t_ret = t + 0.5; keys.append({'t': round(t_ret, 4), 'k': 'r'}); lead = t_ret + 0.5; vend = lead + vd
    out = [(t_ret + 0.3 + l['t'] / SPEEDUP, l['text']) for l in TR['lines']]; last_out = max(x[0] for x in out)
    D = max(vend, last_out) + 1.2; k = b['still']
    log(f'§TERM_REPLAY typed {len(CMD)} chars {times[0]:.2f}-{times[-1]:.2f}s, return at {t_ret:.2f}s, output lines {len(out)} at {min(x[0] for x in out):.2f}-{last_out:.2f}s (real run {TR["real_seconds"]:.1f}s replayed x{SPEEDUP:.0f}), voice {lead:.2f}-{vend:.2f}s, D={D:.2f}s')
    L = 30; R = 1170; T0 = 150; B_ = 890; pic_x = 1200; pic_w = 690; pic_h = int(pic_w * STILL[k].size[1] / STILL[k].size[0])
    def make(t):
        im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im, 'RGBA')
        d.rounded_rectangle([L, T0, R, B_], 14, fill=(13, 17, 23), outline=(60, 70, 90), width=2); d.rectangle([L + 2, T0 + 2, R - 2, T0 + 44], fill=(28, 34, 46))
        for j, c in enumerate(((255, 95, 86), (255, 189, 46), (39, 201, 63))): d.ellipse([L + 18 + j * 30, T0 + 14, L + 34 + j * 30, T0 + 30], fill=c)
        d.text((L + 130, T0 + 23), 'terminal', font=SANS(20), fill=GREY, anchor='lm')
        f = MONO(24); y = T0 + 70; lh = 36; x = L + 26
        nchar = sum(1 for tt in times if tt <= t); shown = CMD[:nchar]
        d.text((x, y), '$ ', font=f, fill=GREEN, anchor='la'); d.text((x + d.textlength('$ ', font=f), y), shown, font=f, fill=OFFW, anchor='la')
        cur_y = y
        if t >= t_ret:
            y += lh
            for (tt, txt) in out:
                if tt <= t:
                    col = GREEN if 'VERDICT PASS' in txt else (AMBER if 'RED' in txt else (BLUE if 'TOTAL' in txt else OFFW)); d.text((x, y), txt, font=f, fill=col, anchor='la'); y += lh
            cur_y = y
            if all(tt <= t for tt, _ in out): d.text((x, cur_y), '$ ', font=f, fill=GREEN, anchor='la'); cur_y = cur_y; cx = x + d.textlength('$ ', font=f)
            else: cx = x
        else: cx = x + d.textlength('$ ' + shown, font=f)
        if int(t * 2) % 2 == 0 and not (t >= t_ret and not all(tt <= t for tt, _ in out)): d.rectangle([cx, cur_y + 3, cx + 11, cur_y + 25], fill=OFFW)
        if t >= t_ret: chip(d, (R - 14, B_ + 26), f'sped up x{SPEEDUP:.0f}   ·   real run {TR["real_seconds"]:.0f} s', GREY, 26, 'ra')
        # right: the beat's still (the crew at work) + the credit chips
        pic = STILL[k].resize((pic_w, pic_h), Image.BICUBIC); im.paste(pic, (pic_x, T0 + 40)); d = ImageDraw.Draw(im, 'RGBA')
        yy = T0 + 40 + pic_h + 40
        for txt, col in (('the crew:  RvtIO (MIT, mahach666)  ·  reviter', OFFW), ('ours:  the same seal, written again', AMBER)):
            tw = d.textlength(txt, font=SANSB(25)); assert tw < pic_w, txt
            d.text((pic_x, yy), txt, font=SANSB(25), fill=col, anchor='la'); yy += 52
        return im
    return D, make, keys, lead
def beat_card(i, b):
    v = VI.get(str(i)); vd = v['dur'] if v else 0; D = max(b.get('min', 0), 0.6 + vd + 1.0); k = b['still']; lead = 0.6 if v else 0.0
    if b['kind'] == 'card_ledger':
        cards_ = [CD.ledger(F, n) for n in (1, 2, 3)]; times = [0.4, 0.4 + (D - 1.2) * 0.3, 0.4 + (D - 1.2) * 0.62]
    else: cards_ = [CD.credit(F)]; times = [0.4]
    bgp = canvas(kb(k, 0, 1), 0.20)
    def make(t):
        n = max(j for j, tt in enumerate(times) if t >= tt) if t >= times[0] else -1
        im = bgp if n < 0 else card_over(bgp, cards_[n], min(1.0, (t - times[n]) / 0.4))
        if b['id'] == '14' and t > D - 1.2: im = Image.blend(im, Image.new('RGB', (VW, VH), BG), min(1.0, (t - (D - 1.2)) / 1.2))
        return im
    return D, make, [], lead
def encode(path, D, make):
    n = int(round(D * FPS))
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{VW}x{VH}', '-r', str(FPS), '-i', '-', '-frames:v', str(n), '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', str(FPS), path], stdin=subprocess.PIPE)
    for k in range(n): p.stdin.write(make(k / FPS).convert('RGB').tobytes())
    p.stdin.close(); p.wait(); return n
def ass_time(t): return f'{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}'
def main():
    t, plan, keys, ev, vplace = 0.0, [], [], [], []
    for i, b in enumerate(CUES):
        if b.get('cut'): log(f'§CUT beat={b["id"]} CUT ({b["cut"]})'); continue
        D, make, K, vs = {'card_green': beat_green, 'still': beat_still, 'split': beat_split, 'card_ledger': beat_card, 'card_credit': beat_card}[b['kind']](i, b)
        n = int(round(D * FPS)); D = n / FPS; path = os.path.join(SEG, f'b{i:02d}_{b["id"]}.mp4')
        if not os.environ.get('NOENC'): encode(path, D, make)
        plan.append(path)
        for k in K: keys.append({'t': round(t + k['t'], 4), 'k': k['k']})
        v = VI.get(str(i))
        if v:
            a0 = t + vs; vplace.append((a0, v['wav'], b['id']))
            for tu in v['turns']: ev.append(f"Dialogue: 0,{ass_time(a0 + tu['start'])},{ass_time(a0 + tu['end'] + 0.25)},{tu['spk']},,0,0,0,,{tu['text']}")
            log(f'§VOICE_AT beat={b["id"]} start={a0:.2f} dur={v["dur"]:.2f} end={a0 + v["dur"]:.2f} (beat {t:.2f}+{vs:.2f})')
        log(f'§CUT beat={b["id"]} kind={b["kind"]} start={t:.3f} D={D:.3f} keys={len(K)} voice={(v or {}).get("dur")} still={b.get("still", "")}')
        t += D
    T = t; log(f'§FILM_LEN {T:.3f}s beats={len(plan)}')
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
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pic, '-i', mix, '-vf', f'subtitles=filename={ass}', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', f'{T:.3f}', OUTF], check=True)
    log(f'§MIX out={OUTF} voice_only={vo} T={T:.3f}'); open(os.path.join(W, 'compose_plan.json'), 'w').write(json.dumps({'T': T, 'keys': keys, 'voice': vplace}, indent=0))
main()
