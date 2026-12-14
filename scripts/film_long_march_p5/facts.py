#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART V "Blitzkrieg": every number the film shows or says, parsed from the RECORDING runs' own § lines (takes S, C, D)
# and the witnesses re-run on this machine first (prewit.sh logs), plus the census rows (W-FAMILY-YELLOW Y7 §FAMILY-SCORE) and the cited convention rows (the shipped
# modeller/family_conventions.json of the recorded build). Nothing is typed here; a missing line prints §FACT_MISSING and its beat is cut by cues.py.
# usage: python3 facts.py <logs dir> <work dir> [<bim-ootb worktree>] -> <work>/figures.json ; read the §FACT lines.
import sys, os, re, json
LG, W = sys.argv[1], sys.argv[2]; OO = sys.argv[3] if len(sys.argv) > 3 else '/tmp/wt-film-p5-ootb'
def rd(n):
    p = os.path.join(LG, n); return open(p, encoding='utf8', errors='replace').read() if os.path.exists(p) else ''
F = {}
def put(k, v, src):
    F[k] = v; print(f'§FACT {k}={v!r} <- {src}') if v is not None else print(f'§FACT_MISSING {k} <- {src}')
def m1(rx, s, g=1, cast=str):
    m = re.search(rx, s); return cast(m.group(g)) if m else None
def jm(rx, s):
    v = m1(rx, s); return json.loads(v) if v else None
TS, TC, TD = rd('take_S.log'), rd('take_C.log'), rd('take_D.log')
ver = {}
for tag, L in (('S', TS), ('C', TC), ('D', TD)):
    for m in re.finditer(r'§TAKE_' + tag + r'_VERDICT (\w+)=(PASS|FAIL)', L): ver[tag + '.' + m.group(1)] = m.group(2) == 'PASS'
put('verdicts', ver or None, 'takes §TAKE_*_VERDICT')
for tag, L in (('S', TS), ('C', TC), ('D', TD)): put('v_' + tag, m1(r'§TAKE_' + tag + r'_RESULT (\d+ PASS / \d+ FAIL)', L), 'take_' + tag + ' RESULT')
put('el_S', m1(r'§TAKE_S_SETUP converted elements=(\d+)', TS, cast=int), 'take_S SETUP'); put('el_C', m1(r'§TAKE_C_SETUP bldg=Clinic elements=(\d+)', TC, cast=int), 'take_C SETUP')
put('el_D', m1(r'§TAKE_D_SETUP bldg=Duplex elements=(\d+)', TD, cast=int), 'take_D SETUP')
bay = re.search(r'§TAKE_S_BAY §DXF-BAY plan end=max ok=true axis=x hinge=(\S+) pitch=([\d.]+) identical=\d+ copies=(\d+) (\{.*?\}).*? \| §DXF-BAY-BOM (.*?) \| (§DXF-BAY committed verify=true rows=(\d+)[^|]*?) rows=\d+ press→committed_ms=(\d+)', TS)
put('bay', {'hinge': bay.group(1), 'pitch': float(bay.group(2)), 'copies': int(bay.group(3)), 'counts': json.loads(bay.group(4)), 'bom': bay.group(5)[:300], 'rows': int(bay.group(7)), 'ms': int(bay.group(8))} if bay else None, 'take_S §TAKE_S_BAY')
put('bay_repeat', m1(r'REPEAT qty=(\d+) \[CONVENTION', TS, cast=int), 'take_S §DXF-BAY-BOM REPEAT qty')
put('calls_S', jm(r'"c1":(\{"REPEAT":\d+,"SPAN":\d+\})', m1(r'(✅ S ENGINE .*)', TS) or ''), 'take_S ENGINE c1 (c0 = 0)')
put('track', jm(r'§FILM_TRACK .*?px_per_s=(\[[-\d.,]+\])', TS), 'take_S §FILM_TRACK')
rdm = re.search(r'§TAKE_C_READ parts=(\d+) designs=(\d+) lines=(\d+) pieces=(\d+) sum_qty_mismatch=(\d+) ms=(\d+)', TC)
put('read', {'parts': int(rdm.group(1)), 'designs': int(rdm.group(2)), 'lines': int(rdm.group(3)), 'pieces': int(rdm.group(4)), 'bad': int(rdm.group(5)), 'ms': int(rdm.group(6))} if rdm else None, 'take_C §TAKE_C_READ')
rl = re.search(r'§TAKE_C_RAIL §PARAM commit row=\d+ fid=\d+ path=w ([\d.]+)→([\d.]+) ms=(\d+).*? run (\d+) → (\d+)', TC)
put('rail', {'w0': rl.group(1), 'w1': rl.group(2), 'ms': int(rl.group(3)), 'n0': int(rl.group(4)), 'n1': int(rl.group(5))} if rl else None, 'take_C §TAKE_C_RAIL')
fu = re.search(r'§TAKE_C_FURN §PARAM commit row=\d+ fid=\d+ path=w ([\d.]+)→([\d.]+) ms=(\d+)', TC)
put('furn', {'w0': fu.group(1), 'w1': fu.group(2), 'ms': int(fu.group(3))} if fu else None, 'take_C §TAKE_C_FURN')
put('calls_C', jm(r'"c1":(\{"REPEAT":\d+,"SPAN":\d+\})', m1(r'(✅ C ENGINE .*)', TC) or ''), 'take_C ENGINE c1 (c0 = 0)')
gp = re.search(r'§TAKE_C_GAP §FAMILY-RULE-SWITCH .*? run=(\{.*?\}) clear_gap=([\d.]+)', TC)
put('gap', {'n': json.loads(gp.group(1))['n'], 'P': json.loads(gp.group(1))['P'], 'gap': float(gp.group(2))} if gp else None, 'take_C §TAKE_C_GAP')
b2 = re.search(r'§TAKE_D_B2B door §PARAM commit row=\d+ fid=\d+ path=w ([\d.]+)→([\d.]+) ms=(\d+).*?\| window §PARAM commit row=\d+ fid=\d+ path=w ([\d.]+)→([\d.]+) ms=(\d+)', TD)
put('b2b', {'d0': b2.group(1), 'd1': b2.group(2), 'dms': int(b2.group(3)), 'w0': b2.group(4), 'w1': b2.group(5), 'wms': int(b2.group(6))} if b2 else None, 'take_D §TAKE_D_B2B')
sw = re.search(r'§TAKE_D_SWITCH .*? bands (\[[^\]]*\]) → (\[[^\]]*\])', TD)
put('switch', {'before': json.loads(sw.group(1)), 'after': json.loads(sw.group(2))} if sw else None, 'take_D §TAKE_D_SWITCH')
put('switch_ms', m1(r'§TAKE_COST D step=switch ms=(\d+)', TD, cast=int), 'take_D cost switch')
sl = re.search(r'§TAKE_D_SLOPE §PARAM commit row=\d+ fid=\d+ path=w ([\d.]+)→([\d.]+) ms=(\d+)', TD)
put('slope', {'w0': sl.group(1), 'w1': sl.group(2), 'ms': int(sl.group(3))} if sl else None, 'take_D §TAKE_D_SLOPE')
ins = jm(r'§TAKE_D_INSERT catalog (\{.*\})', TD); put('insert', ins, 'take_D §TAKE_D_INSERT catalog')
put('save', m1(r'§TAKE_D_SAVE .*?\| (§SAVE_GATE [^\n]*?) result=', TD), 'take_D §TAKE_D_SAVE')
put('room_area', m1(r'§TAKE_D_SAVE room=\d+ §SLAB commit .*? area=([\d.]+)', TD, cast=float), 'take_D §TAKE_D_SAVE area')
for tag, L in (('S', TS), ('C', TC), ('D', TD)):
    put('outside_' + tag, m1(r'§TAKE_' + tag + r'_OUTSIDE requests=(\d+)', L, cast=int), 'take_' + tag + ' OUTSIDE'); put('errors_' + tag, m1(r'§TAKE_' + tag + r'_ERRORS page=(\d+)', L, cast=int), 'take_' + tag + ' ERRORS')
mach = m1(r'§TAKE_MACHINE (\{.*?\}) chrome=', TD); mj = json.loads(mach) if mach else {}
put('cpu', mj.get('cpu'), 'take_D §TAKE_MACHINE'); put('gpu', mj.get('gpu'), 'take_D §TAKE_MACHINE'); put('chrome', m1(r'§TAKE_MACHINE .*? chrome=Chrome/(\S+)', TD), 'take_D §TAKE_MACHINE')
WIT = [('w_bom', 'w_family_bom.log', r'§FB SUMMARY (\d+ PASS / \d+ FAIL)'), ('w_replay', 'w_family_bom_replay.log', r'W-FAMILY-BOM-REPLAY: (\d+ PASS / \d+ FAIL)'),
       ('w_yellow', 'w_family_yellow_node.log', r'§FY SUMMARY (\d+ PASS / \d+ FAIL)'), ('w_yellow_page', 'w_family_yellow_page.log', r'W-FAMILY-YELLOW-PAGE: (\d+ PASS / \d+ FAIL)'),
       ('w_one', 'w_bom_one_engine.log', r'§BOE SUMMARY (\d+ PASS / \d+ FAIL)'), ('w_insert', 'w_insert_no_box.log', r'W-INSERT-NO-BOX: (\d+ PASS / \d+ FAIL)'),
       ('w_room', 'w_room_save.log', r'W-ROOM-SAVE: (\d+ PASS / \d+ FAIL)'), ('w_ledger', 'w_ledger_clear.log', r'W-LEDGER-CLEAR: (\d+ PASS / \d+ FAIL)'),
       ('w_scale', 'w_scale_drawn_key.log', r'W-SCALE-DRAWN-KEY: (\d+ PASS / \d+ FAIL)')]
for k, f, rx in WIT: put(k, m1(rx, rd(f)), f)
ab = rd('w_dxf_add_bay.log'); put('w_bay', f'{len(re.findall(r"^§PASS ", ab, re.M))} PASS / {len(re.findall(r"^§FAIL ", ab, re.M))} FAIL' if ab else None, 'w_dxf_add_bay.log §PASS / §FAIL lines')
score = [{'res': m.group(1), 'cls': m.group(2), 'level': m.group(3), 'match': int(m.group(4)), 'miss': int(m.group(5)), 'refused': int(m.group(6))}
         for m in re.finditer(r'§FAMILY-SCORE (\S+) (\S+) (\S+) designs=\d+ holds=\d+ pairs MATCH=(\d+) MISMATCH=(\d+) REFUSED=(\d+)', rd('w_family_yellow_node.log'))]
put('census', score or None, 'w_family_yellow_node.log §FAMILY-SCORE (Y7)')
try:
    conv = json.load(open(os.path.join(OO, 'modeller', 'family_conventions.json'))); rows = conv.get('rows', conv) if isinstance(conv, dict) else conv
    put('conventions', [{'cls': r.get('ifc_class') or r.get('class'), 'std': (r.get('source') or {}).get('standard'), 'clause': (r.get('source') or {}).get('clause'), 'sphere': r.get('sphere') or r.get('maxgap') or r.get('value')} for r in rows], 'family_conventions.json')
except Exception as e: put('conventions', None, 'family_conventions.json: ' + str(e))
CL = rd('commons.log'); put('commons', re.findall(r'§COMMONS file="(.*?)"', CL) or None, 'commons.log'); put('commons_ok', '§COMMONS_VERDICT PASS' in CL, 'commons.log verdict')
put('arrow', m1(r'(§FILM_ARROW tail=.*)', rd('morph.log')), 'morph.log §FILM_ARROW')
put('date', '2026-12-14', 'the build date')
json.dump(F, open(os.path.join(W, 'figures.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§FACTS n={len(F)} missing={[k for k, v in F.items() if v is None]}')
