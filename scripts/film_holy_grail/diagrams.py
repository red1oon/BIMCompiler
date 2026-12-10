# Implementing prompts/FILM_HOLY_GRAIL.md §C2 — three animated diagrams (D1 stack fold, D2 relay 90/10, D3 sealed chain). PIL frames → H.264.
# Usage: python3 diagrams.py [d1 d2 d3]  → ~/Videos/film_assets/holy_grail/p_stack.mp4, p_relay.mp4, p_chain.mp4 (+ _last.png). Read the § log.
import os, sys, subprocess, tempfile, hashlib, random
from PIL import Image, ImageDraw, ImageFont

A = os.path.expanduser('~/Videos/film_assets/holy_grail/'); os.makedirs(A, exist_ok=True)
W, H, FPS, DUR = 1344, 756, 24, 10.0
BG, CORAL, OFFW, GREY, DIM, TEAL, PANEL = '#0b0f17', '#FF6B78', '#F3EEE8', '#8a94a6', '#2a3142', '#5eead4', '#141a26'
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
FM = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'
def font(pt, bold=False, mono=False): return ImageFont.truetype(FM if mono else FB if bold else F, pt)
OVER, BOXES = [], None
def text(d, xy, s, f, fill, anchor='la', maxw=W - 60):
    if d.textlength(s, font=f) > maxw: OVER.append(f'"{s}" {d.textlength(s, font=f):.0f}px > {maxw:.0f}px')
    if BOXES is not None and s.strip(): BOXES.append((s, d.textbbox(xy, s, font=f, anchor=anchor)))
    d.text(xy, s, font=f, fill=fill, anchor=anchor)
def ease(u): u = min(1, max(0, u)); return u * u * (3 - 2 * u)
def ramp(t, t0, t1): return ease((t - t0) / (t1 - t0))
def mix(c1, c2, u):
    u = min(1, max(0, u)); a = [int(c1[i:i + 2], 16) for i in (1, 3, 5)]; b = [int(c2[i:i + 2], 16) for i in (1, 3, 5)]
    return '#%02x%02x%02x' % tuple(int(a[k] + (b[k] - a[k]) * u) for k in range(3))
def lerp(r0, r1, u): return tuple(a + (b - a) * u for a, b in zip(r0, r1))

# ---------- D1 · the servers fold away (A5, R, A10) ----------
BROW0, BROW1 = (412, 110, 932, 200), (412, 110, 932, 260)
APP, DB = (412, 300, 932, 390), (412, 490, 932, 580)
CHIPS = {'ERP kernel': (422, 190, 582, 240), 'SQLite': (592, 190, 752, 240), 'IFC → SQLite': (762, 190, 922, 240)}
def d1(t):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    text(d, (40, 30), 'Where the servers go', font(34, True), OFFW)
    fdb, fapp, fend = ramp(t, 1.5, 3.5), ramp(t, 5.0, 7.0), ramp(t, 7.5, 8.5)
    br = lerp(BROW0, BROW1, fdb)
    d.rounded_rectangle(br, 16, fill=PANEL, outline=mix(OFFW, CORAL, fend), width=3)
    lab = 'Browser' if fend < 0.5 else 'Your browser tab'
    text(d, ((br[0] + br[2]) / 2, br[1] + 38), lab, font(30, True), mix(PANEL, OFFW if fend < 0.5 else CORAL, abs(fend - 0.5) * 2), 'mm', maxw=500)
    for (box, label, f, chip) in ((APP, 'App server', fapp, 'ERP kernel'), (DB, 'Database server', fdb, 'SQLite')):
        if f < 1:   # the box flies into its chip slot, shrinking
            r = lerp(box, CHIPS[chip], f)
            d.rounded_rectangle(r, 14, fill=PANEL, outline=mix(GREY, TEAL, f), width=3)
            text(d, ((r[0] + r[2]) / 2, (r[1] + r[3]) / 2), label if f < 0.5 else chip, font(28 if f < 0.5 else 20, True),
                 mix(PANEL, OFFW, abs(f - 0.5) * 2), 'mm', maxw=r[2] - r[0] - 10)
        if f > 0.6:   # where it stood: a dim ghost, "gone"
            g = mix(BG, DIM, (f - 0.6) / 0.4)
            d.rounded_rectangle(box, 14, outline=g, width=2)
            text(d, ((box[0] + box[2]) / 2, (box[1] + box[3]) / 2), label + ' — gone', font(24), mix(BG, GREY, (f - 0.6) / 0.4), 'mm', maxw=500)
    for (y0, y1, f) in ((BROW0[3], APP[1], fapp), (APP[3], DB[1], fdb)):   # arrows between tiers fade as either end folds
        a = 1 - f
        if a > 0.02:
            d.line((672, y0 + 8, 672, y1 - 8), fill=mix(BG, GREY, a), width=3)
            d.polygon([(662, y1 - 20), (682, y1 - 20), (672, y1 - 8)], fill=mix(BG, GREY, a))
    for name, r in CHIPS.items():
        if name == 'IFC → SQLite': f = fend
        elif name == 'SQLite': f = 1 if fdb >= 1 else 0
        else: f = 1 if fapp >= 1 else 0
        if f > 0:
            d.rounded_rectangle(r, 14, fill=PANEL, outline=mix(BG, TEAL, f), width=3)
            text(d, ((r[0] + r[2]) / 2, (r[1] + r[3]) / 2), name, font(20, True), mix(PANEL, OFFW, f), 'mm', maxw=r[2] - r[0] - 10)
    c1, c2 = ramp(t, 2.0, 2.6) * (1 - ramp(t, 4.8, 5.2)), ramp(t, 5.5, 6.1)
    if c1 > 0:
        text(d, (W / 2, 655), 'SQLite: no database server', font(32, True), mix(BG, OFFW, c1), 'mm')
        text(d, (W / 2, 700), '“no separate server process to install, setup, configure, initialize, manage, and troubleshoot” — sqlite.org',
             font(18), mix(BG, GREY, c1), 'mm')
    if c2 > 0:
        text(d, (W / 2, 655), 'BIM-OOTB: no app server either', font(32, True), mix(BG, CORAL, c2), 'mm')
        text(d, (W / 2, 700), 'the ERP kernel, its database and the building model, all in one browser tab', font(20), mix(BG, GREY, c2), 'mm')
    return im

# ---------- D2 · 90 local, 10 relayed (A11 = red1's rule of thumb, illustration; A9) ----------
OFF = [(230, 380), (672, 600), (1114, 380)]; NAMES = ['Office A', 'Office B', 'Office C']; RELAY = (672, 250)
rng = random.Random(1973)   # fixed seed: the same illustration every run
EV = []; tt = 0.6; k = 0
while tt < 8.4:
    o = rng.randrange(3); k += 1
    if k % 10 == 0:   # every tenth op leaves, one way, through the relay (90/10 by construction)
        dst = rng.choice([x for x in range(3) if x != o]); EV.append(('relay', tt, o, dst))
    else: EV.append(('local', tt, o, None))
    tt += 0.11
def d2(t):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    text(d, (40, 30), 'Most work stays home. A little travels, like mail.', font(32, True), OFFW)
    d.rounded_rectangle((RELAY[0] - 110, RELAY[1] - 40, RELAY[0] + 110, RELAY[1] + 40), 14, fill=PANEL, outline=GREY, width=2)
    text(d, RELAY, 'data relay', font(24, True), GREY, 'mm', maxw=200)
    loc = [0, 0, 0]; nl = nr = 0
    for kind, t0, o, dst in EV:
        if t0 > t: break
        if kind == 'local': loc[o] += 1; nl += 1
        else:
            nr += 1; u = (t - t0) / 1.4
            if u < 1:   # envelope: office → relay → destination; the sender does not wait
                a, b = (OFF[o], RELAY) if u < 0.5 else (RELAY, OFF[dst]); v = ease((u % 0.5) * 2)
                x, y = a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v
                d.rectangle((x - 18, y - 12, x + 18, y + 12), fill=CORAL); d.line((x - 18, y - 12, x, y + 2, x + 18, y - 12), fill=BG, width=2)
    for i, (x, y) in enumerate(OFF):
        d.ellipse((x - 95, y - 95, x + 95, y + 95), fill=PANEL, outline=TEAL, width=3)
        text(d, (x, y - 45), NAMES[i], font(24, True), OFFW, 'mm', maxw=170)
        text(d, (x, y + 5), 'own books', font(18), GREY, 'mm', maxw=170)
        text(d, (x, y + 45), f'{loc[i]} local', font(22, True), TEAL, 'mm', maxw=170)
    text(d, (W - 40, 95), f'local {nl}  ·  relayed {nr}', font(24, True), OFFW, 'ra')
    text(d, (W / 2, H - 52), 'illustration · 90 / 10 is red1’s own rule of thumb · every tenth op travels, one way, and nobody waits for it', font(18), GREY, 'mm')
    text(d, (W / 2, H - 26), '“An important feature of SMTP is its capability to relay mail across transport service environments.” — RFC 821, 1982',
         font(17), GREY, 'mm')
    return im

# ---------- D3 · the sealed chain (A8, ERPSecurity §34) ----------
AMT = [120, 45, 300, 80, 210, 65, 150, 90]   # illustration amounts (labelled on screen)
def chain(amts):
    hs, prev = [], 'genesis'
    for i, a in enumerate(amts):
        prev = hashlib.sha256(f'{prev}|op{i + 1}|{a}'.encode()).hexdigest(); hs.append(prev)
    return hs
H0 = chain(AMT); AMT2 = AMT[:]; AMT2[3] = 800; H1 = chain(AMT2)   # op 4 is edited after the close, without re-sealing
BX = [52 + i * 160 for i in range(8)]; BY, BW, BH = 250, 120, 130
def d3(t):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    text(d, (40, 30), 'Each entry carries the hash of the one before', font(32, True), OFFW)
    edit, brk, verdict = ramp(t, 5.5, 6.3), ramp(t, 6.3, 7.3), ramp(t, 7.6, 8.3)
    for i in range(8):
        a = ramp(t, 0.3 + i * 0.35, 0.6 + i * 0.35)
        if a <= 0: continue
        x = BX[i]; changed = i == 3 and edit > 0.5; broken = i >= 3 and brk > 0
        oc = mix(BG, CORAL if (changed or (broken and i > 3 and brk > 0.5)) else TEAL, a)
        d.rounded_rectangle((x, BY, x + BW, BY + BH), 12, fill=PANEL, outline=oc, width=3)
        text(d, (x + BW / 2, BY + 25), f'op {i + 1}', font(22, True), mix(BG, OFFW, a), 'mm', maxw=BW - 10)
        amt = AMT2[i] if changed else AMT[i]
        text(d, (x + BW / 2, BY + 62), f'{amt:,}', font(24, True), mix(BG, CORAL if changed else OFFW, a), 'mm', maxw=BW - 10)
        hh = (H1 if (i >= 3 and edit > 0.5) else H0)[i][:6]
        text(d, (x + BW / 2, BY + 102), hh, font(18, mono=True), mix(BG, GREY, a), 'mm', maxw=BW - 10)
        if i > 0:   # link from the previous block; after the edit, links from op 4 on no longer match what was sealed
            bad = i >= 4 and brk > 0.3
            y = BY + BH / 2; x0, x1 = BX[i - 1] + BW + 4, x - 4
            if bad:
                d.line((x0, y, x0 + 12, y), fill=CORAL, width=4); d.line((x1 - 12, y, x1, y), fill=CORAL, width=4)
            else:
                d.line((x0, y, x1, y), fill=mix(BG, GREY, a), width=4)
    s = ramp(t, 3.6, 4.4)
    if s > 0:   # the seal on the period's last link
        cx, cy, r = BX[7] + BW / 2, BY + BH + 95, 62
        crack = brk > 0.6
        d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=mix(BG, CORAL if crack else TEAL, s), width=5)
        text(d, (cx, cy - 12), 'SEAL', font(26, True), mix(BG, CORAL if crack else TEAL, s), 'mm', maxw=2 * r - 10)
        text(d, (cx, cy + 20), 'two signatures', font(14), mix(BG, GREY, s), 'mm', maxw=2 * r - 10)
        if crack: d.line((cx - r, cy - r, cx + r, cy + r), fill=CORAL, width=6)
        text(d, (BX[7] + BW, BY + BH + 180), 'ECDSA + SLH-DSA (post-quantum)', font(18), mix(BG, GREY, s), 'ra')
        text(d, (BX[0], BY + BH + 95), 'period close: the chain tip is signed', font(22), mix(BG, OFFW, s), maxw=760)
    if edit > 0: text(d, (BX[3] + BW / 2, BY - 30), 'edited later', font(20, True), mix(BG, CORAL, edit), 'mm', maxw=200)
    if verdict > 0:
        text(d, (W / 2, 610), '§PQSEAL-S4  one op changed inside the period without re-sealing breaks the chain:', font(21, mono=True), mix(BG, GREY, verdict), 'mm')
        text(d, (W / 2, 665), 'REFUSED', font(48, True), mix(BG, CORAL, verdict), 'mm')
    text(d, (W / 2, H - 22), 'illustration amounts · hashes = real SHA-256 of each entry · verdict verbatim from bim-ootb witness_pq_seal, 4 Dec 2026',
         font(16), GREY, 'mm')
    return im

def render(name, fn, mids):
    global BOXES
    N = int(DUR * FPS)
    with tempfile.TemporaryDirectory() as tmpd:
        for n in range(N): fn(n / FPS).save(f'{tmpd}/f{n:04d}.png')
        fn((N - 1) / FPS).save(A + f'p_{name}_last.png')
        r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmpd}/f%04d.png', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
                            '-crf', '16', A + f'p_{name}.mp4'], capture_output=True, text=True)
    for tt in mids + [(N - 1) / FPS]:
        BOXES = []; fn(tt)
        hits = [f'"{a}"x"{b}"' for i, (a, p1) in enumerate(BOXES) for b, p2 in BOXES[i + 1:]
                if p1[0] < p2[2] and p2[0] < p1[2] and p1[1] < p2[3] and p2[1] < p1[3]]
        print(f'§DIAG_TEXT_OVERLAP {name} t={tt:.2f}s texts={len(BOXES)}', 'none' if not hits else f'{len(hits)}: ' + ' | '.join(hits))
    BOXES = None
    p = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', A + f'p_{name}.mp4'], capture_output=True, text=True)
    print(f'§DIAG_FRAMES {name} n={N} ffmpeg_rc={r.returncode} {r.stderr[-200:] if r.returncode else ""}')
    print(f'§DIAG_DURATION {name} {p.stdout.strip()}s spec={DUR}s')

JOBS = {'d1': ('stack', d1, [3.0, 6.0]), 'd2': ('relay', d2, [4.0, 7.0]), 'd3': ('chain', d3, [4.5, 6.8])}
for j in (sys.argv[1:] or list(JOBS)):
    OVER.clear(); render(*JOBS[j])
    print(f'§PANEL_OVERFLOW {JOBS[j][0]}', 'none' if not OVER else f'{len(set(OVER))}: ' + ' | '.join(sorted(set(OVER))))
nl = sum(1 for e in EV if e[0] == 'local'); nr = len(EV) - nl
print(f'§DIAG_RELAY_RATIO local={nl} relayed={nr} share_relayed={nr / len(EV):.3f} (rule of thumb 0.10)')
print(f'§DIAG_CHAIN op4 {AMT[3]}→{AMT2[3]} tip_sealed={H0[-1][:12]} tip_after_edit={H1[-1][:12]} match={H0[-1] == H1[-1]}')
