#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — JASAD tutorial series (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES"; from scripts/film_touch_panel/shoot_vsc.sh): the stills of the REAL VS Code for episode EP. A private virtual display
# (Xvfb :88, 1920x1080; no session bus, no Wayland: nothing appears on anyone's screen), a THROWAWAY profile (the owner's VS Code profile and extensions are not touched), --disable-gpu. The add-on is loaded from the bim-ootb
# tree given as OOTB; for an episode with a file episodes/NN.install the add-on is PACKED and INSTALLED into the throwaway profile instead (the real install of episode 1) and its own output kept as out/epNN/cmd_install.log.
# vsc_suite.js (inside the editor) runs episodes/NN.vsc.js and asks for a still per step. Usage: EP=NN OOTB=<bim-ootb tree> ./shoot_vsc.sh. Read out/epNN/shots_vsc.log after every run.
set -u
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; OUT="$HERE/out/ep$EP"; WORK="$(cd "$OOTB" && pwd)"; PROF="$HOME/.cache/film_jasad_tutorial/vscode$EP"; DISP=":88"
BIN="${VSCODE_BIN:-/snap/code/current/usr/share/code/code}"; CLI="$(dirname "$BIN")/bin/code"; [ -x "$BIN" ] || { echo "§FILM_VSC REFUSED: no VS Code at $BIN"; exit 2; }
rm -rf "$PROF"; mkdir -p "$PROF/user/User/globalStorage" "$PROF/ext" "$OUT/stills"; rm -f "$OUT/shots_vsc.log" "$OUT/done.vsc" "$OUT/shoot.req" "$OUT"/stills/*.png
cat > "$PROF/user/User/settings.json" <<J
{ "window.zoomLevel": ${ZOOM:-1}, "editor.fontSize": 15, "editor.minimap.enabled": false, "breadcrumbs.enabled": false, "workbench.startupEditor": "none", "workbench.activityBar.location": "hidden",
  "workbench.statusBar.visible": false, "window.menuBarVisibility": "hidden", "window.commandCenter": false, "workbench.layoutControl.enabled": false, "editor.hover.delay": 100, "editor.stickyScroll.enabled": false,
  "security.workspace.trust.enabled": false, "telemetry.telemetryLevel": "off", "update.mode": "none", "extensions.autoUpdate": false, "git.enabled": false, "workbench.tips.enabled": false,
  "editor.wordWrap": "off", "editor.lineNumbers": "on", "workbench.colorTheme": "Default Dark Modern", "chat.commandCenter.enabled": false, "editor.codeLens": false, "editor.inlayHints.enabled": "off" }
J
node -e "const fs=require('fs');fs.writeFileSync(process.argv[1]+'/user/User/globalStorage/storage.json',JSON.stringify({windowsState:{lastActiveWindow:{folder:'file://'+process.argv[2],uiState:{mode:1,x:0,y:0,width:1920,height:1080}},openedWindows:[]}}));" "$PROF" "$WORK"
DEVEXT="--extensionDevelopmentPath=$WORK/devtools/vscode/code-facts"
if [ -f "$HERE/episodes/$EP.install" ]; then
  DEVEXT=""; VSIX="$WORK/devtools/vscode/dist/code-facts-0.1.0.vsix"; ( cd "$WORK" && rm -f "$VSIX" && nice -n 19 node devtools/vscode/pack.js > "$OUT/pack.out" 2>&1 )
  { echo '$ node devtools/vscode/pack.js'; cat "$OUT/pack.out"; echo '§EXIT 0'; } > "$OUT/cmd_pack.log"
  ( cd "$WORK" && env -u ELECTRON_RUN_AS_NODE -u DBUS_SESSION_BUS_ADDRESS -u WAYLAND_DISPLAY -u XDG_RUNTIME_DIR nice -n 19 "$CLI" --install-extension devtools/vscode/dist/code-facts-0.1.0.vsix --extensions-dir="$PROF/ext" --user-data-dir="$PROF/user" > "$OUT/install.out" 2>&1; echo "§EXIT $?" >> "$OUT/install.out" )
  { echo '$ code --install-extension devtools/vscode/dist/code-facts-0.1.0.vsix'; cat "$OUT/install.out"; } > "$OUT/cmd_install.log"
  echo "§FILM_INSTALL $(tail -2 "$OUT/install.out" | tr '\n' ' ') ext_dir=$(ls "$PROF/ext" | grep -v extensions.json | tr '\n' ' ')" >> "$OUT/shots_vsc.log"
fi
Xvfb $DISP -screen 0 1920x1080x24 -nolisten tcp >/dev/null 2>&1 & XPID=$!; sleep 2
echo "§FILM_VSC_TREE ep=$EP work=$WORK head=$(git -C "$WORK" rev-parse --short HEAD) profile=$PROF (throwaway) display=$DISP" >> "$OUT/shots_vsc.log"
( env -u ELECTRON_RUN_AS_NODE -u DBUS_SESSION_BUS_ADDRESS -u WAYLAND_DISPLAY -u XDG_RUNTIME_DIR DISPLAY=$DISP FILM_EP="$EP" FILM_OUT="$OUT" FILM_WORK="$WORK" CUDA_VISIBLE_DEVICES="" nice -n 19 ionice -c3 timeout 420 "$BIN" --no-sandbox --disable-gpu --disable-workspace-trust --skip-welcome --skip-release-notes \
    --extensions-dir="$PROF/ext" --user-data-dir="$PROF/user" $DEVEXT --extensionDevelopmentPath="$HERE/dummy_ext" --extensionTestsPath="$HERE/vsc_suite.js" --remote-debugging-port=9340 "$WORK" >"$OUT/vsc_stdout.log" 2>&1 ) &
cpid=$!; n=0; sized=0
while [ ! -f "$OUT/done.vsc" ] && [ $n -lt 4000 ]; do
  if [ $sized -eq 0 ] && [ $((n % 10)) -eq 0 ]; then
    wid="$(DISPLAY=$DISP xdotool search --name 'Visual Studio Code' 2>/dev/null | tail -1)"
    if [ -n "$wid" ]; then DISPLAY=$DISP xdotool windowsize "$wid" 1920 1080 windowmove "$wid" 0 0 2>/dev/null; sized=1; echo "§FILM_VSC_WINDOW id=$wid size=$(DISPLAY=$DISP xdotool getwindowgeometry "$wid" | tr '\n' ' ')" >> "$OUT/shots_vsc.log"; fi
  fi
  if [ -f "$OUT/shoot.req" ]; then
    name="$(cat "$OUT/shoot.req")"
    geo="$(DISPLAY=$DISP xwininfo -root -tree 2>/dev/null | grep -E 'Visual Studio Code' | grep -oE '[0-9]+x[0-9]+\+[0-9]+\+[0-9]+' | sort -t x -k1 -n | tail -1)"
    DISPLAY=$DISP import -window root -crop "$geo" +repage "$OUT/stills/$name.png"
    echo "§FILM_STILL name=$name geometry=$geo bytes=$(stat -c %s "$OUT/stills/$name.png" 2>/dev/null)" >> "$OUT/shots_vsc.log"; rm -f "$OUT/shoot.req"
  fi
  sleep 0.1; n=$((n+1))
done
sleep 1; kill $cpid 2>/dev/null; kill $XPID 2>/dev/null; pkill -9 -f -- "$PROF/user" 2>/dev/null
echo "§FILM_VSC_SHOOT ep=$EP stills=$(ls "$OUT/stills" | grep -c png) errors=$(grep -c FILM_ERROR "$OUT/shots_vsc.log") done=$([ -f "$OUT/done.vsc" ] && echo Y || echo N)" | tee -a "$OUT/shots_vsc.log"
