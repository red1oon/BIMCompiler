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
    L = {s: open(f'{W}/take/{s}_slog.txt').read() for s in 'mv'}; T = {s: json.load(open(f'{W}/take/take_{s}.json')) for s in 'mv'}; N, src = {}, {}
    def get(key, seg, rx, kind=int):
        m = re.findall(rx, L[seg])
        if not m: sys.exit('§NARR_FAIL no line for ' + key + ' in the take ' + seg + ': ' + rx)
        N[key] = kind(m[-1]); line = next(l for l in reversed(L[seg].split('\n')) if re.search(rx, l)); src[key] = line[:200]
    get('parts', 'm', r'§CABLE-WALK open parts=(\d+)'); get('networks', 'm', r'§CABLE-WALK open .* networks=(\d+)'); get('listed', 'm', r'§CABLE-WALK open .* cables=(\d+)')
    get('joints', 'm', r'§CABLE-WALK joints .* joined=(\d+)'); get('trial', 'm', r'§CABLE-WALK cable run=(\d+)'); get('trial_m', 'm', r'§CABLE-WALK cable run=\d+ metres=([\d.]+)', float); get('trial_eng', 'm', r'§CABLE-WALK cable run=\d+ .*engineer=([\d.]+)', float)
    get('followed', 'm', r'§CABLE-WALK all followed=(\d+)'); get('of', 'm', r'§CABLE-WALK all followed=\d+ of=(\d+)'); get('from_out', 'm', r'§CABLE-WALK all .*"from_not_in_model":(\d+)'); get('to_out', 'm', r'§CABLE-WALK all .*"to_not_in_model":(\d+)')
    get('confirmed', 'm', r'§CABLE-WALK all .* confirmed=(\d+)'); get('gap', 'm', r'§CABLE-WALK ask=cross .*? widest_m=([\d.]+)', float); get('end_m', 'm', r'§CABLE-WALK ask=ends .* each_end_m=([\d.]+)', float)
    first = re.search(r'§CABLE-WALK ask=cross [^\n]*? widest_m=([\d.]+)[^\n]*', L['m']); N['gap'], src['gap'] = float(first[1]), first[0][:200]   # the question the film shows is the first one
    get('cost', 'v', r'§FIND_COST scope="DISC_SELECT:Cabling" .*? cost=([1-9][\d.]*)', float); get('lines', 'v', r'§PROJ_PUSH project=.* lines=\+(\d+)'); get('phases', 'v', r'§PROJ_PUSH project=.* phases=\+(\d+)')
    sh = re.search(r'([\d.]+) m along the trays', [m for m in T['m']['marks'] if m['name'] == 'shown'][0]['panel']); N['trial_text'], src['trial_text'] = sh[1], 'the panel on screen at the mark shown'   # the metres as the screen prints them
    st = [m for m in T['v']['marks'] if m['name'] == 'pushed']; N['status'] = st[0]['status']
    return N, src

def beats(W):
    N, _ = numbers(W); w = words; F, M, OPEN, PANEL, NEAR, VF, FIND, TREE, RATES, STAT = (244, 20, 1356), (340, 180, 1010), (700, 250, 900), (490, 50, 1080), (560, 44, 1040), (0, 0, 1600), (780, 190, 820), (840, 110, 760), (480, 300, 780), (480, 430, 660)
    WIDE, ZOOM = (300, 40, 1300), (300, 130, 1000)   # the Viewer: the model and Find together; the model alone
    # F = the whole Modeller without its outliner (its ids and file name stay out of frame) and without its status line; M = the model; PANEL = model and panel; NEAR = the panel's side when the camera is close
    a_, b_ = N['trial_text'].split('.'); tm = w(int(a_)) + (' point ' + w(int(b_)) if int(b_) else '')
    thousands = w(int(N['cost'] // 1000))
    return N, [
     dict(id='cover', kind='card', card='cover', voice=.7, say=['F: A data centre, and a long list of cables. Can software plan the runs?', 'M: Let us try. This is part one: the BIM side.']),
     dict(id='open', shot=[('m', 'start', 'openpanel+0.6', F, 1.0), ('m', 'openpanel+0.6', 'picked', F + OPEN, 1.0)], turns=['start+1.1'], say=['M: In the Modeller, we open the data centre from this computer.']),
     dict(id='drawn', shot=[('m', 'drawn', 'looked', F + M, 1.0)], turns=['drawn+0.3'], say=[f"M: {Cap(w(N['parts'] // 1000 * 1000))} trays and fittings, drawn right in the browser."]),
     dict(id='walk', shot=[('m', 'looked', 'panel-0.2', M, 1.5), ('m', 'panel-0.2', 'panel+2.4', M + PANEL, 1.0)], turns=['looked+0.2', None, None], chip=('panel', f"{N['networks']:,}", 'separate tray networks, as the model states them'),
          say=['F: So a cable can simply follow the trays?', f"M: Not yet. As the model states them, they are {w(N['networks'])} separate networks.", 'M: So the walker asks. Shall I walk the joints?']),
     dict(id='joints', shot=[('m', 'panel+2.4', 'walking', PANEL, 1.0), ('m', 'walking', 'joined-1.0', PANEL, 4.0), ('m', 'joined-1.0', 'joined+2.2', PANEL, 1.0)], turns=['panel+2.6', None, 'joined-1.1', None, None], chip=('joined', f"{N['joints']:,}", 'joints found that the model does not state'),
          say=['M: Yes. It goes joint by joint.', 'M: Each coloured dot is a joint it has found.', f"M: It found {w(N['joints'])} joints that the model never stated.", 'F: What were they?', 'M: Places where trays touch, run into each other, or branch off, with nothing written to join them.']),
     dict(id='trial', shot=[('m', 'joined+2.2', 'trial+0.2', PANEL, 1.0), ('m', 'trial+0.2', 'shown-0.3', PANEL + F, 1.2), ('m', 'shown-0.3', 'shown+3.0', F + NEAR, 1.0)], turns=['joined+2.4', 'shown+0.1', None], chip=('shown', N['trial_text'] + ' m', f"along the trays. The engineer's list: {N['trial_eng']:.1f} m"),
          say=[f"M: Now the cables. It offers one first: cable {w(N['trial'])}.", 'F: How long is it?', f"M: {Cap(tm)} metres along the trays. The engineer's list says {w(int(N['trial_eng']))}."]),
     dict(id='others', shot=[('m', 'shown+3.0', 'others+1.2', NEAR, 1.0), ('m', 'others+1.2', 'skipfrom', NEAR + PANEL, 1.5)], turns=['shown+3.1', None], say=['F: And all the others?', f"M: All {w(N['listed'])} in the list, in one go."]),
     dict(id='cross', shot=[('m', 'cross', 'cross+3.5', F + NEAR, 1.0, 4.5), ('m', 'cross+3.5', 'crossyes', NEAR, 1.0)], turns=['cross+0.2', None, None], chip=('cross', f"{N['gap']:.2f} m", 'between two trays. The walker asks before crossing'),
          say=['M: Where a tray stops short, it does not guess. It asks: do the cables cross here?', 'F: Has anyone looked on site?', 'M: No. For this demo we answer yes, and we say so at the end.']),
     dict(id='result', shot=[('m', 'done', 'done+1.6', PANEL, 1.0), ('m', 'done+1.6', 'done+5.6', PANEL + F, 1.0)], turns=['done+0.2', None], chip=('done', f"{N['followed']} of {N['of']}", 'cables followed along the trays'),
          say=[f"M: {Cap(w(N['followed']))} cables followed.", 'M: The rest start or end at a panel that is not in this model.']),
     dict(id='save', shot=[('m', 'done+5.6', 'kept+1.2', F + NEAR, 2.0), ('m', 'kept+1.2', 'saveclick', NEAR, 1.5), ('m', 'saved', 'end', NEAR, 1.0)], turns=[.2, None], say=['M: Keep the routes, and save a copy for the Viewer.', 'M: Undo takes it back, if we change our minds.']),
     dict(id='viewer', shot=[('v', 'blank', 'picked', VF, 1.0), ('v', 'opened', 'opened+1.0', VF + ZOOM, 1.0, 2.6)], turns=['blank+0.8', 'opened+0.6'], say=['M: Here is that copy in the Viewer.', 'M: The same data centre, now with the cables in it.']),
     dict(id='disc', shot=[('v', 'opened+1.0', 'disc-0.8', ZOOM + WIDE, 1.4), ('v', 'disc-0.8', 'disc+1.4', WIDE, 1.0)], turns=['disc-3.8'], say=['M: Press F for Find. Cabling now stands as a discipline of its own.']),
     dict(id='cost', shot=[('v', 'disc+1.4', 'cost', WIDE, 1.0), ('v', 'cost', 'cost+2.4', WIDE, 1.0, 2.5), ('v', 'cost+2.4', 'cost+2.4', WIDE + FIND, 1.0, .6)], turns=['disc+1.5', None, None], chip=('cost', f"USD {N['cost']:,.2f}", 'at sample rates'),
          say=['F: What would the cabling cost?', 'M: Each cable is five jobs: cutting, pulling, terminating, and two tests.', f"M: On the quantities in the engineer's list, at our sample rates, about {thousands} thousand US dollars."]),
     dict(id='rates', shot=[('v', 'cost+2.4', 'rates-1.2', VF, 2.2), ('v', 'rates-1.2', 'rates+2.6', VF + RATES, 1.0), ('v', 'rates+2.6', 'closed', VF, 1.0)], turns=[0.45, None], chip=('rates', 'SAMPLE RATES', 'typed in for this demo. Not market prices'),
          say=['F: Are those real prices?', "M: No. The Viewer's US rate pack has none for these five jobs, so we typed in sample rates."]),
     dict(id='push', shot=[('v', 'closed', 'erpclick', VF + FIND, 1.0), ('v', 'erpclick', 'pushed+0.4', FIND, 1.0), ('v', 'pushed+0.4', 'end', FIND + STAT, 1.0, 1.2)], turns=['closed+0.1', 'erpclick+0.2', 'pushed+0.6', None, None], chip=('pushed+0.8', f"{N['lines']:,} lines", 'sent to the ERP as a Project Order'),
          say=['F: Can this become work?', 'M: Press ERP, and the cabling goes across as a Project Order.', f"M: {Cap(w(N['lines']))} lines.", 'F: And what happens to them there?', 'M: That is part two: the ERP.']),
     dict(id='notyet', kind='card', card='notyet', voice=.6, hold=9.0, say=['F: So what is still open?', 'M: The crossings were not checked on site, and the rates are samples.', 'M: Part two is the ERP: the Project Order and its phases, work orders to the contractors, and the Dashboard.']),
    ]

PRON = {'BIM': 'bim', 'ERP': 'E. R. P.', 'US ': 'U. S. ', 'SQLite': 'S Q Lite'}
if __name__ == '__main__':
    W = sys.argv[1]; N, B = beats(W); _, src = numbers(W)
    for k, v in sorted(N.items()): print('§NARR_NUMBER %s=%s | %s' % (k, v, src.get(k, 'the take\'s mark')[:170]))
    json.dump({'beats': [dict(id=b['id'], say=b['say'], pron=PRON) for b in B]}, open(W + '/cues.json', 'w')); print('§CUES beats=%d lines=%d words=%d' % (len(B), sum(len(b['say']) for b in B), sum(len(x.split()) - 1 for b in B for x in b['say'])))
