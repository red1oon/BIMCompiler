#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "REVIT REUSE" builder (prompts/FILM_REVIT_REUSE.md). Cards (PIL) + Kokoro voice (voice.py) + ffmpeg. CPU only. Read the §-lines after every run; exit 0 is not evidence.
# usage: [SPACEX=<clip.mp4>] python3 build.py <work dir> <out.mp4>      (work dir must hold voice/voice_index.json from voice.py)
import sys, os, json, subprocess, textwrap
from PIL import Image, ImageDraw, ImageFont
W, OUT = sys.argv[1], sys.argv[2]; HERE = os.path.dirname(os.path.abspath(__file__)); GUIDE = os.path.expanduser('~/bim-compiler/docs/img/modeller/')
VW, VH, FPS = 1920, 1080, 24; VLEAD, VTAIL, MINHOLD = 0.25, 0.45, 3.2
FD = '/usr/share/fonts/truetype/dejavu/'; S = lambda n: ImageFont.truetype(FD + 'DejaVuSans.ttf', n); SB = lambda n: ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', n)
BG, CORAL, OFFW, GREY, AMBER, GREEN = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (255, 183, 77), (120, 220, 150)
CUES = json.load(open(os.path.join(HERE, 'cues.json')))['cards']; VI = json.load(open(os.path.join(W, 'voice', 'voice_index.json'))); F = json.load(open(os.path.join(HERE, 'figures.json')))
os.makedirs(W + '/cards', exist_ok=True); os.makedirs(W + '/seg', exist_ok=True); LOG = []
def log(s): print(s, flush=True); LOG.append(s)
def lufs(path, ss=None, t=None):
    a = ['ffmpeg', '-nostats', '-i', path] + (['-ss', str(ss)] if ss is not None else []) + (['-t', str(t)] if t else []) + ['-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-']
    o = subprocess.run(a, capture_output=True, text=True).stderr; sm = o[o.rindex('Summary'):]
    return float([l for l in sm.splitlines() if l.strip().startswith('I:')][0].split()[1])
VOICE_LUFS, CLIP_LUFS = -16.0, -14.0
def pill(name, px=190):
    sv = os.path.join(HERE, 'pills', name + '.svg'); png = os.path.join(W, 'cards', 'pill_' + name + '.png')
    subprocess.run(['convert', '-background', 'none', '-density', '600', sv, '-resize', f'{px}x{px}', png], check=True)
    im = Image.open(png).convert('RGBA'); tile = Image.new('RGBA', (px + 70, px + 70), (0, 0, 0, 0)); d = ImageDraw.Draw(tile)
    d.rounded_rectangle([0, 0, tile.width - 1, tile.height - 1], 60, fill=(24, 31, 45, 255), outline=AMBER, width=5); tile.alpha_composite(im, (35, 35)); return tile
def frame(base, path, box, label=None):
    x, y, w, h = box; im = Image.open(path).convert('RGB'); r = min(w / im.width, h / im.height); im = im.resize((int(im.width * r), int(im.height * r)), Image.LANCZOS)
    X, Y = x + (w - im.width) // 2, y + (h - im.height) // 2; d = ImageDraw.Draw(base)
    d.rounded_rectangle([X - 10, Y - 10, X + im.width + 10, Y + im.height + 10], 14, fill=(24, 31, 45), outline=GREY, width=2); base.paste(im, (X, Y))
def base(kicker, source=None):
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); d.text((80, 56), kicker, font=SB(30), fill=CORAL)
    if source: d.text((80, VH - 52), 'Source: ' + source, font=S(22), fill=GREY)
    return im, d
def act(kicker, title, cap, pillname, shot=None, drawn=None, source='', fit=None):
    im, d = base(kicker, source); P = pill(pillname); im.paste(P, (1700 - P.width // 2, 130), P)
    d.text((1700, 480), title, font=SB(64), fill=OFFW, anchor='ma')
    y = 560
    for ln in textwrap.wrap(cap, 19): d.text((1700, y), ln, font=S(32), fill=AMBER, anchor='ma'); y += 44
    if shot: frame(im, GUIDE + shot, (80, 130, 1330, 850))
    if drawn: drawn(im, d)
    return im
def table(rows, hdr, x, y, colw, size=40):
    d = None
    return d
def mark_art(im, d):
    d.text((120, 190), 'Window Mark', font=SB(34), fill=GREY); d.text((620, 190), 'before', font=SB(34), fill=GREY); d.text((940, 190), 'after, in Revit', font=SB(34), fill=GREY)
    for k, m in enumerate(F['marks']):
        y = 260 + k * 100; d.rounded_rectangle([100, y - 8, 1320, y + 78], 12, fill=(24, 31, 45)); d.text((120, y + 10), f'id {m["id"]}', font=S(36), fill=GREY)
        d.text((620, y + 8), m['before'], font=SB(46), fill=OFFW); d.text((860, y + 8), '→', font=SB(46), fill=AMBER); d.text((940, y + 8), m['after'], font=SB(46), fill=GREEN)
def retype_art(im, d):
    r = F['retype'][0]; d.rounded_rectangle([140, 300, 1290, 700], 20, fill=(24, 31, 45), outline=GREY, width=2)
    d.text((715, 350), f'Door id {r["id"]}', font=S(40), fill=GREY, anchor='ma'); d.text((715, 450), f'"{r["before"]}"', font=SB(70), fill=OFFW, anchor='ma')
    d.text((715, 545), '↓  type changed', font=SB(44), fill=AMBER, anchor='ma'); d.text((715, 610), f'"{r["after"]}"', font=SB(70), fill=GREEN, anchor='ma')
SRC = f'measured on the public 2024_Core_Interior sample · Revit {F["revit"].split()[0]} read the file back'
cards = {}
im, d = Image.new('RGB', (VW, VH), BG), None; d = ImageDraw.Draw(im)
d.text((VW // 2, 330), 'CH', font=SB(120), fill=CORAL, anchor='ma'); d.text((VW // 2, 480), 'REVIT REUSE', font=SB(210), fill=OFFW, anchor='ma')
d.text((VW // 2, 780), 'Open a Revit file. Edit it. Write it back.', font=S(46), fill=GREY, anchor='ma'); cards['title'] = im
im, d = base('REUSE'); y = 330
for ln in textwrap.wrap('We can now work on a Revit file and write back to a Revit file.', 30): d.text((VW // 2, y), ln, font=SB(92), fill=OFFW, anchor='ma'); y += 120
cards['line'] = im
cards['open'] = act('ACT 1 · OPEN', 'Open', 'the .rvt, read on this machine', 'open', shot='workspace-open.png', source='Modeller guide screenshot · nothing is uploaded')
cards['move'] = act('ACT 2 · MOVE', 'Move', f'{len(F["cols_moved"])} of {len(F["cols_moved"])} columns: Revit reads the new place', 'move', shot='move-gizmo.png', source='Modeller guide screenshot · ' + SRC)
cards['mark'] = act('ACT 3 · MARK', 'Mark', f'{F["marks_kept"]} of {F["marks_written"]} kept after Revit\'s own re-save', 'schedule', drawn=mark_art, source=SRC)
cards['delete'] = act('ACT 4 · DELETE', 'Delete', f'Revit opens it: the element is gone, {F["count_before"]} → {F["count_after"]}', 'del', shot='delete-gone.png', source='Modeller guide screenshot · ' + SRC)
cards['retype'] = act('ACT 5 · RETYPE', 'Retype', 'the new type took effect in Revit', 'palette', drawn=retype_art, source=SRC)
cards['wall'] = act('ACT 6 · WALL', 'Walls', 'location and box both follow in Revit', 'gridmove', shot='gridstretch-after.png', source='Modeller guide screenshot · ' + SRC)
cards['save'] = act('ACT 7 · SAVE', 'Save', 'Export ▸ "Save back to Revit (trial)…"', 'export', shot='first-steps-step9-save-button.png', source='Modeller guide screenshot')
im, d = base('HANDOFF · IN'); y = 190
for ln in textwrap.wrap('This quick turnaround is still being tested. It will save time on a quick handoff from Revit to BIM-OOTB,', 44): d.text((VW // 2, y), ln, font=SB(56), fill=OFFW, anchor='ma'); y += 76
d.text((VW // 2, 420), 'traversing', font=S(40), fill=GREY, anchor='ma'); x0 = 330
for k, lab in enumerate(['2D', '3D', '4D', '5D', '6D', '7D']):
    X = x0 + k * 220; d.rounded_rectangle([X, 500, X + 180, 620], 24, fill=(24, 31, 45), outline=AMBER, width=4); d.text((X + 90, 560), lab, font=SB(64), fill=AMBER, anchor='mm')
d.text((VW // 2, 720), 'features, with integration to ERP', font=SB(52), fill=OFFW, anchor='ma'); cards['into'] = im
im, d = base('HANDOFF · BACK'); y = 330
for ln in textwrap.wrap('The Modeller is also built to do quick, smart edits, and hand them back to Revit.', 32): d.text((VW // 2, y), ln, font=SB(84), fill=OFFW, anchor='ma'); y += 112
cards['back'] = im
im, d = base('PRIOR ART', 'web search + source reads 2026-12-17 (prompts/RVT_LANE.md PRIOR ART CHECK): a lead list, not a survey'); d.text((80, 120), 'Prior art — the projects we stand on', font=SB(54), fill=OFFW)
ROWS = [('rvt-rs', 'reads; byte-preserving stream writer, semantic edits deliberately gated', 'Apache-2.0 · our reader of the format'),
        ('RvtIO · mahach666', 'writes parameters and wall offsets; refuses cloud and workshared files', 'MIT · our write engine for parameters; its record layout taught us the rest'),
        ('reviter', 'writes edited .rvt files (page codec, a project-name value); docs of the writing layout', 'layout notes and write proofs we learned from'),
        ('ODA BimRv SDK', 'reads, writes the latest RVT, "limited creation support" (vendor\'s words); depth not verified here', 'commercial · the open question'),
        ('Autodesk Revit API · APS', 'needs Revit itself, or runs Revit for you in the cloud', 'the official route'),
        ('This work', 'moves, deletes, retypes, edits parameters; Revit 2026.1 read them back (alpha)', 'open source · stands on the four above')]
X = (80, 560, 1300); d.text((X[0], 218), 'Project', font=SB(26), fill=GREY); d.text((X[1], 218), 'What it does', font=SB(26), fill=GREY); d.text((X[2], 218), 'What we owe / how it sits with ours', font=SB(26), fill=GREY)
for k, (t_, w_, r_) in enumerate(ROWS):
    y = 258 + k * 118; hi = (t_ == 'This work'); d.rounded_rectangle([60, y - 8, VW - 60, y + 100], 14, fill=(24, 31, 45), outline=AMBER if hi else None, width=3)
    d.text((X[0], y + 10), t_, font=SB(32), fill=AMBER if hi else OFFW)
    for j, ln in enumerate(textwrap.wrap(w_, 46)[:3]): d.text((X[1], y + 2 + j * 32), ln, font=S(26), fill=OFFW)
    for j, ln in enumerate(textwrap.wrap(r_, 36)[:3]): d.text((X[2], y + 2 + j * 32), ln, font=S(26), fill=GREEN if hi else (AMBER if 'open question' in r_ else GREY))
cards['prior'] = im
im, d = base('ALPHA · PROOF OF CONCEPT'); d.text((VW // 2, 200), 'ALPHA — PROOF OF CONCEPT', font=SB(60), fill=AMBER, anchor='ma')
LAST = 'AFAIK, we are the first FOSS Project to write back well'
d.text((VW // 2, 300), 'AFAIK, we are the first FOSS Project', font=SB(80), fill=OFFW, anchor='ma'); d.text((VW // 2, 395), 'to write back well', font=SB(80), fill=OFFW, anchor='ma')
y = 560
for ln in textwrap.wrap(f'Public sample only. Revit {F["revit"].split()[0]} (trial) reopened our files. A moved column\'s location is accepted, but its stored box is not yet regenerated ({F["cols_bbox_stale"]} of {len(F["cols_moved"])}). One machine, one file. Not every edit is verified in Revit.', 78): d.text((VW // 2, y), ln, font=S(34), fill=GREY, anchor='ma'); y += 48
d.text((VW // 2, 780), 'Credits: RvtIO (MIT) · rvt-rs (Apache-2.0) · reviter — their open work is what we stand on.', font=S(32), fill=OFFW, anchor='ma')
cards['last'] = im
for k, im in cards.items(): im.save(f'{W}/cards/{k}.png')
# exact-string witnesses
assert 'We can now work on a Revit file and write back to a Revit file.' in ' '.join(textwrap.wrap('We can now work on a Revit file and write back to a Revit file.', 30)).replace('  ', ' ')
log(f'§EXACT line="We can now work on a Revit file and write back to a Revit file." last="{LAST}" title="REVIT REUSE"')
# segments
def enc(args, out): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error'] + args + [out], check=True)
segs = []; t = 0.0
for i, c in enumerate(CUES):
    v = VI.get(str(i)); dur = max(c.get('hold', MINHOLD), (v['dur'] if v else 0) + VLEAD + VTAIL); seg = f'{W}/seg/{i:02d}_{c["id"]}.mp4'
    a = ['-loop', '1', '-framerate', str(FPS), '-t', f'{dur:.3f}', '-i', f'{W}/cards/{c["id"]}.png']
    if v: a += ['-i', v['wav'], '-filter_complex', f'[1:a]volume={VOICE_LUFS - lufs(v["wav"]):.2f}dB,alimiter=limit=0.89,adelay={int(VLEAD*1000)}|{int(VLEAD*1000)},apad[a]', '-map', '0:v', '-map', '[a]']
    else: a += ['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-map', '0:v', '-map', '1:a']
    enc(a + ['-t', f'{dur:.3f}', '-vf', 'format=yuv420p', '-c:v', 'libx264', '-crf', '20', '-r', str(FPS), '-c:a', 'aac', '-ar', '44100', '-ac', '2'], seg); segs.append(seg)
    if v: log(f'§LOUD voice card {i} {c["id"]} raw={lufs(v["wav"]):.1f} -> {VOICE_LUFS} LUFS')
    log(f'§CARD {i} {c["id"]} start={t:.2f} dur={dur:.2f} voice={"%.2f" % v["dur"] if v else "none"}'); t += dur
    if c['id'] == 'title' and os.environ.get('SPACEX'):
        sx = f'{W}/seg/00b_spacex.mp4'; cg = CLIP_LUFS - lufs(os.environ['SPACEX']); log(f'§LOUD clip gain={cg:.2f}dB -> {CLIP_LUFS} LUFS'); CR = os.environ.get('SPACEX_CREDIT', 'Clip: "The Hardest Catch in Spaceflight" · Space.Agency (YouTube)')
        ov = Image.new('RGBA', (VW, VH), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
        od.text((80, 56), 'REUSE', font=SB(30), fill=CORAL); od.text((60, 380), 'Both parts', font=SB(72), fill=OFFW); od.text((60, 470), 'come back.', font=SB(72), fill=AMBER)
        y_ = VH - 250
        for ln_ in textwrap.wrap(CR, 36) + [''] + textwrap.wrap('Shown as parody and non-commercial promotion; the credit is in the recording itself.', 40): od.text((60, y_), ln_, font=S(24), fill=OFFW if y_ < VH - 150 else GREY); y_ += 32; ov.save(f'{W}/cards/spacex_overlay.png')
        enc(['-i', os.environ['SPACEX'], '-i', f'{W}/cards/spacex_overlay.png', '-filter_complex',
             f'[0:v]split[a][b];[a]scale={VW}:{VH}:force_original_aspect_ratio=increase,crop={VW}:{VH},boxblur=40:8,eq=brightness=-0.25[bg];[b]scale=-2:{VH}[fg];[bg][fg]overlay=(W-w)/2:0[m];[m][1:v]overlay=0:0,fps={FPS},format=yuv420p[v];[0:a]volume={cg:.2f}dB,alimiter=limit=0.89[ca]',
             '-map', '[v]', '-map', '[ca]', '-shortest', '-c:v', 'libx264', '-crf', '20', '-c:a', 'aac', '-ar', '44100', '-ac', '2'], sx); segs.append(sx); log('§SPACEX included (clip own sound kept, own credit line + parody/non-commercial note added)')
if not os.environ.get('SPACEX'): log('§SPACEX NOT INCLUDED — clip not supplied (set SPACEX=<file>); the film builds without it')
open(f'{W}/seg/list.txt', 'w').write(''.join(f"file '{s}'\n" for s in segs))
enc(['-f', 'concat', '-safe', '0', '-i', f'{W}/seg/list.txt', '-c', 'copy'], OUT)
dd = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', OUT]).decode()); log(f'§FILM out={OUT} dur={dd:.1f}s planned={t:.1f}s cards={len(CUES)}')
open(f'{W}/build.log', 'w').write('\n'.join(LOG))
