#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — Civil Works film v3: the ERP's own BOQ workbook (the .xlsx the Excel Report pill wrote, rec_v3.js erp leg) opened in a REAL spreadsheet app
#   (LibreOffice Calc) on a virtual display (Xvfb, no D-Bus: nothing appears on the owner's screen), recorded with ffmpeg while xdotool flips the sheet tabs
#   and zooms. Spec: prompts/FILM_CIVILWORKS_ERP_LIBERO.md §10. READ <out>/calc.log: the §CALC_BEAT lines (seconds into calc.mp4) are the cut list.
# usage: scripts/film_cw/rec_calc.sh <workbook.xlsx> <outdir>
set -u
XLSX="$(readlink -f "$1")"; OUT="$(readlink -f "$2")"; mkdir -p "$OUT"; LOG="$OUT/calc.log"; : > "$LOG"
DISP=:97; PROF="$OUT/lo_profile"; rm -rf "$PROF"; mkdir -p "$PROF/user"
# a fresh profile: no tip-of-the-day / first-start wizard, OOXML formulas always recalculated on load (the file carries formulas, the values are Calc's own)
cat > "$PROF/user/registrymodifications.xcu" <<'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<oor:items xmlns:oor="http://openoffice.org/2001/registry" xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<item oor:path="/org.openoffice.Office.Common/Misc"><prop oor:name="ShowTipOfTheDay" oor:op="fuse"><value>false</value></prop></item>
<item oor:path="/org.openoffice.Office.Common/Misc"><prop oor:name="FirstRun" oor:op="fuse"><value>false</value></prop></item>
<item oor:path="/org.openoffice.Setup/Office"><prop oor:name="ooSetupInstCompleted" oor:op="fuse"><value>true</value></prop></item>
<item oor:path="/org.openoffice.Office.Calc/Formula/Load"><prop oor:name="OOXMLRecalcMode" oor:op="fuse"><value>0</value></prop></item>
<item oor:path="/org.openoffice.Office.Common/Misc"><prop oor:name="ShowDonation" oor:op="fuse"><value>false</value></prop></item>
<item oor:path="/org.openoffice.Office.Linguistic/SpellChecking"><prop oor:name="IsSpellAuto" oor:op="fuse"><value>false</value></prop></item>
</oor:items>
EOF
say() { echo "$1" | tee -a "$LOG"; }
T0=0; beat() { local now; now=$(date +%s.%N); say "§CALC_BEAT id=$1 t=$(echo "$now - $T0" | bc)"; }
Xvfb $DISP -screen 0 1920x1080x24 -nolisten tcp >/dev/null 2>&1 & XP=$!; sleep 1.5
export DISPLAY=$DISP
env -u DBUS_SESSION_BUS_ADDRESS soffice --calc --norestore --nologo -env:UserInstallation=file://"$PROF" "$XLSX" >/dev/null 2>&1 & LP=$!
W=""; for i in $(seq 1 90); do W=$(xdotool search --onlyvisible --name "$(basename "$XLSX")" 2>/dev/null | head -1); [ -n "$W" ] && break; sleep 1; done
if [ -z "$W" ]; then say "§CALC_ERR no Calc window"; kill $LP $XP 2>/dev/null; exit 2; fi
xdotool windowmove "$W" 0 0; xdotool windowsize "$W" 1920 1080; xdotool windowactivate --sync "$W" 2>/dev/null; xdotool windowfocus --sync "$W"; sleep 3
say "§CALC_WINDOW id=$W name=\"$(xdotool getwindowname "$W")\""
ffmpeg -v error -y -f x11grab -video_size 1920x1080 -framerate 24 -draw_mouse 1 -i $DISP -c:v libx264 -crf 17 -pix_fmt yuv420p "$OUT/calc.mp4" & FP=$!
T0=$(date +%s.%N); sleep 0.6
k() { xdotool key --window "$W" --clearmodifiers "$@"; }
zoom() { for i in $(seq 1 "$2"); do xdotool keydown ctrl click "$1" keyup ctrl; sleep 0.25; done; }   # 4 = in, 5 = out (Ctrl + wheel)
mv() { xdotool key --window "$W" --delay 70 --repeat "$2" "$1"; sleep 0.4; }   # the cell cursor walks (the Name Box jump did not scroll the view under Xvfb)
k ctrl+Home; sleep 0.3
beat cover; sleep 3
beat input; k ctrl+Page_Down; sleep 3.2
beat process; k ctrl+Page_Down; sleep 1; xdotool mousemove 900 500; zoom 4 2; sleep 2.6; zoom 5 2
k ctrl+Page_Down; sleep 0.4                                          # Reference (the legacy template's spare sheet)
beat output; k ctrl+Page_Down; sleep 1; k ctrl+Home; xdotool mousemove 700 420; zoom 4 3; sleep 3.0
beat summary_total; mv Right 7; mv Down 15; sleep 2.4                      # H16: TOTAL carried to the form of tender
beat bill4; mv Left 7; mv Down 23; sleep 1.2; xdotool mousemove 900 600; sleep 1.8   # A39: BILL No. 4 — GEOTECHNICAL
beat piles; mv Right 5; mv Down 1; sleep 3.0                               # F40: CW-GT-01 quantity
beat bill4_total; mv Right 2; mv Down 7; sleep 2.4                          # H47: Total Bill No. 4 carried to summary
beat zoom_out; zoom 5 3; k ctrl+Home; sleep 2
beat end; sleep 0.6
kill -INT $FP; wait $FP 2>/dev/null
say "§CALC_CLIP $OUT/calc.mp4 frames=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$OUT/calc.mp4")"
kill $LP 2>/dev/null; sleep 1; kill -9 $LP 2>/dev/null; kill $XP 2>/dev/null
