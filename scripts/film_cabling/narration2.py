#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data Centre cabling, part 2: the ERP": the dialogue and what each beat shows. M = the colleague who does it, F = the user who asks.
# Every number spoken, chipped or carded is READ from the take's own record (<work>/take is the part 2 take: take_e.json, e_slog.txt); a figure that is not there stops the build. usage: python3 narration2.py <work dir> -> cues.json
# shot = (from mark, to mark, window (x, y, w) or (x, y, w, x2, y2, w2) in page pixels, rate [, seconds the last picture is held]). turns = where each line starts: 'mark+s' or None (after the one before).
# Windows are cuts, never a glide between two places of the project record: its "BIM Model" line holds a file name and its phase grid holds the model list's dates, both kept out of frame.
import json, re, sys
from narration import words
Cap = lambda s: s[0].upper() + s[1:]

def numbers(W):
    T = json.load(open(W + '/take/take_e.json')); M = {m['name']: m for m in T['marks']}; L = open(W + '/take/e_slog.txt').read(); N, src = {}, {}
    def put(k, v, why): N[k] = v; src[k] = why[:200]
    push = [l for l in L.split('\n') if re.search(r'§PROJ_PUSH project=', l)][-1]
    put('lines', int(re.search(r'lines=\+(\d+)', push)[1]), push); put('phases', int(re.search(r'phases=\+(\d+)', push)[1]), push); put('amt', float(re.search(r'plannedAmt=([\d.]+)', push)[1]), push)
    o = M['genresult']['gen']['orders'][0]; put('order', str(o['no']), 'the order row after Generate PO: ' + json.dumps(o)); put('order_lines', int(o['lines']), src['order']); put('order_total', float(o['total']), src['order'])
    def cell(mark, head):
        s = M[mark]['sheet']; i = [h['n'] for h in s['heads']].index(head); return s['rows'][0][i]
    for k, head in (('ordered', 'Ordered'), ('done0', 'Done so far'), ('left0', 'Left'), ('noday', 'Lines without a day'), ('person', 'Person'), ('tag', 'Tag'), ('step', 'Step')): put(k, cell('before_sheet', head), 'day sheet before: ' + json.dumps(M['before_sheet']['sheet']['rows'][0]))
    for k, head in (('done', 'Done so far'), ('left', 'Left'), ('pct', 'Percent')): put(k, cell('after_sheet', head), 'day sheet after: ' + json.dumps(M['after_sheet']['sheet']['rows'][0]))
    put('received', M['clfqty']['info']['first'][1] if len(M['clfqty']['info']['first']) > 1 else '', 'the quantity typed on the first line'); put('received', '200' if any(x.startswith('200') for x in M['clfqty']['info']['first']) else N['received'], 'the quantity typed on the first line: ' + json.dumps(M['clfqty']['info']['first']))
    cost = M['dashcost']['cost']; cut = [r for r in cost['rows'] if r[0] == 'Cutting'][0]; put('cut_received', cut[3], json.dumps(cut)); put('cut_share', cut[4], json.dumps(cut)); put('work_text', cost['text'], cost['text'])
    val = {v.split('=', 1)[0]: v.split('=', 1)[1] for v in M['dashours']['dash']['values']}
    put('dash_received', float(val['work_received'].split(':')[1]), 'work_received=' + val['work_received']); put('dash_ordered', float(val['work_ordered'].split(':')[1]), 'work_ordered=' + val['work_ordered']); put('dash_active', int(val['active_projects']), 'active_projects=' + val['active_projects'])
    return N, src, T

def dollars(a):
    d, c = int(a), int(round(a * 100)) % 100
    return words(d) + ' US dollars' + (' and ' + words(c) + ' cents' if c else '')

def beats(W):
    N, _, T = numbers(W); w = words
    TOP, LOGIN, NAME, PHASE, MENU, DLG, LIST, ACT = (0, 0, 1600), (500, 240, 600), (208, 168, 430), (260, 428, 700), (0, 0, 760), (400, 100, 800), (400, 105, 800), (440, 240, 720)
    ORDER, TOTALS, FORM, FULL, POP, SHEET, INFO, SMALL, GRID = (208, 180, 1000), (208, 225, 1130), (208, 150, 1190), (208, 84, 1180), (500, 84, 700), (386, 60, 1200), (150, 150, 1000), (480, 240, 640), (208, 196, 1190)
    FILTER, DASH, PLIST, PHEAD, COST = (520, 60, 420), (220, 80, 1150), (220, 60, 640), (220, 0, 760), (220, 150, 1100)   # PLIST and PHEAD end above the project page's overdue sentence, which holds a list date
    pct = N['pct']; a_, b_ = pct.split('.'); pw = w(int(a_)) + ' point ' + ' '.join(w(int(c)) for c in b_)
    done, left, ordered = int(N['done']), int(N['left'].replace(',', '')), int(N['ordered'].replace(',', ''))
    return N, [
     dict(id='cover', kind='card', card='cover2', voice=.5, say=['F: Part one ended at ERP. Where did it go?', f"M: Across, as {w(N['lines'])} lines."]),
     dict(id='signin', shot=[('login', 'login+4.2', (400, 255, 800), 1.2, .6)], turns=['login+0.2'], say=['M: The ERP runs in the browser too. We sign in to its demo company.']),
     dict(id='project', shot=[('project', 'project+3.4', NAME, 1.0, .4)], turns=['project+0.2'], say=['M: And here is the Project Order: Data Centre, Cabling.']),
     dict(id='phases', shot=[('project+3.4', 'phases5+1.5', PHASE, 1.7, .6)], turns=['project+3.5', None], chip=('phases', f"{N['phases']} phases", 'one for each job on a cable'),
          say=['F: And the phases?', f"M: {Cap(w(N['phases']))}, one for each job: cutting, pulling, termination, and two tests."]),
     dict(id='genpo', shot=[('menu_402', 'genask-3.4', MENU, 1.6), ('genask-3.4', 'genask', DLG, 2.0), ('genask', 'genchosen+2.2', DLG, 1.4, 1.2)], turns=['menu_402+0.2', None, None],
          say=['M: To give the work out, we run Generate PO from Project.', 'F: Who gets the order?', 'M: Tree Farm, a vendor in the demo data. We set that up before filming, with the same sample prices.']),
     dict(id='genresult', shot=[('genresult', 'genresult+3.2', LIST, 1.0, 1.4)], turns=['genresult+0.2'], say=['M: The answer lists every line, with a link to the order it made.']),
     dict(id='order', shot=[('genresult+3.2', 'order-5.6', LIST, 1.0), ('order-5.6', 'order', ORDER, 3.0), ('order', 'order+3.6', ORDER, 1.0, .8)], turns=['genresult+3.3', 'order-2.0'], chip=('order+0.4', f"{N['order_lines']:,} lines", f"one work order, {N['order']}"),
          say=['M: We press one of the links.', f"M: It opens one work order, with all {w(N['order_lines'])} lines."]),
     dict(id='complete', shot=[('order+3.6', 'docaction-0.3', ORDER, 1.8), ('docaction', 'completechosen+2.3', ACT, 1.3, .6), ('completed', 'completed+2.8', TOTALS, 1.0, 2.4)], turns=['docaction+0.2', None, 'completed+0.2'], chip=('completed+0.6', f"USD {N['order_total']:,.2f}", 'the order total, the same as in part one', 'foot'),
          say=['M: It is still a draft. The system offers Prepare first.', 'M: We choose Complete.', f"M: The total is {dollars(N['order_total'])}. The same as part one."]),
     dict(id='line', shot=[('completed+2.8', 'poline', FULL, 2.4), ('poline', 'reqpop+1.0', FULL, 1.8)], turns=['completed+3.0', None, None],
          say=["F: How does the contractor know what to do today?", f"M: We open the first line: cutting, cable {w(int(N['tag'].split()[-1]))}.", 'M: And we raise a request on it, to plan it for a day.']),
     dict(id='request', shot=[('reqpop+1.0', 'reqnew+0.2', FULL, 3.0), ('reqnew+0.2', 'reqfilled+0.3', FORM, 2.0), ('reqfilled+0.3', 'reqsaved+1.5', FULL, 2.6)], turns=['reqpop+1.1', None, 'reqsummary+2.0', 'reqsaved+0.1'],
          say=['M: A new request: a site task, cut cable one.', 'F: When, and for whom?', f"M: Tomorrow, for {N['person']}, the vendor's contact.", 'M: Saved.']),
     dict(id='sheet1', shot=[('menu_990101', 'before_ask-3.4', MENU, 3.0), ('before_ask-3.4', 'before_sheet-2.4', DLG, 2.5, .4), ('before_sheet', 'before_sheet+4.0', SHEET, 1.0, 1.0)], turns=['menu_990101+0.2', 'before_sheet+0.1', None], chip=('before_sheet+0.6', f"{ordered} m to cut", f"done so far: {int(N['done0'])}", 'foot'),
          say=['M: Now the day sheet: one contractor, one day.', f"M: {Cap(w(ordered))} metres to cut, and nothing done yet.", 'M: The other lines have no day yet. The sheet says so.']),
     dict(id='receipt', shot=[('menu_204', 'mrnew-5.0', MENU, 3.0), ('mrnew-5.0', 'mrsaved+0.8', FORM, 3.4), ('mrsaved+0.8', 'clf-2.8', FORM, 2.0), ('clf-2.8', 'clf+1.4', INFO, 1.6), ('clfrows', 'clfrows+3.2', INFO, 1.0, .6)], turns=['menu_204+0.2', 'mrnew-3.0', 'mrsaved+0.9', 'clfrows+0.1'],
          say=['M: The crew has cut part of it. So we receive it.', 'M: A material receipt, against the work order.', 'M: The receipt asks which lines arrived.', 'M: The list of order lines shows no line number, so we take the first one.']),
     dict(id='receipt2', shot=[('clfrows+3.2', 'clfqty+1.0', INFO, 1.8, .6), ('clfdlg', 'clfdlg+1.4', SMALL, 1.0), ('mrlines', 'mraction-0.2', GRID, 1.6), ('mraction', 'mraction+1.6', ACT, 1.0), ('mrdone', 'mrdone+2.4', FULL, 1.0)], turns=['clfrows+3.2', None, 'mraction+0.1', 'mrdone+0.3'], chip=('clfqty', f"{done} of {ordered} m", 'received against the first line', 'foot'),
          say=[f"M: It offers the whole {w(ordered)} metres.", f"M: We change that to {w(done)}.", 'M: Then we complete the receipt.', 'M: Received, and completed.']),
     dict(id='dash', shot=[('filterask', 'dashours-0.2', FILTER, 1.7), ('dashours', 'dashours+4.6', DASH, 1.0, 1.0)], turns=['filterask', 'dashours+0.2', None], chip=('dashours+0.8', f"USD {N['dash_received']:,.2f}", 'work received', 'foot'),
          say=['M: Now the Dashboard, filtered to our project.', f"M: Work received: {dollars(N['dash_received'])}.", f"M: Out of {dollars(N['dash_ordered'])} ordered."]),
     dict(id='cost', shot=[('dashlist', 'dashproject-2.35', PLIST, 1.0), ('dashproject', 'dashproject+1.2', PHEAD, 1.0), ('dashcost', 'dashcost+4.5', COST, 1.0)], turns=['dashlist+0.1', 'dashcost+0.1'],
          say=['M: Open the project by its name, then its cost tab.', f"M: The {w(done)} metres stand under cutting: {dollars(float(N['cut_received'].replace(',', '')))} received."]),
     dict(id='sheet2', shot=[('back', 'menu_990101b-0.2', MENU, 1.0), ('menu_990101b', 'after_ask-3.4', MENU, 3.0), ('after_ask-3.4', 'after_sheet-2.4', DLG, 2.5, .4), ('after_sheet', 'after_sheet+5.0', SHEET, 1.0, 2.0)], turns=['menu_990101b+0.2', 'after_sheet+0.2', None], chip=('after_sheet+0.6', f"done {done} · left {left} m", f"{pct} %", 'foot'),
          say=["M: Back to the contractor's day sheet.", f"M: Done, {w(done)}. Left, {w(left)} metres.", f"M: {Cap(pw)} percent, from one receipt."]),
     dict(id='notyet', kind='card', card='notyet2', voice=.6, hold=8.5, say=['F: And what was set up by hand?', 'M: The vendor, the prices and the Dashboard plugin, before filming.', 'M: The crossings were not checked on site, and the rates are samples.']),
    ]

PRON = {'BIM': 'bim', 'ERP': 'E. R. P.', ' PO ': ' P. O. ', 'US ': 'U. S. ', 'SQLite': 'S Q Lite'}
if __name__ == '__main__':
    W = sys.argv[1]; N, B = beats(W); _, src, _ = numbers(W)
    for k, v in sorted(N.items()): print('§NARR_NUMBER %s=%s | %s' % (k, v, src.get(k, '')[:170]))
    json.dump({'beats': [dict(id=b['id'], say=b['say'], pron=PRON) for b in B]}, open(W + '/cues.json', 'w')); print('§CUES beats=%d lines=%d words=%d' % (len(B), sum(len(b['say']) for b in B), sum(len(x.split()) - 1 for b in B for x in b['say'])))
