#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART IV: every number the film shows or says, parsed from the RECORDING runs' own § lines (takes C, D, H) and the
# witnesses re-run on this machine before recording (prewit.sh / prewit_v.sh logs). Nothing is typed here; a missing line prints §FACT_MISSING and the value stays
# None (the card says n/a, the beat that needs it is cut by cues.py).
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
def jm(rx, s):
    v = m1(rx, s); return json.loads(v) if v else None
TC, TD, TH = rd('take_C.log'), rd('take_D.log'), rd('take_H.log')
ver = {}
for tag, L in (('C', TC), ('D', TD), ('H', TH)):
    for m in re.finditer(r'§TAKE_' + tag + r'_VERDICT (\w+)=(PASS|FAIL)', L): ver[tag + '.' + m.group(1)] = m.group(2) == 'PASS'
put('verdicts', ver or None, 'take_C/D/H §TAKE_*_VERDICT')
for tag, L in (('C', TC), ('D', TD), ('H', TH)): put('v_' + tag, m1(r'§TAKE_' + tag + r'_RESULT (\d+ PASS / \d+ FAIL)', L), 'take_' + tag + ' RESULT')
put('el_C', m1(r'§TAKE_C_SETUP bldg=Clinic elements=(\d+)', TC, cast=int), 'take_C SETUP'); put('el_D', m1(r'§TAKE_D_SETUP bldg=Duplex elements=(\d+)', TD, cast=int), 'take_D SETUP')
put('el_H', m1(r'§TAKE_H_SETUP bldg=Hospital elements=(\d+)', TH, cast=int), 'take_H SETUP')
pk = jm(r'§TAKE_C_PICK (\{.*\})', TC)
put('rail', {k: pk.get(k) for k in ('fid', 'w', 'W', 'n', 'P', 'span')} if pk else None, 'take_C §TAKE_C_PICK')
g = re.search(r'§TAKE_C_GROW .* run (\d+) → (\d+) at ([\d.]+) w ([\d.]+) → ([\d.]+)', TC)
put('grow', {'n0': int(g.group(1)), 'n1': int(g.group(2)), 'P': float(g.group(3)), 'w0': float(g.group(4)), 'w1': float(g.group(5))} if g else None, 'take_C §TAKE_C_GROW')
put('grow_ms', m1(r'§TAKE_COST C step=grow ms=(\d+)', TC, cast=int), 'take_C cost grow')
cr = re.search(r'§TAKE_C_COPYRAIL .*? copy run=(\{.*?\}) source (\w+)', TC)
put('copy', {'n': json.loads(cr.group(1))['n'], 'w': json.loads(cr.group(1))['w'], 'src': cr.group(2)} if cr else None, 'take_C §TAKE_C_COPYRAIL')
put('copy_ms', m1(r'§TAKE_COST C step=copyw ms=(\d+)', TC, cast=int), 'take_C cost copyw')
rf = re.search(r'§TAKE_D_REFUSE §PARAM-REFUSE reason=(\S+) fid=\d+ path=w value=([\d.]+) why=(.*?) \(nothing committed\)', TD)
put('refuse', {'reason': rf.group(1), 'value': rf.group(2), 'why': rf.group(3)} if rf else None, 'take_D §TAKE_D_REFUSE')
sc = re.search(r'§TAKE_D_SECTION_CLICK selected=(\d+) first\(above\)=(\{.*?\}) firstKept=(\{.*?\})', TD)
put('section', {'sel': int(sc.group(1)), 'above': json.loads(sc.group(2)), 'kept': json.loads(sc.group(3)), 'cut': m1(r'§TAKE_D_SECTION §SECTION plan at z=([\d.]+)', TD, cast=float)} if sc else None, 'take_D §TAKE_D_SECTION_CLICK')
ro = re.search(r'§TAKE_D_ROOM .*? area=([\d.]+) want \(a−t\)\(b−t\)=([\d.]+) a×b=([\d.]+)×([\d.]+)', TD)
put('room', {'area': float(ro.group(1)), 'want': float(ro.group(2)), 'a': float(ro.group(3)), 'b': float(ro.group(4))} if ro else None, 'take_D §TAKE_D_ROOM')
put('room_ms', m1(r'§TAKE_COST D step=room ms=(\d+)', TD, cast=int), 'take_D cost room')
wc = re.search(r'§TAKE_D_WALLCOPY §CLIPBOARD paste n=(\d+) riders=(\d+) cuts=(\d+) .*? shift=([-\d.,]+) ', TD)
put('wallcopy', {'n': int(wc.group(1)), 'riders': int(wc.group(2)), 'cuts': int(wc.group(3)), 'shift': wc.group(4)} if wc else None, 'take_D §TAKE_D_WALLCOPY')
sd = re.search(r'§TAKE_D_SCHEDULE §SCHEDULE rows=(\d+) doors=(\d+) windows=(\d+) walls=(\d+) field R1=(\{.*?\}\}) cell R2=(\{.*?\}\})', TD)
put('schedule', {'rows': int(sd.group(1)), 'R1': json.loads(sd.group(5)), 'R2': json.loads(sd.group(6))} if sd else None, 'take_D §TAKE_D_SCHEDULE')
put('sched_ms', m1(r'§TAKE_COST D step=schedule ms=(\d+)', TD, cast=int), 'take_D cost schedule')
ls = re.search(r'§TAKE_D_LEVELSET §LEVEL commit key=\d+ path=z value=([\d.]+) row=\d+ bound=(\d+) .*? ms=(\d+)', TD)
put('level', {'z0': m1(r'§TAKE_D_LEVEL new §LEVEL new key=\d+ name="L-W" z=([\d.]+)', TD, cast=float), 'z1': float(ls.group(1)), 'bound': int(ls.group(2)), 'ms': int(ls.group(3))} if ls else None, 'take_D §TAKE_D_LEVELSET')
hw = re.search(r'§TAKE_H_WALL .*? zmin=([\d.]+) app z=([\d.]+) IFC z=([\d.]+)', TH)
put('hosp', {'zmin': float(hw.group(1)), 'z': float(hw.group(2)), 'ifc': float(hw.group(3))} if hw else None, 'take_H §TAKE_H_WALL')
put('hosp_ms', m1(r'§TAKE_H_WALL §WALL commit rows=\d+ ms=(\d+)', TH, cast=int), 'take_H §WALL commit ms')
put('join_L', jm(r'JOIN_L an L .*?  (\{.*\})', TD), 'take_D JOIN_L'); put('join_T', jm(r'JOIN_T a wall .*?  (\{.*\})', TD), 'take_D JOIN_T')
put('save_line', m1(r'§TAKE_D_JOIN_T .*? save ok=(\w+ reason=\S+ red=\[.*?\]\]?)', TD), 'take_D JOIN_T save')
put('corner_ms', m1(r'§TAKE_COST D step=corner ms=(\d+)', TD, cast=int), 'take_D cost corner')
put('offset_line', m1(r'§TAKE_D_OFFSET (§OFFSET commit [^\n]*?) rows=', TD), 'take_D §TAKE_D_OFFSET')
put('scale_key', m1(r'§TAKE_D_SCALE_KEY stat="(.*?)"', TD), 'take_D §TAKE_D_SCALE_KEY')
ex = re.search(r'§TAKE_D_IFC IfcSpace "Room (\d+)"=(\d) NetFloorArea=(\[.*?\]) \| IfcOpenShell storey L-W=(\{.*?\}) contains (\d+)/(\d+)', TD)
put('export', {'room': ex.group(1), 'spaces': int(ex.group(2)), 'nfa': json.loads(ex.group(3)), 'storey': json.loads(ex.group(4)), 'contained': int(ex.group(5)), 'of': int(ex.group(6))} if ex else None, 'take_D §TAKE_D_IFC')
put('export_bytes', m1(r'§TAKE_D_EXPORT file=\S+ bytes=(\d+)', TD, cast=int), 'take_D §TAKE_D_EXPORT')
for tag, L in (('C', TC), ('D', TD), ('H', TH)):
    put('outside_' + tag, m1(r'§TAKE_' + tag + r'_OUTSIDE requests=(\d+)', L, cast=int), 'take_' + tag + ' OUTSIDE'); put('errors_' + tag, m1(r'§TAKE_' + tag + r'_ERRORS page=(\d+)', L, cast=int), 'take_' + tag + ' ERRORS')
mach = m1(r'§TAKE_MACHINE (\{.*?\}) chrome=', TD); mj = json.loads(mach) if mach else {}
put('cpu', mj.get('cpu'), 'take_D §TAKE_MACHINE'); put('gpu', mj.get('gpu'), 'take_D §TAKE_MACHINE'); put('chrome', m1(r'§TAKE_MACHINE .*? chrome=Chrome/(\S+)', TD), 'take_D §TAKE_MACHINE')
WIT = [('w_chain', 'w_designer_chain_p4_clinic.log', r'W-DESIGNER-CHAIN \(Part IV, Clinic\): (\d+ PASS / \d+ FAIL)'), ('w_count_node', 'w_family_count_node.log', r'§FC RESULT (\d+ PASS / \d+ FAIL)'),
       ('w_count_page', 'w_family_count_page.log', r'W-FAMILY-COUNT-PAGE: (\d+ PASS / \d+ FAIL)'), ('w_section', 'w_section_cut.log', r'W-SECTION-CUT: (\d+ PASS / \d+ FAIL)'),
       ('w_room', 'w_room_area.log', r'W-ROOM-AREA: (\d+ PASS / \d+ FAIL)'), ('w_wallcopy', 'w_wall_copy.log', r'W-WALL-COPY: (\d+ PASS / \d+ FAIL)'),
       ('w_sched', 'w_schedule_edit.log', r'W-SCHEDULE-EDIT: (\d+ PASS / \d+ FAIL)'), ('w_levels', 'w_levels_duplex.log', r'W-LEVELS: (\d+ PASS / \d+ FAIL)'),
       ('w_levels_h', 'w_levels_hospital.log', r'W-LEVELS: (\d+ PASS / \d+ FAIL)'), ('w_joins', 'w_wall_joins.log', r'W-WALL-JOINS: (\d+ PASS / \d+ FAIL)'),
       ('w_edit', 'w_edit_tools.log', r'W-EDIT-TOOLS: (\d+ PASS / \d+ FAIL)')]
for k, f, rx in WIT: put(k, m1(rx, rd(f)), f)
put('w_chain_red', m1(r'❌ (A4 \w+)', rd('w_designer_chain_p4_clinic.log')), 'w_designer_chain_p4_clinic.log (the red step)')
CL = rd('commons.log'); put('commons', re.findall(r'§COMMONS file="(.*?)"', CL) or None, 'commons.log'); put('commons_ok', '§COMMONS_VERDICT PASS' in CL, 'commons.log verdict')
put('date', '2026-12-14', 'the build date')
json.dump(F, open(os.path.join(W, 'figures.json'), 'w'), indent=1, ensure_ascii=False)
miss = [k for k, v in F.items() if v is None]
print(f'§FACTS n={len(F)} missing={miss}')
