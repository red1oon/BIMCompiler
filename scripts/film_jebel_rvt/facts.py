#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit Reusability CH 0": figures.json = every number the film voices or captions, read from THIS build's own take records (the pages' § lines: §RVT_OPEN_CONVERT secs=, §SAVE_DONE ms= bytes=,
# §DB_REOPEN secs= elements=, §DW-UNFINISHED …, the instrument's §VAULT_INSERT … secs=) and the recorded verdict logs of the witnesses cited on Card 1. NOTHING is typed here. A claim whose verdict is not True is CUT
# from the film (cues.py), never narrated. usage: python3 facts.py <work dir> > facts.log   Read it.
import sys, os, json, re
W = sys.argv[1]; HOME = os.path.expanduser('~'); F = {}; V = {}; SRC = {}
def load(tag):
    d = os.path.join(W, 'take' + tag); p = os.path.join(d, f'take_{tag}.json')
    return (json.load(open(p)), open(os.path.join(d, 'slog.txt'), errors='replace').read().split('\n')) if os.path.exists(p) else (None, [])
def num(rx, s, g=1, cast=float):
    m = re.search(rx, s or ''); return cast(m.group(g)) if m else None
c1, sl1 = load('C1'); c2, sl2 = load('C2')
if c1:
    res = c1['res']; opens = res.get('opens', [])
    for o in opens:
        k = o['n']; F[f'open{k}_s'] = num(r'§RVT_OPEN_CONVERT[^\n]* secs=([\d.]+)', o.get('conv')); F[f'open{k}_mb'] = o.get('mb'); F[f'open{k}_elements'] = o.get('elements'); SRC[f'open{k}'] = '§RVT_OPEN_CONVERT secs= (take C1)'
        V[f'OPEN{k}'] = F[f'open{k}_s'] is not None and (o.get('elements') or 0) > 0
        bx = o.get('box') or {}; F[f'box{k}'] = bx.get('box'); F[f'box{k}_of'] = bx.get('elements'); F[f'box{k}_pct'] = bx.get('pct'); F[f'box{k}_classes'] = bx.get('byClass')
        sb = o.get('standin') or {}; F[f'standin{k}'] = sb.get('n'); F[f'standin{k}_left'] = sb.get('left'); F[f'box{k}_drawn'] = (F[f'box{k}'] - sb['n']) if isinstance(F.get(f'box{k}'), (int, float)) and isinstance(sb.get('n'), (int, float)) else None
        if k > 1: V[f'MERGE{k}'] = bool(o.get('merged')) and '§MERGE_DONE' in o['merged']; F[f'merge{k}_total'] = num(r'totalElements=(\d+)', o.get('merged'), 1, int)
    cn = res.get('counts') or {}; F.update(scene_elements=cn.get('elements'), rooms=cn.get('rooms'), rooms_named=cn.get('rooms_named'), saved_rows=cn.get('saved_rows'), models=cn.get('buildings'))
    V['SCENE'] = len(opens) == 3 and (cn.get('elements') or 0) > 0 and cn.get('buildings') == 3; V['ROOMS'] = (cn.get('rooms_named') or 0) > 0 and cn.get('rooms') == cn.get('rooms_named'); V['SAVED_PARAMS'] = (cn.get('saved_rows') or 0) > 0
    sv = res.get('save') or ''; F['save_ms'] = num(r'ms=(\d+)', sv, 1, int); F['db_bytes'] = num(r'bytes=(\d+)', sv, 1, int); F['db_mb'] = round(F['db_bytes'] / 1048576, 1) if F['db_bytes'] else None; V['SAVE'] = F['save_ms'] is not None and F['db_bytes'] is not None
    F['save_label'] = (f"{F['save_ms'] / 1000:.1f} s" if F['save_ms'] >= 10000 else f"{F['save_ms']} ms") if F['save_ms'] is not None else None
    rl = res.get('reopen') or ''; F['reopen_s'] = num(r'secs=([\d.]+)', rl); F['reopen_elements'] = num(r'elements=(\d+)', rl, 1, int); af = res.get('after') or {}
    F['reopen_drawn'] = num(r' drawn=(\d+)', rl, 1, int); F['reopen_asked'] = num(r' asked=(\d+)', rl, 1, int); F['reopen_models'] = num(r'buildings=(\d+)/', rl, 1, int)
    V['REOPEN_DRAWN'] = 'verdict=COMPLETE' in rl and (F['reopen_drawn'] or 0) >= (F['reopen_asked'] or 1e18) and 'placeholder_boxes_left=0' in rl   # v2: what is DRAWN, not the table's row count
    V['STANDIN_SAID'] = len(opens) == 3 and all(isinstance(F.get(f'standin{k}'), (int, float)) and F.get(f'standin{k}') == F.get(f'standin{k}') and (F.get(f'standin{k}_left') or 100) < 10 for k in (1, 2, 3))   # v3: §RVT_STANDIN_BOXES judged each file, no drawn box left holding >= 10 %
    V['BOX_SAID'] = len(opens) == 3 and all(isinstance(F.get(f'box{k}'), (int, float)) and F.get(f'box{k}') == F.get(f'box{k}') for k in (1, 2, 3))   # §GEOM_BOX_SHAPES judged each file (NaN = no line)
    sp = next((x['t'] for x in c1['marks'] if x['name'] == 'save_accepted'), 9e18); sd_ = next((x['t'] for x in c1['marks'] if x['name'] == 'save_done'), -1); V['SAVE_BAR'] = any(m['name'] == 'bar' and sp <= m['t'] <= sd_ for m in c1['marks']) and any('§SAVE_BAR steps=4' in l for l in sl1)
    V['REOPEN'] = F['reopen_s'] is not None; V['SAME_MODEL'] = bool(cn) and bool(af) and cn == af and F['reopen_elements'] == cn.get('elements'); F['same_counts'] = V['SAME_MODEL']
    V['BAR_SEEN'] = all(any(m['name'] == 'bar' and m['t'] >= next(x['t'] for x in c1['marks'] if x['name'] == f'o{k}_picked') for m in c1['marks']) for k in range(1, len(opens) + 1)) and bool(opens)
    V['STREAM_BAR_REOPEN'] = any(m['name'] == 'stream' and m['t'] >= next((x['t'] for x in c1['marks'] if x['name'] == 'reopen_picked'), 9e18) for m in c1['marks'])
    V['YELLOW'] = bool((res.get('yellow') or {}).get('rect'))
    F['third_party_loaded'] = None
if c2:
    res = c2['res']; b0 = res.get('before') or {}; a0 = res.get('after') or {}; F['c2_open_s'] = num(r'secs=([\d.]+)', res.get('openConv')); F['c2_reopen_s'] = num(r'secs=([\d.]+)', res.get('reopenConv'))
    F['c2_terminals_before'] = b0.get('terminals'); F['c2_terminals_after'] = a0.get('terminals'); F['c2_elements_before'] = b0.get('elements'); F['c2_elements_after'] = a0.get('elements'); F['walked_rows'] = res.get('walked')
    ulines = ' '.join(res.get('unfinished') or []); F['walk_filter_line'] = ulines[:300]; hb = res.get('handback') or {}; tl = hb.get('tally') or {}; F['sb_rows'] = hb.get('rows'); F['sb_applied'] = tl.get('applied', 0); F['sb_listed'] = (hb.get('rows') or 0) - tl.get('applied', 0); F['sb_tally'] = tl
    vi = ' '.join(res.get('vault') or []); F['sb_secs'] = num(r'§VAULT_INSERT[^\n]* secs=([\d.]+)', vi) or num(r'secs=([\d.]+)', vi); fb = res.get('findBefore') or {}; fa = res.get('findAfter') or {}; F['find_before_walked'] = fb.get('walked'); F['find_after_walked'] = int(fa['walked']) if fa.get('walked') else None
    pm = next((m for m in c2['marks'] if m['name'] == 'props'), None); V['C2_PROPS'] = bool(pm and (pm.get('state') or {}).get('vis')); V['C2_FIND_BEFORE'] = bool(fb) and fb.get('walked') is None and (fb.get('tree') or '') != ''; V['C2_FIND_AFTER'] = F['find_after_walked'] is not None
    for key, rx in (('walk_placements', r'placements=(\d+)'), ('walk_kept', r'kept=(\d+)'), ('walk_dropped', r'dropped_fitted_room=(\d+)'), ('walk_rooms_unfinished', r'rooms_unfinished=(\d+)')): F[key] = num(rx, ulines, 1, int)
    sp_ = res.get('spot') or {}; F['spot_items'] = sp_.get('items'); F['spot_rooms'] = sp_.get('rooms'); V['C2_SPOT'] = res.get('spotOk') is True; V['C2_OVERALL'] = res.get('overallOk') is True; F['overall_walked'] = res.get('overallAfter'); F['c2_open_fit'] = num(r'dist_over_radius=([\d.]+)', res.get('openFit')); V['C2_OPEN_FIT'] = (F['c2_open_fit'] or 0) >= 2.0   # the camera stands at least two radii back from the model's centre: the whole model is in view
    b1_ = next((x['t'] for x in c2['marks'] if x['name'] == 'saveback_clicked'), 9e18); b2_ = next((x['t'] for x in c2['marks'] if x['name'] == 'saveback_done'), -1); V['C2_SAVEBACK_BAR'] = any(m['name'] == 'bar' and b1_ <= m['t'] <= b2_ for m in c2['marks'])
    V['C2_OPEN'] = F['c2_open_s'] is not None; V['C2_WALKED'] = (F['walked_rows'] or 0) > 0; V['C2_SAVEBACK'] = (F['sb_applied'] or 0) > 0 and hb.get('panel') is True and hb.get('dom_rows') == hb.get('rows')
    V['C2_REOPEN'] = F['c2_terminals_before'] is not None and F['c2_terminals_after'] == (F['c2_terminals_before'] or 0) + (F['sb_applied'] or 0); V['C2_FOUND_AGAIN'] = V['C2_REOPEN']
# credentials: read from the recorded results of the lane (files named here), never typed
def read(p):
    p = os.path.expanduser(p); return open(p, errors='replace').read() if os.path.exists(p) else ''
OO = os.environ.get('OO', HOME + '/bim-ootb'); lane = read(OO + '/prompts/RVT_LANE.md')
m = re.search(r'§CREATE_TRACK_ALL files=(\d+) inconclusive_files=\d+ instance_tracked_categories=\d+ family_instances=(\d+) missing=(\d+) owned_by_another_element=(\d+) top_level_missing=(\d+)', lane)
if m: F['refs_files'], F['refs_instances'], F['refs_missing'], F['refs_owned_by_another'], F['refs_top_missing'] = map(int, m.groups()); SRC['refs'] = 'bim-ootb prompts/RVT_LANE.md §RVT-CREATE-REFS RESULT: §CREATE_TRACK_ALL'
mg = read('~/.cache/rvt_bridge/runs/merge_open_a5.log'); mv = re.search(r'§W_RVT_MERGE_VERDICT (\w+)', mg); F['w_merge'] = mv.group(1) if mv else None
wl = read('~/.cache/rvt_bridge/runs/walk_saveback_ui/school5.log'); wv = re.search(r'§W_RVT_WALK_SAVEBACK_VERDICT (\w+)', wl); F['w_walk'] = wv.group(1) if wv else None
sd = read('~/.cache/rvt_bridge/runs/merge_savedb/verdict.txt'); sv_ = re.search(r'§W_RVT_SAVEDB_VERDICT (\w+)', sd); F['w_savedb'] = sv_.group(1) if sv_ else None
cred = []
if 'refs_files' in F: cred.append(f"{F['refs_files']} Revit-saved files read: {F['refs_instances']:,} family instances; {F['refs_top_missing']} missing at top level ({F['refs_owned_by_another']} owned by another element)")
if F.get('w_merge'): cred.append(f"three project models merged: W-RVT-MERGE-OPEN {F['w_merge']}" + (f"  ·  merged scene saved as a database and reopened: W-RVT-MERGE-SAVEDB-REOPEN {F['w_savedb']}" if F.get('w_savedb') else ''))
if F.get('w_walk') and F.get('c2_terminals_before') is not None: cred.append(f"walk → save into a copy → reopen: W-RVT-WALK-SAVEBACK-UI {F['w_walk']}; this film's take: sanitary fixtures {F['c2_terminals_before']} → {F['c2_terminals_after']}")
cred.append('bim-ootb #4141  #4143  #4145  #4146  #4159' + (f"  ·  {os.environ.get('PRS', '')}" if os.environ.get('PRS') else '')); F['credentials'] = cred
json.dump({'figures': F, 'verdicts': V, 'sources': SRC}, open(os.path.join(W, 'figures.json'), 'w'), indent=1)
for k, v in F.items(): print(f'§FACT {k} = {v}')
for k, v in V.items(): print(f'§VERDICT {k} = {v}')
print(f'§FACTS verdicts_true={sum(1 for v in V.values() if v is True)} of {len(V)} false={[k for k, v in V.items() if v is not True]}')
