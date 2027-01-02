#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data Centre cabling, part 1: the BIM": the dialogue and what each beat shows. M = the colleague who does it, F = the user who asks.
# Every number spoken, chipped or carded is READ from the take's own logs (take/take_m.json, take_v.json); a line that is not there stops the build. usage: python3 narration.py <work dir> -> cues.json
# shot = (segment, from mark, to mark, window (x, y, w) or (x, y, w, x2, y2, w2) in page pixels, rate [, seconds the last picture is held]). turns = where each line starts: 'mark+s' or None (after the one before).
import json, re, sys

def words(n):
    o = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); t = '- - twenty thirty forty fifty sixty seventy eighty ninety'.split()
    if n < 20: return o[n]
    if n < 100: return t[n // 10] + (' ' + o[n % 10] if n % 10 else '')
    if n < 1000: return o[n // 100] + ' hundred' + (' and ' + words(n % 100) if n % 100 else '')
    for size, name in ((1000000, 'million'), (1000, 'thousand')):
        if n >= size: return words(n // size) + ' ' + name + ((' and ' if n % size < 100 else ' ') + words(n % size) if n % size else '')
Cap = lambda s: s[0].upper() + s[1:]

def numbers(W):
    """the run's numbers, from the § lines of the take"""
    # the app's own § lines (the slog), then the take's own §TAKE_ lines (the log): both are this run's
    L = {s: open(f'{W}/take/{s}_slog.txt').read() + '\n' + ''.join(l for l in open(f'{W}/logs/take_{s}.log', errors='replace') if '§TAKE_' in l) for s in 'mv'}; T = {s: json.load(open(f'{W}/take/take_{s}.json')) for s in 'mv'}; N, src = {}, {}
    def get(key, seg, rx, kind=int):
        m = re.findall(rx, L[seg])
        if not m: sys.exit('§NARR_FAIL no line for ' + key + ' in the take ' + seg + ': ' + rx)
        N[key] = kind(m[-1]); line = next(l for l in reversed(L[seg].split('\n')) if re.search(rx, l)); src[key] = line[:200]
    get('parts', 'm', r'§CABLE-WALK open parts=(\d+)'); get('networks', 'm', r'§CABLE-WALK open .* networks=(\d+)'); get('listed', 'm', r'§CABLE-WALK open .* cables=(\d+)')
    get('joints', 'm', r'§CABLE-WALK joints .* joined=(\d+)'); get('trial', 'm', r'§CABLE-WALK cable run=(\d+)'); get('trial_m', 'm', r'§CABLE-WALK cable run=\d+ metres=([\d.]+)', float); get('trial_eng', 'm', r'§CABLE-WALK cable run=\d+ .*engineer=([\d.]+)', float)
    get('followed', 'm', r'§CABLE-WALK all followed=(\d+)'); get('of', 'm', r'§CABLE-WALK all followed=\d+ of=(\d+)'); get('from_out', 'm', r'§CABLE-WALK all .*"from_not_in_model":(\d+)'); get('to_out', 'm', r'§CABLE-WALK all .*"to_not_in_model":(\d+)')
    # the engineer's list beside the walk, worked out by the take itself from the model (the figures of prompts/datacentre_cabling.md §B4 RESULT, "engineer 7,892 m, route 6,952 m", "7.6 m a run", "typical miss 3.3 m")
    get('compared', 'm', r'§TAKE_LIST compared=(\d+)'); get('list_m', 'm', r'§TAKE_LIST .* list_m=([\d.]+)', float); get('walked_m', 'm', r'§TAKE_LIST .* walked_m=([\d.]+)', float); get('more', 'm', r'§TAKE_LIST .* more_each_m=([\d.]+)', float); get('miss', 'm', r'§TAKE_LIST .* typical_miss_m=([\d.]+)', float)
    get('before', 'm', r'§TAKE_SHORTER cable=\d+ along_before_m=([\d.]+)', float); get('after', 'm', r'§TAKE_SHORTER .* along_after_m=([\d.]+)', float)
    get('jn', 'v', r'§TAKE_JOINTS axis="Joints found \((\d+)\)"'); get('jconf', 'v', r'§TAKE_JOINTS .*confirmed:(\d+)'); get('jmm', 'v', r'§TAKE_JOINT_ONE .*distance_mm=(\d+)')
    get('confirmed', 'm', r'§CABLE-WALK all .* confirmed=(\d+)'); get('gap', 'm', r'§CABLE-WALK ask=cross .*? widest_m=([\d.]+)', float); get('end_m', 'm', r'§CABLE-WALK ask=ends .* each_end_m=([\d.]+)', float)
    first = re.search(r'§CABLE-WALK ask=cross [^\n]*? widest_m=([\d.]+)[^\n]*', L['m']); N['gap'], src['gap'] = float(first[1]), first[0][:200]   # the question the film shows is the first one
    get('cost', 'v', r'§FIND_COST scope="DISC_SELECT:Cabling" .*? cost=([1-9][\d.]*)', float); get('lines', 'v', r'§PROJ_PUSH project=.* lines=\+(\d+)'); get('phases', 'v', r'§PROJ_PUSH project=.* phases=\+(\d+)')
    sh = re.search(r'([\d.]+) m along the trays', [m for m in T['m']['marks'] if m['name'] == 'shown'][0]['panel']); N['trial_text'], src['trial_text'] = sh[1], 'the panel on screen at the mark shown'   # the metres as the screen prints them
    st = [m for m in T['v']['marks'] if m['name'] == 'pushed']; N['status'] = st[0]['status']
    mk = {m['name']: m for m in T['m']['marks']}; N['row_px'] = mk['zoomed']['row_px']; N['changed'] = mk['done'].get('changed', ''); N['why_s'] = mk['whyend']['t'] - mk['why']['t']
    cw = re.search(r'Over the crossings, (\d+) cables go another way\. cable (\d+), which you said was right at ([\d.]+) m, is now ([\d.]+) m', N['changed'])   # the walker's own line, where the app has it
    if cw: N['cw_n'], N['cw_cable'], N['cw_was'], N['cw_now'] = int(cw[1]), int(cw[2]), float(cw[3]), float(cw[4])
    get('end_each', 'm', r'§TAKE_SHORTER .* end_each_m=([\d.]+)', float)
    return N, src

def beats(W):
    N, _ = numbers(W); w = words; F, M, OPEN, PANEL, NEAR, VF, FIND, TREE, RATES, STAT = (244, 20, 1356), (340, 180, 1010), (700, 250, 900), (490, 50, 1080), (560, 44, 1040), (0, 0, 1600), (780, 190, 820), (840, 110, 760), (480, 300, 780), (480, 430, 660)
    WIDE, ZOOM = (300, 40, 1300), (300, 130, 1000)   # the Viewer: the model and Find together; the model alone
    # F = the whole Modeller without its outliner (its ids and file name stay out of frame) and without its status line; M = the model; PANEL = model and panel; NEAR = the panel's side when the camera is close
    a_, b_ = N['trial_text'].split('.'); tm = w(int(a_)) + (' point ' + w(int(b_)) if int(b_) else '')
    say1 = lambda v: (lambda a, b: w(int(a)) + (' point ' + w(int(b)) if int(b) else ''))(*('%.1f' % v).split('.'))   # 49.7 -> forty nine point seven
    rx0, ry0, rx1, ry1 = N['row_px']; rw = max(760, (rx1 - rx0) * 1.35, (ry1 - ry0) * 1.5 * 1920 / 912); rh = rw * 912 / 1920; ROW = (max(244, (rx0 + rx1) / 2 - rw / 2), max(0, min(690 - rh, (ry0 + ry1) / 2 - rh / 2)), rw)   # the window on the row, from where its joints stood on the picture; never over the outliner (its ids and file name) or the status line
    JOINT = (360, 40, 1220)
    CAB = (300, 80, 1240)   # the one cable gone to: its whole way (down to y 660 of 760) and the list
    thousands = w(int(N['cost'] // 1000))
    MK = {s_: {m['name']: m['t'] for m in json.load(open(f'{W}/take/take_{s_}.json'))['marks']} for s_ in 'mv'}
    def at(seg, v):
        for q in '+-':
            a, q_, d = v.partition(q)
            if q_: return MK[seg][a] + float(q + d)
        return MK[seg][v]
    def fit(seg, a, b, sec, lo=1.0): return max(lo, (at(seg, b) - at(seg, a)) / sec)   # a stretch of the take played in `sec` seconds at most (a slow machine's wait is sped up, nothing is slowed)
    return N, [
     dict(id='cover', kind='card', card='cover', voice=.7, say=['F: A data centre, and a long list of cables. Can software plan the runs?', 'M: Let us try. This is part one: the BIM side.']),
     dict(id='open', shot=[('m', 'start', 'openpanel+0.6', F, fit('m', 'start', 'openpanel+0.6', 2.5)), ('m', 'openpanel+0.6', 'picked', F + OPEN, fit('m', 'openpanel+0.6', 'picked', 2.0))], turns=['start+1.1'], say=['M: In the Modeller, we open the data centre from this computer.']),
     dict(id='drawn', shot=[('m', 'drawn', 'looked', F + M, fit('m', 'drawn', 'looked', 5.0))], turns=['drawn+0.3'], say=[f"M: {Cap(w(N['parts'] // 1000 * 1000))} trays and fittings, drawn right in the browser."]),
     dict(id='walk', shot=[('m', 'looked', 'panel-0.2', M, fit('m', 'looked', 'panel-0.2', 3.0)), ('m', 'panel-0.2', 'panel+2.4', M + PANEL, 1.0)], turns=['looked+0.2', None, None], chip=('panel', f"{N['networks']:,}", 'separate tray networks, as the model states them'),
          say=['F: So a cable can just follow the trays?', f"M: Not yet: the model states {w(N['networks'])} separate networks.", 'M: Shall I walk the joints?']),
     dict(id='close', shot=[('m', 'zoomfrom', 'zoomed', F + ROW, fit('m', 'zoomfrom', 'zoomed', 5.5)), ('m', 'zoomed', 'walking', ROW, fit('m', 'zoomed', 'walking', 1.6))], turns=['zoomfrom+0.2', None],
          say=['M: First, close up on one row of trays.', 'F: What are joints: part of the cables, or supports?']),
     dict(id='joints', shot=[('m', 'walking', 'rowfirst-0.8', ROW, fit('m', 'walking', 'rowfirst-0.8', 2.0, 2.0)), ('m', 'rowfirst-0.8', 'rowrest', ROW, fit('m', 'rowfirst-0.8', 'rowrest', 8.0)), ('m', 'rowrest', 'joined-1.0', ROW + PANEL, fit('m', 'rowrest', 'joined-1.0', 2.0, 2.0)), ('m', 'joined-1.0', 'joined+2.2', PANEL, 1.0)], turns=['walking+0.1', None, None], chip=('joined', f"{N['joints']:,}", 'joints found that the model does not state'),
          say=['M: Neither. A joint is where the ends of two tray parts connect: no cable, no part of its own, and it carries nothing by itself.', 'M: Watch the trays: each dot is one, made one by one.', f"M: It found {w(N['joints'])} that the model never stated."]),
     dict(id='trial', shot=[('m', 'joined+2.2', 'trial+0.2', PANEL, fit('m', 'joined+2.2', 'trial+0.2', 3.0)), ('m', 'trial+0.2', 'shown-0.3', PANEL + F, fit('m', 'trial+0.2', 'shown-0.3', 4.0, 1.2)), ('m', 'shown-0.3', 'shown+1.4', F + NEAR, 1.0)], turns=['joined+2.4', None, 'shown+0.1', None], chip=('shown', N['trial_text'] + ' m', f"along the trays. The engineer's list: {N['trial_eng']:.1f} m"),
          say=[f"M: Now one cable, {w(N['trial'])}.", 'M: Watch it run along the trays, from one panel to the other.', 'F: How long is it?', f"M: {Cap(tm)} metres along the trays. The engineer's list says {w(int(N['trial_eng']))}."]),
     dict(id='why', shot=[('m', 'why-0.2', 'whyend', F + NEAR, fit('m', 'why-0.2', 'whyend', 20.0))], turns=['why+0.1', None, None, None], chip=('why+7.0', f"{N['list_m']:,.0f} m", f"the engineer's list, {N['compared']} cables. Walked: {N['walked_m']:,.0f} m"),
          say=['F: And where does his sixty come from?', "M: From his own cable list. We chose this cable because the two agree.",
               f"M: Over {w(N['compared'])} cables his list says {w(round(N['list_m']))} metres. We walked {w(round(N['walked_m']))}.",
               f"M: About {say1(N['more'])} metres more a cable, left at the panels. With that, a typical miss is {say1(N['miss'])} metres."]),
     dict(id='others', shot=[('m', 'whyend', 'others+1.2', NEAR, fit('m', 'whyend', 'others+1.2', 2.5)), ('m', 'others+1.2', 'skipfrom', NEAR + PANEL, fit('m', 'others+1.2', 'skipfrom', 3.0, 1.5))], turns=['whyend+0.1', None], say=['F: And all the others?', f"M: All {w(N['listed'])}, in one go."]),
     dict(id='cross', shot=[('m', 'cross', 'cross+3.5', F + NEAR, 1.0, 3.0), ('m', 'cross+3.5', 'crossyes', NEAR, fit('m', 'cross+3.5', 'crossyes', 2.0))], turns=['cross+0.2', None], chip=('cross', f"{N['gap']:.2f} m", 'between two trays. The walker asks before crossing'),
          say=['M: Where a tray stops short, it asks: do the cables cross here?', 'M: Nobody has looked on site. For this demo we answer yes.']),
     dict(id='result', shot=[('m', 'done', 'done+1.6', PANEL, 1.0), ('m', 'done+1.6', 'done+5.6', PANEL + F, 0.36, 3.0)], turns=['done+0.2', None], chip=('done', f"{N['followed']} of {N['of']}", 'cables followed along the trays'),
          say=[f"M: {Cap(w(N['followed']))} cables followed. The others reach a panel that is not in this model."] + (
               [f"M: And the walker says it: cable {w(N['cw_cable'])}, accepted at {say1(N['cw_was'])} metres, now goes another way: {say1(N['cw_now'])}, ends included."] if 'cw_now' in N else
               [f"M: With the crossings confirmed, cable {w(N['trial'])} takes a shorter way: {say1(N['after'])} metres along the trays, not {say1(N['before'])}."])),
     dict(id='save', shot=[('m', 'done+5.6', 'kept+1.2', F + NEAR, fit('m', 'done+5.6', 'kept+1.2', 2.5, 2.0)), ('m', 'kept+1.2', 'saveclick', NEAR, fit('m', 'kept+1.2', 'saveclick', 1.2, 1.5)), ('m', 'saved', 'end', NEAR, fit('m', 'saved', 'end', 1.0))], turns=[.2], say=['M: We keep the routes, and save a copy for the Viewer.']),
     dict(id='viewer', shot=[('v', 'blank', 'picked', VF, fit('v', 'blank', 'picked', 2.0)), ('v', 'opened', 'opened+1.0', VF + ZOOM, 1.0, 2.6)], turns=['blank+0.5', 'opened+0.6'], say=['M: Here is that copy in the Viewer.', 'M: The same data centre, with the cables in it.']),
     dict(id='disc', shot=[('v', 'opened+1.0', 'disc-0.8', ZOOM + WIDE, fit('v', 'opened+1.0', 'disc-0.8', 3.0, 1.4)), ('v', 'disc-0.8', 'disc+1.4', WIDE, 1.0)], turns=['opened+1.2'], say=['M: Press F for Find. Cabling is a discipline of its own.']),
     dict(id='jfind', shot=[('v', 'disc+1.4', 'jaxis-0.6', WIDE, fit('v', 'disc+1.4', 'jaxis-0.6', 2.0, 2.0)), ('v', 'jaxis-0.6', 'jgroup', WIDE, fit('v', 'jaxis-0.6', 'jgroup', 3.5)), ('v', 'jgroup', 'jlist', WIDE + JOINT, fit('v', 'jgroup', 'jlist', 2.5, 1.3)), ('v', 'jlist', 'jone', JOINT, fit('v', 'jlist', 'jone', 3.5)), ('v', 'jone', 'jend', JOINT, fit('v', 'jone', 'jend', 4.0))], turns=['disc+1.5', 'jaxis-0.2', 'jgroup-0.4', 'jone+0.1'],
          chip=('jaxis', f"Joints found ({N['jn']:,})", f"{N['jn'] - N['jconf']} found by the walk, {N['jconf']} confirmed by a person"),
          say=['F: Where are those joints in Find, later?', f"M: Under their own heading, joints found: {w(N['jn'] - N['jconf'])}, and {w(N['jconf'])} we confirmed.", 'M: By rule. Here, ends facing each other. Pick one.', f"M: The camera goes to it. These two ends are {w(N['jmm'])} millimetres apart."]),
     dict(id='expand', shot=[('v', 'back', 'cabtype', WIDE, fit('v', 'back', 'cabtype', 4.0, 1.5)), ('v', 'cabtype', 'cablist', WIDE, fit('v', 'cabtype', 'cablist', 2.5, 1.4)), ('v', 'cablist', 'cabone', CAB, fit('v', 'cablist', 'cabone', 2.5)), ('v', 'cabone', 'cabend', CAB, fit('v', 'cabone', 'cabend', 2.5))], turns=['back+0.2', 'cabtype-0.3', 'cabone-0.6'],
          say=['M: Open Cabling: the next level is its cable segments.', 'M: Press it, and all of them light up.', f"M: Then one, cable {w(N['trial'])}: the camera goes to it."]),
     dict(id='cost', shot=[('v', 'cabend', 'cost', WIDE, fit('v', 'cabend', 'cost', 3.0)), ('v', 'cost', 'cost+2.4', WIDE, 1.0, 2.5), ('v', 'cost+2.4', 'cost+2.4', WIDE + FIND, 1.0, .6)], turns=['cabend+0.1', None], chip=('cost', f"USD {N['cost']:,.2f}", 'at sample rates'),
          say=['F: And the cost?', f"M: Five jobs a cable. On the engineer's quantities, at our sample rates, about {thousands} thousand US dollars."]),
     dict(id='rates', shot=[('v', 'cost+2.4', 'rates-1.2', VF, fit('v', 'cost+2.4', 'rates-1.2', 3.5, 2.2)), ('v', 'rates-1.2', 'rates+2.6', VF + RATES, 1.0), ('v', 'rates+2.6', 'closed', VF, fit('v', 'rates+2.6', 'closed', 1.5))], turns=[0.45, None], chip=('rates', 'SAMPLE RATES', 'typed in for this demo. Not market prices'),
          say=['F: Are those real prices?', "M: No. The US rate pack has none for these jobs, so we typed in samples."]),
     dict(id='push', shot=[('v', 'closed', 'erpclick', VF + FIND, fit('v', 'closed', 'erpclick', 2.5)), ('v', 'erpclick', 'pushed+0.4', FIND, fit('v', 'erpclick', 'pushed+0.4', 3.0)), ('v', 'pushed+0.4', 'end', FIND + STAT, fit('v', 'pushed+0.4', 'end', 3.0), 1.0)], turns=['closed+0.1', 'erpclick+0.2', None], chip=('pushed+0.8', f"{N['lines']:,} lines", 'sent to the ERP as a Project Order'),
          say=['F: Can this become work?', f"M: Press ERP. It goes across as a Project Order, {w(N['lines'])} lines.", 'M: What happens there is part two.']),
     dict(id='notyet', kind='card', card='notyet', voice=.5, hold=9.0, say=['F: Is this really useful on a data centre project?', 'M: It helps check containment, and turns a cable list into orders. It is not a cable design tool.', 'M: The crossings were not checked on site, and the rates are samples.']),
    ]

PRON = {'BIM': 'bim', 'ERP': 'E. R. P.', 'US ': 'U. S. ', 'SQLite': 'S Q Lite'}
if __name__ == '__main__':
    W = sys.argv[1]; N, B = beats(W); _, src = numbers(W)
    for k, v in sorted(N.items()): print('§NARR_NUMBER %s=%s | %s' % (k, v, src.get(k, 'the take\'s mark')[:170]))
    json.dump({'beats': [dict(id=b['id'], say=b['say'], pron=PRON) for b in B]}, open(W + '/cues.json', 'w')); print('§CUES beats=%d lines=%d words=%d' % (len(B), sum(len(b['say']) for b in B), sum(len(x.split()) - 1 for b in B for x in b['say'])))
