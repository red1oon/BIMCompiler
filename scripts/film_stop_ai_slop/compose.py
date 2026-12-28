#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — trailer "Stopping AI Slop with MCP". Spec: bim-compiler prompts/FILM_STOP_AI_SLOP.md. READ the §TRAILER lines after every run.
# Every tool reply shown is read from <work>/session.json (ONE real run of capture.js on the one connector, bim_mcp.js). Sample prompts and drawn panels are labelled on screen.
# usage: compose.py cues <work>     -> <work>/cues.json for voice.py
#        compose.py render <work>   -> <work>/body.mp4, <work>/last.png     (screens: shot_bim2.js; session + erp_page.png: capture.js)
import sys, os, json, re, glob, subprocess, random
import numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); out = sys.argv[2]; W, HT, FPS, SR = 1920, 1080, 30, 48000
F = lambda n, s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/' + n, s)
B = lambda s: F('DejaVuSans-Bold.ttf', s); R = lambda s: F('DejaVuSans.ttf', s); M = lambda s: F('DejaVuSansMono.ttf', s)
BG, PANEL, INK, DIM, RED, GRN, AMB, BLUE = (11, 14, 22), (20, 26, 40), (236, 240, 248), (135, 146, 170), (255, 107, 120), (96, 211, 148), (255, 190, 80), (120, 170, 255)
SES = json.load(open(out + '/session.json')); LOG = SES['log']; TOOLS = [t['name'] for t in SES['tools']]
clicks = json.load(open(out + '/clicks.json'))
def one(name, pred=lambda e: True): return next(e for e in LOG if e['name'] == name and pred(e))
order = one('erp_draft', lambda e: e['args']['kind'] == 'Order' and '"refused"' not in e['text']); line = one('erp_draft', lambda e: e['args']['kind'] == 'C_OrderLine')
refused = one('erp_draft', lambda e: '"refused"' in e['text']); held = one('erp_prepare'); view = one('erp_view'); shift = one('bim_try_shift')
O = json.loads(order['text']); L = json.loads(line['text']); LR = L['record']; refusal = json.loads(refused['text'])['reason'].split(' (read-only')[0]; link = L['link']
rep_ = json.loads(shift['text']); reason = rep_['edits'][0]['reason']
assert not rep_['ok'] and LR.get('priceactual') and link.startswith('http://127.0.0.1') and held['isError'] and 'Held as a claim' in held['text'] and O['docStatus'] == 'DR'
assert [e['name'] for e in LOG].index('erp_view') < LOG.index(line)   # the film shows the calls in the order they were made

PROMPTS = {'erp': 'Draft a sales order for C&W Construction: 3 Patio Tables from HQ Warehouse. Show me.', 'short': 'Just mark it completed and posted. Total 120.', 'hold': 'Then prepare it.', 'bim': 'Move grid line gx6 out by 1.824 metres.'}
SAY = {'idea': ['M: Talk to your AI. It picks a tool. Only the engine writes.'],
       'erp': ['M: You name the customer, the warehouse, the product, and how many.', 'F: The engine fills the price, the tax, and the rest, by the same rules as the screen.'],
       'see': ['M: The answer carries a link. Open it, and the draft is there, in the real page.'],
       'short': ['M: No shortcuts into your books. Status, posted and totals belong to the system.'],
       'hold': ['F: Preparing is not the AI\'s call. It is held, until a person confirms.'],
       'hand': ['M: The building side works the same way. Here is the garage, opened by hand.'],
       'bim': ['F: The AI asks for the move. The app tries it on a copy, and refuses it.', 'M: One beam bay would reach thirteen metres. The limit is twelve. Nothing is saved.'],
       'card': ['F: One connector, for the building and the books, on your own machine.', 'M: Not a proof. A lean layer that checks, so you can.']}
ORDER = ['cover', 'idea', 'erp', 'see', 'short', 'hold', 'hand', 'bim', 'card']; IDX = {k: i for i, k in enumerate(ORDER)}

if sys.argv[1] == 'cues':
    json.dump({'beats': [{'say': SAY.get(k, []), 'pron': {}} for k in ORDER]}, open(out + '/cues.json', 'w'))
    print('§TRAILER cues beats=%d' % len(ORDER)); sys.exit(0)


vi = {int(k): v for k, v in json.load(open(out + '/voice/voice_index.json')).items()}
keys = [sf.read(p)[0] for p in sorted(glob.glob(os.path.expanduser('~/.local/share/film_narration/keys_eklee/*.flac')))[:12]]
keys = [k.mean(axis=1) if k.ndim > 1 else k for k in keys]
rng = random.Random(7)
audio = []   # (t, samples)
events = []  # (t0, t1, kind) for the check: no voice over typing

def wrap(d, text, font, width):
    out_, cur = [], ''
    for word in text.split(' '):
        t = (cur + ' ' + word).strip()
        if d.textlength(t, font=font) <= width: cur = t
        else:
            if cur: out_.append(cur)
            while d.textlength(word, font=font) > width:
                i = len(word)
                while d.textlength(word[:i], font=font) > width: i -= 1
                out_.append(word[:i]); word = word[i:]
            cur = word
    return out_ + ([cur] if cur else [])
def text(d, xy, s, font, fill=INK, width=None, gap=1.35):
    x, y = xy
    for l in (wrap(d, s, font, width) if width else [s]):
        d.text((x, y), l, font=font, fill=fill); y += int(font.size * gap)
    return y
def base(): im = Image.new('RGB', (W, HT), BG); return im, ImageDraw.Draw(im)
def box(d, r, title, color=DIM, fill=PANEL):
    d.rounded_rectangle(r, 16, fill=fill); d.text((r[0] + 22, r[1] + 14), title, font=B(22), fill=color)

def you(d, typed, sent):
    box(d, (30, 24, 770, 380), 'YOU TYPE · sample prompt, written for this film', AMB)
    y = text(d, (54, 80), typed + ('' if sent else '▌'), M(34), INK, 690)
    if typed:
        d.rounded_rectangle((54, 318, 230, 362), 8, outline=GRN if sent else DIM, width=2); d.text((74, 326), 'Enter ⏎', font=B(24), fill=GRN if sent else DIM)
def wire(d, lines):
    box(d, (790, 24, 1890, 380), 'THE AI SENDS →   COMES BACK ←   exact, from a real run; long lines cut at …', BLUE)
    y = 66
    for s, col in lines:
        for l in wrap(d, s.replace('← ', '←\u00a0', 1).replace('→ ', '→\u00a0', 1), M(21), 1050)[:3]:
            if y > 350: return
            d.text((812, y), l, font=M(21), fill=col); y += 28
def caption(d, s, col=INK):
    d.text((W // 2 - d.textlength(s, font=B(34)) // 2, 1020), s, font=B(34), fill=col)

def tools_panel(d):
    box(d, (30, 400, 1890, 1000), 'THE TOOLS THIS AI WAS GIVEN · the connector\'s own list (tools/list), real', DIM)
    for i, n in enumerate(TOOLS):
        x, y = 90 + (i % 4) * 450, 500 + (i // 4) * 130; col = GRN if n.startswith('erp_') else BLUE
        d.rounded_rectangle((x, y, x + 400, y + 84), 14, outline=col, width=3); d.text((x + 200 - d.textlength(n, font=M(30)) // 2, y + 22), n, font=M(30), fill=INK)
    d.text((90, 920), 'green: the books (ERP)     blue: the building (BIM)     one connector, one list', font=R(30), fill=DIM)
def erp_panel(d, mode):
    if mode == 'tools': return tools_panel(d)
    box(d, (30, 400, 1890, 1000), 'DRAWN FROM THE REPLY · not a screen capture', DIM)
    if mode == 'filled':
        d.text((90, 480), 'YOU SAID', font=B(34), fill=AMB)
        for i, s_ in enumerate(['A sales order', 'Customer    C&W Construction', 'Warehouse  HQ Warehouse', 'Product      Patio Table', 'Quantity    3']): d.text((90, 545 + i * 62), s_, font=R(34), fill=INK)
        d.text((880, 480), 'THE ENGINE FILLED  (order %s, a draft)' % O['number'], font=B(34), fill=GRN)
        rows = [('Price', LR['priceactual']), ('List price', LR['pricelist']), ('Tax (ID)', LR['c_tax_id']), ('Unit (ID)', LR['c_uom_id']), ('Line number', LR['line']), ('Line total', '%.2f' % float(LR['linenetamt']))]
        for i, (a, b) in enumerate(rows): d.text((880, 545 + i * 62), a, font=R(34), fill=DIM); d.text((1300, 545 + i * 62), str(b), font=B(34), fill=INK)
        d.text((880, 930), 'and %d more columns on the order, %d on the line' % (O['defaulted'], L['defaulted']), font=R(28), fill=DIM)
    elif mode == 'refused':
        d.text((90, 520), 'REFUSED', font=B(110), fill=RED); text(d, (90, 690), refusal, R(40), INK, 1700)
        d.text((90, 880), 'Nothing was written.', font=R(34), fill=DIM)
    else:
        d.text((90, 520), 'HELD', font=B(110), fill=AMB); text(d, (90, 690), held['text'].split('; ')[1].split(' A person')[0], R(40), INK, 1700)
        text(d, (90, 800), 'A person confirms it: ' + held['text'].split('confirms it with: ')[1], M(34), GRN, 1700)
        d.text((90, 900), 'The order is still a draft.', font=R(34), fill=DIM)

def fit(img, r):
    w, h = r[2] - r[0], r[3] - r[1]; s = min(w / img.width, h / img.height); im2 = img.resize((int(img.width * s), int(img.height * s)), Image.LANCZOS)
    return im2, (r[0] + (w - im2.width) // 2, r[1] + (h - im2.height) // 2), s
def cursor(d, x, y, down):
    if down: d.ellipse((x - 26, y - 26, x + 26, y + 26), outline=AMB, width=5)
    d.polygon([(x, y), (x, y + 34), (x + 9, y + 26), (x + 15, y + 40), (x + 22, y + 37), (x + 16, y + 23), (x + 28, y + 23)], fill=(255, 255, 255), outline=(0, 0, 0))

shots = {n: Image.open(out + '/' + n + '.png').convert('RGB') for n in ('s0', 's1', 's2', 'modeller_after', 'erp_page')}
enc = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{HT}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', out + '/silent.mp4'], stdin=subprocess.PIPE)
nframes = 0
def emit(im, n=1):
    global nframes
    b = im.tobytes()
    for _ in range(n): enc.stdin.write(b)
    nframes += n
now = lambda: nframes / FPS
def say(idx):
    """schedules this beat's voice at the current time; returns its length in seconds"""
    idx = IDX[idx] if isinstance(idx, str) else idx
    if idx not in vi: return 0.0
    a, sr = sf.read(vi[idx]['wav']); a = np.interp(np.arange(0, len(a), sr / SR), np.arange(len(a)), a)
    audio.append((now() + 0.25, a)); events.append((now() + 0.25, now() + 0.25 + len(a) / SR, 'voice'))
    return len(a) / SR + 0.55
def typing(draw, sentence):
    """typed one character at a time with a recorded key press each; no voice here (house rule)"""
    t0 = now()
    for i, ch in enumerate(sentence):
        k = keys[rng.randrange(len(keys))]; audio.append((now(), k * 0.9))
        emit(draw(sentence[:i + 1], False), 2)
    emit(draw(sentence, False), 8); audio.append((now(), keys[0] * 1.2)); events.append((t0, now(), 'typing'))
    emit(draw(sentence, True), 6)

# 0 cover
im, d = base()
d.text((140, 300), 'T R A I L E R', font=B(30), fill=RED); d.text((140, 380), 'Stopping AI Slop with MCP', font=B(96), fill=INK); d.text((140, 540), 'A lean layer that verifies your model', font=R(52), fill=DIM)
emit(im, int(3.2 * FPS))
# 1 idea
dur = max(say('idea'), 4.5)
for f in range(int(dur * FPS)):
    im, d = base(); t = f / FPS
    d.text((140, 120), 'You ask in your own words.', font=B(52), fill=INK)
    for i, (title, sub, col) in enumerate([('YOU', 'plain language', AMB), ('YOUR AI', 'picks a tool', BLUE), ('THE ENGINE', 'writes, by rules', GRN)]):
        if t < i * 0.9: break
        x = 140 + i * 600; d.rounded_rectangle((x, 380, x + 430, 640), 24, fill=PANEL, outline=col, width=4)
        d.text((x + 215 - d.textlength(title, font=B(46)) // 2, 440), title, font=B(46), fill=col); d.text((x + 215 - d.textlength(sub, font=R(34)) // 2, 540), sub, font=R(34), fill=INK)
        if i: d.text((x - 130, 475), '→', font=B(70), fill=DIM)
    if t > 2.6: d.text((140, 780), 'We build the tools and the engine. The AI and its chat window are yours.', font=R(36), fill=DIM)
    emit(im)

# ERP beats
def erp_frame(typed, sent, wl, panel=None, cap=''):
    im, d = base(); you(d, typed, sent); wire(d, wl); erp_panel(d, panel or 'tools')
    if cap: caption(d, cap)
    return im
def erp_beat(key, calls, panel, cap, hold_min):
    typing(lambda s_, sent: erp_frame(s_, sent, []), PROMPTS[key])
    shown = []
    dur = say(key)
    start = nframes
    for c in calls:
        shown.append(c); emit(erp_frame(PROMPTS[key], True, shown, None, cap), 16)
    emit(erp_frame(PROMPTS[key], True, shown, panel, cap), max(int(hold_min * FPS), int(dur * FPS) - (nframes - start)))
j = lambda a: json.dumps(a, separators=(',', ':'))
cut = lambda t, n=150: t if len(t) <= n else t[:n] + ' …'
erp_beat('erp', [('→ erp_draft ' + j(order['args']), INK), ('← ' + cut(order['text'], 118), GRN), ('→ erp_view {}', INK), ('← ' + cut(view['text'], 70), GRN),
                 ('→ erp_draft ' + j(line['args']), INK), ('← ' + cut(line['text'], 190), GRN)], 'filled', 'Only what you said goes in. It stays a draft until a person completes it.', 4.0)
# the link, opened: the real page
def see_frame(pos, down, cap=''):
    im, d = base()
    box(d, (30, 24, 770, 180), 'YOUR HAND', AMB); d.text((54, 90), 'click  the link', font=M(34), fill=INK)
    box(d, (790, 24, 1890, 180), 'THE LINK IN THE REPLY · exact', BLUE)
    for i, l_ in enumerate(wrap(d, link, M(24), 1050)[:3]): d.text((812, 70 + i * 32), l_, font=M(24), fill=GRN)
    if pos is None:
        im2, at, s_ = fit(shots['erp_page'], (30, 200, 1890, 1000)); im.paste(im2, at); d.text((44, 1008), 'the ERP page, opened on that link · real screen, signed in for the picture', font=R(24), fill=DIM)
    else:
        box(d, (30, 200, 1890, 1000), '', DIM); cursor(d, pos[0], pos[1], down)
    if cap: caption(d, cap)
    return im
dur = say('see'); start = nframes
for f in range(18):
    u = (f + 1) / 18; emit(see_frame((960 + (1100 - 960) * u, 620 + (100 - 620) * u), False))
audio.append((now(), keys[0] * 1.3)); emit(see_frame((1100, 100), True), 12)
emit(see_frame(None, False), max(int(5.5 * FPS), int(dur * FPS) - (nframes - start)))
erp_beat('short', [('→ erp_draft ' + j(refused['args']), INK), ('← ' + cut(refused['text'], 170), RED)], 'refused', 'The system makes the outputs, not the AI.', 2.5)
erp_beat('hold', [('→ erp_prepare ' + j(held['args']), INK), ('← ' + cut(held['text'], 200), AMB)], 'held', 'An AI may read and draft. A person confirms the rest.', 3.0)

# BIM by hand: real screens, real click points
def hand_frame(shot, pos, down, label):
    im, d = base()
    box(d, (30, 24, 770, 180), 'YOUR HAND', AMB); d.text((54, 90), label, font=M(34), fill=INK)
    d.text((800, 60), 'The Modeller, opened by hand', font=B(40), fill=INK); d.text((800, 120), 'real screens; the pointer is drawn at the real click point', font=R(28), fill=DIM)
    im2, at, s = fit(shots[shot], (30, 200, 1890, 1000)); im.paste(im2, at)
    cursor(d, at[0] + pos[0] * s, at[1] + pos[1] * s, down)
    return im
dur = say('hand'); start = nframes; prev = (960, 620)
for c, label in zip(clicks, ['click  Open', 'click  HospitalGarage', 'click  Move Grid']):
    for f in range(20):
        u = (f + 1) / 20; u = u * u * (3 - 2 * u)
        emit(hand_frame(c['shot'], (prev[0] + (c['x'] - prev[0]) * u, prev[1] + (c['y'] - prev[1]) * u), False, label))
    audio.append((now(), keys[0] * 1.3)); emit(hand_frame(c['shot'], (c['x'], c['y']), True, label), 14); prev = (c['x'], c['y'])
emit(hand_frame('s2', prev, False, 'click  Move Grid'), max(1, int(dur * FPS) - (nframes - start)))

# BIM by AI
BIMLOG = [e for e in LOG if e['name'] == 'bim_try_shift']; panel = shots['modeller_after'].crop((1420, 74, 1846, 800))
def bim_frame(typed, sent, wl, show, cap=''):
    im, d = base(); you(d, typed, sent); wire(d, wl)
    if show:
        box(d, (30, 400, 1890, 1000), 'THE MODELLER AFTER THE SAME MOVE · real screen, same settings as the tool', DIM)
        im2, at, s = fit(shots['modeller_after'], (40, 452, 1190, 992)); im.paste(im2, at)
        p2, at2, s2 = fit(panel, (1210, 452, 1880, 992)); im.paste(p2, at2)
    else: tools_panel(d)
    if cap: caption(d, cap, RED)
    return im
typing(lambda s, sent: bim_frame(s, sent, [], False), PROMPTS['bim'])
dur = say('bim'); start = nframes
wl = [('→ bim_try_shift ' + j(shift['args']), INK)]; emit(bim_frame(PROMPTS['bim'], True, wl, False), 30)
wl.append(('← ok:false  stopped_by_gate:true', RED)); emit(bim_frame(PROMPTS['bim'], True, wl, True), 45)
wl.append(('← ' + reason, AMB))
emit(bim_frame(PROMPTS['bim'], True, wl, True, 'Refused. The app undid it. Nothing is saved.'), max(5 * FPS, int(dur * FPS) - (nframes - start)))

# card
def card_frame():
    im, d = base()
    d.text((100, 60), 'Legacy iDempiere and ours', font=B(54), fill=INK)
    cols = [(100, ''), (660, 'Legacy iDempiere'), (1140, 'Ours')]
    for x, h in cols: d.text((x, 160), h, font=B(34), fill=DIM)
    rows = [('Web service', 'yes', 'the same request formats'), ('Tools for an AI (MCP)', 'none that I know of', 'the books and the building, in one'), ('AI may write totals', 'if the grant allows', 'no: the system makes them'), ('AI may complete a document', 'if the grant allows', 'held until a person confirms'), ('Network cut', 'needs its server', 'runs on your machine')]
    for i, r_ in enumerate(rows):
        y = 230 + i * 74; d.line((100, y - 14, 1820, y - 14), fill=PANEL, width=3)
        d.text((100, y), r_[0], font=R(32), fill=INK); d.text((660, y), r_[1], font=R(32), fill=DIM); d.text((1140, y), r_[2], font=B(32), fill=GRN)
    d.text((100, 610), 'Set it up', font=B(40), fill=AMB)
    for i, s in enumerate(['git clone https://github.com/red1oon/bim-ootb && cd bim-ootb && npm ci', 'claude mcp add bim -- node modeller/tools/bim_mcp.js']):
        d.text((100, 680 + i * 54), s, font=M(28), fill=INK)
    d.text((100, 830), 'The check covers rules, not intent: a valid result can still be the wrong one. This is not a proof.', font=R(30), fill=DIM)
    d.text((100, 880), 'The AI model itself may need the internet. Response times were not measured.', font=R(30), fill=DIM)
    return im
dur = say('card'); emit(card_frame(), max(int(9 * FPS), int(dur * FPS) + 20))
enc.stdin.close(); assert enc.wait() == 0

mix = np.zeros(int((nframes / FPS + 1) * SR))
for t, a in audio:
    i = int(t * SR); n = min(len(a), len(mix) - i)
    if n > 0: mix[i:i + n] += a[:n]
mix *= 0.95 / max(0.95, np.abs(mix).max()); sf.write(out + '/mix.wav', mix, SR)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', out + '/silent.mp4', '-i', out + '/mix.wav', '-c:v', 'copy', '-af', 'loudnorm=I=-16:TP=-1.5', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', out + '/body.mp4'], check=True)
over = sum(1 for a in events if a[2] == 'voice' for b in events if b[2] == 'typing' and a[0] < b[1] and b[0] < a[1])
print('§TRAILER K2 voice_over_typing=%d %s' % (over, 'PASS' if over == 0 else 'FAIL'))
print('§TRAILER body frames=%d seconds=%.1f' % (nframes, nframes / FPS))

# last card
im, d = base()
d.text((100, 50), 'Stopping AI Slop with MCP', font=B(52), fill=INK)
d.text((100, 140), 'What this learned from', font=B(32), fill=AMB)
y = 192
for s in ['rvt-rs, its MCP server documentation: say what the tool filled, say when a list is cut, treat record text as data (ideas)',
          'iDempiere web service (ADInterface): the request formats, compared with the real server earlier',
          'BIM-OOTB AI Proposer: the AI proposes, the app checks',
          'Lean, the proof checker: the idea of a judge that is not the author (idea only; nothing here is proven)']:
    y = text(d, (100, y), s, R(27), INK, 1720)
d.text((100, y + 26), 'Proof of what you saw', font=B(32), fill=AMB)
y = text(d, (100, y + 76), 'bim-ootb #4432, #4433, #4434 · W-ERP-DRAFT PASS · W-WS-SCREEN 9/9 · W-ERP-LINK 8/8 · AI advisory examples 17/17 · offline: bim-ootb #4425, #4427. Sample prompts written by Claude (the AI) for this film; every tool reply is from one real run, shown in the order it was made.', R(27), INK, 1720)
d.text((100, y + 26), 'With thanks', font=B(32), fill=AMB)
y = text(d, (100, y + 76), 'Adithya S (India) and Syafiee MR (Malaysia), BIM engineers, sharing valuable project work experience', B(30), GRN, 1720)
y = text(d, (100, y + 20), 'Key sounds: eklee / qubodup, OpenGameArt, CC BY 3.0 · Voice: synthetic (Kokoro) · © 2026 Redhuan D. Oon · red1org@gmail.com', R(26), DIM, 1720)
d.text((100, 1010), 'Guide: red1oon.github.io/BIMCompiler/ERP_AI_ADVISORY', font=B(34), fill=BLUE)
im.save(out + '/last.png'); print('§TRAILER lastcard y_end=%d %s' % (y, 'PASS' if y < 1000 else 'FAIL'))
