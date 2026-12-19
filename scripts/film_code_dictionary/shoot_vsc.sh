#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — film 9 v4 (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 9 v4; copied from scripts/film_dev_setup/shoot.sh): the stills of the REAL VS Code. A private virtual display
# (Xvfb :97, 1920x1080; nothing appears on anyone's screen: no session bus, no Wayland), a THROWAWAY profile (the owner's VS Code profile and extensions are not touched), --disable-gpu,
# the Code Facts add-on loaded from the bim-ootb tree given as OOTB. vsc_suite.js (inside the editor) does each step and asks for a still. Build the dictionary for that tree first
# (node devtools/code-facts/code-facts.js dict). Usage: OOTB=<bim-ootb tree> ./shoot_vsc.sh. Read out/shots_vsc.log after every run.
set -u
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; OUT="$HERE/out"; WORK="$(cd "$OOTB" && pwd)"; PROF="$HOME/.cache/film_code_dict/vscode"; DISP=":97"
BIN="${VSCODE_BIN:-/snap/code/current/usr/share/code/code}"; [ -x "$BIN" ] || { echo "§FILM_VSC REFUSED: no VS Code at $BIN"; exit 2; }
rm -rf "$PROF"; mkdir -p "$PROF/user/User/globalStorage" "$PROF/ext" "$OUT/stills"; rm -f "$OUT/shots_vsc.log" "$OUT/done.vsc" "$OUT/shoot.req" "$OUT"/stills/v_*.png
# presentation only: large type for a phone screen, no chrome that is not the subject
cat > "$PROF/user/User/settings.json" <<'J'
{ "window.zoomLevel": 2, "editor.fontSize": 15, "editor.minimap.enabled": false, "breadcrumbs.enabled": false, "workbench.startupEditor": "none", "workbench.activityBar.location": "hidden",
  "workbench.statusBar.visible": false, "window.menuBarVisibility": "hidden", "window.commandCenter": false, "workbench.layoutControl.enabled": false, "editor.hover.delay": 100, "editor.stickyScroll.enabled": false,
  "security.workspace.trust.enabled": false, "telemetry.telemetryLevel": "off", "update.mode": "none", "extensions.autoUpdate": false, "git.enabled": false, "workbench.tips.enabled": false,
  "editor.wordWrap": "off", "editor.lineNumbers": "on", "workbench.colorTheme": "Default Dark Modern", "chat.commandCenter.enabled": false, "editor.codeLens": false, "editor.inlayHints.enabled": "off" }
J
node -e "const fs=require('fs');fs.writeFileSync(process.argv[1]+'/user/User/globalStorage/storage.json',JSON.stringify({windowsState:{lastActiveWindow:{folder:'file://'+process.argv[2],uiState:{mode:1,x:0,y:0,width:1920,height:1080}},openedWindows:[]}}));" "$PROF" "$WORK"
Xvfb $DISP -screen 0 1920x1080x24 -nolisten tcp >/dev/null 2>&1 & XPID=$!; sleep 2
echo "§FILM_VSC_TREE work=$WORK head=$(git -C "$WORK" rev-parse --short HEAD) profile=$PROF (throwaway) display=$DISP" >> "$OUT/shots_vsc.log"
( env -u ELECTRON_RUN_AS_NODE -u DBUS_SESSION_BUS_ADDRESS -u WAYLAND_DISPLAY -u XDG_RUNTIME_DIR DISPLAY=$DISP FILM_OUT="$OUT" FILM_WORK="$WORK" CUDA_VISIBLE_DEVICES="" nice -n 19 ionice -c3 timeout 300 "$BIN" --no-sandbox --disable-gpu --disable-workspace-trust --skip-welcome --skip-release-notes \
    --extensions-dir="$PROF/ext" --user-data-dir="$PROF/user" --extensionDevelopmentPath="$WORK/devtools/vscode/code-facts" --extensionDevelopmentPath="$HERE/dummy_ext" --extensionTestsPath="$HERE/vsc_suite.js" "$WORK" >"$OUT/vsc_stdout.log" 2>&1 ) &
cpid=$!; n=0
while [ ! -f "$OUT/done.vsc" ] && [ $n -lt 2600 ]; do
  if [ -f "$OUT/shoot.req" ]; then
    name="$(cat "$OUT/shoot.req")"
    geo="$(DISPLAY=$DISP xwininfo -root -tree 2>/dev/null | grep -E 'Visual Studio Code' | grep -oE '[0-9]+x[0-9]+\+[0-9]+\+[0-9]+' | sort -t x -k1 -n | tail -1)"   # the editor's own window, as film 4 crops it
    DISPLAY=$DISP import -window root -crop "$geo" +repage "$OUT/stills/$name.png"
    echo "§FILM_STILL name=$name geometry=$geo bytes=$(stat -c %s "$OUT/stills/$name.png" 2>/dev/null)" >> "$OUT/shots_vsc.log"; rm -f "$OUT/shoot.req"
  fi
  sleep 0.1; n=$((n+1))
done
sleep 1; kill $cpid 2>/dev/null; kill $XPID 2>/dev/null; pkill -9 -f -- "$PROF/user" 2>/dev/null
echo "§FILM_VSC_SHOOT stills=$(ls "$OUT/stills" | grep -c '^v_') errors=$(grep -c FILM_ERROR "$OUT/shots_vsc.log") done=$([ -f "$OUT/done.vsc" ] && echo Y || echo N)" | tee -a "$OUT/shots_vsc.log"
