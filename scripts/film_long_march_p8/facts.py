#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption" v1 (prompts/FILM_REVIT_LONG_MARCH.md PART VIII STORYBOARD v1, PLAYBOOK D 2: numbers come from ONE place).
# Reads the five takes' own records (work dir take*/take_*.json, takeC/term.json — every value a § line or a page reading the take logged) and writes figures.json:
# figures (the numbers the voice and cards may use) + verdicts (one per claim; a beat whose claim is not True is CUT by cues.py, never narrated). Types no measured number.
# usage: python3 facts.py <work dir>    Read the §FACT / §VERDICT lines; the exit code is not evidence.
import sys, os, json, re
W = sys.argv[1]
def J(p):
    p = os.path.join(W, p)
    return json.load(open(p)) if os.path.exists(p) else None
def mark(T, name):
    return next((m for m in (T or {}).get('marks', []) if m['name'] == name), None)
F, V = {}, {}
A, B, C, D, E = J('takeA/take_A.json'), J('takeB/take_B.json'), J('takeC/term.json'), J('takeD/take_D.json'), J('takeE/take_E.json')
D2, D3, D4 = J('takeD/take_D2.json'), J('takeD/take_D3.json'), J('takeD/take_D4.json')
# A: the dialog's own size line, the conversion, the status line's element count (the figure ON SCREEN, handoff finding: never voice the DB count beside a different on-screen one)
if A:
    dl = (mark(A, 'dialog') or {}).get('state', {}).get('text', '') or ''
    m = re.search(r'This Revit file is (\d+) MB', dl); F['file_mb'] = int(m.group(1)) if m else None
    F['dialog_allow'] = None
    conv = (mark(A, 'converted') or {}).get('state', {}).get('line') or ''
    m = re.search(r'secs=([\d.]+)', conv); F['convert_s'] = float(m.group(1)) if m else None
    m = re.search(r'entities=(\d+)', conv); F['entities'] = int(m.group(1)) if m else None
    st = (mark(A, 'model_loaded') or {}).get('state', {}).get('status') or ''
    m = re.search(r'([\d,]+) elements', st); F['status_elements'] = int(m.group(1).replace(',', '')) if m else None
    F['db_elements'] = (A.get('res') or {}).get('elements')
    hf = (mark(A, 'helper_found') or {}).get('state', {}).get('line') or ''
    term = A.get('term', [])
    V['INSTALL'] = bool(len(term) == 4 and term[0].get('code') == 0 and any(l['text'].endswith(': OK') for l in term[1]['lines']) and any('§VAULT_LISTEN' in l['text'] for l in term[3]['lines']) and 'helper_found' in hf)
    V['OPEN'] = bool(F['convert_s'] and F['status_elements'] and not (A.get('res') or {}).get('error'))
    V['OVER_LIMIT'] = bool(F['file_mb'] and 'tier=above_browser_limit' in ' '.join(A.get('slog', [])))
    F['framed'] = (A.get('res') or {}).get('frame')
# B: the Mark read from the Revit file, the one-row edit, the save back, the download = the instrument's output
if B:
    r = B.get('res') or {}
    F['mark0'] = (r.get('panel0') or {}).get('value'); F['mark1'] = ((r.get('edit') or {}).get('panel') or {}).get('value'); F['box_diff'] = r.get('box_diff')
    rows = (r.get('edit') or {}).get('rows') or []
    V['MARK0'] = F['mark0'] == '93' and (r.get('panel0') or {}).get('src') == 'Revit'
    V['EDIT'] = len(rows) == 1 and rows[0].get('value') == 'W-01' and F['mark1'] == 'W-01' and F['box_diff'] == 0
    hb = (r.get('handback') or {}).get('line') or ''
    V['HANDBACK'] = 'applied=1' in hb and r.get('download_eq_output') is True
# C: Jebel's cloud model refused, nothing written, the source unchanged
if C:
    txt = ' | '.join(l['text'] for l in C.get('lines', []))
    V['CLOUD'] = 'refused: cloud-model' in txt and 'file back: none' in txt and 'your model: unchanged' in txt and C.get('code') == 0
    F['cloud_lines'] = len(C.get('lines', []))
# D: reopen + tour
if D:
    r = D.get('res') or {}
    F['reopen_elements'] = r.get('elements'); F['rvt_info'] = r.get('rvt_info'); F['shown_mark'] = r.get('shown')
    V['REOPEN'] = r.get('shown') == 'W-01' and 'Mark="W-01"' in (r.get('rvt_info') or '')
    m = re.search(r'edges=(\d+)', r.get('front') or ''); F['elev_edges'] = int(m.group(1)) if m else 0
    V['PLAN'] = bool(r.get('gf')) and F['elev_edges'] > 0
    V['TM'] = bool(r.get('tm'))
    V['MEASURE'] = bool(r.get('measure'))
    V['CLASH'] = bool(r.get('clash_view') or r.get('clash_reveal'))
    F['share_dist_m'] = r.get('share_dist_m'); V['SHARE'] = r.get('share_dist_m') is not None and r['share_dist_m'] < 0.5
    V['CHARTS'] = bool(r.get('charts')) and (r.get('mask') or 0) > 0
    V['ERP'] = bool(r.get('push')) and bool(r.get('erp_href')) and bool(D4)
    F['erp_mask'] = r.get('erp_mask'); m = re.search(r'phases=\+(\d+) tasks=\+(\d+) lines=\+(\d+)', r.get('push') or '')
    F['push_phases'], F['push_tasks'], F['push_lines'] = (int(m.group(1)), int(m.group(2)), int(m.group(3))) if m else (None, None, None)
    m = re.search(r'L=([\d.]+) W=([\d.]+) H=([\d.]+)', r.get('measure') or ''); F['measure_lwh'] = [float(x) for x in m.groups()] if m else None
    V['PUSH_COUNTS'] = bool(F['push_phases'] and F['push_tasks']); V['MEASURE_LWH'] = bool(F['measure_lwh'])
    V['SHARE_CLASH'] = '§SHARE_CLASH' in (r.get('share_preview') or '') and '#clash=' in (r.get('share_url') or '')
    V['NO_ERROR_D'] = not r.get('error'); F['d_error'] = r.get('error')
# E: the phone walk
if E:
    r = E.get('res') or {}
    F['turn_deg'] = r.get('turn_deg'); F['step_m'] = r.get('step_m'); F['steps'] = r.get('steps')
    V['WALK'] = bool(r.get('walk')) and (r.get('turn_deg') or 0) > 30 and (r.get('step_m') or 0) > 0.5 and bool((r.get('phone') or {}).get('isMobile'))
    V['DOOR'] = '§WALK_DOOR' in (r.get('door') or '')
json.dump({'figures': F, 'verdicts': V}, open(os.path.join(W, 'figures.json'), 'w'), indent=1)
for k, v in F.items(): print(f'§FACT {k}={json.dumps(v)[:200]}')
for k, v in V.items(): print(f'§VERDICT {k}={v}')
print(f'§FACTS takes={[n for n, t in zip("ABCDE", (A, B, C, D, E)) if t]} verdicts_true={sum(1 for v in V.values() if v is True)}/{len(V)}')
