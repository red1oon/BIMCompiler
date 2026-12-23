#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — FILM 11 (prompts/FILM_IMMERSIVE_SOFTWARE.md "# FILM 11"): the take in the REAL VS Code. A private virtual display (Xvfb :93, 1920x800; no session bus, no Wayland), a THROWAWAY profile, --disable-gpu, the
# add-on loaded from the bim-ootb tree given as OOTB, the Code Dictionary from CODE_FACTS_DICT (private; refused if unset). The developer's session is cases/01.vsc.js (every command in the integrated terminal, recorded by `script`).
# Run under: flock ~/.cache/jasad_heavy.lock nice -n 19 ionice -c3 ./shoot_vsc.sh. Read out/shots_vsc.log after every run.
set -u
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; OUT="$HERE/out${FILM_SUB:+/$FILM_SUB}"; WORK="$(cd "$OOTB" && pwd)"; PROF="$HOME/.cache/film_jasad_case/vscode"; DISP="${FILM_DISPLAY:-:93}"
: "${CODE_FACTS_DICT:?set CODE_FACTS_DICT to a private dictionary}"; export CODE_FACTS_DICT
BIN="${VSCODE_BIN:-/snap/code/current/usr/share/code/code}"; [ -x "$BIN" ] || { echo "§FILM_VSC REFUSED: no VS Code at $BIN"; exit 2; }
[ -z "$(git -C "$WORK" status --short)" ] || { echo "§FILM_VSC REFUSED: $WORK is not clean before the take"; exit 2; }
rm -rf "$PROF"; mkdir -p "$PROF/user/User/globalStorage" "$PROF/ext" "$OUT/stills"; rm -f "$OUT/shots_vsc.log" "$OUT/done.vsc" "$OUT/shoot.req" "$OUT/session.typescript" "$OUT"/stills/*.png "$OUT"/cmd_*.log
cat > "$PROF/user/User/settings.json" <<J
{ "window.zoomLevel": 1, "editor.fontSize": 17, "editor.fontFamily": "'DejaVu Sans Mono'", "editor.minimap.enabled": false, "breadcrumbs.enabled": false, "workbench.startupEditor": "none", "workbench.activityBar.location": "hidden",
  "workbench.statusBar.visible": false, "window.menuBarVisibility": "hidden", "window.commandCenter": false, "workbench.layoutControl.enabled": false, "editor.stickyScroll.enabled": false,
  "security.workspace.trust.enabled": false, "telemetry.telemetryLevel": "off", "update.mode": "none", "extensions.autoUpdate": false, "git.enabled": false, "workbench.tips.enabled": false,
  "editor.wordWrap": "off", "editor.lineNumbers": "on", "workbench.colorTheme": "Default Dark Modern", "chat.commandCenter.enabled": false, "editor.codeLens": false, "editor.inlayHints.enabled": "off",
  "editor.quickSuggestions": { "other": "off", "comments": "off", "strings": "off" }, "editor.suggestOnTriggerCharacters": false, "editor.parameterHints.enabled": false, "editor.autoClosingBrackets": "never", "editor.autoClosingQuotes": "never", "editor.autoIndent": "keep", "editor.formatOnType": false,
  "terminal.integrated.gpuAcceleration": "off", "terminal.integrated.fontFamily": "'DejaVu Sans Mono'", "terminal.integrated.fontSize": 17, "terminal.integrated.shellIntegration.enabled": false, "terminal.integrated.tabs.enabled": false, "terminal.integrated.enableVisualBell": false, "terminal.integrated.stickyScroll.enabled": false, "files.saveConflictResolution": "overwriteFileOnDisk" }
J
node -e "const fs=require('fs');fs.writeFileSync(process.argv[1]+'/user/User/globalStorage/storage.json',JSON.stringify({windowsState:{lastActiveWindow:{folder:'file://'+process.argv[2],uiState:{mode:1,x:0,y:0,width:1920,height:800}},openedWindows:[]}}));" "$PROF" "$WORK"
Xvfb $DISP -screen 0 1920x800x24 -nolisten tcp >/dev/null 2>&1 & XPID=$!; sleep 2
kill -0 $XPID 2>/dev/null || { echo "§FILM_VSC REFUSED: display $DISP is taken"; exit 2; }
echo "§FILM_VSC_TREE work=$WORK head=$(git -C "$WORK" rev-parse --short HEAD) dict=$CODE_FACTS_DICT profile=$PROF (throwaway) display=$DISP" >> "$OUT/shots_vsc.log"
( env -u ELECTRON_RUN_AS_NODE -u DBUS_SESSION_BUS_ADDRESS -u WAYLAND_DISPLAY -u XDG_RUNTIME_DIR DISPLAY=$DISP FILM_CASE="${FILM_CASE:-01}" FILM_OUT="$OUT" FILM_WORK="$WORK" CUDA_VISIBLE_DEVICES="" timeout 3600 "$BIN" --no-sandbox --disable-gpu --disable-workspace-trust --skip-welcome --skip-release-notes \
    --extensions-dir="$PROF/ext" --user-data-dir="$PROF/user" --extensionDevelopmentPath="$WORK/devtools/vscode/code-facts" --extensionDevelopmentPath="$HERE/dummy_ext" --extensionTestsPath="$HERE/vsc_suite.js" --remote-debugging-port=9343 "$WORK" >"$OUT/vsc_stdout.log" 2>&1 ) &
cpid=$!; n=0; sized=0
while [ ! -f "$OUT/done.vsc" ] && kill -0 $cpid 2>/dev/null; do
  if [ $sized -eq 0 ] && [ $((n % 20)) -eq 0 ]; then
    wid="$(DISPLAY=$DISP xdotool search --name 'Visual Studio Code' 2>/dev/null | tail -1)"
    if [ -n "$wid" ]; then DISPLAY=$DISP xdotool windowsize "$wid" 1920 800 windowmove "$wid" 0 0 2>/dev/null; sized=1; echo "§FILM_VSC_WINDOW id=$wid size=$(DISPLAY=$DISP xdotool getwindowgeometry "$wid" | tr '\n' ' ')" >> "$OUT/shots_vsc.log"; fi
  fi
  if [ -f "$OUT/shoot.req" ]; then
    name="$(cat "$OUT/shoot.req")"; DISPLAY=$DISP import -window root +repage "$OUT/stills/$name.png"; rm -f "$OUT/shoot.req"
  fi
  sleep 0.05; n=$((n+1))
done
sleep 1; kill $cpid 2>/dev/null; kill $XPID 2>/dev/null; pkill -9 -f -- "$PROF/user" 2>/dev/null
echo "§FILM_VSC_SHOOT stills=$(ls "$OUT/stills" | grep -c png) errors=$(grep -c FILM_ERROR "$OUT/shots_vsc.log") missing_boxes=$(grep -c FILM_BOX_MISSING "$OUT/shots_vsc.log") done=$([ -f "$OUT/done.vsc" ] && echo Y || echo N) tree_dirty=$(git -C "$WORK" status --short | wc -l)" | tee -a "$OUT/shots_vsc.log"
