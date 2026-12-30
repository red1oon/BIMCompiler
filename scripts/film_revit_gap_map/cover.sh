#!/bin/bash
# ⚠ DO NOT REMOVE — film "The Gap Map": put the cover card (cover.py, 4 s, faded, silent) in front of a finished cut. No take and no voice is made again. READ logs/cover.log; the exit code is not evidence.
# usage: bash cover.sh draft1 draft2      (reads ~/Videos/_drafts/Revit_Gap_Map_EN_<from>_2026-12-30.mp4, writes <to> and its _phone copy)
set -e
H=$(cd "$(dirname "$0")" && pwd); W=${GAP:-$HOME/.cache/rvt_bridge/runs/film_gap_map}; L=$W/logs/cover.log; D=$HOME/Videos/_drafts; A=$D/Revit_Gap_Map_EN_$1_2026-12-30.mp4; B=$D/Revit_Gap_Map_EN_$2_2026-12-30.mp4; S=4
C="$HOME/.cache/rvt_bridge/calm.sh systemd-run --user --scope -q -p MemoryMax=8G -p MemorySwapMax=0 nice -n 15"
[ -e "$A" ] || { echo "§COVER_FAIL no $A"; exit 1; }; [ -e "$B" ] && { echo "§COVER_FAIL $B exists"; exit 1; }
python3 $H/cover.py $W > $L; grep -q "§COVER .*PASS" $L || { cat $L; exit 1; }
$C ffmpeg -v error -y -loop 1 -t $S -i $W/card_cover.png -f lavfi -t $S -i anullsrc=r=48000:cl=stereo -i "$A" -filter_complex "[0:v]scale=1920:1080,setsar=1,fps=24,format=yuv420p,fade=t=in:st=0:d=0.4,fade=t=out:st=3.6:d=0.4[c];[2:v]setsar=1,fps=24,format=yuv420p[m];[2:a]aformat=sample_rates=48000:channel_layouts=stereo[x];[c][1:a][m][x]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k -movflags +faststart "$B" >> $L 2>&1
$C ffmpeg -v error -y -i "$B" -vf scale=1280:-2 -c:v libx264 -crf 24 -c:a aac -b:a 128k -movflags +faststart "${B%.mp4}_phone.mp4" >> $L 2>&1
$C python3 - "$A" "$B" $W/card_cover.png $S >> $L 2>&1 <<'P'
import sys, subprocess, numpy as np
from PIL import Image
A, B, card, S = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
def frame(f, t):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(t), '-i', f, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '480x270', '-'], capture_output=True).stdout
    return np.frombuffer(r, np.uint8).astype(float) if len(r) == 480 * 270 * 3 else None
c = np.asarray(Image.open(card).convert('RGB').resize((480, 270))).astype(float).ravel(); f2 = frame(B, 2.0); da, db = dur(A), dur(B)
d_cover = None if f2 is None else float(np.abs(f2 - c).mean()); marks = [10.0, 60.0, 120.0]; d_body = [None if frame(A, t) is None or frame(B, t + S) is None else float(np.abs(frame(A, t) - frame(B, t + S)).mean()) for t in marks]
d_red = float(np.abs(frame(A, 10.0) - frame(B, 10.0)).mean())   # the control that can fail: with no shift the two cuts must NOT agree
ok = d_cover is not None and d_cover < 4 and all(x is not None and x < 4 for x in d_body) and abs(db - da - S) < 0.15 and d_red > 4
print('§COVER_CHECK cover_frame_off_card=%s body_frames_off_first_cut=%s (marks %s s) red_unshifted=%.1f duration %.2f -> %.2f (+%.2f, wanted +%.0f) verdict=%s' % (None if d_cover is None else round(d_cover, 2), [None if x is None else round(x, 2) for x in d_body], marks, d_red, da, db, db - da, S, 'PASS' if ok else 'FAIL' if d_cover is not None else 'INCONCLUSIVE'))
P
cat $L
