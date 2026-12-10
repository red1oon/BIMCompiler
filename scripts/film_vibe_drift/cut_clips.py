#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_VIBE_DRIFT.md (clips red1 recorded 2026-12-10). Cuts each recording to the words in the spec and keeps only
# FULL-SCREEN player frames: screen-recorder edges show the YouTube page, the "exit full screen" toast (top) and the play icon (~0.9 s after a toggle).
# Audio runs [a, b] unbroken; the picture is built from pieces (t0, t1, crop) and any gap holds the nearest frame (start/end/joins).
# Full-screen spans measured by fs.py (scratch; §FS spans in the spec), word times by faster-whisper (words_small.log). Output never committed:
# ~/Videos/film_assets/drift_clips/<name>.mp4. Read the §CUT lines, then the §CUT_ASR check, before any cut is used.
import os, subprocess
V = os.path.expanduser('~/Videos/'); O = os.path.expanduser('~/Videos/film_assets/drift_clips/')
FS = '1511:850:204:80'          # full-screen player minus toast band (top 80) and the controls + like/share icons (below 930); 16:9
AR = 'crop=1920:730:0:175,pad=1920:1080:0:175'   # Ariane upload: split-screen band only (its own caption strip above is cut), letterboxed
KW = '1278:719:86:202'          # windowed player (measured: Karpathy 22 s frame; same rect on the Beck 1.0 s frame)
CUTS = [  # name, recording, audio a, audio b, picture pieces
 ('H_HAL_HumanError',      '09.30.59', 2.55, 21.4, [(3.0, 21.4, FS)]),
 ('G_Challenger_Throttle', '09.28.34', 3.0, 20.8, [(4.4, 20.8, FS)]),
 ('I_Chernobyl_3point6',   '09.33.00', 5.6, 11.6, [(5.6, 11.6, FS)]),
 ('J_Ariane5_501',         '09.38.30', 3.2, 20.0, [(3.2, 20.0, AR)]),
 ('Go_LeeSedol_GameEnded', '09.43.20', 3.0, 16.9, [(3.0, 16.9, FS)]),
 ('F_WarGames_NotToPlay',  '09.25.48', 3.4, 19.4, [(3.4, 19.4, FS)]),
 ('C_Beck_CoversThemUp',   '10.03.09', 1.1, 7.1,  [(1.75, 7.1, FS)]),   # 0.65 s hold (Beck is small in frame); the windowed piece showed the player bar
 ('B_Feynman_IceWater',    '10.03.56', 2.6, 32.5, [(2.95, 32.1, FS)]),   # starts at 'I took', picture after the play icon (raw 2.2-2.6)
 ('D_Karpathy_RaiseFloor', '10.04.57', 8.2, 23.6, [(8.2, 20.9, FS), (21.4, 23.6, KW)]),
 ('E_Hipp_MCDC',           '10.07.39', 2.8, 16.7, [(3.4, 16.7, FS)]),
]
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
