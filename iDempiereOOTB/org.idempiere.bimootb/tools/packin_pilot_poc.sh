#!/bin/bash
# ⚠ DO NOT REMOVE — bim-compiler prompts/datacentre_cabling.md §B7.12. READ THE LOG (§PACKIN_PILOT lines), not the exit code.
# Takes ONE pack of the plugin into a running iDempiere that has not the plugin itself (the pilot), by legacy's own RUN_ApplyPackInFromFolder.sh, and proves by what is read before and after that only the pack came in.
# THE ISSUE: Pack In of a process fills the access of EVERY role that is not manual (PackInHandler.updateRoleAccess). The pilot's two test roles that have no access of their own (920100 WsfIncluding, 1200003 BIM Push Test) would be
#   filled and prove nothing any more. They are marked Manual while the pack comes in, and set back whatever happens.
# In order: guard · read · snapshot · stop · roles marked · Pack In · roles back · start · read again · verdict. A FAIL names the snapshot to restore.
# Usage: flock ~/.cache/bim_bridge/pilot.lock tools/packin_pilot_poc.sh <2Pack_x.y.z.zip> <log folder>
# The rehearsal runs the same lines on a copy: PILOT_HOME=<folder with server/, start.sh, stop.sh> PILOT_DB=<its database> PILOT_PORT=<its port>
set -u
H=${PILOT_HOME:-$HOME/idempiere-pilot}; DB=${PILOT_DB:-idempiere_pilot}; PORT=${PILOT_PORT:-8088}; KEEP=${KEEP_ROLES:-920100,1200003}; ZIP=$(readlink -f "$1"); D=$(readlink -f "$2"); V=$(basename "$ZIP" .zip); V=${V#2Pack_}; REPO=$(cd "$(dirname "$0")/../../.." && pwd)
say() { echo "§PACKIN_PILOT $*" | tee -a "$D/packin.log"; }
sql() { docker exec -i postgres psql -U postgres -d "$DB" -qtA -v ON_ERROR_STOP=1 -c "set search_path=adempiere" -c "$1"; }
listens() { ss -ltn | grep -q ":$PORT "; }
# one line a role: manual?, how many windows / processes / forms / document actions it has, and which (a hash over the ids)
access() { sql "select r.ad_role_id||'|'||trim(r.userlevel)||'|'||r.ismanual||'|'||r.name||'|windows '||(select count(*)||' '||coalesce(left(md5(string_agg(ad_window_id::text||isactive||isreadwrite,',' order by ad_window_id)),8),'-') from ad_window_access a where a.ad_role_id=r.ad_role_id)||'|processes '||(select count(*)||' '||coalesce(left(md5(string_agg(a.ad_process_id::text||a.isactive||a.isreadwrite,',' order by a.ad_process_id)),8),'-') from ad_process_access a left join ad_process p using(ad_process_id) where a.ad_role_id=r.ad_role_id and coalesce(p.ad_process_uu::text,'') not in ('$NEWP'))||'|of the pack '||(select count(*) from ad_process_access a join ad_process p using(ad_process_id) where a.ad_role_id=r.ad_role_id and p.ad_process_uu::text in ('$NEWP'))||'|forms '||(select count(*) from ad_form_access a where a.ad_role_id=r.ad_role_id)||'|document actions '||(select count(*) from ad_document_action_access a where a.ad_role_id=r.ad_role_id) from ad_role r order by r.ad_role_id"; }

NEWP=$(unzip -p "$ZIP" '*/dict/PackOut.xml' | grep -o '<AD_Process_UU>[0-9a-f-]*' | cut -d'>' -f2 | sort -u | paste -sd, | sed "s/,/','/g")
say "pack=$V sha256=$(sha256sum "$ZIP" | cut -c1-16) home=$H db=$DB port=$PORT processes_of_the_pack=$NEWP"
grep -q "DBname\\\\=$DB," "$H/server/idempiere.properties" || { say "STOP: $H/server/idempiere.properties is not for $DB. Nothing was changed."; exit 2; }
[ "$(sql "select count(*) from ad_package_imp where pk_version='$V' and name like '%bimootb%' and pk_status like 'Completed%'")" = 0 ] || { say "STOP: $V is in already. Nothing was changed."; exit 2; }
access > "$D/access_before.txt" || { say "STOP: the access could not be read. Nothing was changed."; exit 2; }
SNAP=$(PILOT_DB=$DB sh "$REPO/scripts/bridge/pilot/snapshot.sh" take | tee -a "$D/packin.log" | sed -n 's/^§SNAPSHOT take \(.*\) bytes=.*/\1/p'); grep -q 'verify OK' "$D/packin.log" || { say "STOP: no good snapshot. Nothing was changed."; exit 2; }
"$H/stop.sh"; for i in $(seq 90); do listens || break; sleep 1; done; listens && { say "STOP: :$PORT still listens. Nothing was changed."; exit 2; }; sleep 3
MARKED=$(sql "update ad_role set ismanual='Y' where ad_role_id in ($KEEP) and ismanual='N' returning ad_role_id" | paste -sd,); say "marked Manual for the pack: ${MARKED:-none}"
back() { [ -n "$MARKED" ] && sql "update ad_role set ismanual='N' where ad_role_id in ($MARKED)" && say "set back: $(sql "select string_agg(ad_role_id||'='||ismanual,' ' order by ad_role_id) from ad_role where ad_role_id in ($KEEP)")"; MARKED=; }
trap back EXIT
P=$(mktemp -d "$D/pack.XXXX"); cp "$ZIP" "$P/$(date +%Y%m%d%H%M)_SYSTEM_bimootb-$V.zip"
env -u IDEMPIERE_HOME bash "$H/server/utils/RUN_ApplyPackInFromFolder.sh" "$P" > "$D/legacy_packin.log" 2>&1; say "legacy: $(grep -aE ' Error=|Processed=' "$D/legacy_packin.log" | tr -s ' \n' ' ')"
back
# the server must not inherit the pilot lock this script runs under (found on the pilot, 2027-01-01: it did, and every bridge job then waited on a lock no job held): every open handle on a *.lock file is closed for the start
( for f in /proc/self/fd/*; do case "$(readlink "$f" 2>/dev/null)" in *.lock) eval "exec ${f##*/}>&-";; esac; done; "$H/start.sh" ); T=$(date +%s); UP=no; for i in $(seq 200); do sleep 3; [ "$(curl -s -o /dev/null -m 20 -w '%{http_code}' "http://localhost:$PORT/webui/")" = 200 ] && { UP=yes; break; }; done; say "up=$UP after $(( $(date +%s) - T )) s"; sleep 10
access > "$D/access_after.txt"
STATUS=$(sql "select pk_version||':'||pk_status from ad_package_imp order by ad_package_imp_id desc limit 1"); say "import $STATUS"
# judged: an automatic role that is not of the System level gets the pack's process(es) and nothing else; every other role, the test roles too, stays as it was. Document actions are legacy's own fill (newer document types) and only told.
python3 -I - "$D/access_before.txt" "$D/access_after.txt" "$KEEP" "$(echo "$NEWP" | tr ',' '\n' | grep -c .)" "$STATUS" "$UP" "$V" "$SNAP" <<'PY' | tee -a "$D/packin.log"
import sys
a, b = ({l.split('|')[0]: l.rstrip('\n').split('|') for l in open(f) if '|' in l} for f in sys.argv[1:3]); keep, n = set(sys.argv[3].split(',')), int(sys.argv[4]); bad = []; told = 0
for r in sorted(set(a) | set(b), key=int):
    x, y = a.get(r), b.get(r)
    if not x or not y: bad.append(r + ' is not on both sides'); continue
    want = n if y[2] == 'N' and y[1] != 'S' and r not in keep else 0; ok = x[:6] == y[:6] and x[7] == y[7] and x[6] == 'of the pack 0' and y[6] == 'of the pack %d' % want and (want or x == y); told += 1
    print('§PACKIN_PILOT role %s %s manual=%s: %s, %s, %s, %s, %s -> %s, %s, %s, %s, %s %s' % ((r, y[3], y[2]) + tuple(x[4:9]) + tuple(y[4:9]) + ('ok' if ok else 'NOT AS WANTED',)))
    if not ok: bad.append(r)
good = told and not bad and sys.argv[5] == sys.argv[7] + ':Completed successfully' and sys.argv[6] == 'yes'
print('§PACKIN_PILOT_VERDICT verdict=%s roles=%d not_as_wanted=%s import="%s" up=%s%s' % ('PASS' if good else 'FAIL' if told else 'INCONCLUSIVE', told, ','.join(bad) or 'none', sys.argv[5], sys.argv[6], '' if good else ' restore: scripts/bridge/pilot/snapshot.sh restore ' + sys.argv[8]))
PY
grep -q '§PACKIN_PILOT_VERDICT verdict=PASS' "$D/packin.log"
