#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — film 8 "The Doctor on Call" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 8 SCRIPT): the WHOLE SHOOT, in order, from the pinned tree. READ out/shoot_all.log and every log it names.
#   The pinned tree must be bim-ootb at the merge of #3723 (7c1ff34d), detached, with NO local change: the refusal is real missing data in that tree's seed; nothing is planted.
set -u; cd "$(dirname "$0")"; T="${OOTB:-$HOME/.cache/film_sql_doctor/ootb_v3}"; LOG=out/shoot_all.log; mkdir -p out; : > $LOG
say() { echo "§SHOOT_ALL $*" | tee -a $LOG; }
[ "$(git -C "$T" rev-parse --short HEAD)" = "7c1ff34d" ] || { say "REFUSED the pinned tree is not at 7c1ff34d"; exit 2; }
[ -z "$(git -C "$T" status --short -- erp devtools sql)" ] || { say "REFUSED the pinned tree has local changes"; exit 2; }
rm -rf out/stills out/page.json out/witness.log out/cmd_test.log
OOTB="$T" node shoot_v3.js > out/shoot.run.log 2>&1; say "shoot exit=$? $(grep VERDICT out/shoot.run.log)"
# the typed test of the film = the journey's witness, run NOW in the same tree; out/cmd_test.log = the command line, its output, its exit code
(cd "$T" && timeout 900 node erp/tests/witness_checkup_inspect.js) > out/witness.log 2>&1; rc=$?
{ echo '$ node erp/tests/witness_checkup_inspect.js'; cat out/witness.log; echo "§CMD_EXIT $rc"; } > out/cmd_test.log
say "test exit=$rc $(grep '§CHK VERDICT' out/witness.log)"
say "DONE tree=$(git -C "$T" log --oneline -1 | cut -c1-70)"
