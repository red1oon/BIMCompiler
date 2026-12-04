#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — SCOPE: Film 7 v2 "The Flying Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7 v2 SCRIPT; v1 B3 unchanged): the REAL VS Code on a PRIVATE virtual display (Xvfb :97, 1920x1080, --disable-gpu, a throwaway profile in out/profile_v7, `env -u DBUS_SESSION_BUS_ADDRESS`:
# nothing ever opens on the owner's screen, the owner's VS Code profile is not touched), opened on the pinned bim-ootb tree. vsc_suite.js drives it (the legacy Java method the rule cites, the ERP line that owns the table); stills -> out/vsc/. Run after facts.js. READ out/vsc.log.
set -u
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; OUT="$HERE/out"; TREE="${OOTB:-$HOME/.cache/film_sql_doctor/ootb_v2}"
[ -s "$OUT/cmd_grep.log" ] || { echo "§VSC_SHOOT REFUSED: out/cmd_grep.log missing (STEP=line node facts_v2.js)"; exit 2; }
rm -rf "$OUT/vsc" "$OUT/vsc.log" "$OUT"/done.vsc "$OUT"/*.req "$OUT/profile_v7"; mkdir -p "$OUT/vsc"
BIN="${VSCODE_BIN:-/snap/code/current/usr/share/code/code}"; DISP=":97"
Xvfb $DISP -screen 0 1920x1080x24 -nolisten tcp >/dev/null 2>&1 & XPID=$!; sleep 2
echo "§VSC_TREE tree=$(git -C "$TREE" rev-parse --short HEAD) display=$DISP profile=out/profile_v7 dbus=unset" >> "$OUT/vsc.log"
prof="$OUT/profile_v7"; mkdir -p "$prof/user/User"
cat > "$prof/user/User/settings.json" <<JSON
{ "telemetry.telemetryLevel": "off", "update.mode": "none", "extensions.autoUpdate": false, "security.workspace.trust.enabled": false, "workbench.startupEditor": "none", "git.enabled": false,
  "window.zoomLevel": 1.8, "editor.minimap.enabled": false, "workbench.activityBar.location": "hidden", "editor.fontSize": 16, "workbench.tips.enabled": false, "window.commandCenter": false,
  "workbench.layoutControl.enabled": false, "chat.commandCenter.enabled": false, "chat.disableAIFeatures": true, "window.titleBarStyle": "native", "window.menuBarVisibility": "hidden",
  "breadcrumbs.enabled": false, "editor.stickyScroll.enabled": false, "editor.inlayHints.enabled": "off", "workbench.editor.showTabs": "single", "editor.codeLens": false, "editor.wordWrap": "off", "editor.occurrencesHighlight": "off", "editor.renderLineHighlight": "none" }
JSON
( env -u ELECTRON_RUN_AS_NODE -u DBUS_SESSION_BUS_ADDRESS DISPLAY=$DISP FILM_OUT="$OUT" FILM_TREE="$TREE" FILM_BIN="$BIN" FILM_PROF="$prof" CUDA_VISIBLE_DEVICES="" nice -n 19 timeout 600 "$BIN" --no-sandbox --disable-gpu --disable-workspace-trust --skip-welcome --skip-release-notes \
    --user-data-dir="$prof/user" --extensions-dir="$prof/ext" --extensionDevelopmentPath="$HERE/../film_dev_setup/dummy_ext" --extensionTestsPath="$HERE/vsc_suite.js" "$TREE" >/dev/null 2>&1 ) &
cpid=$!; n=0
while [ ! -f "$OUT/done.vsc" ] && [ $n -lt 4000 ]; do
  if [ -f "$OUT/shoot.req" ]; then
    name="$(cat "$OUT/shoot.req")"
    geo="$(DISPLAY=$DISP xwininfo -root -tree 2>/dev/null | grep -E 'Visual Studio Code' | grep -oE '[0-9]+x[0-9]+\+[0-9]+\+[0-9]+' | sort -t x -k1 -n | tail -1)"
    DISPLAY=$DISP import -window root -crop "$geo" +repage "$OUT/vsc/$name.png"
    echo "§VSC_STILL name=$name geometry=$geo bytes=$(stat -c %s "$OUT/vsc/$name.png" 2>/dev/null)" >> "$OUT/vsc.log"; rm -f "$OUT/shoot.req"
  fi
  sleep 0.1; n=$((n+1))
done
wait $cpid 2>/dev/null; kill $XPID 2>/dev/null; pkill -9 -f -- "$prof/user" 2>/dev/null; rm -rf "$prof"
echo "§VSC_SHOOT stills=$(ls "$OUT/vsc" | wc -l) errors=$(grep -c VSC_ERROR "$OUT/vsc.log")" | tee -a "$OUT/vsc.log"
