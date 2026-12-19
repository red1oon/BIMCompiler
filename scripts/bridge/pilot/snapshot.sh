#!/bin/sh
# §PILOT-SNAPSHOT  take | restore [dump] | list | verify <dump>
# take    : pg_dump -Fc of idempiere_pilot -> ~/.cache/bim_bridge/snapshots/idempiere_pilot_<ts>.dump (size>0, pg_restore --list ok)
# restore : stop server, drop/recreate DB from dump (default = newest), start server. RESTORE_DB=<name> restores into
#           a scratch DB instead (no server stop, live pilot untouched) -- used to test the restore.
set -e
DB=${PILOT_DB:-idempiere_pilot}
DIR=${SNAP_DIR:-$HOME/.cache/bim_bridge/snapshots}
PG="docker exec -i postgres"
mkdir -p "$DIR"
verify() { [ -s "$1" ] || { echo "§SNAPSHOT FAIL empty $1"; exit 1; }
  docker exec -i postgres pg_restore --list < "$1" | wc -l | awk -v f="$1" '$1>50{print "§SNAPSHOT verify OK toc_entries=" $1 " " f; exit 0} {print "§SNAPSHOT FAIL toc=" $1; exit 1}'; }
libero_reregister() {   # $1 = server.log line count before the start (for the cold-start count); LG22, see restore
  L=${1:-$(wc -l < ~/idempiere-pilot/server.log)}
  j=0; until [ "$(curl -s -m5 -o /dev/null -w '%{http_code}' http://127.0.0.1:8088/webui/)" = 200 ] || [ $j -ge 60 ]; do j=$((j+1)); sleep 5; done; sleep 10
  O=$(dirname "$0")/../../pilot/oracle/osgi.py; B=$(python3 "$O" "ss org.idempiere.mfg" | awk '/org.idempiere.mfg_/{print $1}' | head -1)
  if [ -z "$B" ]; then echo "§SNAPSHOT libero bundle not found - validator not checked"; return 0; fi
  L2=$(wc -l < ~/idempiere-pilot/server.log); python3 "$O" "stop $B" "start $B" >/dev/null; sleep 15
  nb=$(tail -n +$L2 ~/idempiere-pilot/server.log | grep -c "No bundle context" || true); ok=$(tail -n +$L2 ~/idempiere-pilot/server.log | grep -c "MFG MODEL VALIDATOR IS NOW INITIALIZED" || true)
  cold=$(sed -n "${L},${L2}p" ~/idempiere-pilot/server.log | grep -c "No bundle context" || true)
  st=$(python3 "$O" "ss org.idempiere.mfg" | awk -v b="$B" '$1==b{print $2}')   # the INITIALIZED line is INFO: absent at TraceLevel WARNING, so it is reported, not required
  if [ "$nb" = 0 ] && [ "$st" = ACTIVE ]; then echo "§SNAPSHOT libero validator RE-REGISTERED bundle=$B state=$st init_lines=$ok (before: $cold 'No bundle context')"; else echo "§SNAPSHOT libero validator FAIL bundle=$B state=$st no_ctx=$nb init_lines=$ok"; fi; }
case "$1" in
 take) f="$DIR/${DB}_$(date +%Y%m%d_%H%M%S).dump"
   $PG pg_dump -U postgres -Fc "$DB" > "$f"; echo "§SNAPSHOT take $f bytes=$(stat -c%s "$f")"; verify "$f";;
 verify) verify "$2";;
 list) ls -l "$DIR";;
 restore) f=${2:-$(ls -t "$DIR"/${DB}_*.dump | head -1)}; verify "$f"
   T=${RESTORE_DB:-$DB}
   if [ "$T" = "$DB" ]; then ~/idempiere-pilot/stop.sh || true; sleep 5; fi
   $PG psql -U postgres -d postgres -v ON_ERROR_STOP=1 -c "select pg_terminate_backend(pid) from pg_stat_activity where datname='$T' and pid<>pg_backend_pid()" >/dev/null
   $PG psql -U postgres -d postgres -v ON_ERROR_STOP=1 -c "drop database if exists \"$T\"" -c "create database \"$T\""
   $PG pg_restore -U postgres -d "$T" --no-owner --role=postgres < "$f" 2>"$DIR/restore_$T.err" || echo "§SNAPSHOT restore pg_restore rc!=0 (see $DIR/restore_$T.err; owner/ext warnings are normal)"
   echo "§SNAPSHOT restore db=$T from=$f"
   # first LIVE restore (2026-12-19, MRP case GW1): the server was started while Postgres still refused TCP after the restore ("Connection to localhost:5432 refused" ->
   # "Adempiere.startupEnvironment: No Database", never retried, /webui/ 503). Wait until a TCP login as the server's user works before starting it.
   if [ "$T" = "$DB" ]; then i=0; until docker exec postgres psql -h localhost -U adempiere -d "$DB" -Atc "select 1" >/dev/null 2>&1 || [ $i -ge 60 ]; do i=$((i+1)); sleep 2; done
     echo "§SNAPSHOT postgres tcp ready after ${i} tries"; L=$(wc -l < ~/idempiere-pilot/server.log); ~/idempiere-pilot/start.sh; echo "§SNAPSHOT server starting"
     # LG22 (bim-ootb prompts/mfg/LIBERO_MRP_SPEC.md): on a COLD start Libero's MFG_Validator activates before org.adempiere.base has a bundle context, EventManager.register
     # (EventManager.java:244-248) logs "No bundle context" and returns false for every topic, the validator still says INITIALIZED -> no PP_MRP row for any document.
     # Re-starting the Libero bundle once the server is up registers it. Verified by the log, never assumed.
     libero_reregister "$L"; fi;;
 libero) libero_reregister;;
 *) echo "usage: $0 take|restore [dump]|list|verify <dump>|libero"; exit 2;;
esac
