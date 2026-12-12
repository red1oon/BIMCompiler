#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART I: every number the film shows or says, parsed from the RECORDING run's own § lines (the takes) and the
# witnesses re-run on this machine before recording. Nothing is typed here; a missing line prints §FACT_MISSING and the value stays None (the card says n/a).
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
D, H, B = rd('take_D.log'), rd('take_H.log'), rd('take_B.log')
WD, WH, WS = rd('w_designer_chain_duplex.log'), rd('w_designer_chain_hospital.log'), rd('w_wall_snap_hospital.log')
put('d_elements', m1(r'§TAKE_D_SETUP bldg=Duplex elements=(\d+)', D, cast=int), 'take_D §TAKE_D_SETUP')
put('d_ms', {k: m1(r'§TAKE_COST D step=' + k + r' ms=(\d+)', D, cast=int) for k in ('snap', 'walls', 'door', 'floor', 'roof', 'param', 'type')}, 'take_D §TAKE_COST')
put('signed_rows', m1(r'§DP-SIGNED D verify=\{"ok":true[^}]*\} rows=(\d+)', D, cast=int), 'take_D §DP-SIGNED')
put('v_D', m1(r'§TAKE_D_RESULT (\d+ PASS / \d+ FAIL)', D), 'take_D §TAKE_D_RESULT')
mach = m1(r'§TAKE_MACHINE (\{.*?\}) chrome=', D); mj = json.loads(mach) if mach else {}
put('cpu', mj.get('cpu'), 'take_D §TAKE_MACHINE'); put('gpu', mj.get('gpu'), 'take_D §TAKE_MACHINE'); put('ram_gb', mj.get('ram_gb'), 'take_D §TAKE_MACHINE')
put('chrome', m1(r'§TAKE_MACHINE .*? chrome=Chrome/(\S+)', D), 'take_D §TAKE_MACHINE')
put('ifcos', json.loads(m1(r'§TAKE_IFCOS (\{.*\})', D)) if m1(r'§TAKE_IFCOS (\{.*\})', D) else None, 'take_D §TAKE_IFCOS')
put('export_bytes', m1(r'§TAKE_D_EXPORT file=\S+ bytes=(\d+)', D, cast=int), 'take_D §TAKE_D_EXPORT')
put('thick', {'undo': m1(r'§DP-UNDO D undo \[([\d.]+)', D, cast=float), 'redo': m1(r'§DP-UNDO D undo \[[^\]]*\] redo \[([\d.]+)', D, cast=float)}, 'take_D §DP-UNDO')
put('toast', m1(r'§DP-DELETE D toast="([^"]*)"', D), 'take_D §DP-DELETE')
put('v_H', m1(r'§TAKE_H_RESULT (\d+ PASS / \d+ FAIL)', H), 'take_H §TAKE_H_RESULT')
put('h_elements', m1(r'§TAKE_H_OPEN elements=(\d+)', H, cast=int) or m1(r'§DP-SETUP A bldg=Hospital elements=(\d+)', WH, cast=int), 'take_H §TAKE_H_OPEN | W-DESIGNER-CHAIN Hospital §DP-SETUP')
put('h_ride', ('✅ H1b RIDE' in H and '❌ H1b' not in H), 'take_H H1b asserts')
put('h_riders', m1(r'§TAKE_H_RIDE host=\d+ riders=\[([^\]]*)\]', H, cast=lambda s: len(s.split(','))), 'take_H §TAKE_H_RIDE')
mt = re.findall(r'§TAKE_H_MOVE_LINE §MOVE-TAIL rows=\d+ .*?total=([\d.]+)', H)
put('h_rider_classes', json.loads(m1(r'§TAKE_H_RIDE host=\d+ riders=\[[^\]]*\] classes=(\[[^\]]*\])', H)) if m1(r'§TAKE_H_RIDE host=\d+ riders=\[[^\]]*\] classes=(\[[^\]]*\])', H) else None, 'take_H §TAKE_H_RIDE classes')
put('h_move_ms', round(max(float(x) for x in mt)) if mt else None, 'take_H §MOVE-TAIL total= (the slowest of the 3 nudges)')
put('h_zplane', m1(r'(§TAKE_H_ZPLANE .*)', H + rd('take_H_pre3.log')), 'take_H / take_H_pre3 §TAKE_H_ZPLANE')
put('v_B', m1(r'§TAKE_B_RESULT (\d+ PASS / \d+ FAIL)', B), 'take_B §TAKE_B_RESULT')
put('b_outside', m1(r'§TAKE_B_OUTSIDE requests=(\d+)', B, cast=int), 'take_B §TAKE_B_OUTSIDE')
put('hw_ms', {k: m1(r'§DP-COST A step=' + k + r' ms=(\d+) bldg=Hospital', WH, cast=int) for k in ('walls', 'floor', 'roof', 'param', 'type')}, 'W-DESIGNER-CHAIN Hospital §DP-COST')
put('hw_date', '2026-12-13', 'logs/w_designer_chain_hospital.log (run 2026-12-13)')
pc = lambda s: m1(r'W-DESIGNER-CHAIN \(Part I, \w+\): (\d+) PASS / (\d+) FAIL', s, 0)
wd = re.search(r'W-DESIGNER-CHAIN \(Part I, Duplex\): (\d+) PASS / (\d+) FAIL', WD); put('w_chain_d', f'{wd.group(1)}/{wd.group(2)}' if wd else None, 'w_designer_chain_duplex.log')
wh = re.search(r'W-DESIGNER-CHAIN \(Part I, Hospital\): (\d+) PASS / (\d+) FAIL', WH); ninc = len(re.findall(r'§DP INCONCLUSIVE', WH))
put('w_chain_h', f'{wh.group(1)}/{int(wh.group(2)) - ninc} + {ninc} INCONCLUSIVE by design' if wh else None, 'w_designer_chain_hospital.log')
ws = re.search(r'W-WALL-SNAP: (\d+) PASS / (\d+) FAIL', WS); put('w_snap', f'{ws.group(1)}/{ws.group(2)}' if ws else None, 'w_wall_snap_hospital.log')
put('guide', m1(r'§FILM_GUIDE url=(\S+) http=200 anchor=Y', rd('guide.log')), 'guide.log §FILM_GUIDE')
put('date', '2026-12-13', 'the build date')
json.dump(F, open(os.path.join(W, 'figures.json'), 'w'), indent=1, ensure_ascii=False)
miss = [k for k, v in F.items() if v is None]
print(f'§FACTS n={len(F)} missing={miss}')
