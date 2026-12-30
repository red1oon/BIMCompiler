#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Civil Works film builder (EN). Spec: bim-compiler prompts/FILM_CIVILWORKS_ERP_LIBERO.md §9 (owner 2026-12-18: "redo where the model is closer and
#   more dramatic ... the rest can be cards showing its motions from BIM Model to ERP and Project Issues, its BOQ, and Dashboard ... short dramatic snips assembled with
#   proper narrations or captions"). Layout = PLAYBOOK C (prompts/FILM_NARRATION.md). READ the §FILM_CW lines after every stage; the exit code is not evidence.
# Stages: facts | assets | voice | video | fit | mux     usage: build_cw.py <stage> <builddir>
#   facts  : resolve every number from the run logs/DBs into facts.json (no digit is typed in a voiced line: {fact:id}; the build refuses one)
#   assets : chapter cards, composites of the REAL-page stills (stills/ from the recorder's STILLS= run), the BOQ card (rows read from the film DB)
#   voice  : Kokoro (local) voices each beat with room to spare -> measured durations
#   video  : one segment per item, picture length = max(clip, voice + slack) (the picture waits for the voice); concat -> silent.mp4
#   fit    : re-fit with the measured cues -> captions (.ass) + plan ; mux: narration + captions onto silent.mp4
import sys, os, re, json, subprocess, sqlite3
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import importlib
BT = importlib.import_module(os.environ.get('CW_BEATS', 'beats_cw'))   # v3: CW_BEATS=beats_cw3
STAGE, B = sys.argv[1], os.path.abspath(sys.argv[2])
IMG, SEG = f'{B}/img', f'{B}/seg'
FPS, FONT, FONTB = 24, 'DejaVu-Sans', 'DejaVu-Sans-Bold'
BG_CARD, BG_COMP, CORAL, SKY, OFF = '#0b0f17', '#0f172a', '#FF6B78', '#7dd3fc', '#F3EEE8'
PROMPTS = os.path.abspath(os.path.join(HERE, '../../prompts'))
VENV = os.path.expanduser('~/.local/share/film_narration/venv/bin/python')
SLACK = 1.2   # seconds of picture after the last word of a beat (PLAYBOOK C §4: speech + 1-3 s)

def sh(*a, **k):
    r = subprocess.run(a, capture_output=True, text=True, **k)
    if r.returncode: sys.exit(f'§FILM_CW FAIL {a[:3]} {r.stderr[:400]}')
    return r.stdout
def convert(*a): sh('convert', *a)

# ---- facts ----------------------------------------------------------------------------------------------------------------------------------------------
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ('' if n % 10 == 0 else '-' + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' ' + words(n % 100))
    if n < 1000000: return words(n // 1000) + ' thousand' + ('' if n % 1000 == 0 else (' and ' if n % 1000 < 100 else ' ') + words(n % 1000))
    if n < 1000000000: return words(n // 1000000) + ' million' + ('' if n % 1000000 == 0 else ' ' + words(n % 1000000))
    raise ValueError(n)
def resolve():
    if hasattr(BT, 'resolve_facts'):   # a beat table that reads its own logs (the sequel: rec_seq.js §SEQ_FACT + seq_build.js §CW-SEQ)
        F = BT.resolve_facts(); json.dump(F, open(f'{B}/facts.json', 'w'), indent=1)
        for k, v in F.items(): print(f"§FILM_CW FACT {k}={v['value']} kind={v['kind']} src={v['src']}")
        return
    L = open(BT.DRY_LOG).read(); F = {}
    def grab(fid, rx, kind='int', src=''):
        m = re.search(rx, L)
        if not m: sys.exit(f'§FILM_CW FACT_MISSING {fid} /{rx}/ in {BT.DRY_LOG}')
        F[fid] = {'value': m.group(1), 'kind': kind, 'src': src or ('DRY log /' + rx + '/')}
    grab('model_elements', r'§ERP_FILM_FACT b4 model elements=(\d+)')
    grab('geotech_n', r'§ERP_FILM_FACT b6 find GEOTECH discipline=(\d+)')
    grab('kinds', r'§FIND_KIND col=discipline val=GEOTECH .*? values=(\d+)')
    grab('piles', r'§FIND_KIND col=discipline val=GEOTECH .*?rows=\[PILE EMBANKMENT:(\d+)')
    grab('boq_phases', r'§ERP_FILM_FACT b3 phases=(\d+)')
    grab('boq_lines', r'§ERP_FILM_FACT b3 phases=\d+ \([^)]*\) lines=(\d+)')
    grab('gt01_qty', r'§ERP_FILM_FACT b7 line CW-GT-01 qty=(\d+)')
    grab('push_qty', r'scope="KIND_SELECT:PILE EMBANKMENT @ GEOTECH"[^\n]*?lines=\+(\d+)')
    grab('n_projects', r'§DASH_SOURCE sqlite url=\S+ projects=(\d+)')
    grab('budget_myr', r'approved_budget value=[^ ;]*?301:([\d.]+)', 'myr')
    for fid, logp, rx, kind in getattr(BT, 'EXTRA_FACTS', []):   # v3: facts printed by the real-screen recorders (rec_v3.js §CW3_FACT lines)
        m = re.search(rx, open(logp).read())
        if not m: sys.exit(f'§FILM_CW FACT_MISSING {fid} /{rx}/ in {logp}')
        F[fid] = {'value': m.group(1), 'kind': kind, 'src': logp + ' /' + rx + '/'}
    for fid, code, col in getattr(BT, 'CSV_FACTS', []):   # v3: values of the ERP's OWN workbook (the Output sheet as Calc computed it)
        import csv as _csv
        row = next((r for r in _csv.reader(open(BT.OUTPUT_CSV, encoding='utf-8')) if len(r) > col and r[2] == code), None)
        if not row: sys.exit(f'§FILM_CW FACT_MISSING {fid} {code} in {BT.OUTPUT_CSV}')
        v = row[col]; F[fid] = {'value': str(int(round(float(v)))) if re.fullmatch(r'[\d.]+', v) else v, 'kind': 'int' if re.fullmatch(r'[\d.]+', v) else 'text', 'src': f'{BT.OUTPUT_CSV} {code} col {col}'}
    db = sqlite3.connect(BT.MODEL_DB)
    for fid, prop in (('pile_len', '22_DRIVEN_LENGTH'), ('pile_load', '21_PILE_WORKING_LOAD'), ('pile_dia', '20_PILE_DIAMETER')):
        v = db.execute("SELECT DISTINCT p.value FROM element_psets p JOIN element_psets k ON k.guid=p.guid AND k.name='15_Name' AND k.value='PILE EMBANKMENT' WHERE p.name=?", (prop,)).fetchall()
        if len(v) != 1: sys.exit(f'§FILM_CW FACT_AMBIGUOUS {fid} {v}')
        F[fid] = {'value': v[0][0], 'kind': 'unit', 'src': f'model element_psets {prop} (one value on every pile)'}
    fd = sqlite3.connect(BT.FILM_DB)
    tot = fd.execute("SELECT plannedamt FROM c_project WHERE c_project_id=?", (BT.PROJECT_ID,)).fetchone()[0]
    F['boq_total'] = {'value': f'{tot:.2f}', 'kind': 'myr', 'src': f'film DB C_Project {BT.PROJECT_ID} PlannedAmt'}
    # cross-checks: the same number on both sides, or the film says nothing
    if F['piles']['value'] != F['gt01_qty']['value']: sys.exit(f"§FILM_CW FACT_MISMATCH piles {F['piles']['value']} != BOQ CW-GT-01 {F['gt01_qty']['value']}")
    json.dump(F, open(f'{B}/facts.json', 'w'), indent=1)
    for k, v in F.items(): print(f"§FILM_CW FACT {k}={v['value']} kind={v['kind']} src={v['src']}")
FACTS = json.load(open(f'{B}/facts.json')) if os.path.exists(f'{B}/facts.json') else {}
UNIT_WORDS = {'m': 'metres', 'kN': 'kilonewtons', 'mm': 'millimetres'}
MONTHS = 'January February March April May June July August September October November December'.split()
ORD = ['x', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth',
       'eighteenth', 'nineteenth', 'twentieth', 'twenty-first', 'twenty-second', 'twenty-third', 'twenty-fourth', 'twenty-fifth', 'twenty-sixth', 'twenty-seventh', 'twenty-eighth', 'twenty-ninth', 'thirtieth', 'thirty-first']
def spoken(fid):
    f = FACTS[fid]; v = f['value']
    if f['kind'] == 'int': return words(int(v))
    if f['kind'] == 'myr':   # rounded in words, exact on screen (PLAYBOOK C §2)
        m = float(v) / 1e6; a, b = int(m), int(round((m - int(m)) * 10))
        if b == 10: a, b = a + 1, 0
        return f"{words(a)}{' point ' + ONES[b] if b else ''} million ringgit"
    if f['kind'] == 'unit':
        m = re.fullmatch(r'([\d.]+)\s*([A-Za-z]+)', v); return words(int(float(m.group(1)))) + ' ' + UNIT_WORDS[m.group(2)]
    if f['kind'] == 'text': return v
    if f['kind'] == 'bdt':   # taka: millions rounded in words, smaller amounts to the whole taka; exact on screen (PLAYBOOK C §2)
        x = float(v)
        if x >= 1e6: return 'about ' + words(int(round(x / 1e6))) + ' million taka'
        return words(int(round(x))) + ' taka'
    if f['kind'] == 'half': return 'half' if float(v) == 0.5 else words(int(float(v)))
    if f['kind'] == 'date':   # film 3: 2027-01-23 -> 'the twenty-third of January twenty twenty-seven' (a date is a fact, never typed)
        y, mo, d = (int(x) for x in v.split('-')); return f"the {ORD[d]} of {MONTHS[mo - 1]} {words(y // 100)} {words(y % 100) if y % 100 >= 10 else 'oh ' + words(y % 100)}"
    if f['kind'] == 'approx3':   # film 3: three significant figures, spoken with 'about' (within 0.5 %; exact on screen): 83118.15 -> about eighty-three thousand one hundred
        x = float(v); r = int(round(x, -(len(str(int(x))) - 3))) if x >= 1000 else int(round(x)); return 'about ' + words(r)
    if f['kind'] == 'kilo':   # rounded in words to the thousand, exact on screen (PLAYBOOK C §2)
        return 'about ' + words(int(round(float(v) / 1000.0))) + ' thousand'
    raise ValueError(fid)
def shown(fid):
    f = FACTS[fid]; v = f['value']
    if f['kind'] == 'int': return f'{int(v):,}'
    if f['kind'] == 'approx3': return f'{float(v):,.2f}'.rstrip('0').rstrip('.')
    if f['kind'] == 'myr': return f'MYR {float(v):,.2f}'
    if f['kind'] == 'bdt': return f'Tk {float(v):,.2f}'
    return v
def expand(t, fn): return re.sub(r'\{(?:fact:)?([a-z0-9_]+)\}', lambda m: fn(m.group(1)), t)
def guard_digits(t, where):
    if re.search(r'\d', re.sub(r'\{[^}]*\}', '', t)): sys.exit(f'§FILM_CW GUARD typed digit in {where}: {t[:90]}')

# ---- images (PLAYBOOK C: dark composite #0f172a, sky labels, headings >= 95 px from the top, bottom 230 px EMPTY for captions) ------------------------------
def label(text, out, size, color, bold=True, width=None):
    args = ['-background', 'none', '-fill', color, '-font', FONTB if bold else FONT, '-pointsize', str(size)]
    args += (['-size', f'{width}x', 'caption:' + text] if width else ['label:' + text]); convert(*args, out)
def card_base(path, bg): convert('-size', '1920x1080', f'xc:{bg}', path)
def chapter(name, d):
    p = f'{IMG}/{name}.png'; card_base(p, BG_CARD)
    for k, (t, sz, col, bold, y) in enumerate([(d.get('kicker'), 34, CORAL, True, 230), (d.get('l1'), 120, OFF, True, 310), (d.get('l2'), 120, CORAL, True, 450), (d.get('line'), 40, OFF, False, 640)]):
        if not t: continue
        label(t, f'{IMG}/_p{k}.png', sz, col, bold); convert(p, f'{IMG}/_p{k}.png', '-gravity', 'North', '-geometry', f'+0+{y}', '-composite', p)
    return p
def comp_shot(name, still, lab, crop=None, strip=None):
    hmax = 560 if strip else 640
    p = f'{IMG}/{name}.png'; card_base(p, BG_COMP); label(lab, f'{IMG}/_l.png', 42, SKY)
    src = ['(', f'{BT.STILLS}/{still}'] + (['-crop', crop, '+repage'] if crop else []) + ['-resize', f'1640x{hmax}', ')']
    convert(p, f'{IMG}/_l.png', '-gravity', 'NorthWest', '-geometry', '+110+100', '-composite', *src, '-gravity', 'North', '-geometry', '+0+170', '-composite', p)
    if strip:
        guard_digits(strip, name)
        h = int(sh('convert', f'{BT.STILLS}/{still}', *(['-crop', crop, '+repage'] if crop else []), '-resize', f'1640x{hmax}', '-format', '%h', 'info:')); y = 170 + h + 26
        if y > 790: sys.exit(f'§FILM_CW GUARD strip overflow {name} y={y}')
        label(expand(strip, shown), f'{IMG}/_st.png', 44, SKY); convert(p, f'{IMG}/_st.png', '-gravity', 'North', '-geometry', f'+0+{y}', '-composite', p)
    return p
def comp_two(name, lab, parts, strip=None):   # two crops of the real page side by side (left: the model, right: the panel), labelled
    p = f'{IMG}/{name}.png'; card_base(p, BG_COMP); label(lab, f'{IMG}/_l.png', 42, SKY)
    args = [p, f'{IMG}/_l.png', '-gravity', 'NorthWest', '-geometry', '+110+100', '-composite']; hs = []
    for k, (still, crop, sub, x) in enumerate([(a, b, c, x) for (a, b, c), x in zip(parts, (110, 1010))]):
        f = f'{IMG}/_two{k}.png'; convert(f'{BT.STILLS}/{still}', '-crop', crop, '+repage', '-resize', '800x520', f); hs.append(int(sh('identify', '-format', '%h', f)))
        label(sub, f'{IMG}/_ts{k}.png', 30, OFF, False); args += [f, '-gravity', 'NorthWest', '-geometry', f'+{x}+215', '-composite', f'{IMG}/_ts{k}.png', '-gravity', 'NorthWest', '-geometry', f'+{x}+172', '-composite']
    if strip:
        guard_digits(strip, name); y = 215 + max(hs) + 26
        if y > 790: sys.exit(f'§FILM_CW GUARD strip overflow {name} y={y}')
        label(expand(strip, shown), f'{IMG}/_st.png', 44, SKY); args += [f'{IMG}/_st.png', '-gravity', 'North', '-geometry', f'+0+{y}', '-composite']
    convert(*args, p); return p
def boq_card(name, title):
    fd = sqlite3.connect(BT.FILM_DB)
    rows = fd.execute("SELECT ph.name, COUNT(l.c_projectline_id), SUM(l.plannedamt) FROM c_projectphase ph LEFT JOIN c_projectline l ON l.c_projectphase_id=ph.c_projectphase_id "
                      "WHERE ph.c_project_id=? GROUP BY ph.c_projectphase_id ORDER BY ph.seqno", (BT.PROJECT_ID,)).fetchall()
    gt = fd.execute("SELECT p.value, l.plannedqty, l.plannedprice FROM c_projectline l JOIN m_product p ON p.m_product_id=l.m_product_id WHERE l.c_project_id=? AND p.value='CW-GT-01'", (BT.PROJECT_ID,)).fetchone()
    p = f'{IMG}/{name}.png'; card_base(p, BG_COMP); label(title, f'{IMG}/_l.png', 42, SKY)
    convert(p, f'{IMG}/_l.png', '-gravity', 'NorthWest', '-geometry', '+110+100', '-composite', p)
    y = 185; args = [p]
    for k, (ph, n, amt) in enumerate(rows):
        hi = ph == 'Geotechnical'
        for txt, x, f, al in ((ph, 160, f'{IMG}/_b{k}a.png', 'NorthWest'), (f'{n} line' + ('s' if n != 1 else ''), 760, f'{IMG}/_b{k}b.png', 'NorthWest'), (f'MYR {amt:,.2f}', 160, f'{IMG}/_b{k}c.png', 'NorthEast')):
            label(txt, f, 40, CORAL if hi else OFF, hi); args += [f, '-gravity', al, '-geometry', f'+{x}+{y}', '-composite']
        y += 58
    tot = sum(r[2] for r in rows)
    label(f'{len(rows)} phases · {sum(r[1] for r in rows)} lines · total MYR {tot:,.2f} (standard rates, nearest class)', f'{IMG}/_bt.png', 38, SKY)
    label(f'{gt[0]} driven piles: {gt[1]:,.0f} — the number the model counted', f'{IMG}/_bg.png', 38, CORAL)
    args += [f'{IMG}/_bt.png', '-gravity', 'NorthWest', '-geometry', f'+160+{y + 14}', '-composite', f'{IMG}/_bg.png', '-gravity', 'NorthWest', '-geometry', f'+160+{y + 70}', '-composite', p]
    if y + 120 > 840: sys.exit(f'§FILM_CW GUARD BOQ card overflows into the caption band y={y + 120}')
    convert(*args)
    print(f'§FILM_CW BOQ_CARD phases={len(rows)} lines={sum(r[1] for r in rows)} total={tot:.2f} gt01={gt}')
    return p
def comp_assoc(name, d):   # v3: one BOQ row of the ERP's own workbook beside the model element it counts (a frame of the GPU snip)
    import csv as _csv
    row = next(r for r in _csv.reader(open(BT.OUTPUT_CSV, encoding='utf-8')) if len(r) > 8 and r[2] == d['code'])
    p = f'{IMG}/{name}.png'; card_base(p, BG_COMP); label(d['label'], f'{IMG}/_l.png', 42, SKY)
    fr = f'{IMG}/_af.png'; sh('ffmpeg', '-y', '-v', 'error', '-ss', str(d['t']), '-i', f"{BT.SNIPS}/{d['clip']}", '-frames:v', '1', '-vf', BT.CLIP_CROP + ',scale=1920:1080', fr)
    convert(fr, '-resize', '900x506', fr)
    q = float(row[5]); qty = f'{q:,.2f}'.rstrip('0').rstrip('.') if q != int(q) else f'{int(q):,}'
    lines = [(f"{row[2]}  ·  Bill: {row[1]}", 34, CORAL, True), (row[3], 32, OFF, False), (f"Quantity: {qty} {row[4].strip()}", 44, SKY, True),
             ('Quantity basis (from the model):', 28, SKY, False), (row[8], 30, OFF, False)]
    args = [p, f'{IMG}/_l.png', '-gravity', 'NorthWest', '-geometry', '+110+100', '-composite', fr, '-gravity', 'NorthWest', '-geometry', '+90+190', '-composite']
    y = 200
    for k, (t, sz, col, b) in enumerate(lines):
        f = f'{IMG}/_as{k}.png'; label(t, f, sz, col, b, 820); h = int(sh('identify', '-format', '%h', f)); args += [f, '-gravity', 'NorthWest', '-geometry', f'+1020+{y}', '-composite']; y += h + (22 if k != 2 else 30)
    if y > 840: sys.exit(f'§FILM_CW GUARD assoc {name} overflows into the caption band y={y}')
    convert(*args, p); print(f'§FILM_CW ASSOC {name} code={row[2]} qty={row[5]} unit={row[4].strip()} basis="{row[8][:60]}"'); return p
def band_empty(p):   # PLAYBOOK C witness: the bottom 230 px stay the background (captions live there)
    v = float(sh('convert', p, '-crop', '1920x230+0+850', '-format', '%[fx:standard_deviation]', 'info:'))
    return v < 0.002

def assets():
    os.makedirs(IMG, exist_ok=True)
    for kind, name, d in BT.ITEMS:
        if kind == 'card': chapter(name, d)
        elif kind == 'still': comp_shot(name, d['still'], d['label'], d.get('crop'), d.get('strip'))
        elif kind == 'boq': boq_card(name, d['label'])
        elif kind == 'two': comp_two(name, d['label'], d['parts'], d.get('strip'))
        elif kind == 'assoc': comp_assoc(name, d)
        elif kind == 'png': sh('cp', d['png'], f'{IMG}/{name}.png'); print(f'§FILM_CW ASSET {name} kind=png src={d["png"]} (a finished card, reused as it is)')
        if kind in ('card', 'still', 'boq', 'two', 'assoc'):
            ok = band_empty(f'{IMG}/{name}.png'); print(f'§FILM_CW ASSET {name} kind={kind} caption_band_empty={ok}')
            if not ok: sys.exit(f'§FILM_CW GUARD {name}: something drawn in the caption band')

# ---- narration ------------------------------------------------------------------------------------------------------------------------------------------
def voiced(): return [(n, d) for k, n, d in BT.ITEMS if d.get('detail')]
def tsv(path, windows):
    with open(path, 'w') as f:
        for n, d in voiced():
            for t in (d['short'], d['detail']): guard_digits(t, n)
            a, b = windows[n]; f.write(f"{n}\t{a:.3f}\t{b:.3f}\t{d.get('src', '')}\t{expand(d['short'], spoken)}\t{expand(d['detail'], spoken)}\n")
def run_fit(dirn, film_sec):
    os.makedirs(dirn, exist_ok=True); sh('cp', f'{PROMPTS}/film_narration_ass_head.txt', f'{dirn}/ass_head.txt')   # byte-identical to the file films 1-2 copied from a scratch build dir (cmp 2026-12-19)
    env = dict(os.environ, FILM_SEC=f'{film_sec:.2f}', FILM_VOX_F='af_heart', FILM_VOX_M='am_adam')
    r = subprocess.run([VENV, f'{PROMPTS}/film_narration_fit_kokoro_v3.py', f'{B}/narr.tsv', 'cw', '1.0'], cwd=dirn, capture_output=True, text=True, env=env)
    open(f'{dirn}/fit.log', 'w').write(r.stdout + r.stderr)
    if r.returncode: sys.exit(f'§FILM_CW FIT_FAIL see {dirn}/fit.log')
    return r.stdout
def voice():   # every beat alone, 60 s of room: the measured speech length decides the picture
    tsv(f'{B}/narr.tsv', {n: (i * 60.0, i * 60.0 + 59.0) for i, (n, _) in enumerate(voiced())})
    out = run_fit(f'{B}/fit0', 60.0 * len(voiced()))
    dur = {m.group(1): float(m.group(2)) for m in re.finditer(r'§NARR_FIT (\S+) cue=\S+ room=\S+ dur=([\d.]+) -> DETAIL', out)}
    miss = [n for n, _ in voiced() if n not in dur]
    if miss: sys.exit(f'§FILM_CW VOICE_NOT_DETAIL {miss} (see fit0/fit.log)')
    json.dump(dur, open(f'{B}/voice_dur.json', 'w'), indent=1)
    for n, v in dur.items(): print(f'§FILM_CW VOICE {n} dur={v:.2f}s')
    print(f"§FILM_CW TONE wrong={out.count(' WRONG ')} ok={out.count(' OK ')} (see fit0/fit.log §NARR_TONE)")

# ---- picture --------------------------------------------------------------------------------------------------------------------------------------------
def probe_dur(f): return float(sh('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f))
def video():
    os.makedirs(SEG, exist_ok=True); dur = json.load(open(f'{B}/voice_dur.json')); t = 0.0; plan = []; lst = []
    for kind, name, d in BT.ITEMS:
        lead = d.get('lead', 0.6)
        need = (lead + dur[name] + SLACK) if name in dur else 0
        out = f'{SEG}/{len(lst):02d}_{name}.mp4'
        if kind in ('card', 'png'):
            sec = max(d.get('dur', 3.6), need)   # an end card that carries a line (UAT film precedent) waits for its voice
            fr = round(sec * FPS); sh('ffmpeg', '-y', '-v', 'error', '-loop', '1', '-i', f'{IMG}/{name}.png', '-vf', f'fade=t=in:st=0:d=0.4,fade=t=out:st={fr / FPS - 0.4:.3f}:d=0.4,format=yuv420p', '-frames:v', str(fr), '-r', str(FPS), '-c:v', 'libx264', '-crf', '17', out)
        elif kind == 'clip':
            src = f'{BT.SNIPS}/{d["clip"]}'; ss = d.get('ss', 0.0); cd = probe_dur(src) - ss; sec = max(min(cd, d.get('min_clip', cd)), need)   # min_clip: trim a clip whose line is short (PLAYBOOK C: silence before a card <= ~7 s)
            fr = round(sec * FPS); pad = max(0.0, sec - cd)
            sh('ffmpeg', '-y', '-v', 'error', '-ss', f'{ss:.3f}', '-i', src, '-vf', f'fps={FPS},{BT.CLIP_CROP},scale=1920:1080:flags=lanczos,tpad=stop_mode=clone:stop_duration={pad:.3f},fade=t=in:st=0:d=0.4,fade=t=out:st={fr / FPS - 0.4:.3f}:d=0.4,format=yuv420p', '-frames:v', str(fr), '-an', '-c:v', 'libx264', '-crf', '17', out)
        elif kind == 'sub':   # v3: ranges of a real-screen recording (cuts between ranges), optional zoom crop per range
            parts = []
            for k, rg in enumerate(d['ranges']):
                a0, b0, crop = rg[0], rg[1], (rg[2] if len(rg) > 2 else None)
                pf = f'{SEG}/_sub_{name}_{k}.mp4'; vf = f'fps={FPS},' + (crop + ',' if crop else '') + 'scale=1920:1080:flags=lanczos,format=yuv420p'
                sh('ffmpeg', '-y', '-v', 'error', '-ss', f'{a0:.3f}', '-to', f'{b0:.3f}', '-i', d['src'], '-vf', vf, '-an', '-c:v', 'libx264', '-crf', '17', pf); parts.append(pf)
            open(f'{SEG}/_sub_{name}.txt', 'w').write(''.join(f"file '{x}'\n" for x in parts))
            raw = f'{SEG}/_sub_{name}_raw.mp4'; sh('ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{SEG}/_sub_{name}.txt', '-c', 'copy', raw)
            cd = probe_dur(raw); sec = max(cd, need); fr = round(sec * FPS); pad = max(0.0, sec - cd)
            if pad > 0.05: print(f'§FILM_CW SUB_PAD {name} hold_last={pad:.2f}s (the voice is longer than the ranges)')
            sh('ffmpeg', '-y', '-v', 'error', '-i', raw, '-vf', f'tpad=stop_mode=clone:stop_duration={pad:.3f},fade=t=in:st=0:d=0.3,fade=t=out:st={fr / FPS - 0.3:.3f}:d=0.3,format=yuv420p', '-frames:v', str(fr), '-an', '-c:v', 'libx264', '-crf', '17', out)
        else:
            sec = max(need, d.get('min', 4.0)); fr = round(sec * FPS)
            sh('ffmpeg', '-y', '-v', 'error', '-loop', '1', '-i', f'{IMG}/{name}.png', '-vf', f'fade=t=in:st=0:d=0.4,fade=t=out:st={fr / FPS - 0.4:.3f}:d=0.4,format=yuv420p', '-frames:v', str(fr), '-r', str(FPS), '-c:v', 'libx264', '-crf', '17', out)
        real = int(sh('ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', out))
        plan.append({'name': name, 'kind': kind, 'start': t, 'frames': real, 'voice_at': t + lead if name in dur else None}); lst.append(out)
        print(f'§FILM_CW SEG {name} kind={kind} start={t:.3f} frames={real} sec={real / FPS:.3f}' + (f' voice={dur[name]:.2f}' if name in dur else ''))
        t += real / FPS
    open(f'{B}/seg.txt', 'w').write(''.join(f"file '{x}'\n" for x in lst))
    sh('ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{B}/seg.txt', '-c', 'copy', f'{B}/silent.mp4')
    json.dump(plan, open(f'{B}/plan_video.json', 'w'), indent=1)
    print(f'§FILM_CW SILENT frames={sum(p["frames"] for p in plan)} sec={t:.2f} -> {B}/silent.mp4')
def fit():
    plan = json.load(open(f'{B}/plan_video.json')); w = {}
    for i, p in enumerate(plan):
        if p['voice_at'] is None: continue
        end = p['start'] + p['frames'] / FPS
        w[p['name']] = (p['voice_at'], end)
    tsv(f'{B}/narr.tsv', w); film = sum(p['frames'] for p in plan) / FPS
    out = run_fit(f'{B}/fit1', film)
    picks = re.findall(r'§NARR_FIT (\S+) .*?-> (\S+)', out)
    print('§FILM_CW FIT ' + ' '.join(f'{a}={b}' for a, b in picks) + f" detail={sum(1 for _, b in picks if b == 'DETAIL')}/{len(picks)} tone_wrong={out.count(' WRONG ')}")
def mux():
    out = f'{B}/{BT.OUT_NAME}'
    if os.path.exists(out): os.remove(out)
    r = subprocess.run([VENV, f'{PROMPTS}/film_narration_mux.py', 'cw', f'{B}/silent.mp4', out], cwd=f'{B}/fit1', capture_output=True, text=True, env=dict(os.environ, FILM_SEC=f'{probe_dur(f"{B}/silent.mp4"):.3f}'))
    open(f'{B}/mux.log', 'w').write(r.stdout + r.stderr); print(r.stdout[-600:])
    if r.returncode: sys.exit('§FILM_CW MUX_FAIL see mux.log')
    print(f'§FILM_CW DONE {out} sec={probe_dur(out):.2f}')

{'facts': resolve, 'assets': assets, 'voice': voice, 'video': video, 'fit': fit, 'mux': mux}[STAGE]()
