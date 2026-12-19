#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Civil Works FILM 3 (planning) witness, prompts/FILM_CIVILWORKS_PLANNING_RESUME.md §4 step 7. READ every §PLAN_FILM_CHECK line; a check that judged nothing prints INCONCLUSIVE, never PASS.
#   THE ISSUE it proves/disproves: is every spoken number traceable to a recorder/builder log line, are the cards where the plan says, is the picture whole, is the voice level and gap in bounds,
#   and does no name other than "Civil Works" appear in the film's scripts, cards and narration?
# usage: CW_BEATS=beats_plan python3 witness_plan_film.py <builddir> <film.mp4>
import sys, os, re, json, subprocess, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
B, FILM = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
BT = importlib.import_module('beats_plan')
bad = 0; judged = 0
def say(name, ok, detail, inconclusive=False):
    global bad, judged
    if inconclusive: print(f'§PLAN_FILM_CHECK {name} INCONCLUSIVE {detail}'); bad += 1; return
    judged += 1; bad += 0 if ok else 1; print(f'§PLAN_FILM_CHECK {name} {"PASS" if ok else "FAIL"} {detail}')
def run(*a): r = subprocess.run(a, capture_output=True, text=True); return r.stdout + r.stderr
F = json.load(open(f'{B}/facts.json')); plan = json.load(open(f'{B}/plan_video.json'))
# 1 every voiced line: no typed digit; every {fact} exists; every fact value is found in its named source (the file text itself)
rows = [l.rstrip('\n').split('\t') for l in open(f'{B}/narr.tsv')]
dig = [r[0] for r in rows if re.search(r'\d', r[4] + r[5])]
say('no-digit-in-voice', not dig and bool(rows), f'rows={len(rows)} rows_with_digit={dig}', inconclusive=not rows)
used = set(m for it in BT.ITEMS for k in ('short', 'detail') for m in re.findall(r'\{(?:fact:)?([a-z0-9_]+)\}', it[2].get(k, '')))
say('facts-exist', used <= set(F), f'used={len(used)} missing={sorted(used - set(F))}', inconclusive=not used)
TAKE, BUILD = open(BT.TAKE_LOG).read(), open(BT.BUILD_LOG).read(); miss = []
for fid in sorted(used):
    src = F[fid]['src']; m = re.match(r'(\S+)\s+/(.*)/$', src)
    if m and os.path.exists(m.group(1)):
        if not re.search(m.group(2), open(m.group(1)).read(), re.S): miss.append(fid)
    elif not re.match(r'\S+\.(log|json)', src.split()[0]) and not src.startswith('/'): pass
    elif not os.path.exists(src.split()[0]): miss.append(fid)
say('every-fact-in-its-log', not miss, f'checked={len(used)} not_found={miss}', inconclusive=not used)
# 2 cards present at their times: the frame at each card segment's middle equals the card image (mean abs diff)
for p in plan:
    if p['kind'] not in ('card', 'png'): continue
    t = p['start'] + p['frames'] / 24 / 2
    fr = f'{B}/_w_{p["name"]}.png'; run('ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.3f}', '-i', FILM, '-frames:v', '1', '-vf', 'scale=1920:1080', fr)
    d = run('compare', '-metric', 'MAE', fr, f'{B}/img/{p["name"]}.png', 'null:').split('(')[-1].rstrip(')\n ')
    try: v = float(d)
    except ValueError: v = 1.0
    say(f'card-{p["name"]}', v < 0.03, f'at={t:.1f}s mae={v:.4f}')
# 3 frames: the film has the silent picture's frames
nf = lambda f: int(run('ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream.nb_read_frames' if False else 'stream=nb_read_frames', '-of', 'csv=p=0', f).strip() or 0)
a, b = nf(FILM), nf(f'{B}/silent.mp4'); say('frame-count', a == b == sum(p['frames'] for p in plan), f'film={a} silent={b} plan={sum(p["frames"] for p in plan)}')
# the recording's range ends are inside the take
bad_r = []; chk = 0
for it in BT.ITEMS:
    if it[0] != 'sub': continue
    dur = float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', it[2]['src']).strip() or 0)   # each range against ITS OWN recording (the take, or the dashboard clip)
    for r in it[2]['ranges']:
        chk += 1
        if not (0 <= r[0] < r[1] <= dur): bad_r.append((it[1], r[0], r[1], dur))
say('ranges-inside-recording', not bad_r and chk > 0, f'ranges={chk} outside={bad_r}', inconclusive=chk == 0)
# the dashboard leg: its range is cut at the recorder's own beat times, its facts are the film-one tiles, and no 4D/5D link or button was recorded or named
dl = open(BT.DASH_LOG).read(); dr = [it for it in BT.ITEMS if it[1] == 'dash']
okd = bool(dr) and bool(re.search(r'§DASH_TILE source=sqlite tile=total_projects value=\d+', dl)) and 'dash_pageerrors=0' in dl and dr[0][2]['ranges'][0][0] == BT._DB.get('dash_top')
say('dashboard-leg', okd, f"range={dr[0][2]['ranges'] if dr else None} beats={BT._DB} pageerrors0={'dash_pageerrors=0' in dl}", inconclusive=not dr)
dtxt = ' '.join(str(it[2]) for it in BT.ITEMS if it[1] in ('ch7', 'dash'))
no4d = bool(dtxt) and not re.search(r'4d5d|4D ?/ ?5D|4D and 5D', dtxt, re.I)
say('dashboard-no-4d5d', no4d, 'no 4D5D link, button or word in the dashboard chapter items')
# 4 longest silence <= 7 s ; loudness -16 +- 1 LUFS
sil = run('ffmpeg', '-hide_banner', '-nostats', '-i', FILM, '-af', 'silencedetect=n=-40dB:d=2', '-f', 'null', '-'); ds = [float(x) for x in re.findall(r'silence_duration: ([\d.]+)', sil)]
say('longest-silence', (max(ds) if ds else 0) <= 7.0, f'longest={max(ds) if ds else 0:.2f}s gaps_over_2s={len(ds)}')
eb = run('ffmpeg', '-hide_banner', '-nostats', '-i', FILM, '-af', 'ebur128=peak=true', '-f', 'null', '-'); m = re.findall(r'I:\s+(-?[\d.]+) LUFS', eb); lufs = float(m[-1]) if m else None
say('loudness', lufs is not None and abs(lufs + 16) <= 1.0, f'I={lufs} LUFS (target -16 +- 1)', inconclusive=lufs is None)
# 5 names: only "Civil Works"
BAN = re.compile(r'jelapang|jkr\b|bwdb|sysnova|pjam|kazi|jamalpur|bangladesh water|public works department|pwd\b|gardenworld|fertilizer', re.I)
txt = ''.join(open(p, encoding='utf-8').read() for p in (f'{HERE}/beats_plan.py', f'{HERE}/cards_plan.py', f'{B}/narr.tsv') )
hits = sorted(set(m.group(0).lower() for m in BAN.finditer(re.sub(r'(?m)^#.*$', '', txt))))
say('names', not hits, f'banned_names_in_script_cards_narration={hits}')
print(f'§PLAN_FILM_VERDICT {"PASS" if bad == 0 else "FAIL"} judged={judged} failed={bad}')
sys.exit(1 if bad else 0)
