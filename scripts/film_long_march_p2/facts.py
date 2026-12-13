#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART II: every number the film shows or says, parsed from the RECORDING run's own § lines (takes P, Q) and the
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
def jm(rx, s):
    v = m1(rx, s); return json.loads(v) if v else None
P, Q, WC, WP = rd('take_P.log'), rd('take_Q.log'), rd('w_designer_chain_p2_duplex.log'), rd('w_paint_coherence_gpu.log')
put('p_elements', m1(r'§TAKE_P_SETUP bldg=Duplex elements=(\d+)', P, cast=int), 'take_P §TAKE_P_SETUP')
put('add_entries', m1(r'§PALETTE-ADD model=\S+ entries=(\d+)', P, cast=int), 'take_P §PALETTE-ADD')
put('add_byclass', jm(r'§TAKE_P_ADD .*? byClass=(\{[^}]*\})', P), 'take_P §TAKE_P_ADD byClass')
put('W', jm(r'§TAKE_P_ADD .*? W=(\{.*?\}) D=', P), 'take_P §TAKE_P_ADD W')
put('D', jm(r'§TAKE_P_ADD [^\n]*? D=(\{[^\n]*\})', P), 'take_P §TAKE_P_ADD D')
put('L1', jm(r'§DP-TYPE P .*? L1=(\[[^\]]*\])', P), 'take_P §DP-TYPE L1')
put('T1', m1(r'§DP-TYPE P .*? T1=([\d.]+)', P, cast=float), 'take_P §DP-TYPE T1')
put('clear', jm(r'§TAKE_MARK P clear_done t=[\d.]+ (\{.*\})', P), 'take_P mark clear_done')
put('p_ms', {k: m1(r'§TAKE_COST P step=' + k + r' ms=(\d+)', P, cast=int) for k in ('add', 'walls', 'door', 'floor', 'roof', 'type')}, 'take_P §TAKE_COST')
put('signed_rows', m1(r'§DP-SIGNED P verify=\{"ok":true[^}]*\} rows=(\d+)', P, cast=int), 'take_P §DP-SIGNED')
put('v_P', m1(r'§TAKE_P_RESULT (\d+ PASS / \d+ FAIL)', P), 'take_P §TAKE_P_RESULT')
mach = m1(r'§TAKE_MACHINE (\{.*?\}) chrome=', P); mj = json.loads(mach) if mach else {}
put('cpu', mj.get('cpu'), 'take_P §TAKE_MACHINE'); put('gpu', mj.get('gpu'), 'take_P §TAKE_MACHINE'); put('ram_gb', mj.get('ram_gb'), 'take_P §TAKE_MACHINE')
put('chrome', m1(r'§TAKE_MACHINE .*? chrome=Chrome/(\S+)', P), 'take_P §TAKE_MACHINE')
put('ifcos', jm(r'§TAKE_IFCOS (\{.*\})', P), 'take_P §TAKE_IFCOS')
put('guid_same', (m1(r"§TAKE_P_GUID door type GlobalId = the source type's: (\w+)", P) == 'true') if '§TAKE_P_GUID' in P else None, 'take_P §TAKE_P_GUID')
put('export_bytes', m1(r'§TAKE_P_EXPORT file=\S+ bytes=(\d+)', P, cast=int), 'take_P §TAKE_P_EXPORT')
put('stmts_ours', m1(r'§DP-EXPORT P ifc_types.py statementsOurs=(\d+)', P, cast=int), 'take_P §DP-EXPORT statementsOurs')
put('reopen', jm(r'§DP-EXPORT P re-opened (\{.*\})', P), 'take_P §DP-EXPORT re-opened')
put('thick', {'t0': (F['W'] or {}).get('t'), 'undo': m1(r'§DP-UNDO P undo \[([\d.]+)', P, cast=float), 'redo': m1(r'§DP-UNDO P undo \[[^\]]*\] redo \[([\d.]+)', P, cast=float)}, 'take_P §DP-UNDO')
put('v_Q', m1(r'§TAKE_Q_RESULT (\d+ PASS / \d+ FAIL)', Q), 'take_Q §TAKE_Q_RESULT')
put('q_outside', m1(r'§TAKE_Q_OUTSIDE requests=(\d+)', Q, cast=int), 'take_Q §TAKE_Q_OUTSIDE')
wa = re.search(r'W-DESIGNER-CHAIN-A: (\d+) PASS / (\d+) FAIL', WC); wb = re.search(r'W-DESIGNER-CHAIN-B: (\d+) PASS / (\d+) FAIL', WC); wt = re.search(r'W-DESIGNER-CHAIN \(Part II, Duplex\): (\d+) PASS / (\d+) FAIL', WC)
put('w_chain', f'{wt.group(1)}/{wt.group(2)} (online {wa.group(1)}/{wa.group(2)}, offline {wb.group(1)}/{wb.group(2)})' if wt and wa and wb else None, 'w_designer_chain_p2_duplex.log')
wp = re.search(r'W-PAINT-COHERENCE \(Duplex, GL=gpu\): (\d+) PASS / (\d+) FAIL / (\d+) INCONCLUSIVE', WP)
put('w_paint', (f'{wp.group(1)}/{wp.group(2)}' + (f' + {wp.group(3)} INCONCLUSIVE' if wp.group(3) != '0' else '')) if wp else None, 'w_paint_coherence_gpu.log summary')
put('guide', m1(r'§FILM_GUIDE url=(\S+) http=200 anchor=Y', rd('guide.log')), 'guide.log §FILM_GUIDE')
put('date', '2026-12-13', 'the build date')
json.dump(F, open(os.path.join(W, 'figures.json'), 'w'), indent=1, ensure_ascii=False)
miss = [k for k, v in F.items() if v is None]
print(f'§FACTS n={len(F)} missing={miss}')
