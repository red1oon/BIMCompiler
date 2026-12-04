#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — Film 7 v2 "The Flying Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7 v2 SCRIPT): the WHOLE SHOOT, in order, from the planted state of the pinned tree. READ out/shoot_all.log and every log it names.
#   The pinned tree must be at the planted bug (line 47 adds 10) with NO fix commit: the chain makes the fix itself (VS Code) and the commit itself (facts_v2 STEP=git).
set -u; cd "$(dirname "$0")"; T="${OOTB:-$HOME/.cache/film_sql_doctor/ootb_v2}"; LOG=out/shoot_all.log; mkdir -p out; : > $LOG
say() { echo "§SHOOT_ALL $*" | tee -a $LOG; }
grep -q 'totallines: N(total.add(D(10)))' "$T/erp/model_invoice.js" || { say "REFUSED the pinned tree is not at the planted bug (line 47)"; exit 2; }
[ -z "$(git -C "$T" status --short -- erp)" ] || { say "REFUSED the pinned tree has uncommitted erp changes"; exit 2; }
rm -rf out/stills out/vsc out/facts_v2.log out/cmd_*.log
PHASE=before node shoot_v2.js > out/shoot_before.run.log 2>&1; say "before exit=$? $(grep VERDICT out/shoot_before.run.log)"
STEP=line node facts_v2.js > /dev/null 2>&1; say "line $(grep VERDICT out/facts_v2.log | tail -1)"
bash vsc_shoot.sh > out/vsc_shoot.run.log 2>&1; node vsc_rects.js > out/vsc_rects.log 2>&1; say "vsc $(tail -1 out/vsc.log) $(tail -1 out/vsc_rects.log)"
PHASE=after node shoot_v2.js > out/shoot_after.run.log 2>&1; say "after exit=$? $(grep VERDICT out/shoot_after.run.log)"
STEP=git node facts_v2.js > /dev/null 2>&1; say "git $(grep VERDICT out/facts_v2.log | tail -1)"
say "DONE tree=$(git -C "$T" log --oneline -1 | cut -c1-60)"
