#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART III: every number the film shows or says, parsed from the RECORDING run's own § lines (take R) and the witnesses
# re-run on this machine before recording (W-DESIGNER-CHAIN PART=3, W-FAMILY-FLEX node, W-FAMILY-TYPE, census.js). Nothing is typed here; a missing line prints
# §FACT_MISSING and the value stays None (the card says n/a, the beat that needs it is cut by cues.py).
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
R, WC, WF, WT, CE = rd('take_R.log'), rd('w_designer_chain_p3_duplex.log'), rd('w_family_flex_node.log'), rd('w_family_type.log'), rd('census.log')
put('verdicts', {m.group(1): m.group(2) == 'PASS' for m in re.finditer(r'§TAKE_R_VERDICT (\w+)=(PASS|FAIL)', R)} or None, 'take_R §TAKE_R_VERDICT')
put('v_R', m1(r'§TAKE_R_RESULT (\d+ PASS / \d+ FAIL)', R), 'take_R §TAKE_R_RESULT')
put('elements', m1(r'§TAKE_R_SETUP bldg=Duplex elements=(\d+)', R, cast=int), 'take_R §TAKE_R_SETUP')
put('add_entries', m1(r'§PALETTE-ADD model=\S+ entries=(\d+)', R, cast=int), 'take_R §PALETTE-ADD')
put('add_byclass', jm(r'§TAKE_R_ADD .*? byClass=(\{[^}]*\}) W=', R), 'take_R §TAKE_R_ADD byClass')
put('W', jm(r'§TAKE_R_ADD .*? W=(\{.*\})', R), 'take_R §TAKE_R_ADD W')
pk = jm(r'§FAM-PICK .*? D=(\{.*?\}) S=', R); ps = jm(r'§FAM-PICK .*? S=(\{.*?\}) W=', R); pw = jm(r'§FAM-PICK .*? W=(\{.*\})', R)
put('D', pk, 'take_R §FAM-PICK D'); put('S', ps, 'take_R §FAM-PICK S'); put('Wn', pw, 'take_R §FAM-PICK W')
fx = re.search(r'§FAM-FLEX .*? before=(\{.*?\}) after=(\{.*?\}) edgeRay (\w+)→(\w+)', R)
put('flex', {'before': json.loads(fx.group(1)), 'after': json.loads(fx.group(2)), 'ray': [fx.group(3), fx.group(4)]} if fx else None, 'take_R §FAM-FLEX')
put('flex_ms', m1(r'§TAKE_COST R step=flex ms=(\d+)', R, cast=int), 'take_R §TAKE_COST flex')
put('undo', jm(r'§TAKE_MARK R undo_done t=[\d.]+ (\{.*\})', R), 'take_R mark undo_done'); put('redo', jm(r'§TAKE_MARK R redo_done t=[\d.]+ (\{.*\})', R), 'take_R mark redo_done')
put('undo_hash', m1(r'§FAM-UNDO hash before=(\S+) after=\S+ undo=(\S+)', R, g=0), 'take_R §FAM-UNDO')
rf = re.search(r'§FAM-REFUSE §PARAM-REFUSE reason=(\S+) fid=\d+ path=(\w) value=([\d.]+) why=(.*?) \(nothing committed\)', R)
put('refuse', {'reason': rf.group(1), 'value': rf.group(3), 'why': rf.group(4)} if rf else None, 'take_R §FAM-REFUSE')
sb = re.search(r'§FAM-SIBLING "(.*?)" flexed to w=([\d.]+): (\{.*?\}) vs "(.*?)" (\{.*?\}) source=(\{.*\})', R)
put('sibling', {'d': sb.group(1), 'sw': float(sb.group(2)), 'flexed': json.loads(sb.group(3)), 's': sb.group(4), 'sib': json.loads(sb.group(5)), 'source': json.loads(sb.group(6))} if sb else None, 'take_R §FAM-SIBLING')
ty = re.search(r'§FAM-TYPE .* d1=([\d.,]+) d2=([\d.,]+)', R)
put('type', {'d1': [float(x) for x in ty.group(1).split(',')], 'd2': [float(x) for x in ty.group(2).split(',')]} if ty else None, 'take_R §FAM-TYPE d1 / d2')
put('type_name', m1(r'§FAMILY-TYPE duplicate type=#\d+ name="(.*?)"', R) or m1(r'R TYPE new=(.*?) \(GEOM_TYPE', R), 'take_R §FAMILY-TYPE duplicate / TYPE assert')
put('type_ms', m1(r'§TAKE_COST R step=type ms=(\d+)', R, cast=int), 'take_R §TAKE_COST type')
put('set', jm(r'§FAM-SET start=(\{.*?\}) end=', R), 'take_R §FAM-SET start'); put('set_held_s', m1(r'§FAM-SET .*? held_s=([\d.]+)', R, cast=float), 'take_R §FAM-SET held_s')
put('click_stat', jm(r'§TAKE_MARK R click_done t=[\d.]+ (\{.*\})', R), 'take_R mark click_done')
wi = re.search(r'§FAM-WINDOW "(.*?)" .*? before=(\{.*?\}) after=(\{.*?\}) rays', R)
put('window', {'name': wi.group(1), 'before': json.loads(wi.group(2)), 'after': json.loads(wi.group(3))} if wi else None, 'take_R §FAM-WINDOW')
ot = re.search(r'§FAM-OTHER (\S+) #(\d+) .*? before=(\{.*?\}) after=(\{.*?\}) undo=', R)
put('other', {'cls': ot.group(1), 'fid': int(ot.group(2)), 'w0': json.loads(ot.group(3))['w'], 'w1': json.loads(ot.group(4))['w']} if ot else None, 'take_R §FAM-OTHER')
put('other_ms', m1(r'§TAKE_COST R step=other ms=(\d+)', R, cast=int), 'take_R §TAKE_COST other')
ex = re.search(r'§FAM-EXPORT file=(\S+) doorTypes=(\[.*?\]) d1=(\{.*?\}|null) d2=(\{.*?\}|null) window=(\{.*?\}|null)', R)
put('export', {'file': os.path.basename(ex.group(1)), 'types': json.loads(ex.group(2)), 'd1': json.loads(ex.group(3)), 'd2': json.loads(ex.group(4)), 'win': json.loads(ex.group(5))} if ex else None, 'take_R §FAM-EXPORT')
put('export_bytes', m1(r'§TAKE_R_EXPORT file=\S+ bytes=(\d+)', R, cast=int), 'take_R §TAKE_R_EXPORT')
put('signed_rows', m1(r'§DP-SIGNED R verify=\{"ok":true[^}]*\} rows=(\d+)', R, cast=int), 'take_R §DP-SIGNED')
put('outside', m1(r'§TAKE_R_OUTSIDE requests=(\d+)', R, cast=int), 'take_R §TAKE_R_OUTSIDE'); put('page_errors', m1(r'§TAKE_R_ERRORS page=(\d+)', R, cast=int), 'take_R §TAKE_R_ERRORS')
mach = m1(r'§TAKE_MACHINE (\{.*?\}) chrome=', R); mj = json.loads(mach) if mach else {}
put('cpu', mj.get('cpu'), 'take_R §TAKE_MACHINE'); put('gpu', mj.get('gpu'), 'take_R §TAKE_MACHINE'); put('chrome', m1(r'§TAKE_MACHINE .*? chrome=Chrome/(\S+)', R), 'take_R §TAKE_MACHINE')
put('w_chain', m1(r'W-DESIGNER-CHAIN \(Part III, Duplex\): (\d+ PASS / \d+ FAIL)', WC), 'w_designer_chain_p3_duplex.log')
put('w_chain_set', '§FAM-SET' in WC and bool(re.search(r'✅ A3 SET ', WC)), 'w_designer_chain_p3_duplex.log §FAM-SET + A3 SET ✅')
put('w_flex', m1(r'§FF RESULT (\d+ PASS / \d+ FAIL / \d+ INCONCLUSIVE)', WF), 'w_family_flex_node.log §FF RESULT')
put('w_type', m1(r'W-FAMILY-TYPE[^:\n]*: (\d+ PASS / \d+ FAIL)', WT), 'w_family_type.log summary')
put('census', jm(r'§FILM_CENSUS (\{.*\})', CE), 'census.log §FILM_CENSUS')
put('commons', m1(r'§COMMONS file="(.*?)"', rd('commons.log')), 'commons.log'); put('commons_ok', '§COMMONS_VERDICT PASS' in rd('commons.log'), 'commons.log verdict')
put('date', '2026-12-13', 'the build date')
json.dump(F, open(os.path.join(W, 'figures.json'), 'w'), indent=1, ensure_ascii=False)
miss = [k for k, v in F.items() if v is None]
print(f'§FACTS n={len(F)} missing={miss}')
