#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data Centre cabling": the privacy scan over EVERY frame of a finished film (checks.py reads one a second). ISSUE: "a private name, a file name, an element id, a list date or the name that must not
# appear flashed by between two of the frames that were read". Every frame is compared with the last one read; each picture that differs is read by OCR (a still stretch is one reading).
# usage: PRIVATE_SRC=<folder> python3 scan_all.py <work dir> <film.mp4>     READ §SCAN_ALL_VERDICT and §SCAN_ALL_CONTROL; the hits go to <work>/scan_all_hits_private.txt (never to the log).
import os, re, sys, glob, json, sqlite3, subprocess, tempfile, datetime
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps
W, F = sys.argv[1], sys.argv[2]; H = os.path.dirname(os.path.abspath(__file__)); os.environ['OMP_THREAD_LIMIT'] = '1'
src = open(H + '/checks.py').read(); exec(src[src.index("SRC = os.environ.get('PRIVATE_SRC'"):src.index("plan = json.load(open(W + '/compose_plan.json'))")])   # the names, the allowed words and scan(): the film's own check, unchanged
FORM = re.compile(r'[a-z0-9_]\.db\b|datacentre|\bcable_\d+|\b(?=[A-Za-z_$]*\d)[0-9A-Za-z_$]{8,}(\.\.\.|…)|/home/|\bhonest', re.I); OUT_ = re.compile(r'syaf|fiee|malaysia', re.I)
ld = set()
for r in sqlite3.connect('file:%s/model/DataCentre.db?mode=ro' % W, uri=True).execute('SELECT start, finish FROM cable_steps'):
    for d_ in r:
        m_ = re.match(r'(\d{4})-(\d\d)-(\d\d)', str(d_ or ''))
        if m_: ld |= {m_[0], f'{m_[2]}/{m_[3]}/{m_[1]}', f'{m_[3]}/{m_[2]}/{m_[1]}'}
def judge(t): return [('name', h) for h in scan(t)] + [('form', m[0]) for m in FORM.finditer(t)] + [('left-out', m[0]) for m in OUT_.finditer(t)] + [('list date', d) for d in ld if d in t]
T = tempfile.mkdtemp(dir=W); ONLY = bool(os.environ.get('CONTROL_ONLY'))   # the control alone, to try it
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', F, '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE); total = 0; kept = []; last = None
while True:
    b = b'' if ONLY else p.stdout.read(1920 * 1080)
    if len(b) < 1920 * 1080: break
    a = np.frombuffer(b, np.uint8).reshape(1080, 1920); s = a[::4, ::4].astype(np.int16); total += 1
    if last is not None:
        d = np.abs(s - last)[:270, :480]
        if d.reshape(27, 10, 48, 10).mean(axis=(1, 3)).max() < 9: continue   # no 40x40 px square of the picture changed enough to hold new letters
    last = s; f = '%s/%05d.png' % (T, total - 1); Image.fromarray(a).save(f, compress_level=1); kept.append(f)
# light letters on a dark box inside a light page are lost in one reading (seen on the control, 2027-01-02): every picture is read as it is AND negated
def ocr(f, psm, extra=()):
    return subprocess.run(['tesseract', f, '-', '--psm', psm] + list(extra), capture_output=True, text=True).stdout
def negated(f):
    n = f + '.n.png'; ImageOps.invert(Image.open(f).convert('L')).save(n, compress_level=1); return n
def second(faces, hit):
    """the same letters once more: the word's own box cut out of the picture and made three times as large, as it is and negated. Lines of a 3D drawing read as letters once are not read so again; real lettering is"""
    head = re.split(r'[^a-z0-9]+', hit.lower())[0]; seen_box = False
    for f in faces:
        rows = [r.split('\t') for r in ocr(f, '11', ['tsv']).split('\n')[1:]]
        for x, y, w, h in [(int(r[6]), int(r[7]), int(r[8]), int(r[9])) for r in rows if len(r) > 11 and head and head in r[11].lower()]:
            seen_box = True
            for g in faces:
                c = g + '.c.png'; Image.open(g).crop((max(0, x - 12), max(0, y - 12), x + w + 12, y + h + 12)).resize(((w + 24) * 3, (h + 24) * 3), Image.LANCZOS).save(c)
                t = ocr(c, '7') + ocr(c, '8'); os.remove(c)
                if head in t.lower(): return True
    return not seen_box      # where it stood cannot be told: it stays a hit
def read(f):
    n = negated(f); t = ocr(f, '11') + '\n' + ocr(n, '11'); found = [(k, h, second([f, n], h)) for k, h in sorted(set(judge(t)))]; os.remove(f); os.remove(n); return found
res = list(ThreadPoolExecutor(4).map(read, kept)); first = [(int(os.path.basename(f)[:5]) / 24, k, h, ok) for f, r in zip(kept, res) for k, h, ok in r]; hits = [(t, k, h) for t, k, h, ok in first if ok]
open(W + '/scan_all_hits_private.txt', 'w').write('\n'.join('%.2f %s %s second_look=%s' % x for x in first))
print('§SCAN_ALL_VERDICT %s film=%s frames=%d pictures_read=%d private_names=%d list_dates=%d first_reading_hits=%d read_again_at_3x=%d hits=%d by_kind=%s' % ('INCONCLUSIVE' if len(PRIV) < 1000 or not kept or not ld else 'PASS' if not hits else 'FAIL', os.path.basename(os.path.dirname(F)), total, len(kept), len(PRIV), len(ld), len(first), len(first), len(hits), json.dumps({k: sum(1 for x in hits if x[1] == k) for _, k, _ in hits})))
# the control: a private name and the left-out name drawn onto a real picture of this film, light on dark and dark on light, must be found by the very same reading
plant = next(p_ for p_ in sorted(PRIV) if p_.isalpha() and len(p_) >= 7 and p_ not in ALLOW and not SKIP.match(p_))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '20', '-i', F, '-frames:v', '1', T + '/base.png'], check=True); out = {}
for tag, box, ink in (('light_on_dark', (0, 0, 0), (255, 255, 255)), ('dark_on_light', (255, 255, 255), (0, 0, 0))):
    im = Image.open(T + '/base.png').convert('RGB'); d = ImageDraw.Draw(im); f_ = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 34)
    d.rectangle([500, 500, 1500, 640], fill=box); d.text((520, 515), plant, font=f_, fill=ink); d.text((520, 580), 'Syafiee MR', font=f_, fill=ink); im.save(T + '/c.png')
    out[tag] = sorted({k for k, _, ok in read(T + '/c.png') if ok} & {'name', 'left-out'})
os.remove(T + '/base.png')
print('§SCAN_ALL_CONTROL %s planted_private_name_and_left_out_name_found=%s' % ('PASS' if all(v_ == ['left-out', 'name'] for v_ in out.values()) else 'FAIL', json.dumps(out)))
os.rmdir(T)
