# ⚠ DO NOT REMOVE — PDF2BIM_VECTOR_PROBE.md §57: the Rosetta comparison over the whole harvested set. Read the log after every run (§HB lines).
# Implementing PDF2BIM_VECTOR_PROBE.md §57 — Witness: W-S57b (set: plans judged vs INCONCLUSIVE with reasons, room-area error distribution), falsifier (another plan's labels must not fit)
# Usage: python3 -P hartl_batch.py <harvest dir (index.json, plans/)> <run dir> [<previous run dir for the §57.2 regression>] [--openings] [--style=<entry>]   -> <run dir>/results.json, per-plan logs
# Implementing §65.1/§65.3 — Witness: W-S65c (with --style: a second drawing office; page room list vs the plan's printed areas)
# Implementing §64.1/§64.3 — Witness: W-S64a (opening scale vs overall scale + the two falsifiers), W-S64b (plans newly judged by the opening scale), W-S64c (default run == r5)
#   --openings turns the §64 route on (default OFF until W-S64a/b pass)
# Implementing §57.2 — Witness: W-S57c (plans moved INCONCLUSIVE -> JUDGED by the outline scale, their error band, the shuffled-value falsifier, regression of the plans already judged)
import sys, os, json, subprocess, statistics
from concurrent.futures import ThreadPoolExecutor
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__))
src, out = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2]); os.makedirs(os.path.join(out, 'logs'), exist_ok=True)
def log(*a): print(*a, flush=True)
idx = json.load(open(os.path.join(src, 'index.json')))
plans = [(h, p) for h in idx['houses'] for p in h['plans']]
OUTLINE = '--outline' in sys.argv; OPENINGS = '--openings' in sys.argv; STYLE = [a for a in sys.argv if a.startswith('--style=')]   # §65.1: passed through to the reader
sys.argv = [a for a in sys.argv if a not in ('--outline', '--openings') and not a.startswith('--style=')]
def run(plan, labels=None, shuffle=False, extra=()):
    a = [sys.executable, '-P', os.path.join(HERE, 'hartl_rosetta.py'), os.path.join(src, 'plans', plan)] + ([os.path.join(src, 'plans', labels)] if labels else []) + (['--shuffle'] if shuffle else []) + (['--outline'] if OUTLINE else []) + (['--openings'] if OPENINGS else []) + STYLE + list(extra)
    r = subprocess.run(a, capture_output=True, text=True, timeout=600)
    j = [l for l in r.stdout.splitlines() if l.startswith('§HR_JSON ')]
    return r.stdout + r.stderr, (json.loads(j[-1][9:]) if j else dict(plan=plan, verdict='CRASH', why=(r.stderr.strip().splitlines() or ['no output'])[-1][:200]))
res = []
with ThreadPoolExecutor(4) as ex: runs = list(ex.map(lambda hp: run(hp[1]['file']), plans))
for (h, p), (txt, v) in zip(plans, runs):
    open(os.path.join(out, 'logs', p['file'] + '.log'), 'w').write(txt)
    v.update(category=h['category'], house=h['slug'], storey=p['storey']); res.append(v)
    log(f"§HB {p['file']} {h['category']} {p['storey']} verdict={v['verdict']} " + (f"rooms={len(v['rooms'])} labels={v['labels']} matched={v['labels_matched']} median|err|={v['median_abs_err']} worst={v['worst_abs_err']}" if v['verdict'] == 'JUDGED' else f"why={v.get('why')}"))
J = [v for v in res if v['verdict'] == 'JUDGED']
errs = [abs(r['err']) for v in J for r in v['rooms']]
single = [abs(r['err']) for v in J for r in v['rooms'] if len(r['labels']) == 1]
def dist(e): return dict(n=len(e), median=round(statistics.median(e), 4) if e else None, within_3pct=sum(x <= 0.03 for x in e), within_5pct=sum(x <= 0.05 for x in e), within_10pct=sum(x <= 0.10 for x in e))
log(f"§HB_W-S57b plans={len(res)} judged={len(J)} verdicts={dict(Counter(v['verdict'] for v in res))} why={dict(Counter(v.get('why', '')[:40] for v in res if v['verdict'] != 'JUDGED'))}")
log(f"§HB_AREAS all_regions {dist(errs)} | single-label rooms {dist(single)}")
for cat in sorted({v['category'] for v in J}):
    e = [abs(r['err']) for v in J if v['category'] == cat for r in v['rooms'] if len(r['labels']) == 1]; log(f"§HB_AREAS category={cat} single-label rooms {dist(e)}")
for st in sorted({str(v['storey']) for v in J}):
    e = [abs(r['err']) for v in J if str(v['storey']) == st for r in v['rooms'] if len(r['labels']) == 1]; log(f"§HB_AREAS storey={st} single-label rooms {dist(e)}")
# falsifier: each judged plan's regions read against the NEXT judged plan's labels (a different house); the error must be large
fal = []
for a, b in zip(J, J[1:] + J[:1]):
    if a['plan'] == b['plan']: continue
    _, v = run(a['plan'], b['plan'])
    if v['verdict'] == 'JUDGED': fal += [abs(r['err']) for r in v['rooms'] if len(r['labels']) == 1]
log(f"§HB_FALSIFIER regions of one plan vs another plan's labels: {dist(fal)} (the real-label median must be far below this one)")
# W-S57c: what the outline scale added, the shuffled-value falsifier, the regression of the plans the overall-size path already judged
O = [v for v in J if v.get('scale_src') == 'outline']; eo = [abs(r['err']) for v in O for r in v['rooms'] if len(r['labels']) == 1]
log(f"§HB_W-S57c judged_by_overall={len(J) - len(O)} judged_by_outline={len(O)} outline single-label rooms {dist(eo)}")
with ThreadPoolExecutor(4) as ex: sh = [] if not OUTLINE else list(ex.map(lambda v: run(v['plan'], shuffle=True)[1], [v for v in res if v['verdict'] != 'JUDGED' or v.get('scale_src') == 'outline']))
acc = [s['plan'] for s in sh if s.get('accepted')]
log(f"§HB_SHUFFLE shuffled-value consensus on {len(sh)} plans: accepted {len(acc)} {acc} (chance agreement; the real run accepted {len(O)} of the same population)" if OUTLINE else f"§HB_SHUFFLE skipped: the outline route is off (§57.2 RESULT)")
# W-S65c (second part): the plan's printed areas vs the PAGE's room list (two printed copies; only for a source whose page lists rooms, §65.0)
pages_p = os.path.join(src, 'pages_index.json')
PG = {p['slug']: p for p in json.load(open(pages_p))} if os.path.exists(pages_p) else {}
if any(p.get('rooms') for p in PG.values()):
    import re as _re
    def page_areas(slug): return [a for v in (PG.get(slug, {}).get('rooms') or {}).values() for _, a in v]
    slugs = sorted({h['slug'] for h in idx['houses'] if page_areas(h['slug'])})
    rows = []
    for (h, p), (txt, v) in zip(plans, runs):
        ln = next((l for l in txt.splitlines() if l.startswith('§HR_LABELS ')), '')
        vals = [float(m) for m in _re.findall(r' (\d+\.\d+)@\(', ln)]
        mine = page_areas(h['slug']); other = page_areas(slugs[(slugs.index(h['slug']) + 1) % len(slugs)]) if h['slug'] in slugs and len(slugs) > 1 else []
        h1 = sum(1 for x in vals if any(abs(x - a) < 0.005 for a in mine)); f1 = sum(1 for x in vals if any(abs(x - a) < 0.005 for a in other))
        rows.append((p['file'], len(vals), h1, f1))
        log(f"§HB_PAGE_COPY {p['file']} plan labels={vals} on its own page={h1} on another house's page={f1}")
    n = sum(r[1] for r in rows); hit_p = sum(r[2] for r in rows); fal_p = sum(r[3] for r in rows)   # own names: 'fal' is the §57 falsifier list, dumped below
    log(f"§HB_W-S65c_COPY plan area labels read={n}: equal to a room on the house's own page {hit_p} ({hit_p / n:.0%}) | falsifier, another house's page: {fal_p} ({fal_p / n:.0%})" if n else "§HB_W-S65c_COPY VACUOUS: no area label read")

if OPENINGS:
    # W-S64a: the opening scale against the overall scale, on plans where both exist
    both = [v for v in res if v.get('open_scale') and v.get('sx') and v.get('scale_src') == 'overall']   # the overall path's plans only (r7 counted opening-judged plans too)
    agree = [v for v in both if abs(v['open_scale'] - (v['sx'] + v['sy']) / 2) / ((v['sx'] + v['sy']) / 2) <= 0.04]
    dis = [(v['plan'], round(v['open_scale'], 2), round((v['sx'] + v['sy']) / 2, 2), v.get('median_abs_err')) for v in both if v not in agree]
    ub = {v['plan'] for v in both}; ua = {v['plan'] for v in agree}
    log(f"§HB_W-S64a both scales on {len(both)} plans ({len(ub)} unique): agree <= 4 % on {len(agree)} ({len(ua)} unique) -> {'PASS' if len(ua) >= 15 else 'FAIL'} (>= 15); disagree {len(dis)} (plan, openings, overall, room err under overall): {dis}")
    real_acc = {v['plan']: v['open_scale'] for v in res if v.get('open_scale')}
    pop = [v['plan'] for v in res if (v.get('measured') or 0) >= 3]
    other = {p: pop[(i + 1) % len(pop)] for i, p in enumerate(pop)}
    with ThreadPoolExecutor(4) as ex:
        F = list(ex.map(lambda pm: (pm[0], pm[1], run(pm[0], extra=(pm[1],))[1]), [(p, m) for p in pop for m in ('--shuffle-openings', '--open-values-from=' + os.path.join(src, 'plans', other[p]))]))
    for mode in ('shuffle', 'other-plan'):
        rows = [(p, v) for p, m, v in F if (m == '--shuffle-openings') == (mode == 'shuffle')]
        vac = [p for p, v in rows if v.get('vacuous')]; acc = [(p, v.get('open_scale')) for p, v in rows if v.get('accepted')]
        false = [(p, s_) for p, s_ in acc if p not in real_acc or abs(s_ - real_acc[p]) / real_acc[p] > 0.04]
        for p, v in rows: log(f"§HB_OPEN_FALSIFIER mode={mode} {p} accepted={v.get('accepted')} scale={v.get('open_scale')} real={real_acc.get(p)} vacuous={bool(v.get('vacuous'))} why={v.get('open_why')}")
        ok = len(false) * 4 <= len(real_acc)
        log(f"§HB_W-S64a_FALSIFIER mode={mode} population={len(rows)} vacuous={len(vac)} accepted={len(acc)} FALSE accepts (scale > 4 % from the real one, or no real scale)={len(false)} {false} vs real acceptances {len(real_acc)} -> {'PASS' if ok else 'FAIL'} (false <= 1/4 of real)")
    # W-S64b: plans newly judged by the opening scale
    N = [v for v in res if v['verdict'] == 'JUDGED' and v.get('scale_src') == 'openings']
    en = [abs(r['err']) for v in N for r in v['rooms'] if len(r['labels']) == 1]; dn = dist(en)
    okb = bool(en) and dn['median'] <= 0.03 and dn['within_5pct'] * 2 >= dn['n']
    log(f"§HB_W-S64b newly judged by openings={len(N)} single-label rooms {dn} -> {'PASS' if okb else ('INCONCLUSIVE (no room)' if not en else 'FAIL')} (median <= 3 %, >= 50 % within 5 %)")
    for v in N: log(f"§HB_OPEN_JUDGED {v['plan']} scale={v['open_scale']} support={v.get('support')} median|err|={v['median_abs_err']} rooms={len(v['rooms'])}")
    log(f"§HB_OPEN_WHY not opened: {dict(Counter((v.get('open_why') or '')[:34] for v in res if not v.get('open_scale')))}")

if len(sys.argv) > 3:
    prev = {v['plan']: v for v in json.load(open(os.path.join(os.path.abspath(sys.argv[3]), 'results.json')))['results']}
    bad = []
    for v in res:
        q = prev.get(v['plan'])
        if q and q['verdict'] == 'JUDGED' and (v['verdict'] != 'JUDGED' or v['median_abs_err'] != q['median_abs_err'] or v['rooms'] != q['rooms']): bad.append(v['plan'])
    log(f"§HB_REGRESSION plans judged in the previous run: {sum(1 for q in prev.values() if q['verdict'] == 'JUDGED')}; changed or lost: {len(bad)} {bad} -> {'PASS' if not bad else 'FAIL'}")
json.dump(dict(spec='PDF2BIM_VECTOR_PROBE.md §57', results=res, falsifier=dist(fal)), open(os.path.join(out, 'results.json'), 'w'), indent=1)
