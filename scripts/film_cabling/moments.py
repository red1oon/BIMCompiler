#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data Centre cabling": the voice beside the picture at each of the owner's requests. ISSUE: "the film says one thing while the picture shows another, or a request is not in the cut at all".
# For each request: the line of the voice that answers it (found in the cut's own record, compose_plan.json), the time, the frame at that time read by OCR, and the words that must be on it. A request whose line is not in the cut = FAIL.
# The strip with the spoken words is cut off before the frame is read (else the voice would prove itself); a card keeps its top and loses its bottom line. A picture with no words (a 3D close-up) is proven by the take's own
# verdicts, named as LOG:<verdict> and read from <work>/logs/.
# usage: python3 moments.py <1|2> <work dir> <film.mp4>     (work dir = FILM_DIR for part 1, FILM_DIR/part2 for part 2). READ every §MOMENT line.
import json, re, subprocess, sys, tempfile, os
part, W, F = sys.argv[1], sys.argv[2], sys.argv[3]
plan = json.load(open(W + '/compose_plan.json')); subs = plan['subs']
# (request, a piece of the voice line, seconds after its start, words the frame must show (regex, any case), what is there)
Q = {'1': [
  (1, 'Watch the trays', 1.5, 'LOG:take_m m_zoom_row,m_row_forming', 'close on one row of trays, the dots appearing on it'),
  (2, 'A joint is where the ends', 2.0, 'LOG:take_m m_zoom_row,m_joints', 'the walk close up (no words in that picture); the voice says what a joint is'),
  (3, 'Under their own heading', 2.0, r'Joints found \(672\)', 'Find, the axis "Joints found (672)"'),
  (3, 'These two ends are', 2.0, r'face each other.*Distance|Distance: \d+ mm', 'one joint, the camera close, its rule and distance'),
  (4, 'the next level is its cable segments', 2.0, r'Cable Segment|Cabling', 'Find: Cabling opened, Cable Segment', 'crop=430:420:1400:190,scale=1290:-2,format=gray,negate'),
  (4, 'Then one, cable', 2.5, r'Cable 112', 'one cable pressed, the camera on it'),
  (5, 'From his own cable list', 2.0, r'engineer', 'the walker panel: along the trays beside the engineer'),
  (5, 'accepted at', 3.0, r'goes another way|is now 57\.3|57\.3', 'the walker saying the cable goes another way'),
  (6, 'It helps check containment', 2.0, r'PART 1|NOT CHECKED|crossings', 'the card of what ran; the plain answer spoken'),
  (6, None, 0, r'Bentley', 'the last card: the prior art'),
  (9, None, 0, r'Adithya', 'the last card: the thanks, one name'),
], '2': [
  (7, 'every row carries a square code', 1.5, r'Work Order Day Sheet|Contractor = Tree Farm', 'the day sheet printed to PDF, its square codes'),
  (7, "The contractor's phone opens", 2.0, r"CONTRACTOR'S PHONE|Cable 112", 'the phone, the cable lit, its card'),
  (7, 'Walk it, place by place', 2.0, r'place \d+ of \d+', 'the walk, place by place'),
  (7, 'Two fingers to come closer', 1.5, r'place \d+ of \d+|PHONE', 'two fingers zoom, one turns'),
  (7, 'A tap names a part', 1.5, r'on the way, at', 'a tapped part named'),
  (8, 'The work in three parts', 3.0, r'State of the work', 'Dashboard: done, in progress, pending'),
  (8, 'And the requests', 2.0, r'Requests|Check the crossings', 'Dashboard: Requests, one past its day'),
  (9, None, 0, r'Adithya', 'the last card: the thanks, one name'),
]}[part]
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', F], capture_output=True, text=True).stdout)
bad = 0; T = tempfile.mkdtemp()
def read(t, card, region=None):
    p = T + '/f.png'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '%.2f' % t, '-i', F, '-frames:v', '1', '-vf', region or ('crop=1920:1000:0:0' if card else 'crop=1920:912:0:168'), p], check=True)
    return ' '.join(subprocess.run(['tesseract', p, '-', '--psm', '11'], capture_output=True, text=True).stdout.split())
for req, piece, off, rx, what, *region in Q:
    if piece is None: t, line = dur - 2.0, '(the last card, no voice)'
    else:
        hit = [s for s in subs if piece.lower() in s[3].lower()]
        if not hit: print(f'§MOMENT part={part} request={req} FAIL no voice line holds "{piece}"'); bad += 1; continue
        t, line = min(hit[0][0] + off, hit[0][1]), hit[0][3]
    card = piece is None or line.startswith('It helps check containment')
    if rx.startswith('LOG:'):
        log, names = rx[4:].split(); lg = open(f'{W}/logs/{log}.log', errors='replace').read(); got = [l.strip() for n_ in names.split(',') for l in lg.split('\n') if f'§TAKE_VERDICT {n_}=PASS' in l]
        ok = len(got) == len(names.split(',')); bad += not ok; around = ' / '.join(got)[:330]; frame = '%s/moment_%d.png' % (W, req); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '%.2f' % t, '-i', F, '-frames:v', '1', frame], check=True); around += ' | frame kept: ' + frame
    else:
        text = read(t, card, region[0] if region else None); ok = bool(re.search(rx, text, re.I)); bad += not ok
        m = re.search(rx, text, re.I); around = text[max(0, m.start() - 60):m.end() + 90] if m else text[:200]
    print(f'§MOMENT part={part} request={req} {"PASS" if ok else "FAIL"} at={int(t // 60)}:{t % 60:04.1f} voice="{line}" picture="{what}" read="{around}"')
subprocess.run(['rm', '-r', T])
print(f'§MOMENTS part={part} judged={len(Q)} ' + ('PASS' if not bad else f'FAIL not_passed={bad}'))
