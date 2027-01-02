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
    P = json.load(open(W + '/take_p/take_p.json')); PM = {m['name']: m for m in P['marks']}; LOG = open(W + '/logs/take_e.log').read(); PLOG = open(W + '/logs/take_p.log').read()
    def put(k, v, why): N[k] = v; src[k] = why[:200]
    def line(text, rx):
        m = [l for l in text.split('\n') if re.search(rx, l)]
        if not m: sys.exit('§NARR_FAIL no line: ' + rx)
        return m[-1], re.search(rx, m[-1])
    push = [l for l in L.split('\n') if re.search(r'§PROJ_PUSH project=', l)][-1]
    put('lines', int(re.search(r'lines=\+(\d+)', push)[1]), push); put('phases', int(re.search(r'phases=\+(\d+)', push)[1]), push); put('amt', float(re.search(r'plannedAmt=([\d.]+)', push)[1]), push)
    orders = M['genresult']['gen']['orders']; o = [x for x in orders if x['vendor'] == 'Tree Farm Inc.'][0]; o2 = [x for x in orders if x['vendor'] == 'Seed Farm Inc.'][0]
    why = 'the order rows after Generate PO: ' + json.dumps(orders)
    put('order', str(o['no']), why); put('order_lines', int(o['lines']), why); put('order_total', float(o['total']), why); put('test_order', str(o2['no']), why); put('test_lines', int(o2['lines']), why); put('test_total', float(o2['total']), why)
    def cell(mark, head, tag):
        s = M[mark]['sheet']; h = [x['n'] for x in s['heads']]; return [r for r in s['rows'] if r[h.index('Tag')] == tag][0][h.index(head)]
    for k, head, tag in (('ordered', 'Ordered', 'Cable 1'), ('done0', 'Done so far', 'Cable 1'), ('left0', 'Left', 'Cable 1'), ('person', 'Person', 'Cable 1'), ('ordered2', 'Ordered', 'Cable 112'), ('noday', 'Lines without a day', 'Cable 1')): put(k, cell('before_sheet', head, tag), 'day sheet before: ' + json.dumps(M['before_sheet']['sheet']['rows']))
    for k, head in (('done', 'Done so far'), ('left', 'Left'), ('pct', 'Percent')): put(k, cell('after_sheet', head, 'Cable 1'), 'day sheet after: ' + json.dumps(M['after_sheet']['sheet']['rows']))
    l, m = line(LOG, r'§TAKE_SET where="Material Receipt before the day shown" lines=(\d+)'); put('earlier', int(m[1]), l.strip())
    l, m = line(LOG, r'§TAKE_PDF links=(\d+) codes_read=(\d+)'); put('pdf_links', int(m[1]), l.strip()); put('pdf_codes', int(m[2]), l.strip())
    l, m = line(PLOG, r'§TAKE_PHONE places=(\d+) metres=([\d.]+) card_route="Route ([\d.]+) m\. Engineer ([\d.]+) m\.'); put('places', int(m[1]), l.strip()); put('along', float(m[2]), l.strip()); put('route', float(m[3]), l.strip()); put('engineer', float(m[4]), l.strip())
    put('named', PM['tapped']['card']['tap'], 'the card after the tap')
    g = M['dashours']['dash']; num = lambda x: float(re.sub(r'[^\d.\-]', '', x.split(':')[-1]))
    for k, i in (('w_done', 0), ('w_progress', 1), ('w_pending', 2)): put(k, num(g['parts'][i]), 'Dashboard State of the work: ' + json.dumps(g['parts']))
    for k, i in (('r_closed', 0), ('r_open', 1), ('r_late', 2)): put(k, int(g['reqs'][i]), 'Dashboard Requests: ' + json.dumps(g['reqs']))
    return N, src, T

def dollars(a):
    d, c = int(a), int(round(a * 100)) % 100
    return words(d) + ' US dollars' + (' and ' + words(c) + ' cents' if c else '')

def beats(W):
    N, _, T = numbers(W); w = words; M = {m['name']: m for m in T['marks']}
    TOP, LOGIN, NAME, PHASE, MENU, DLG, LIST, ACT = (0, 0, 1600), (500, 240, 600), (208, 168, 430), (260, 428, 700), (0, 0, 760), (400, 100, 800), (400, 105, 800), (440, 240, 720)
    ORDER, TOTALS, FORM, FULL, SHEET, INFO, SMALL, GRID, FILTER = (208, 180, 1000), (208, 225, 1130), (208, 150, 1190), (208, 84, 1180), (386, 60, 1200), (150, 150, 1000), (480, 240, 640), (208, 196, 1190), (520, 60, 420)
    # the printed page and the Dashboard's cards: windows from where they stood in the take
    def win(x, y, ww): h = ww * 912 / 1920; return (max(0, min(1600 - ww, x)), max(0, min(760 - h, y)), ww)
    px, py, pw_, ph = M['pdf']['paper']; qx, qy, qs, _ = M['pdf']['qr']; PAPER = win(px + pw_ / 2 - 560, py, 1120); QR = win(qx + qs - 620, qy - 120, 660)
    def card(mark, key):
        x, y, ww, hh = M[mark]['dash'][key]; big = max(ww + 30, (hh + 20) * 1920 / 912); return win(x + ww / 2 - big / 2, y - 10, min(1600, big))
    WORK, REQ = card('dashours', 'work'), card('dashreq', 'req')
    pct = N['pct']; a_, b_ = pct.split('.'); pw = w(int(a_)) + ' point ' + ' '.join(w(int(c)) for c in b_)
    done, left, ordered = int(N['done']), int(N['left'].replace(',', '')), int(N['ordered'].replace(',', ''))
    say1 = lambda v: (lambda a, b: w(int(a)) + (' point ' + w(int(b)) if int(b) else ''))(*('%.1f' % v).split('.'))
    part = N['named'].split(' · ')[0].lower()
    pc = lambda v: w(round(100 * v / (N['w_done'] + N['w_progress'] + N['w_pending'])))
    return N, [
     dict(id='cover', kind='card', card='cover2', voice=.5, say=['F: Part one ended at ERP. Where did it go?', f"M: Across, as {w(N['lines'])} lines."]),
     dict(id='project', shot=[('e', 'login', 'login+3.0', (400, 255, 800), 1.4), ('e', 'project', 'project+3.0', NAME, 1.0, .4)], turns=['login+0.2', 'project+0.1'], say=['M: We sign in to the ERP, in the same browser.', 'M: Here is the Project Order: Data Centre, Cabling.']),
     dict(id='phases', shot=[('e', 'project+3.0', 'phases5+1.0', PHASE, 2.0, .4)], turns=[None, 'phases5+0.4'], chip=('phases', f"{N['phases']} phases", 'one for each job on a cable'),
          say=[f"M: It has {w(N['phases'])} phases: cutting, pulling, termination, and two tests.", 'M: Each is work we can give out.']),
     dict(id='genpo', shot=[('e', 'menu_402', 'genask-3.4', MENU, 2.8), ('e', 'genask-3.4', 'genask', DLG, 2.2), ('e', 'genask', 'genchosen+2.0', DLG, 1.5, 1.2)], turns=[None, None, None],
          say=['M: To give the work out, we run Generate PO from Project.', 'F: Who gets the orders?', 'M: Two demo vendors: one to install, one to test. We set them up before filming, with sample prices.']),
     dict(id='genresult', shot=[('e', 'genresult', 'genresult+2.6', LIST, 1.0, .8)], turns=['genresult+0.2'], say=['M: Every line is listed, with links to the two orders.']),
     dict(id='order', shot=[('e', 'genresult+2.6', 'order-5.0', LIST, 1.2), ('e', 'order-5.0', 'order', ORDER, 3.2), ('e', 'order', 'order+2.2', ORDER, 1.0, .6)], turns=[None, None], chip=('order+0.4', f"{N['order_lines']:,} lines", f"work order {N['order']}: installation"),
          say=[f"M: This is the installation order, with {w(N['order_lines'])} lines.", 'M: The contractor on it is Tree Farm.']),
     dict(id='complete', shot=[('e', 'order+2.2', 'docaction-0.3', ORDER, 2.0), ('e', 'docaction', 'completechosen+1.6', ACT, 1.4, .4), ('e', 'completed', 'completed+2.4', TOTALS, 1.0, 2.0)], turns=[None, 'completed-0.8'], chip=('completed+0.6', f"USD {N['order_total']:,.2f}", 'the installation order. The testing order stays a draft', 'foot'),
          say=['M: We complete it. The testing order stays a draft for now.', f"M: The two together: {dollars(N['order_total'] + N['test_total'])}. The same as part one."]),
     dict(id='line', shot=[('e', 'completed+2.4', 'poline', FULL, 2.8), ('e', 'poline', 'reqnew+0.2', FULL, 2.6), ('e', 'reqnew+0.2', 'reqfilled+0.3', FORM, 2.4), ('e', 'reqfilled+0.3', 'reqsaved+1.0', FULL, 2.6)], turns=['completed+2.6', None, 'reqnew+0.2', None],
          say=["F: How does the contractor know what to do tomorrow?", 'M: We open the first line, cutting cable one, and raise a request on it for that day.', 'M: A site task: its summary, the day, and who is to do it.', f"M: And a second one, planned the same way: pull cable {w(112)}."]),
     dict(id='sheet1', shot=[('e', 'menu_990101', 'before_ask-3.4', MENU, 3.4), ('e', 'before_ask-3.4', 'before_sheet-2.4', DLG, 2.8, .2), ('e', 'before_sheet', 'before_sheet+3.6', SHEET, 1.0, .6)], turns=['menu_990101+0.1', 'before_sheet+0.1'], chip=('before_sheet+0.6', 'two jobs', f"cut Cable 1: {ordered} m  ·  pull Cable 112: {N['ordered2']} m", 'foot'),
          say=['M: Now the day sheet: one contractor, one day.', f"M: Two jobs on it, and nothing done yet."]),
     dict(id='pdf', shot=[('e', 'pdf', 'pdf+2.6', PAPER, 1.0), ('e', 'pdf+2.6', 'pdfend', PAPER + QR, 1.0)], turns=['pdf+0.2', None], chip=('pdf+3.4', 'one code a row', f"the address of that very cable  ·  {N['pdf_links']} rows, {N['pdf_links']} links", 'foot'),
          say=['M: Printed to PDF, every row carries a square code.', f"M: It holds the address of that very cable, here cable {w(112)}."]),
     dict(id='phone', shot=[('p', 'lit', 'walking+0.4', 'PHONE', 1.0), ('p', 'walking+0.4', 'paused+1.2', 'PHONE', 1.3), ('p', 'paused+1.2', 'pinched+1.2', 'PHONE', 1.0), ('p', 'pinched+1.2', 'turned', 'PHONE', 1.4), ('p', 'turned', 'tapped+2.4', 'PHONE', 1.0), ('p', 'tapped+2.4', 'goon', 'PHONE', 1.4), ('p', 'nearend', 'end+1.0', 'PHONE', 1.0), ('p', 'end+1.0', 'backout+1.6', 'PHONE', 1.0)],
          turns=['lit+0.2', 'lit+2.6', 'walking-0.6', 'paused+0.2', None, 'tapped-1.0', None, 'nearend-0.5', None, 'backout-0.4'], chip=None,
          say=['F: And on site?', f"M: The contractor's phone opens that address: cable {w(112)}, lit from panel to panel, {say1(N['route'])} metres.", "M: Walk it, place by place, and each tray is named.",
               'M: Two fingers to come closer, one to turn.', 'M: The card keeps the part, and the metres walked so far.', f"M: A tap names a part: here, a {part}, on the way.", 'M: And the walk goes on, as near as you left it.', f"M: On to the end: {w(N['places'])} places.", f"M: {Cap(say1(N['along']))} metres along the trays, and the second panel.", 'M: Two fingers together show where it arrives.']),
     dict(id='receipt', shot=[('e', 'menu_204', 'mrnew-5.0', MENU, 3.4), ('e', 'mrnew-5.0', 'mrsaved+0.6', FORM, 3.8), ('e', 'mrsaved+0.6', 'clf-2.8', FORM, 2.2), ('e', 'clf-2.8', 'clf+1.0', INFO, 1.8), ('e', 'clfrows', 'clfrows+2.4', INFO, 1.0, .4)], turns=[None, None, 'clfrows+0.1'],
          say=['M: Back in the office. The crew has cut part of cable one, so we receive it against the order.', 'M: We choose the work order, save, and ask for its lines.', "M: The list shows the order's open lines. We take the first."]),
     dict(id='receipt2', shot=[('e', 'clfrows+2.4', 'clfqty+0.8', INFO, 2.0, .4), ('e', 'clfdlg', 'clfdlg+1.0', SMALL, 1.0), ('e', 'mrlines', 'mraction-0.2', GRID, 2.0), ('e', 'mraction', 'mraction+1.2', ACT, 1.0), ('e', 'mrdone', 'mrdone+1.8', FULL, 1.0)], turns=[None, None, None, 'mrdone+0.1'], chip=('clfqty', f"{done} of {ordered} m", 'received against the first line', 'foot'),
          say=['M: Now the amount.', f"M: Not all {w(ordered)} metres: {w(done)}.", 'M: We confirm, check the line, and complete the receipt.', 'M: Received, and completed.']),
     dict(id='dash', shot=[('e', 'filterask', 'dashours-0.2', FILTER, 2.0), ('e', 'dashours', 'dashheld', WORK, 0.65), ('e', 'dashreq', 'dashend', REQ, 0.65)], turns=['filterask', 'dashours+0.2', None, None, 'dashreq+0.2'],
          say=['M: Now the Dashboard, filtered to our project.', f"M: The work in three parts. Done, {pc(N['w_done'])} percent. In progress, {pc(N['w_progress'])}. Pending, {pc(N['w_pending'])}: testing is not yet ordered out.",
               'M: Done includes an earlier delivery we entered as a sample.', 'M: The bars show the same, job by job.',
               f"M: And the requests: {w(N['r_open'])} open, {w(N['r_late'])} past its day. The crossings are still to be checked on site."]),
     dict(id='sheet2', shot=[('e', 'back', 'menu_990101b-0.2', MENU, 1.4), ('e', 'menu_990101b', 'after_ask-3.4', MENU, 3.4), ('e', 'after_ask-3.4', 'after_sheet-2.4', DLG, 2.8, .2), ('e', 'after_sheet', 'after_sheet+4.4', SHEET, 1.0, 1.2)], turns=[None, None, 'after_sheet+0.2'], chip=('after_sheet+0.6', f"done {done} · left {left} m", f"{pct} %", 'foot'),
          say=["M: Back to the contractor's day sheet.", 'M: The same contractor, the same day.', f"M: Cable one: {w(done)} metres done, {w(left)} left, {pw} percent."]),
     dict(id='notyet', kind='card', card='notyet2', voice=.5, hold=8.0, say=['F: And what was set up by hand?', 'M: The vendors, the prices, an earlier delivery, one overdue request and the Dashboard plugin.', 'M: The crossings were not checked on site, and the rates are samples.']),
    ]

PRON = {'PDF': 'P. D. F.', 'BIM': 'bim', 'ERP': 'E. R. P.', ' PO ': ' P. O. ', 'US ': 'U. S. ', 'SQLite': 'S Q Lite'}
if __name__ == '__main__':
    W = sys.argv[1]; N, B = beats(W); _, src, _ = numbers(W)
    for k, v in sorted(N.items()): print('§NARR_NUMBER %s=%s | %s' % (k, v, src.get(k, '')[:170]))
    json.dump({'beats': [dict(id=b['id'], say=b['say'], pron=PRON) for b in B]}, open(W + '/cues.json', 'w')); print('§CUES beats=%d lines=%d words=%d' % (len(B), sum(len(b['say']) for b in B), sum(len(x.split()) - 1 for b in B for x in b['say'])))
