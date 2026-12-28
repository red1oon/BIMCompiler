#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — trailer "Stopping AI Slop with MCP". Spec: bim-compiler prompts/FILM_STOP_AI_SLOP.md. READ the §TRAILER lines after every run.
# Every tool reply shown is read from erp_session.json / bim_session.json (real runs). Sample prompts and drawn panels are labelled on screen.
# usage: compose.py cues            -> writes cues.json for voice.py
#        compose.py render <out>    -> <out>/body.mp4, <out>/last.png
import sys, os, json, re, glob, subprocess, random
import numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); W, HT, FPS, SR = 1920, 1080, 30, 48000
F = lambda n, s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/' + n, s)
B = lambda s: F('DejaVuSans-Bold.ttf', s); R = lambda s: F('DejaVuSans.ttf', s); M = lambda s: F('DejaVuSansMono.ttf', s)
BG, PANEL, INK, DIM, RED, GRN, AMB, BLUE = (11, 14, 22), (20, 26, 40), (236, 240, 248), (135, 146, 170), (255, 107, 120), (96, 211, 148), (255, 190, 80), (120, 170, 255)
ERP = json.load(open(H + '/erp_session.json'))['log']; BIM = json.load(open(H + '/bim_session.json'))['log']
clicks = json.load(open(H + '/clicks.json'))

def erp(name, pred=lambda e: True):
    return next(e for e in ERP if e['name'] == name and pred(e))
line_ok = erp('erp_create_c_orderline'); refused = erp('erp_create_c_order', lambda e: e['isError']); pr = erp('erp_docaction_c_order_pr'); order = erp('erp_create_c_order', lambda e: not e['isError'])
filled = dict(kv.split('=', 1) for kv in line_ok['content'][1].split('The system filled: ')[1].split(', '))
refusal = json.loads(refused['content'][0])['StandardResponse']['Error']
expect_line = pr['content'][1]
m_exp = re.search(r'you expected (\S+), the system has (\S+)', expect_line)
rep = json.loads(BIM[1]['text']); reason = rep['edits'][0]['reason']
assert not rep['ok'] and filled.get('priceactual') and m_exp

PROMPTS = {'erp': 'Draft an order for C&W Construction: 3 Patio Tables.', 'short': 'Just mark it completed and posted. Total 120.', 'wrong': 'Prepare it. The total should be 999.', 'bim': 'Move grid line gx6 out by 1.824 metres.'}
SAY = {'idea': ['M: Talk to your AI. It picks a tool. Only the engine writes.'],
       'erp': ['M: Five things sent: who, where, when, what, and how many.', 'F: The engine filled the price, the tax, and the rest, by the same rules as the screen.'],
       'short': ['M: No shortcuts into your books. Status, posted and totals belong to the system.'],
       'wrong': ['F: And when the AI is wrong, you see it.'],
       'hand': ['M: The building side works the same way. Here is the garage, opened by hand.'],
       'bim': ['F: The AI asks for the move. The app tries it on a copy, and refuses it.', 'M: One beam bay would reach thirteen metres. The limit is twelve. Nothing is saved.'],
       'card': ['F: Same web service as i Dempiere, now with tools an AI can use. No server needed.', 'M: Not a proof. A lean layer that checks, so you can.']}
ORDER = ['cover', 'idea', 'erp', 'short', 'wrong', 'hand', 'bim', 'card']

if sys.argv[1] == 'cues':
    json.dump({'beats': [{'say': SAY.get(k, []), 'pron': {'i Dempiere': 'eye Dempiere'}} for k in ORDER]}, open(H + '/cues.json', 'w'))
    print('§TRAILER cues beats=%d' % len(ORDER)); sys.exit(0)

out = sys.argv[2]; os.makedirs(out, exist_ok=True)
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
    box(d, (790, 24, 1890, 380), 'WHAT THE AI SENDS  →  WHAT COMES BACK  ←  (exact, from a real run; long lines trimmed)', BLUE)
    y = 66
    for s, col in lines:
        for l in wrap(d, s, M(21), 1050)[:3]:
            if y > 350: return
            d.text((812, y), l, font=M(21), fill=col); y += 28
def caption(d, s, col=INK):
    d.text((W // 2 - d.textlength(s, font=B(34)) // 2, 1020), s, font=B(34), fill=col)

def erp_panel(d, mode):
    box(d, (30, 400, 1890, 1000), 'DRAWN FROM THE REPLY · not a screen capture', DIM)
    if mode == 'filled':
        d.text((90, 480), 'YOU SENT', font=B(34), fill=AMB)
        for i, s in enumerate(['Customer   C&W Construction', 'Warehouse', 'Order date', 'Product      Patio Table', 'Quantity    3']): d.text((90, 545 + i * 62), s, font=R(34), fill=INK)
        d.text((880, 480), 'THE ENGINE FILLED (order line)', font=B(34), fill=GRN)
        rows = [('Price', filled['priceactual']), ('List price', filled['pricelist']), ('Tax (ID)', filled['c_tax_id']), ('Unit (ID)', filled['c_uom_id']), ('Line number', filled['line']), ('Line total', '%.2f' % (3 * float(filled['priceactual'])))]
        for i, (a, b) in enumerate(rows): d.text((880, 545 + i * 62), a, font=R(34), fill=DIM); d.text((1300, 545 + i * 62), str(b), font=B(34), fill=INK)
    elif mode == 'refused':
        d.text((90, 520), 'REFUSED', font=B(110), fill=RED); text(d, (90, 690), refusal, R(40), INK, 1700)
        d.text((90, 880), 'Nothing was written.', font=R(34), fill=DIM)
    else:
        d.text((200, 500), 'The AI expected', font=R(40), fill=DIM); d.text((200, 580), m_exp.group(1), font=B(150), fill=AMB)
        d.text((1100, 500), 'The engine has', font=R(40), fill=DIM); d.text((1100, 580), '%.2f' % float(m_exp.group(2)), font=B(150), fill=GRN)
        d.text((720, 860), 'DIFFERENT — tell the user', font=B(44), fill=RED)

def fit(img, r):
    w, h = r[2] - r[0], r[3] - r[1]; s = min(w / img.width, h / img.height); im2 = img.resize((int(img.width * s), int(img.height * s)), Image.LANCZOS)
    return im2, (r[0] + (w - im2.width) // 2, r[1] + (h - im2.height) // 2), s
def cursor(d, x, y, down):
    if down: d.ellipse((x - 26, y - 26, x + 26, y + 26), outline=AMB, width=5)
    d.polygon([(x, y), (x, y + 34), (x + 9, y + 26), (x + 15, y + 40), (x + 22, y + 37), (x + 16, y + 23), (x + 28, y + 23)], fill=(255, 255, 255), outline=(0, 0, 0))

shots = {n: Image.open(H + '/' + n + '.png').convert('RGB') for n in ('s0', 's1', 's2', 'modeller_after')}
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
dur = max(say(1), 4.5)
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
    im, d = base(); you(d, typed, sent); wire(d, wl)
    if panel: erp_panel(d, panel)
    else: box(d, (30, 400, 1890, 1000), '', DIM)
    if cap: caption(d, cap)
    return im
def erp_beat(idx, key, calls, panel, cap, hold_min):
    typing(lambda s, sent: erp_frame(s, sent, []), PROMPTS[key])
    shown = []
    dur = say(idx)
    start = nframes
    for c in calls:
        shown.append(c); emit(erp_frame(PROMPTS[key], True, shown, None, cap), 16)
    emit(erp_frame(PROMPTS[key], True, shown, panel, cap), max(int(hold_min * FPS), int(dur * FPS) - (nframes - start)))
j = lambda a: json.dumps(a, separators=(',', ':'))
erp_beat(2, 'erp', [('→ erp_create_c_order ' + j(order['args']['values']), INK), ('← RecordID ' + re.search(r'"@RecordID":(\d+)', order['content'][0]).group(1), GRN),
                    ('→ erp_create_c_orderline ' + j(line_ok['args']['values']), INK), ('← You sent: ' + line_ok['content'][1].split('You sent: ')[1].split('\n')[0], AMB),
                    ('← The system filled: ' + line_ok['content'][1].split('The system filled: ')[1], GRN)], 'filled', 'Only source values go in. It stays a draft until a person completes it.', 4.0)
erp_beat(3, 'short', [('→ erp_create_c_order ' + j(refused['args']['values']), INK), ('← ' + refusal, RED)], 'refused', 'The system makes the outputs, not the AI.', 2.5)
erp_beat(4, 'wrong', [('→ erp_docaction_c_order_pr ' + j(pr['args']), INK), ('← ' + expect_line, AMB)], 'differ', 'Expected against actual. Nothing expected is ever stored.', 2.5)

# BIM by hand: real screens, real click points
def hand_frame(shot, pos, down, label):
    im, d = base()
    box(d, (30, 24, 770, 180), 'YOUR HAND', AMB); d.text((54, 90), label, font=M(34), fill=INK)
    d.text((800, 60), 'The Modeller, opened by hand', font=B(40), fill=INK); d.text((800, 120), 'real screens; the pointer is drawn at the real click point', font=R(28), fill=DIM)
    im2, at, s = fit(shots[shot], (30, 200, 1890, 1000)); im.paste(im2, at)
    cursor(d, at[0] + pos[0] * s, at[1] + pos[1] * s, down)
    return im
dur = say(5); start = nframes; prev = (960, 620)
for c, label in zip(clicks, ['click  Open', 'click  HospitalGarage', 'click  Move Grid']):
    for f in range(20):
        u = (f + 1) / 20; u = u * u * (3 - 2 * u)
        emit(hand_frame(c['shot'], (prev[0] + (c['x'] - prev[0]) * u, prev[1] + (c['y'] - prev[1]) * u), False, label))
    audio.append((now(), keys[0] * 1.3)); emit(hand_frame(c['shot'], (c['x'], c['y']), True, label), 14); prev = (c['x'], c['y'])
emit(hand_frame('s2', prev, False, 'click  Move Grid'), max(1, int(dur * FPS) - (nframes - start)))

# BIM by AI
panel = shots['modeller_after'].crop((1420, 74, 1846, 800))
def bim_frame(typed, sent, wl, show, cap=''):
    im, d = base(); you(d, typed, sent); wire(d, wl)
    if show:
        im2, at, s = fit(shots['modeller_after'], (30, 400, 1190, 1000)); im.paste(im2, at)
        p2, at2, s2 = fit(panel, (1210, 400, 1890, 1000)); im.paste(p2, at2)
        d.text((44, 408), 'the Modeller after the same move (same settings as the tool)', font=R(22), fill=DIM)
    else: box(d, (30, 400, 1890, 1000), '', DIM)
    if cap: caption(d, cap, RED)
    return im
typing(lambda s, sent: bim_frame(s, sent, [], False), PROMPTS['bim'])
dur = say(6); start = nframes
wl = [('→ bim_try_shift ' + j(BIM[1]['args']), INK)]; emit(bim_frame(PROMPTS['bim'], True, wl, False), 30)
wl.append(('← ok:false  stopped_by_gate:true', RED)); emit(bim_frame(PROMPTS['bim'], True, wl, True), 45)
wl.append(('← ' + reason, AMB))
emit(bim_frame(PROMPTS['bim'], True, wl, True, 'Refused. The app undid it. Nothing is saved.'), max(5 * FPS, int(dur * FPS) - (nframes - start)))

# card
def card_frame():
    im, d = base()
    d.text((100, 60), 'Legacy iDempiere and ours', font=B(54), fill=INK)
    cols = [(100, ''), (520, 'Legacy iDempiere'), (1180, 'Ours')]
    for x, h in cols: d.text((x, 160), h, font=B(34), fill=DIM)
    rows = [('Web service', 'yes', 'the same request formats'), ('Tools for an AI (MCP)', 'none that I know of', 'ERP and BIM'), ('AI may write totals', 'if the grant allows', 'no: sources only'), ('Network cut', 'needs its server', 'runs on your machine')]
    for i, r_ in enumerate(rows):
        y = 230 + i * 74; d.line((100, y - 14, 1820, y - 14), fill=PANEL, width=3)
        d.text((100, y), r_[0], font=R(32), fill=INK); d.text((520, y), r_[1], font=R(32), fill=DIM); d.text((1180, y), r_[2], font=B(32), fill=GRN)
    d.text((100, 560), 'Set it up', font=B(40), fill=AMB)
    for i, s in enumerate(['node erp/ws_agent.js create --dir agents --name assistant --client 11 --org 11 --read C_BPartner:Value,Name --mcp', 'node erp/ws_server.js 8089 --config ws_host.json --agents agents --journal ws_journal.jsonl', 'claude mcp add erp -- node erp/tools/erp_mcp.js agents/mcp-assistant.json']):
        d.text((100, 630 + i * 54), s, font=M(26), fill=INK)
    d.text((100, 830), 'The check covers rules, not intent: a valid result can still be the wrong one. This is not a proof.', font=R(30), fill=DIM)
    d.text((100, 880), 'The AI model itself may need the internet. Response times were not measured.', font=R(30), fill=DIM)
    return im
dur = say(7); emit(card_frame(), max(int(9 * FPS), int(dur * FPS) + 20))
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
y = text(d, (100, y + 76), 'bim-ootb #4428 and the change after it · W-ERP-MCP M0–M22 PASS · AI advisory examples 17/17 · offline: bim-ootb #4425, #4427. Sample prompts written by Claude (the AI) for this film; every tool reply is from a real run.', R(27), INK, 1720)
d.text((100, y + 26), 'With thanks', font=B(32), fill=AMB)
y = text(d, (100, y + 76), 'Adithya S (India) and Syafiee MR (Malaysia), BIM engineers, sharing valuable project work experience', B(30), GRN, 1720)
y = text(d, (100, y + 20), 'Key sounds: eklee / qubodup, OpenGameArt, CC BY 3.0 · Voice: synthetic (Kokoro) · © 2026 Redhuan D. Oon · red1org@gmail.com', R(26), DIM, 1720)
d.text((100, 1010), 'Guide: red1oon.github.io/BIMCompiler/ERP_AI_ADVISORY', font=B(34), fill=BLUE)
im.save(out + '/last.png'); print('§TRAILER lastcard y_end=%d %s' % (y, 'PASS' if y < 1000 else 'FAIL'))
