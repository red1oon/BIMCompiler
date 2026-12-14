#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy" (v2): every number the film shows or says, parsed from the RECORDING runs' own § lines (takes V, M, R)
# and the witnesses re-run on this machine first (prewit.sh logs). Nothing is typed here; a missing line prints §FACT_MISSING and its beat is cut by cues.py.
# The "after the landing" chart: green = the witnesses whose verdict line in THIS machine's prewit logs says PASS (exchange: W-ROUNDTRIP-CLOSED's Duplex rows only).
# usage: python3 facts.py <logs dir> <work dir> -> <work>/figures.json ; read the §FACT lines.
import sys, os, re, json
LG, W = sys.argv[1], sys.argv[2]
def rd(n):
    p = os.path.join(LG, n); return open(p, encoding='utf8', errors='replace').read() if os.path.exists(p) else ''
F = {}
def put(k, v, src):
    F[k] = v; print(f'§FACT {k}={v!r} <- {src}') if v is not None else print(f'§FACT_MISSING {k} <- {src}')
def m1(rx, s, g=1, cast=str):
    m = re.search(rx, s); return cast(m.group(g)) if m else None
T = {k: rd('take_' + k + '.log') for k in 'VMR'}
ver = {}
for tag, L in T.items():
    for m in re.finditer(r'§TAKE_' + tag + r'_VERDICT (\w+)=(PASS|FAIL)', L): ver[tag + '.' + m.group(1)] = m.group(2) == 'PASS'
put('verdicts', ver or None, 'takes §TAKE_*_VERDICT')
for tag, L in T.items(): put('v_' + tag, m1(r'§TAKE_' + tag + r'_RESULT (\d+ PASS / \d+ FAIL)', L), 'take_' + tag + ' RESULT')
b = re.search(r'leaves (\d+)/(\d+) over (\d+) topics', T['V']); put('bcf', {'eq': int(b.group(1)), 'n': int(b.group(2)), 'topics': int(b.group(3))} if b else None, 'take_V §TAKE_V_BCF')
d = re.search(r'counts="NEW (\d+) · RESOLVED (\d+) · STILL OPEN (\d+)', T['V']); put('diff', {'new': int(d.group(1)), 'resolved': int(d.group(2)), 'still': int(d.group(3))} if d else None, 'take_V §TAKE_V_DIFF')
ax = m1(r'§FILM_MORPH_TARGET axisPx=(\[\[.*?\]\])', T['V']); put('axisPx', json.loads(ax) if ax else None, 'take_V §FILM_MORPH_TARGET')
i = re.search(r'of (\d+) requirements ifctester judged: same (\d+), not checked (\d+), different (\d+)', T['M']); put('ids', {'n': int(i.group(1)), 'same': int(i.group(2)), 'nc': int(i.group(3)), 'diff': int(i.group(4))} if i else None, 'take_M §TAKE_M_IDS')
s = m1(r'§TAKE_M_SHEET §SHEET paper=(A\d)', T['M']); put('paper', s, 'take_M §TAKE_M_SHEET')
rows = [(m.group(1), m.group(2).strip(), m.group(3)) for m in re.finditer(r'§TAKE_R_RT (PASS|FAIL|INCONCLUSIVE) ([^|]+)\| (.*)', T['R'])]
put('rt_rows', [{'v': v, 'row': r, 'm': x.strip()} for v, r, x in rows] or None, 'take_R §TAKE_R_RT (the witness re-run inside the take)')
lp = m1(r'§TAKE_R_LAP_PIXELS (\{.*?\}) ', T['R']); put('lap', json.loads(lp) if lp else None, 'take_R §TAKE_R_LAP_PIXELS')
put('lap_line', m1(r'§TAKE_R_LAP PASS RT Duplex second lap \| (.*)', T['R']), 'take_R moveArm')
mc = m1(r'§TAKE_MACHINE (\{.*?\}) chrome=(\S+)', T['M'])
mj = json.loads(mc) if mc else {}; put('cpu', mj.get('cpu'), 'take_M §TAKE_MACHINE'); put('gpu', mj.get('gpu'), 'take_M §TAKE_MACHINE'); put('chrome', m1(r'§TAKE_MACHINE \{.*?\} chrome=Chrome/(\S+)', T['M']), 'take_M §TAKE_MACHINE')
import datetime; put('date', datetime.datetime.fromtimestamp(os.path.getmtime(os.path.join(LG, 'take_M.log'))).date().isoformat(), 'take_M.log mtime')
put('ootb', m1(r'§PREWIT ootb=(\w+)', rd('prewit.log')), 'prewit.log')
for k, n, rx in [('w_bcf', 'w_bcf_roundtrip.log', r'VERDICT PASS pass=(\d+) fail=(\d+)'), ('w_diff', 'w_clash_diff.log', r'VERDICT PASS pass=(\d+) fail=(\d+)'), ('w_ids', 'w_ids_app.log', r'VERDICT PASS pass=(\d+) fail=(\d+)'),
                 ('w_pq', 'w_pq_badge.log', r'judged=(\d+) fails=(\d+)'), ('w_iso', 'w_bimdoc_iso.log', r'VERDICT PASS pass=(\d+) fail=(\d+)'), ('w_grade', 'w_sheet_grade.log', r'§RESULT judged=(\d+) fails=(\d+)'),
                 ('w_e2e', 'w_e2e_sheet.log', r'W-E2E-SHEET: (\d+) PASS / (\d+) FAIL'), ('w_regen', 'w_e2e_sheet_regen.log', r'W-E2E-SHEET-REGEN: (\d+) PASS / (\d+) FAIL'), ('w_link', 'w_palette_linkout.log', r'W-PALETTE-LINKOUT: (\d+) PASS / (\d+) FAIL')]:
    mm = re.search(rx, rd(n)); put(k, f'{mm.group(1)}/{mm.group(2)}' if mm else None, n)
# Clinic (the honest card): W-ROUNDTRIP-CLOSED as re-run inside take R
WR = rd('take_R_witness.log')
cl = {}
for m in re.finditer(r'^§(PASS|FAIL|INCONCLUSIVE) RT Clinic (\w[\w -]*?) \|.*?\| (\d+)/(\d+) matched', WR, re.M): cl[m.group(2)] = [int(m.group(3)), int(m.group(4)), m.group(1)]
put('clinic', cl or None, 'take_R_witness.log RT Clinic rows')
if cl:
    a = sum(v[0] for v in cl.values()); n = sum(v[1] for v in cl.values()); put('clinic_pct', round(100.0 * a / n, 1), f'Σ matched / Σ original over the {len(cl)} Clinic rows with a count ({a}/{n})')
put('pdf_lap', m1(r'^§INCONCLUSIVE RT PDF lap \| (.*)', WR, cast=lambda x: x[:120]), 'take_R_witness.log RT PDF lap')
# the chart: which named witnesses are green HERE (the prewit logs)
G = {}
def green(name, log, rx):
    L = rd(log); G[name] = bool(re.search(rx, L)); print(f'§FACT_GREEN {name}={G[name]} <- {log} /{rx}/')
green('W-BCF-ROUNDTRIP', 'w_bcf_roundtrip.log', r'§W-BCF-ROUNDTRIP VERDICT PASS'); green('W-CLASH-DIFF', 'w_clash_diff.log', r'§W-CLASH-DIFF VERDICT PASS')
green('W-IDS-APP', 'w_ids_app.log', r'§W-IDS-APP VERDICT PASS'); green('W-BIMDOC-ISO', 'w_bimdoc_iso.log', r'§W-BIMDOC-ISO VERDICT PASS'); green('W-PQ-BADGE', 'w_pq_badge.log', r'§PQB-VERDICT PASS')
green('W-PALETTE-LINKOUT', 'w_palette_linkout.log', r'W-PALETTE-LINKOUT: [1-9]\d* PASS / 0 FAIL')   # v2: the Libraries line of the NEW SINCE card
green('W-SHEET-GRADE', 'w_sheet_grade.log', r'§RESULT judged=\d+ fails=0 inconclusive=0 PASS'); green('W-E2E-SHEET', 'w_e2e_sheet.log', r'W-E2E-SHEET: \d+ PASS / 0 FAIL'); green('W-E2E-SHEET-REGEN', 'w_e2e_sheet_regen.log', r'W-E2E-SHEET-REGEN: \d+ PASS / 0 FAIL')
dup = re.findall(r'^§(PASS|FAIL|INCONCLUSIVE) RT Duplex ', rd('w_roundtrip_closed.log'), re.M); G['W-ROUNDTRIP-CLOSED (Duplex)'] = len(dup) >= 10 and all(v == 'PASS' for v in dup); print(f'§FACT_GREEN W-ROUNDTRIP-CLOSED (Duplex)={G["W-ROUNDTRIP-CLOSED (Duplex)"]} <- w_roundtrip_closed.log Duplex rows {len(dup)}')
for nm, lg_ in [('W-MIRROR', 'w_mirror.log'), ('W-SPLIT', 'w_split.log'), ('W-OFFSET-COPY', 'w_offset_copy.log'), ('W-PICK-JOINED', 'w_pick_joined.log')]:   # v2: the everyday tools
    mm = re.search(nm + r': (\d+) PASS / (\d+) FAIL', rd(lg_)); G[nm] = bool(mm) and int(mm.group(1)) > 0 and int(mm.group(2)) == 0 and not re.search(r'INCONCLUSIVE', rd(lg_))
    print(f'§FACT_GREEN {nm}={G[nm]} <- {lg_} ' + (mm.group(0) if mm else 'no verdict line')); F['w_' + nm.lower()] = f'{mm.group(1)}/{mm.group(2)}' if mm else None
put('green', G, 'prewit logs')
# v2: the NEW SINCE PART V card — a group is shown only if EVERY witness it names is green here; a line within a group only if ITS witness is green
NEW = [('Coordination', [('issues go out and come back whole', ['W-BCF-ROUNDTRIP']), ('clashes tracked per version', ['W-CLASH-DIFF']), ("the model checked against the client's rules", ['W-IDS-APP']), ('each device shows its two locks', ['W-PQ-BADGE'])], 'V.DIFF V.NEWPAIR V.BCF V.BCFTC M.IDS'),
       ('Drawings', [('views at their scales on one sheet', ['W-SHEET-GRADE']), ('title block from the model', ['W-E2E-SHEET']), ('vector PDF', ['W-E2E-SHEET', 'W-E2E-SHEET-REGEN'])], 'M.GHOST M.SHEET'),
       ('The way back', [('drawings → model → drawings, compared piece by piece', ['W-ROUNDTRIP-CLOSED (Duplex)'])], 'R.CONVERT R.RT R.LAP'),
       ('Libraries', [("“Find on…” opens a public library's own page", ['W-PALETTE-LINKOUT'])], 'M.FIND'),
       ('Everyday tools', [('mirror', ['W-MIRROR']), ('split', ['W-SPLIT']), ('offset a copy', ['W-OFFSET-COPY']), ('floors from separately drawn walls', ['W-PICK-JOINED'])], '')]
newcard = []
for grp, items, shown in NEW:
    keep = [t for t, ws in items if all(G.get(w) is True for w in ws)]; drop = [t for t, ws in items if t not in keep]
    demo = bool(shown) and all(ver.get(k) is True for k in shown.split())
    if keep: newcard.append({'group': grp, 'lines': keep, 'demonstrated': demo, 'needs': shown})
    print(f'§FACT_NEWSINCE {grp}: shown={keep} left_off={drop} demonstrated_in_takes={demo} ({shown or "no beat shows it"})')
put('newsince', newcard or None, 'green map + take verdicts')
# v2: FIT / GHOST / the new beats' facts, from the takes' own lines
fits = []
for tag, L in T.items():
    for m in re.finditer(r'§FILM_FIT beat=(\S+) kind=(\w+) bbox_px=(\[.*?\]) h_frac=([\d.]+)(?: inside=(\w+))?', L): fits.append({'take': tag, 'beat': m.group(1), 'kind': m.group(2), 'bbox': json.loads(m.group(3)), 'h': float(m.group(4)), 'inside': m.group(5)})
put('fits', fits or None, 'takes §FILM_FIT')
gh = re.search(r'§FILM_GHOST lines=(\d+) of model grid (\d+) max_px=([\d.inf]+) .*? (PASS|FAIL)', T['M']); put('ghost', {'n': int(gh.group(1)), 'of': int(gh.group(2)), 'max_px': gh.group(3), 'v': gh.group(4)} if gh else None, 'take_M §FILM_GHOST')
pc = re.search(r'§TAKE_V_PAIR_CLASSES x=(\S+) y=(\S+)', T['V']); put('pair', {'x': pc.group(1), 'y': pc.group(2)} if pc else None, 'take_V §TAKE_V_PAIR_CLASSES')
tc = m1(r'§TAKE_V_BCF_TC (\{.*?\}\}) \|', T['V']); put('bcf_tc', json.loads(tc) if tc else None, 'take_V §TAKE_V_BCF_TC')
json.dump(F, open(os.path.join(W, 'figures.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§FACTS keys={len(F)} missing={[k for k, v in F.items() if v is None]}')
