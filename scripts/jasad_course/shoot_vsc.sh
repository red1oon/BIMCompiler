#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — SCOPE: bim-compiler prompts/JASAD_ROADMAP.md H6 (the VS Code pictures of the course book). Adapted from scripts/film_jasad_tutorial/shoot_vsc.sh: the stills of the REAL VS Code on a private virtual display
# (Xvfb on its OWN display number :91, 1920x1080; no session bus, no Wayland: nothing appears on anyone's screen), a THROWAWAY profile, --disable-gpu, the add-on loaded from the bim-ootb tree. ONE run at a time.
# Usage: OOTB=<bim-ootb tree> DICT=<a code dictionary file> JSON=<exercises.json> OUTDIR=<folder for the stills and the log> ./shoot_vsc.sh     Read $OUTDIR/shots_vsc.log after every run.
set -u
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; OUT="$OUTDIR"; REAL="$(cd "$OOTB" && pwd)"; PROF="$(mktemp -d /tmp/jasad-course-vsc-XXXXXX)"; DISP=":91"
BIN="${VSCODE_BIN:-/snap/code/current/usr/share/code/code}"; [ -x "$BIN" ] || { echo "§JASAD_VSC REFUSED: no VS Code at $BIN"; exit 2; }
WORK="$PROF/bim-ootb"; ln -s "$REAL" "$WORK"   # the folder is opened under a plain name: the Explorer and the title show "bim-ootb", not the name of a scratch worktree
mkdir -p "$PROF/user/User/globalStorage" "$PROF/ext" "$OUT/stills"; rm -f "$OUT/shots_vsc.log" "$OUT/done.vsc" "$OUT/shoot.req" "$OUT"/stills/*.png
cat > "$PROF/user/User/settings.json" <<J
{ "window.zoomLevel": 1, "editor.fontSize": 15, "editor.minimap.enabled": false, "breadcrumbs.enabled": false, "workbench.startupEditor": "none", "workbench.activityBar.location": "hidden",
  "workbench.statusBar.visible": false, "window.menuBarVisibility": "hidden", "window.commandCenter": false, "workbench.layoutControl.enabled": false, "editor.hover.delay": 100, "editor.stickyScroll.enabled": false,
  "security.workspace.trust.enabled": false, "telemetry.telemetryLevel": "off", "update.mode": "none", "extensions.autoUpdate": false, "git.enabled": false, "workbench.tips.enabled": false,
  "editor.wordWrap": "off", "editor.lineNumbers": "on", "workbench.colorTheme": "Default Light Modern", "chat.commandCenter.enabled": false, "editor.codeLens": false, "editor.inlayHints.enabled": "off" }
J
node -e "const fs=require('fs');fs.writeFileSync(process.argv[1]+'/user/User/globalStorage/storage.json',JSON.stringify({windowsState:{lastActiveWindow:{folder:'file://'+process.argv[2],uiState:{mode:1,x:0,y:0,width:1920,height:1080}},openedWindows:[]}}))" "$PROF" "$WORK"
Xvfb $DISP -screen 0 1920x1080x24 -nolisten tcp >/dev/null 2>&1 & XPID=$!; sleep 2
echo "§JASAD_VSC_TREE work=$WORK head=$(git -C "$REAL" rev-parse --short HEAD) profile=$PROF (throwaway, removed at the end) display=$DISP" >> "$OUT/shots_vsc.log"
( env -u ELECTRON_RUN_AS_NODE -u DBUS_SESSION_BUS_ADDRESS -u WAYLAND_DISPLAY -u XDG_RUNTIME_DIR DISPLAY=$DISP FILM_OUT="$OUT" FILM_WORK="$WORK" FILM_JSON="$JSON" CODE_FACTS_DICT="$DICT" CUDA_VISIBLE_DEVICES="" \
    nice -n 19 ionice -c3 timeout 420 "$BIN" --no-sandbox --disable-gpu --disable-workspace-trust --skip-welcome --skip-release-notes \
    --extensions-dir="$PROF/ext" --user-data-dir="$PROF/user" --extensionDevelopmentPath="$WORK/devtools/vscode/code-facts" --extensionDevelopmentPath="$HERE/../film_jasad_tutorial/dummy_ext" --extensionTestsPath="$HERE/vsc_suite.js" "$WORK" >"$OUT/vsc_stdout.log" 2>&1 ) &
cpid=$!; n=0; sized=0
while [ ! -f "$OUT/done.vsc" ] && [ $n -lt 4000 ]; do
  if [ $sized -eq 0 ] && [ $((n % 10)) -eq 0 ]; then
    wid="$(DISPLAY=$DISP xdotool search --name 'Visual Studio Code' 2>/dev/null | tail -1)"
    if [ -n "$wid" ]; then DISPLAY=$DISP xdotool windowsize "$wid" 1920 1080 windowmove "$wid" 0 0 2>/dev/null; sized=1; echo "§JASAD_VSC_WINDOW id=$wid" >> "$OUT/shots_vsc.log"; fi
  fi
  if [ -f "$OUT/type.req" ]; then
    wid="$(DISPLAY=$DISP xdotool search --name 'Visual Studio Code' 2>/dev/null | tail -1)"
    DISPLAY=$DISP xdotool mousemove 960 700; [ -n "$wid" ] && DISPLAY=$DISP xdotool windowfocus "$wid" 2>/dev/null
    DISPLAY=$DISP xdotool type --delay 90 --clearmodifiers -- "$(cat "$OUT/type.req")"; DISPLAY=$DISP xdotool mousemove 1850 8
    echo "§JASAD_VSC_TYPED text=$(cat "$OUT/type.req")" >> "$OUT/shots_vsc.log"; rm -f "$OUT/type.req"
  fi
  if [ -f "$OUT/shoot.req" ]; then
    name="$(cat "$OUT/shoot.req")"
    DISPLAY=$DISP import -window root +repage "$OUT/stills/$name.png"
    echo "§JASAD_VSC_STILL name=$name bytes=$(stat -c %s "$OUT/stills/$name.png" 2>/dev/null)" >> "$OUT/shots_vsc.log"; rm -f "$OUT/shoot.req"
  fi
  sleep 0.1; n=$((n+1))
done
sleep 1; kill $cpid 2>/dev/null; kill $XPID 2>/dev/null; pkill -9 -f -- "$PROF/user" 2>/dev/null; rm -rf "$PROF"
echo "§JASAD_VSC_SHOOT stills=$(ls "$OUT/stills" | grep -c png) errors=$(grep -c FILM_ERROR "$OUT/shots_vsc.log") done=$([ -f "$OUT/done.vsc" ] && echo Y || echo N)" | tee -a "$OUT/shots_vsc.log"
