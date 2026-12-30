#!/bin/sh
# ⚠ DO NOT REMOVE — film "Two Clicks Up": take o on a PRIVATE virtual display, never the owner's screen: no DBus, so the browser uses its own file window (bim-ootb erp/tests/smoke_ledger_real_picker.sh). usage: as take_open.js
H=$(cd "$(dirname "$0")" && pwd)
exec env -u DBUS_SESSION_BUS_ADDRESS -u WAYLAND_DISPLAY GTK_USE_PORTAL=0 xvfb-run -a -s "-screen 0 1920x840x24" sh -c 'XKEYS_ALLOW=$DISPLAY exec node "$0/take_open.js" "$@"' "$H" "$@"
