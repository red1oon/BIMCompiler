#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_HOLY_GRAIL.md §CL1/§CUT (clips red1 recorded 2026-12-10). Copied from scripts/film_vibe_drift/cut_clips.py.
# Audio runs [a, b] unbroken; the picture is built from pieces (t0, t1, crop) and any gap holds the nearest frame. Word times: faster-whisper
# small.en (§RAW_ASR in the spec); player-controls span measured by §HG_CTRL (red progress bar visible 0.25-1.25 s in 12.14.29).
# Output never committed: ~/Videos/film_assets/holy_grail_clips/<name>.mp4. Read the §CUT lines, then §CUT_ASR, before any cut is used.
import os, subprocess
V = os.path.expanduser('~/Videos/'); O = os.path.expanduser('~/Videos/film_assets/holy_grail_clips/'); os.makedirs(O, exist_ok=True)
KW = '1278:719:86:202'          # windowed YouTube player (same rect as film 3; Bridge of Death frames 0.3 s and 13.1 s)
FS = '1880:1058:20:22'          # full-screen player minus the thin top strip (cropdetect y=14 on dark frames); 16:9
JB = '1670:940:125:0'           # 13.02.31: controls bar visible 1.5-6.0 s (§J2_CTRL, red bar y 990-1010) -> keep the top 940 rows; 16:9
CUTS = [  # name, recording, audio a, audio b, picture pieces
 ('A_MontyPython_BridgeOfDeath', '12.14.29', 0.55, 13.20, [(1.50, 13.20, KW)]),   # picture after the controls bar hides (§HG_CTRL)
 ('J1_Jobs2007_OneDevice',       '12.49.15', 9.40, 20.55, [(9.40, 20.55, FS)]),   # "Are you getting it? … This is one device."
 ('K2_LocalFirst_EncryptedBlobs', '13.00.49', 9.20, 28.75, [(9.20, 28.75, FS)]),  # "So this is again something … from one device to another."
 ('J2a_Jobs2007_RunsOSX',        '13.02.31', 0.45, 7.45, [(1.50, 7.45, JB)]),     # picture from 1.5 s (0-1.25 s windowed, §FS); "Now, how do we do this? … iPhone runs OS X."
 ('J2b_Jobs2007_EverythingWeNeed', '13.02.31', 16.80, 24.85, [(16.80, 24.85, JB)]),  # "why would we want … everything we need." (pause 7.45-16.8 cut)
]
JOINS = [('J2_Jobs2007_RunsOSX', ['J2a_Jobs2007_RunsOSX', 'J2b_Jobs2007_EverythingWeNeed'])]   # one guest card, two audio pieces
for name, rec, a, b, pieces in CUTS:
    src = f'{V}simplescreenrecorder-2026-12-10_{rec}.mp4'; out = f'{O}{name}.mp4'
    fc, labels, cur = [], [], a
    for k, (t0, t1, crop) in enumerate(pieces):
        pre = t0 - cur   # hold this piece's first frame over any gap before it
        last = k == len(pieces) - 1   # the end hold goes on the LAST piece itself: a tpad after concat is ignored (measured: Feynman 0.37 s short)
        fc.append(f"[0:v]trim=start={t0}:end={t1},setpts=PTS-STARTPTS,{crop if crop.startswith('crop=') else 'crop=' + crop},scale=1920:1080,setsar=1,fps=30"
                  + ',tpad=' + ':'.join(([f'start_mode=clone:start_duration={pre:.3f}'] if pre > 0.01 else [])   # ONE tpad: a second chained
                                        + ([f'stop_mode=clone:stop_duration={max(b - t1, 0) + 1.0:.3f}'] if last else []) or ['start_duration=0'])  # tpad is ignored (measured)
                  + f"[p{k}]")
        labels.append(f'[p{k}]'); cur = t1
    post = b - cur
    # concat n=1 drops the tpad hold (measured), so a single piece goes through 'null'
    fc.append(''.join(labels) + (f"concat=n={len(labels)}:v=1:a=0" if len(labels) > 1 else 'null') + f",trim=duration={b-a:.3f}[v]")
    fc.append(f"[0:a]atrim=start={a}:end={b},asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st={b-a-0.12:.3f}:d=0.12[a]")
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[a]',
                        '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', out], capture_output=True, text=True)
    held = (pieces[0][0] - a) + sum(max(0, pieces[i+1][0] - pieces[i][1]) for i in range(len(pieces)-1)) + max(0, b - pieces[-1][1])
    print(f'§CUT {name} rec={rec} a={a} b={b} dur={b-a:.2f} pieces={len(pieces)} held={held:.2f}s rc={r.returncode} {r.stderr[-300:].strip()}')
for name, parts in JOINS:
    ins = sum([['-i', f'{O}{p}.mp4'] for p in parts], [])
    fc = ''.join(f'[{i}:v][{i}:a]' for i in range(len(parts))) + f'concat=n={len(parts)}:v=1:a=1[v][a]'
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y'] + ins + ['-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '16',
                        '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', f'{O}{name}.mp4'], capture_output=True, text=True)
    print(f'§CUT_JOIN {name} parts={len(parts)} rc={r.returncode} {r.stderr[-200:].strip()}')

