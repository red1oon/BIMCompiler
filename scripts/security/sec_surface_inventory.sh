#!/bin/bash
# ⚠ DO NOT REMOVE — W-SEC-1 / W-SEC-2 (prompts/ERPSecurity.md §4, §17). READ THE §SEC LOG after every run; exit code is not evidence.
# READ-ONLY (SELECT only) inventory of executable-in-data rows in a legacy iDempiere Postgres DB, one row hash per line: surface|uuid|name|md5. Then a baseline diff.
#   sec_surface_inventory.sh inventory <db> <out.tsv>        -> §SEC_SURFACE_INVENTORY per surface (VACUOUS if a table is absent; INCONCLUSIVE if nothing listed at all)
#   sec_surface_inventory.sh diff <baseline.tsv> <now.tsv>   -> §SEC_BASELINE_DIFF added/removed/changed rows; verdict
#   sec_surface_inventory.sh selftest <inventory.tsv>        -> plants one row, the diff must flag EXACTLY 1 added (falsifier of the diff itself)
# env: PGCMD (default: docker exec -i postgres psql -U postgres)
set -u; PGCMD="${PGCMD:-docker exec -i postgres psql -U postgres}"
q() { $PGCMD -At -F'|' -v ON_ERROR_STOP=1 -d "$1" -c "set search_path=adempiere; $2" 2>&1 | grep -v '^SET$'; }
have() { [ "$(q "$1" "select count(*) from information_schema.tables where table_schema='adempiere' and lower(table_name)='$2'")" = 1 ]; }
case "${1:-}" in
inventory) DB="$2"; OUT="$3"; : > "$OUT"; TOT=0; ERRS=0
  [ "$(q "$DB" "select 1")" = 1 ] || { echo "§SEC_SURFACE_INVENTORY-VERDICT ERROR cannot query db=$DB (connection/db name), nothing judged"; exit 3; }
  surf() { # name table sql
    if ! have "$DB" "$2"; then echo "§SEC_SURFACE_INVENTORY surface=$1 VACUOUS table $2 absent"; return; fi
    local r; r=$(q "$DB" "$3"); if echo "$r" | grep -qE '^(ERROR|psql:|FATAL)'; then echo "§SEC_SURFACE_INVENTORY surface=$1 ERROR $(echo "$r" | head -1 | cut -c1-120) (not counted)"; ERRS=$((ERRS+1)); return; fi
    local n; n=$([ -z "$r" ] && echo 0 || echo "$r" | wc -l); [ -n "$r" ] && echo "$r" | sed "s/^/$1|/" >> "$OUT"; TOT=$((TOT+n))
    echo "§SEC_SURFACE_INVENTORY surface=$1 rows=$n$([ "$n" = 0 ] && echo ' (empty: not vacuous, the table exists)')"; }
  surf S1S2_ad_rule ad_rule "select ad_rule_uu, value||' ev='||eventtype||' type='||ruletype||' act='||isactive, md5(coalesce(script,'')) from ad_rule order by 1"
  surf S3_table_scriptvalidator ad_table_scriptvalidator "select ad_table_scriptvalidator_uu, 'tbl='||ad_table_id||' '||isactive, md5(coalesce(eventmodelvalidator,'')||'/'||ad_rule_id||'/'||seqno) from ad_table_scriptvalidator order by 1"
  surf S4_column_callout ad_column "select ad_column_uu, 'ad_column '||columnname||' act='||isactive, md5(callout) from ad_column where callout is not null and callout<>'' order by 1"
  surf S6_column_sql_default ad_column "select ad_column_uu, 'ad_column '||columnname||' act='||isactive, md5(defaultvalue) from ad_column where defaultvalue like '@SQL=%' order by 1"
  surf S5_process_class ad_process "select ad_process_uu, value||' act='||isactive, md5(classname) from ad_process where classname is not null and classname<>'' order by 1"
  surf MV_modelvalidator ad_modelvalidator "select ad_modelvalidator_uu, name||' act='||isactive, md5(modelvalidationclass) from ad_modelvalidator order by 1"
  if [ "$ERRS" -gt 0 ]; then V=INCOMPLETE; elif [ "$TOT" -gt 0 ]; then V=LISTED; else V=INCONCLUSIVE; fi
  echo "§SEC_SURFACE_INVENTORY-VERDICT $V db=$DB rows=$TOT surfaces_in_error=$ERRS out=$OUT" ;;
diff) B="$2"; N="$3"
  kb() { cut -d'|' -f1,2 "$1" | sort; }  # surface|uuid
  ADD=$(comm -13 <(cut -d'|' -f1,2 "$B" | sort) <(cut -d'|' -f1,2 "$N" | sort)); DEL=$(comm -23 <(cut -d'|' -f1,2 "$B" | sort) <(cut -d'|' -f1,2 "$N" | sort))
  CH=$(join -t'|' -j1 <(awk -F'|' '{print $1"/"$2"|"$4}' "$B" | sort -t'|' -k1,1) <(awk -F'|' '{print $1"/"$2"|"$4}' "$N" | sort -t'|' -k1,1) | awk -F'|' '$2!=$3{print $1}')
  na=$([ -z "$ADD" ] && echo 0 || echo "$ADD" | wc -l); nd=$([ -z "$DEL" ] && echo 0 || echo "$DEL" | wc -l); nc=$([ -z "$CH" ] && echo 0 || echo "$CH" | wc -l)
  echo "$ADD" | grep . | while IFS='|' read -r s u; do echo "§SEC_BASELINE_DIFF ADDED $(grep -F "$s|$u|" "$N" | head -1)"; done
  echo "$DEL" | grep . | while IFS='|' read -r s u; do echo "§SEC_BASELINE_DIFF REMOVED $(grep -F "$s|$u|" "$B" | head -1)"; done
  echo "$CH" | grep . | while read -r k; do echo "§SEC_BASELINE_DIFF CHANGED $k"; done
  echo "§SEC_BASELINE_DIFF-VERDICT added=$na removed=$nd changed=$nc baseline_rows=$(wc -l < "$B") now_rows=$(wc -l < "$N")" ;;
selftest) T=$(mktemp); cp "$2" "$T.base"; cp "$2" "$T.now"; echo "S1S2_ad_rule|00000000-planted|PLANTED_MARKER ev=L type=S act=Y|deadbeef" >> "$T.now"
  OUTL=$("$0" diff "$T.base" "$T.now"); echo "$OUTL" | grep 'ADDED'; V=$(echo "$OUTL" | grep -c 'ADDED.*PLANTED_MARKER')
  SAME=$("$0" diff "$T.base" "$T.base" | grep 'VERDICT'); echo "§SEC_BASELINE_DIFF-SELFTEST planted_flagged=$V (must be 1) identical_input=[$SAME] $([ "$V" = 1 ] && echo PASS || echo FAIL)"; rm -f "$T" "$T.base" "$T.now" ;;
*) echo "usage: $0 inventory <db> <out.tsv> | diff <base.tsv> <now.tsv> | selftest <inventory.tsv>"; exit 2 ;;
esac
