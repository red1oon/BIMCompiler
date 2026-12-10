#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_CUTTING_ERP_BLOAT.md §M. Measures legacy iDempiere vs the SQLite twin footprint; every number the film shows
# comes from a § line of measure_footprint.log. Read the log after the run (exit code is not evidence). Read-only: no DB/server is changed.
set -u
HERE=$(cd "$(dirname "$0")" && pwd); LOG=$HERE/measure_footprint.log; TMP=$(mktemp -d)
I=${LEGACY_SRC:-$HOME/idempiere-dev-setup/idempiere}; PILOT=${PILOT_SERVER:-$HOME/idempiere-pilot/server}; B=${OOTB:-$HOME/bim-ootb}; R=${OOTB_REF:-origin/main}
{
echo "§MEASURE date=$(date -I) legacy_src=$I head=$(git -C $I rev-parse --short HEAD 2>/dev/null) describe=$(git -C $I describe --tags 2>/dev/null)"
echo "§LEGACY_JAVA files=$(find $I -name '*.java' -not -path '*/target/*' | wc -l) loc=$(find $I -name '*.java' -not -path '*/target/*' -print0 | xargs -0 cat | wc -l)"
D=$(find $I -name 'Adempiere_pg.dmp' | head -1); echo "§LEGACY_DUMP path=$D bytes=$(stat -c %s "$D" 2>/dev/null)"
echo "§PILOT_SERVER_DU $(du -sh $PILOT | cut -f1) jars=$(find $PILOT -name '*.jar' | wc -l)"
docker exec postgres psql -U postgres -tAc "select datname, pg_size_pretty(pg_database_size(datname)), pg_database_size(datname) from pg_database where datname in ('idempiere','idempiere_pilot')" 2>&1 | sed 's/^/§LEGACY_PGDB /'
docker exec postgres psql -U postgres -d idempiere -tAc "select (select count(*) from information_schema.tables where table_schema='adempiere' and table_type='BASE TABLE'), (select count(*) from adempiere.ad_window where isactive='Y'), (select count(*) from adempiere.ad_table), (select count(*) from adempiere.ad_column)" 2>&1 | sed 's/^/§LEGACY_DICT tables|windows_active|ad_table|ad_column /'
git -C $B fetch -q origin 2>/dev/null
echo "§OOTB_HEAD $(git -C $B rev-parse --short $R) $(git -C $B log -1 --format=%cd --date=short $R)"
git -C $B ls-tree -r -l $R erp/ | awk '{print $4, $5}' > $TMP/tree
own=$(awk '{print $2}' $TMP/tree | grep -E '\.(js|html|css)$' | grep -v -E '^erp/(tests|sqljs|lib)/|\.min\.js$|/tests?/')
n=0; tot=0; js=0; for f in $own; do c=$(git -C $B show $R:$f | wc -l); n=$((n+1)); tot=$((tot+c)); case $f in *.js) js=$((js+c));; esac; done
echo "§OOTB_OWN_CODE files=$n lines_js_html_css=$tot lines_js=$js (erp/ minus tests, sqljs, lib, *.min.js)"
tl=0; for f in $(awk '{print $2}' $TMP/tree | grep -E '^erp/tests/.*\.js$'); do tl=$((tl+$(git -C $B show $R:$f | wc -l))); done
echo "§OOTB_TEST_JS lines=$tl"
git -C $B show $R:erp/ad_seed.db > $TMP/seed.db; echo "§OOTB_SEED bytes=$(stat -c %s $TMP/seed.db) gzip9=$(gzip -9c $TMP/seed.db | wc -c)"
git -C $B ls-tree -r -l $R erp/sqljs | awk '{print "§OOTB_SQLJS", $5, $4}'
echo "§RATIO java_over_js=$(awk -v a=$(find $I -name '*.java' -not -path '*/target/*' -print0 | xargs -0 cat | wc -l) -v b=$js 'BEGIN{printf "%.1f", a/b}')"
} > $LOG 2>&1
rm -rf $TMP; cat $LOG
