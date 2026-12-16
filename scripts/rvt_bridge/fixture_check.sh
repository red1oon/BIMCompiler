#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — scope: §RVT-ROUNDTRIP-TOUR T-G9 (prompts/MODELLER_MASTER.md; RVT_LANE REDEMPTION GATE G9). Read the log after every run.
# ISSUE IT EXPOSES: the film and every round-trip witness run on ONE public file; a different or altered file would make every later
# verdict meaningless while still printing GREEN. This prints ONE line and exits non-zero unless the file is the pinned one.
# usage: fixture_check.sh [file]   (default ~/.cache/rvt_bridge/public/magnetar/2024_Core_Interior.rvt)
# exit: 0 MATCH, 1 MISMATCH, 2 MISSING.
set -u
F=${1:-$HOME/.cache/rvt_bridge/public/magnetar/2024_Core_Interior.rvt}
PIN=c805df445d613b408e37337765572021265e3f5dfdc7d1fa53b22ba1600b8014
PIN_BYTES=33718272
if [ ! -f "$F" ]; then echo "§RVT_FIXTURE file=$(basename "$F") sha256=- bytes=- verdict=MISSING"; exit 2; fi
sha=$(sha256sum "$F" | cut -d' ' -f1); bytes=$(stat -c %s "$F")
readme=$([ -f "$(dirname "$F")/README.md" ] && echo beside || echo absent)
if [ "$sha" = "$PIN" ] && [ "$bytes" = "$PIN_BYTES" ]; then v=MATCH; rc=0; else v=MISMATCH; rc=1; fi
echo "§RVT_FIXTURE file=$(basename "$F") sha256=$sha bytes=$bytes pin=${PIN:0:12} licence=MIT source=magnetar-io/revit-test-datasets readme=$readme verdict=$v"
exit $rc
