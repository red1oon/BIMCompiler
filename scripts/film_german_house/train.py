#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_GERMAN_HOUSE.md §BUILD SPEC v1 (copied from scripts/film_build_up/ + voice_after: the card's own key track plays, the voice starts after the return key). Was: prompts/FILM_VIBE_DRIFT.md (copied from scripts/film_vibe_witness/ + two additions: guest captions (PLAYBOOK 12b) and the
# ducked voice-over (red1 2026-12-10: "lowering volume and pause to allow the final word resume volume"); film 1 film 1 §STYLE "the ledger train". Builds a film as a moving train of framed cards
# (kicker = YEAR · NAME, headline above the frame, grey "Source:" receipt below). CPU only (ffmpeg + ImageMagick), no GPU, no bake.
# usage: train.py <cues.json> <out.mp4> [--only i,j,..]      Read the §TRAIN log lines after every run; exit code is not evidence.
# cues.json: {"cards":[{"kicker":"2026  ·  SAM ALTMAN","headline":"...","source":"Source: ...",
#              "media":{"type":"video|still|text","path":"...","ss":0,"t":3.2,"crop":"w:h:x:y","year":"1908","note":"..."},
#              "hold":3.0,"slide":0.8,"gain_db":null}]}
import json, os, subprocess, sys, hashlib

W, H, FPS = 1920, 1080, 24
FX, FY, FW, FH = 288, 150, 1344, 756          # the frame
L, CW, GAP = 268, 1384, 80                     # card crop around the frame; neighbours peek in by W-(L+CW+GAP) px
P = CW + GAP
BG, CORAL, OFFW, GREY = '#0b0f17', '#FF6B78', '#F3EEE8', '#8a94a6'
WORK = os.environ.get('TRAIN_WORK', '/tmp/train_work')
os.makedirs(WORK, exist_ok=True)

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: sys.exit('§TRAIN FAIL ' + ' '.join(cmd[:6]) + '\n' + r.stderr[-1500:])
    return r.stdout

def dur(f):
    return float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).strip())

def loud(f):
    out = subprocess.run(['ffmpeg', '-nostats', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    for line in out.split('Summary')[-1].splitlines():
        if line.strip().startswith('I:'): return float(line.split()[1])
    return None

ASS_HEAD = '''[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: F,DejaVu Sans,36,&H00B4F0FF,&H00FFFFFF,&H90000000,&H00000000,0,0,0,0,100,100,0,0,1,2.2,0,2,300,300,20,1
Style: M,DejaVu Sans,36,&H00FFE6B4,&H00FFFFFF,&H90000000,&H00000000,0,0,0,0,100,100,0,0,1,2.2,0,2,300,300,20,1
Style: G,DejaVu Serif,40,&H00FFFFFF,&H00FFFFFF,&H90000000,&H00000000,0,1,0,0,100,100,0,0,1,2.4,0,2,300,300,20,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
'''
RENDER_V = 6   # bump when the card drawing OR audio changes (a code fix is not in the cache key: v2 reused two wrong ducked cards), so cached cards are rebuilt
MAXW = CW - (FX - L) - 20  # widest text that stays inside the card crop

def text_w(s, font, pt, kern=0):
    return int(run(['convert', '-font', font, '-pointsize', str(pt), '-kerning', str(kern), 'label:' + s, '-format', '%w', 'info:']))

def fit_pt(s, font, pt, lo):
    while pt > lo and s and text_w(s, font, pt) > MAXW: pt -= 2
    return pt

def card_png(c, path):
    sp = 24
    while sp > 16 and c.get('source') and text_w(c['source'], 'DejaVu-Sans', sp) > MAXW: sp -= 1
    if sp != 24: print(f'§TRAIN_FIT source {sp}pt')
    if c.get('source') and text_w(c['source'], 'DejaVu-Sans', sp) > MAXW: print(f'§PANEL_OVERFLOW source still wider than {MAXW}px at {sp}pt: "{c["source"][:60]}…"')   # film 9: two receipts ran off the card
    hp = fit_pt(c.get('headline', ''), 'DejaVu-Sans-Bold', 54, 36)
    if hp != 54: print(f'§TRAIN_FIT headline {hp}pt "{c.get("headline","")}"')
    if c.get('headline') and text_w(c['headline'], 'DejaVu-Sans-Bold', hp) > MAXW: print(f'§TRAIN_OVERFLOW headline still wider than {MAXW}px at {hp}pt')
    cmd = ['convert', '-size', f'{W}x{H}', f'xc:{BG}', '-fill', 'none', '-stroke', 'rgba(243,238,232,0.35)', '-strokewidth', '2',
           '-draw', f'rectangle {FX-3},{FY-3} {FX+FW+2},{FY+FH+2}', '-stroke', 'none',
           '-font', 'DejaVu-Sans-Bold', '-kerning', '3', '-pointsize', '30', '-fill', CORAL, '-annotate', f'+{FX}+72', c.get('kicker', ''),
           '-kerning', '0', '-pointsize', str(hp), '-fill', OFFW, '-annotate', f'+{FX}+128', c.get('headline', ''),
           '-font', 'DejaVu-Sans', '-pointsize', str(sp), '-fill', GREY, '-annotate', f'+{FX}+{FY+FH+40}', c.get('source', '')]
    m = c['media']
    if m['type'] == 'text' and m.get('lines'):   # a text card: stacked lines [text, pt, colour] centred in the frame
        tot = sum(int(pt * 1.7) for _, pt, _ in m["lines"]); y = FY + (FH - tot) // 2
        for txt, pt, col in m['lines']:
            y += int(pt * 1.7)
            font = 'DejaVu-Sans-Bold' if pt >= 40 else 'DejaVu-Sans'
            w = text_w(txt, font, pt)
            if w > FW - 60: print(f'§TRAIN_OVERFLOW line "{txt}" {w}px > {FW-60}px')
            cmd += ['-font', font, '-pointsize', str(pt), '-fill', col, '-annotate', f'+{FX + (FW - w) // 2}+{y - int(pt * 0.3)}', txt]
    elif m['type'] == 'text':   # placeholder / text card inside the frame: a big dim year + a one-line note
        cmd += ['-font', 'DejaVu-Sans-Bold', '-pointsize', '220', '-fill', '#2a3142', '-gravity', 'center', '-annotate', '+0+-10', m.get('year', ''),
                '-font', 'DejaVu-Sans', '-pointsize', '30', '-fill', '#5b6475', '-annotate', '+0+170', m.get('note', ''), '-gravity', 'northwest']
    run(cmd + [path])

VLEAD, VTAIL = 0.35, 0.75
PRE = {}   # card -> seconds its clip is held on the first frame before it plays (a ducked voice longer than the room before full_from)
DUCK_DB = -18   # voice starts 0.35 s after the card stops; the card holds 0.75 s after the last word

def card_clip(i, c, v=None):
    """One card = the 1384x1080 crop around its frame, media playing inside. Audio: the card's own dialogue (Kokoro, -16 LUFS) if it has one,
    else the clip's own sound normalised to -16 LUFS (guests), else silence. A clip shorter than its dialogue freezes on its last frame."""
    mp = c['media'].get('path'); stamp = str(os.path.getmtime(mp)) if mp and os.path.exists(mp) else ''   # a redrawn picture rebuilds its card
    key = hashlib.sha1((json.dumps(c, sort_keys=True) + str(RENDER_V) + json.dumps(v, sort_keys=True) + stamp).encode()).hexdigest()[:10]
    out = f'{WORK}/card{i:02d}_{key}.mp4'
    if os.path.exists(out): return out
    png = f'{WORK}/card{i:02d}_{key}.png'; card_png(c, png)
    m = c['media']; crop = f"crop={m['crop']}," if m.get('crop') else ''
    VA = c.get('voice_after', 0) or 0   # seconds of the card's own picture/sound before the voice may start (the typed line + return key)
    need = VA + VLEAD + v['dur'] + VTAIL if v else 0
    if m['type'] == 'video':
        t = m.get('t') if m.get('t') not in (None, 'auto') else (need or dur(m['path']) - m.get('ss', 0))
        D = max(t, need)
        has_a = 'audio' in run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type', '-of', 'csv=p=0', m['path']])
        inp = ['-ss', str(m.get('ss', 0)), '-t', str(t), '-i', m['path']]
        if v and c.get('duck'):   # voice over the clip, clip at DUCK_DB under it; the voice ends 0.3 s before full_from, the clip ramps to full there
            if m.get('t') in (None, 'auto'): t = dur(m['path']) - m.get('ss', 0)   # a ducked clip plays WHOLE (v1 cut it to the voice: §DUCK D=8.30 on a 16.8 s clip)
            inp = ['-ss', str(m.get('ss', 0)), '-t', str(t), '-i', m['path']]   # rebuilt with the whole length (v3: the input stayed 8.3 s -> frozen frame + silence)
            full = c['duck']['full_from']; pre = round(max(0.0, VLEAD + v['dur'] + 0.3 - full), 3); D = pre + t; PRE[i] = pre
            tmp = f'{WORK}/a{i:02d}_{key}.wav'
            run(['ffmpeg', '-v', 'error', '-y', '-ss', str(m.get('ss', 0)), '-t', str(t), '-i', m['path'], '-vn', '-ac', '2', '-ar', '48000', tmp])
            I = loud(tmp); gc = round(-16 - I, 2) if I is not None and I > -70 else 0; gv = round(-16 - loud(v['wav']), 2)
            lo = 10 ** (DUCK_DB / 20); t1 = full - 0.3
            vol = f"if(lt(t,{t1:.3f}),{lo:.4f},if(lt(t,{full:.3f}),{lo:.4f}+{1-lo:.4f}*(t-{t1:.3f})/0.3,1))"
            vf = (f"[1:v]{crop}scale={FW}:{FH},setsar=1,fps={FPS},tpad=start_mode=clone:start_duration={pre:.3f}:stop_mode=clone:stop_duration=1"
                  f"[m];[0][m]overlay={FX}:{FY},crop={CW}:{H}:{L}:0,format=yuv420p[v]")
            af = (f"[1:a]aresample=48000,volume={gc}dB,volume='{vol}':eval=frame,adelay={int(pre*1000)}:all=1,apad,atrim=duration={D:.3f}[ca];"
                  f"[2:a]aresample=48000,volume={gv}dB,adelay={int(VLEAD*1000)}:all=1,apad,atrim=duration={D:.3f}[va];"
                  f"[ca][va]amix=inputs=2:normalize=0,alimiter=limit=0.8:level=disabled[a]")
            run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', str(FPS), '-i', png] + inp + ['-i', v['wav'],
                 '-filter_complex', vf + ';' + af, '-map', '[v]', '-map', '[a]', '-t', f'{D:.3f}', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium',
                 '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', out])
            print(f'§DUCK card={i} voice={v["dur"]:.2f}s down={DUCK_DB}dB voice_end={VLEAD+v["dur"]:.2f} full_at={pre+full:.2f} (clip {full}s) held_first_frame={pre:.2f}s D={D:.2f}')
            return out
        vf = f"[1:v]{crop}scale={FW}:{FH},setsar=1,fps={FPS},tpad=stop_mode=clone:stop_duration={D:.3f}[m];[0][m]overlay={FX}:{FY},crop={CW}:{H}:{L}:0,format=yuv420p[v]"
        extra = []
        if v and VA and has_a:   # keys (the clip's own track, as recorded) + the voice after the return key
            extra = ['-i', v['wav']]; g = round(-16 - loud(v['wav']), 2)
            af = (f"[1:a]aresample=48000,volume=-3dB,apad,atrim=duration={D:.3f}[ka];"
                  f"[2:a]aresample=48000,volume={g}dB,alimiter=limit=0.8:level=disabled,adelay={int((VA+VLEAD)*1000)}:all=1,apad,atrim=duration={D:.3f}[vv];"
                  f"[ka][vv]amix=inputs=2:normalize=0,alimiter=limit=0.9:level=disabled[a]")
        elif v:
            extra = ['-i', v['wav']]; g = round(-16 - loud(v['wav']), 2)
            af = f"[2:a]aresample=48000,volume={g}dB,alimiter=limit=0.8:level=disabled,adelay={int((VA+VLEAD)*1000)}:all=1,apad,atrim=duration={D:.3f}[a]"
        elif has_a and c.get('audio', True):
            g = c.get('gain_db')
            if g is None:
                tmp = f'{WORK}/a{i:02d}_{key}.wav'
                run(['ffmpeg', '-v', 'error', '-y', '-ss', str(m.get('ss', 0)), '-t', str(t), '-i', m['path'], '-vn', '-ac', '2', '-ar', '48000', tmp])
                I = loud(tmp); g = round(-16 - I, 2) if I is not None and I > -70 else 0
            af = f"[1:a]volume={g}dB,alimiter=limit=0.8:level=disabled,aresample=48000,apad,atrim=duration={D:.3f}[a]"
        else:
            af = f"anullsrc=r=48000:cl=stereo,atrim=duration={D:.3f}[a]"; g = None
        run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', str(FPS), '-i', png] + inp + extra +
            ['-filter_complex', vf + ';' + af, '-map', '[v]', '-map', '[a]', '-t', f'{D:.3f}', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium',
             '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', out])
        print(f'§TRAIN_CARD {i} video {os.path.basename(m["path"])} ss={m.get("ss",0)} t={t:.2f} D={D:.2f} voice={v["dur"] if v else None} voice_after={VA} gain_db={g}')
    else:
        D = max(c.get('hold', 0 if v else 3.0), need)   # an explicit hold is a minimum, even with a voice (time to read a picture)
        src = ['-loop', '1', '-framerate', str(FPS), '-i', m['path']] if m['type'] == 'still' else []
        fitf = (f"scale={FW}:{FH}:force_original_aspect_ratio=decrease,pad={FW}:{FH}:(ow-iw)/2:(oh-ih)/2:color={BG}" if m.get('fit') == 'contain'
                else f"scale={FW}:{FH}:force_original_aspect_ratio=increase,crop={FW}:{FH}")
        if m.get('push'):   # slow push-in across the card (cheap: scale once, move a crop window; no zoompan)
            fitf += f",scale=iw*1.10:-2,crop={FW}:{FH}:x='(iw-{FW})/2*(1-t/{D:.3f})':y='(ih-{FH})/2*(1-t/{D:.3f})'"
        vf = (f"[1:v]{crop}{fitf},setsar=1[m];[0][m]overlay={FX}:{FY}," if src else '[0]') + \
             f"crop={CW}:{H}:{L}:0,format=yuv420p[v]"
        ai = 2 if src else 1
        if v:
            g = round(-16 - loud(v['wav']), 2)
            ain = ['-i', v['wav']]; af = f";[{ai}:a]aresample=48000,volume={g}dB,alimiter=limit=0.8:level=disabled,adelay={int(VLEAD*1000)}:all=1,apad,atrim=duration={D:.3f}[a]"
        else:
            ain = ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo']; af = f";[{ai}:a]atrim=duration={D:.3f}[a]"
        run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', str(FPS), '-i', png] + src + ain +
            ['-filter_complex', vf + af, '-map', '[v]', '-map', '[a]',
             '-t', f'{D:.3f}', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-tune', 'stillimage', '-c:a', 'aac', '-b:a', '192k', out])
        print(f'§TRAIN_CARD {i} {m["type"]} D={D:.2f} voice={v["dur"] if v else None}')
    return out

def ass_time(t):
    h = int(t // 3600); mi = int(t % 3600 // 60); se = t % 60
    return f'{h}:{mi:02d}:{se:05.2f}'

def ease(a, b, t0, t1):
    u = f"((t-{t0:.4f})/{t1-t0:.4f})"
    return f"({a}+({b}-({a}))*{u}*{u}*(3-2*{u}))"

def main():
    cues = json.load(open(sys.argv[1])); out = sys.argv[2]
    cards = cues['cards']
    vi = f'{WORK}/voice_index.json'; voices = {int(k): v for k, v in json.load(open(vi)).items()} if os.path.exists(vi) else {}
    clips = [card_clip(i, c, voices.get(i)) for i, c in enumerate(cards)]
    for i, c in enumerate(cards):   # cached cards skip card_clip's body: recompute each ducked card's hold the same way
        v = voices.get(i)
        if v and c.get('duck'): PRE[i] = round(max(0.0, VLEAD + v['dur'] + 0.3 - c['duck']['full_from']), 3)
    d = [dur(c) for c in clips]
    seg, plays, t, X = [], [], 0.0, -P
    for i, c in enumerate(cards):
        s = c.get('slide', 0.8)
        seg.append((t, t + s, X, i * P)); t += s; X = i * P
        plays.append(t); seg.append((t, t + d[i], X, X)); t += d[i]
    s = cards[-1].get('slide', 0.8); seg.append((t, t + s, X, len(cards) * P)); T = t + s
    def xexpr(lo, hi):
        # strip offset X(t) built only from the segments overlapping [lo, hi]: a card is enabled only there, so its expression stays short
        sub = [s_ for s_ in seg if s_[1] >= lo and s_[0] <= hi]
        e = str(sub[-1][3])
        for t0, t1, a, b in reversed(sub):
            e = f"if(lt(t,{t1:.4f}),{ease(a, b, t0, t1) if a != b else a},{e})"
        return e
    fc = [f"color=c={BG}:s={W}x{H}:r={FPS}:d={T:.3f}[bg]"]; last = 'bg'
    for i in range(len(cards)):
        # a card is on screen only while its slot is within one pitch of the centre: enable= skips the overlay the rest of the film
        on0 = seg[max(0, 2 * i - 2)][0]; on1 = seg[min(len(seg) - 1, 2 * i + 2)][1]
        fc.append(f"[{i}:v]tpad=start_mode=clone:start_duration={plays[i]:.4f}:stop_mode=clone:stop_duration={T:.3f}[c{i}]")
        fc.append(f"[{last}][c{i}]overlay=x='{L + i * P}-({xexpr(on0, on1)})':y=0:eval=frame:enable='between(t,{on0:.3f},{on1:.3f})'[o{i}]"); last = f'o{i}'
        fc.append(f"[{i}:a]adelay={int(round(plays[i] * 1000))}:all=1[a{i}]")
    ev = []
    for i, v in sorted(voices.items()):
        for tu in v['turns']:
            va = cards[i].get('voice_after', 0) or 0; a0 = plays[i] + va + VLEAD + tu['start']; a1 = plays[i] + va + VLEAD + tu['end'] + 0.15
            print(f'§TRAIN_VOICE_AT card={i} turn_start={a0:.2f} (card play {plays[i]:.2f} + voice_after {va:.2f})') if tu is v['turns'][0] else None
            ev.append(f"Dialogue: 0,{ass_time(a0)},{ass_time(a1)},{tu['spk']},,0,0,0,,{tu['text']}")
    ng = 0
    for i, c in enumerate(cards):   # guest captions (PLAYBOOK 12b): the guest's own words, timed within the clip, own style; skipped under a ducked voice
        for t0, t1, txt in c.get('captions', []):
            if c.get('duck') and t0 < c['duck']['full_from'] - 0.35: continue
            a0 = plays[i] + PRE.get(i, 0) + t0; a1 = plays[i] + PRE.get(i, 0) + t1
            ev.append(f"Dialogue: 0,{ass_time(a0)},{ass_time(a1)},G,,0,0,0,,{txt}"); ng += 1
    print(f'§TRAIN_GUEST_CAPTIONS lines={ng} cards={sum(1 for c in cards if c.get("captions"))}')
    ass = f'{WORK}/train_subs.ass'
    open(ass, 'w').write(ASS_HEAD + '\n'.join(ev) + '\n')
    print(f'§TRAIN_SUBS lines={len(ev)} file={ass}')
    fc.append(f"[{last}]trim=duration={T:.3f},format=yuv420p" + (f",subtitles=filename={ass}" if ev else '') + "[v]")
    fc.append(''.join(f'[a{i}]' for i in range(len(cards))) + f"amix=inputs={len(cards)}:normalize=0,atrim=duration={T:.3f}[a]")
    graph = f'{WORK}/train_graph.txt'; open(graph, 'w').write(';\n'.join(fc))   # a 30-card graph is too long for one argv
    cmd = ['ffmpeg', '-v', 'error', '-y'] + sum([['-i', c] for c in clips], []) + ['-filter_complex_script', graph, '-map', '[v]', '-map', '[a]',
          '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out]
    run(cmd)
    print(f'§TRAIN cards={len(cards)} T={T:.2f} out={out}')
    for i, c in enumerate(cards):
        print(f'§TRAIN_SLOT {i} play={plays[i]:.2f}-{plays[i]+d[i]:.2f} kicker="{c.get("kicker","")}"')
    print(f'§TRAIN_LOUD I={loud(out)} LUFS')

if __name__ == '__main__':
    main()
