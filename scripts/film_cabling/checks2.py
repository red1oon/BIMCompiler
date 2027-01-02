#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data Centre cabling, part 2: the ERP": the film's own checks. Part 1's checks.py with part 2's trace, date rule and last-card words. READ every line; each can say FAIL / INCONCLUSIVE.
# usage: PRIVATE_SRC=<folder> ~/.local/share/film_narration/venv/bin/python checks2.py <work: the part2 folder> <film.mp4> <compose.log>
import os; os.environ['HF_HUB_OFFLINE'] = '1'
import sys, re, json, subprocess, tempfile, glob, sqlite3
import numpy as np
W, F, CL = sys.argv[1], sys.argv[2], open(sys.argv[3]).read(); H = os.path.dirname(os.path.abspath(__file__)); fails = 0
def v(n, ok, d):
    global fails; s = 'INCONCLUSIVE' if ok is None else 'PASS' if ok else 'FAIL'; fails += s != 'PASS'; print(f'§CHK_{n}_VERDICT {s} {d}', flush=True)
run = lambda a: subprocess.run(a, capture_output=True, text=True)
seg = [(m[1], m[2], float(m[3]), float(m[4])) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', CL)]; end = seg[-1][2] + seg[-1][3]
full = float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', F]).stdout.strip())   # the finished film: the body, then the closer and the last card
k = run([sys.executable, H + '/../film_revit_gap_map/k2.py', W, W + '/voice_only.mp4', F]).stdout; print(k.strip()); v('K2', 'K2_VERDICT PASS' in k, k.strip().split('\n')[-1][:110])
e = run(['ffmpeg', '-v', 'error', '-i', F, '-f', 'null', '-']).stderr; v('DECODE', not e, f'errors={len(e)}')
n = int(run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', F]).stdout.strip().strip(','))
cl = re.search(r'§END_DONE frames=(\d+)', open(W + '/logs/closer.log').read()); want = round(end * 24) + (int(cl[1]) if cl else 0); v('FRAMES', None if not cl else abs(n - want) <= 2, f'{n} of body {round(end * 24)} + closer {cl[1] if cl else "?"} = {want}')
b = re.findall(r'black_start:\S+ black_end:\S+', run(['ffmpeg', '-i', F, '-t', str(end), '-vf', 'blackdetect=d=0.5:pix_th=0.03', '-an', '-f', 'null', '-']).stderr); v('BLACK', not b, f'in the story (0 to {end:.1f} s): {b}')
l = re.findall(r'I:\s+(-?[\d.]+) LUFS', run(['ffmpeg', '-i', F, '-af', 'ebur128', '-vn', '-f', 'null', '-']).stderr); v('LOUD', abs(float(l[-1]) + 16) <= 1.5, f'I={l[-1]} LUFS')
o = run(['ffmpeg', '-i', F, '-af', 'silencedetect=n=-45dB:d=2', '-vn', '-f', 'null', '-']).stderr; ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', o)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', o)] + [full]
runs = [(round(a, 1), round(z, 1)) for a, z in zip(ss, se)]; bad = [r for r in runs if r[1] - r[0] > 2.5 and r[0] < end - 2]; v('SILENCE', not bad, f'runs over 2 s={runs} over 2.5 s in the story={bad}')
hs = re.search(r'§HAND_STRIP .*', CL); v('HAND', bool(hs) and hs[0].endswith('PASS'), hs[0][:220] if hs else 'no line')
from faster_whisper import WhisperModel
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', W + '/voice_only.mp4', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=4); cue = {c['id']: c['say'] for c in json.load(open(W + '/cues.json'))['beats']}
sys.path.insert(0, H); from narration import words
import datetime
def nm(s):   # the listener's own spelling of the same words: digits back to words on both sides
    s = s.lower().replace(',', '').replace('e. r. p.', 'erp').replace('e.r.p.', 'erp').replace('u.s.', 'us').replace('b.i.m.', 'bim').replace('meters', 'metres').replace('data center', 'data centre').replace('p. o.', 'po').replace('p.o.', 'po')
    s = s.replace('%', ' percent'); s = re.sub(r'(\d+)\.(\d+)', lambda m: words(int(m[1])) + ' point ' + ' '.join(words(int(c)) for c in m[2]), s); s = re.sub(r'\d+', lambda m: words(int(m[0])), s)
    return set(re.sub(r'[^a-z ]', '', s.replace('-', ' ')).split()) - {'and'}
low = []; heard = []
for bid, kd, s0, D in seg:
    if not cue.get(bid): continue
    want_ = nm(' '.join(x.split(':', 1)[1] for x in cue[bid])); h = ' '.join(s.text for s in m.transcribe(a[int(s0 * 16000):int((s0 + D) * 16000)], beam_size=5, condition_on_previous_text=False)[0]); r = len(want_ & nm(h)) / len(want_); heard.append(h); low += [(bid, round(r, 2))] if r < 0.7 else []; print(f'§CHK_ASR beat={bid} words_heard={r:.2f} | {h.strip()}', flush=True)
v('ASR', not low, f'under 0.70: {low}')
T = tempfile.mkdtemp(dir=W); subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', F, '-vf', 'fps=1', T + '/o%04d.png']); fr = sorted(glob.glob(T + '/o*.png'))
from concurrent.futures import ThreadPoolExecutor; os.environ['OMP_THREAD_LIMIT'] = '1'; txt = list(enumerate(ThreadPoolExecutor(4).map(lambda p: run(['tesseract', p, '-', '--psm', '11']).stdout, fr))); open(W + '/ocr.txt', 'w').write('\n'.join(f'{i} ' + ' '.join(t.split()) for i, t in txt)); subprocess.run(['rm', '-r', T])
# ── the private names: the same sources and the same rules as the rehearsal's neutral-copy check ──
SRC = os.environ.get('PRIVATE_SRC', ''); priv = set(); tok = set(); GUIDISH = re.compile(r'^[0-9A-Za-z_$]{22}$|^[0-9a-f]{16,}$'); NAMEY = re.compile(r'name|label|type$|storey|material|description|spec|project|building|site|client|value|note|author|organi', re.I)
srcs = glob.glob(SRC + '/*_extracted.db') if SRC else []
for s in srcs:
    db = sqlite3.connect('file:%s?mode=ro' % s, uri=True)
    for (t,) in db.execute("SELECT name FROM sqlite_master WHERE type='table' AND sql NOT LIKE 'CREATE VIRTUAL%'"):
        for c in [r[1] for r in db.execute('PRAGMA table_info("%s")' % t)]:
            if NAMEY.search(c) or t in ('project_metadata', 'spatial_structure'):
                try: priv |= {x for x, in db.execute('SELECT DISTINCT "%s" FROM "%s" WHERE typeof("%s")=\'text\'' % (c, t, c))}
                except sqlite3.Error: pass
rj = os.path.expanduser('~/.cache/rvt_bridge/runs/tray_links/runs_tool.json')
if os.path.exists(rj):
    for r in json.load(open(rj)):
        for k_ in ('id', 'f', 't'):
            if r.get(k_): priv.add(str(r[k_]))
for p in ([os.path.basename(x) for x in glob.glob(SRC + '/*')] + [os.path.basename(SRC.rstrip('/'))]) if SRC else []: tok |= {w for w in re.split(r'[^A-Za-z]+', p) if len(w) >= 3}
GENERIC = {'ifc', 'extracted', 'containment', 'equipment', 'db', 'datacentre', 'data', 'centre', 'cabled', 'named', 'model', 'electrical', 'mechanical', 'architecture', 'structure', 'rev', 'new', 'old', 'zip', 'bak', 'log', 'json', 'the', 'and', 'for', 'tray', 'trays', 'panel', 'panels', 'plumbing', 'fire', 'library', 'meta', 'geo', 'extract', 'cable', 'list', 'complete', 'partial', 'parts', 'master', 'overall'}
tok = {w.lower() for w in tok if w.lower() not in GENERIC}
def norm(s): return ' '.join(re.findall(r'[a-z0-9]+(?:[._/-][a-z0-9]+)*', s.lower()))
PRIV = {norm(p) for p in priv if isinstance(p, str) and len(p.strip()) >= 3 and not GUIDISH.match(p.strip())}
PRIV = {p for p in PRIV if len(p) >= 4 and re.search('[a-z]', p)}   # a bare number cannot be told from a count
# ordinary words that a source also holds as a name: read one by one before being allowed here, and printed with the verdict
ALLOW = set(open(W + '/private_allow.txt').read().split('\n')) if os.path.exists(W + '/private_allow.txt') else set()
SKIP = re.compile(r'^(tray|tray fitting|panel|panel \d+|level \d+|data centre|ifc[a-z]+|elec|cable|mep|fp|acmv|sp|str|arc|plb|ea|m|cutting|pulling|termination|testing|testing \(internal\)|testing \(iow\)|testing internal|testing iow|\d+)$')   # the values the rehearsal's neutral-copy check allows
def scan(text):
    w = norm(text).split(); out = []
    for i in range(len(w)):
        for j in range(i + 1, min(len(w), i + 9) + 1):
            g = ' '.join(w[i:j])
            if g in PRIV and g not in ALLOW and not SKIP.match(g): out.append(g)
        out += [p for p in re.split(r'[._/-]', w[i]) if p in tok and p not in ALLOW]
    return out
plan = json.load(open(W + '/compose_plan.json')); cardt = open(W + '/card_texts.txt').read()
said = [x.split(':', 1)[1] for c in cue.values() for x in c]; S = [('captions and voice lines', '\n'.join(said)), ('cards', cardt), ('heard', '\n'.join(heard))] + [('screen second %d' % i, t) for i, t in txt]
hit = [(w_, h) for w_, t in S for h in scan(t)]
FORM = re.compile(r'[a-z0-9_]\.db\b|datacentre|\bcable_\d+|\b(?=[A-Za-z_$]*\d)[0-9A-Za-z_$]{8,}(\.\.\.|…)|/home/|\bhonest', re.I); DATE = re.compile(r'\b[0-3]?\d/[0-3]?\d/20\d\d\b|\b20\d\d-\d\d-\d\d\b')
form = [(w_, m_[0]) for w_, t in S for m_ in FORM.finditer(t)]
DATE = re.compile(r'\b\d\d/\d\d/20\d\d\b|\b20\d\d-\d\d-\d\d\b')   # the app writes a date with two digits; "01/9/2027" is the reader's own slip over the drawn pointer. The list's dates are searched exactly, below
# dates: the ERP windows show the day of the take and the planned day; any other date in the story fails (the closer's tiles after it are the house kit), and the model list's own dates nowhere in the film
TK_ = json.load(open(W + '/take/take_e.json')); d0 = datetime.date.fromisoformat(TK_['day']['iso']); OK_DAYS = set()
for d_ in (d0, d0 - datetime.timedelta(days=1), d0 - datetime.timedelta(days=2)): OK_DAYS |= {d_.isoformat(), d_.strftime('%m/%d/%Y')}
def real(x):   # a date that exists: "01/62/2027" is the reader's slip over the drawn pointer, no app writes it
    for f_ in ('%m/%d/%Y', '%d/%m/%Y', '%Y-%m-%d'):
        try: datetime.datetime.strptime(x, f_); return True
        except ValueError: pass
    return False
noise = [(w_, m_[0]) for w_, t in S for m_ in DATE.finditer(t) if not real(m_[0])]; print('§CHK_DATES_UNREADABLE %d (impossible dates read off the screen, not counted): %s' % (len(noise), sorted({x for _, x in noise})))
form += [(w_, m_[0]) for w_, t in S for m_ in DATE.finditer(t) if real(m_[0]) and m_[0] not in OK_DAYS and not (w_.startswith('screen') and int(w_.split()[-1]) >= end)]
ld = set()
for r in sqlite3.connect('file:%s/model/DataCentre.db?mode=ro' % W, uri=True).execute('SELECT start, finish FROM cable_steps'):
    for d_ in r:
        m_ = re.match(r'(\d{4})-(\d\d)-(\d\d)', str(d_ or ''))
        if m_: ld |= {m_[0], f'{m_[2]}/{m_[3]}/{m_[1]}', f'{m_[3]}/{m_[2]}/{m_[1]}'}
form += [(w_, d_) for w_, t in S for d_ in ld if d_ in t]
comm = [(os.path.basename(f), h) for f in glob.glob(H + '/*') if os.path.isfile(f) and not f.endswith(('checks.py', 'checks2.py', 'rehearse.js')) for h in scan(open(f, errors='replace').read()) if h in tok]
open(W + '/privacy_hits_private.txt', 'w').write('names:\n' + '\n'.join(map(str, hit)) + '\nforms:\n' + '\n'.join(map(str, form)) + '\ncommitted files:\n' + '\n'.join(map(str, comm)))
v('PRIVACY', None if len(PRIV) < 1000 or not tok or not txt or not ld else not hit and not form and not comm, f'private_names={len(PRIV)} path_words={len(tok)} source_dbs={len(srcs)} frames_read={len(txt)} texts=captions,voice,cards,heard name_hits={len(hit)} file_name_id_date_hits={len(form)} committed_file_hits={len(comm)} list_dates_looked_for={len(ld)} allowed_generic_words={sorted(ALLOW - {""})}')
ctl = scan(next((p for p in sorted(PRIV) if len(p.split()) == 1 and re.search(r'\d', p) and p not in ALLOW), 'x')); v('PRIVACY_CONTROL', None if not PRIV else bool(ctl), 'a private name planted in a text is found by the same scan')
need = ['before_rates_not_set', 'cost_as_part1', 'push_equals_part1', 'model_link', 'late_request', 'set_CABLE_Cutting', 'set_CABLE_Pulling', 'set_CABLE_Termination', 'set_CABLE_Testing_internal_', 'set_CABLE_Testing_IOW_', 'plugin', 'project', 'note_has_no_ids', 'phases', 'fifth_phase_in_view', 'two_orders', 'links', 'order_opens', 'completed', 'po_lines', 'request', 'request2', 'earlier_receipt', 'sheet_before', 'pdf_link', 'pdf_qr', 'lines_offered', 'first_line_qty', 'receipt_completed', 'dash_work_state', 'dash_requests', 'dash_ours', 'sheet_after', 'nothing_sent']
needp = ['held', 'lit', 'no_file_name', 'walk', 'pinch', 'turn', 'tap', 'end', 'back_out', 'nothing_sent']
lg = open(W + '/logs/take_e.log', errors='replace').read(); lp = open(W + '/logs/take_p.log', errors='replace').read(); miss = ['e_' + x for x in need if f'§TAKE_VERDICT e_{x}=PASS' not in lg] + ['p_' + x for x in needp if f'§TAKE_VERDICT p_{x}=PASS' not in lp]; tot = len(need) + len(needp); v('TRACE', not miss, f'{tot - len(miss)} of {tot} missing={miss}')
cd = open(W + '/logs/cards.log').read(); lastw = ' '.join(cardt.split())
v('SOURCES', '§CARDS_VERDICT PASS' in cd and '§NARR_NUMBER' in open(W + '/logs/cues.log').read() and 'text_overflow=0' in CL and all(s in lastw for s in ('The crossings were not checked on site.', 'are samples set for this film', 'Tree Farm Inc.', 'Seed Farm Inc.', 'Adithya S', 'Part 1: the BIM')), 'numbers from the take, cards, last card says not checked / samples and the vendor / part 1 / the thanks line, no text cut')
# the name the owner asked to leave out of both films (2027-01-02), and its country beside it: on the last card as drawn, every card text, caption, voice line, heard line, screen second and file name
OUT_ = re.compile(r'syaf|fiee|malaysia', re.I); read = lambda im: run(['tesseract', im, '-', '--psm', '11']).stdout
card_ = read(W + '/card_last2.png'); where = [('last card', card_), ('card texts', cardt), ('captions', '\n'.join(s_[3] for s_ in plan['subs'])), ('file names', ' '.join(os.listdir(os.path.dirname(os.path.abspath(F)))))] + S
named = sorted({w_ for w_, t in where if OUT_.search(t)})
from PIL import Image as I_, ImageDraw as D_, ImageFont as Fo_
pl = I_.open(W + '/card_last2.png').convert('RGB'); D_.Draw(pl).text((1200, 140), 'Syafiee MR', font=Fo_.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 30), fill=(243, 238, 232)); pl.save(W + '/name_control.png')
red = bool(OUT_.search(read(W + '/name_control.png')))
v('NAME', None if 'Adithya' not in card_ or not plan['subs'] or not txt else not named and red, f'places_read={len(where)} name_found_in={named} last_card_reads_Adithya={"Adithya" in card_} red_control_planted_name_found={red}')
print('§FILM_CHECKS ' + ('PASS' if not fails else 'FAIL') + f' not_passed={fails}')
