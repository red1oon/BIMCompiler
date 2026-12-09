#!/usr/bin/env bash
# Installed copy: ~/.local/bin/bim_traffic_snapshot.sh, run by cron: 0 9 * * 1 (weekly, Mondays 09:00 local).
# ⚠ DO NOT REMOVE — weekly GitHub traffic snapshot for red1oon/BIMCompiler and red1oon/bim-ootb, appended to BIMCompiler master:stats/traffic.jsonl.
# Why local: GitHub's traffic API needs repo-admin rights; the Actions GITHUB_TOKEN gets HTTP 403 ("Resource not accessible by integration"),
# which failed traffic.yml on every run 2026-05-19..2026-12-07. This runs from cron with the machine's own `gh` login (admin), WEEKLY
# (Mondays 09:00 local); it refuses to run twice within 6 days. GitHub keeps 14 days, so one missed Monday loses nothing.
# GoatCounter (landing page visits, red1oon.goatcounter.com): added when ~/.config/goatcounter_token exists (API token, 'read statistics'). Log: ~/.cache/bim_traffic_snapshot.log
set -euo pipefail
FILE=stats/traffic.jsonl; HOST=red1oon/BIMCompiler; DATE=$(date -u +%Y-%m-%d)
meta=$(gh api "repos/$HOST/contents/$FILE?ref=master")
sha=$(jq -r .sha <<<"$meta"); old=$(jq -r .content <<<"$meta" | base64 -d)
last=$(tail -n1 <<<"$old" | jq -r '.date // empty' 2>/dev/null || true)
if [ -n "$last" ] && [ $(( ( $(date -u +%s) - $(date -u -d "$last" +%s) ) / 86400 )) -lt 6 ]; then echo "§TRAFFIC skip last=$last"; exit 0; fi
new="$old"
for r in red1oon/BIMCompiler red1oon/bim-ootb; do
  line=$(jq -cn --arg date "$DATE" --arg repo "$r" \
    --argjson views "$(gh api repos/$r/traffic/views)" --argjson clones "$(gh api repos/$r/traffic/clones)" \
    --argjson referrers "$(gh api repos/$r/traffic/popular/referrers)" --argjson paths "$(gh api repos/$r/traffic/popular/paths)" \
    --argjson meta "$(gh api repos/$r --jq '{stars: .stargazers_count, forks: .forks_count, watchers: .subscribers_count}')" \
    '{date:$date, repo:$repo, views:$views, clones:$clones, referrers:$referrers, paths:$paths, meta:$meta}')
  new="$new"$'\n'"$line"
  echo "§TRAFFIC $DATE $r views=$(jq .views.count <<<"$line")/$(jq .views.uniques <<<"$line") clones=$(jq .clones.count <<<"$line")/$(jq .clones.uniques <<<"$line") stars=$(jq .meta.stars <<<"$line")"
done
GC=~/.config/goatcounter_token
if [ -s "$GC" ]; then   # GoatCounter: last 7 days, total + top paths, raw JSON kept
  FROM=$(date -u -d '7 days ago' +%Y-%m-%d); H="Authorization: Bearer $(cat "$GC")"; U=https://red1oon.goatcounter.com/api/v0
  tot=$(curl -sf -H "$H" "$U/stats/total?start=$FROM&end=$DATE" || echo null); hits=$(curl -sf -H "$H" "$U/stats/hits?start=$FROM&end=$DATE&limit=10" || echo null)
  line=$(jq -cn --arg date "$DATE" --argjson total "$tot" --argjson hits "$hits" '{date:$date, repo:"goatcounter:red1oon", total:$total, hits:$hits}')
  new="$new"$'\n'"$line"; echo "§TRAFFIC $DATE goatcounter total=$(jq -r '.total.total // "n/a"' <<<"$line")"
else echo "§TRAFFIC goatcounter skipped (no token at $GC)"; fi
gh api -X PUT "repos/$HOST/contents/$FILE" -f message="stats: weekly traffic snapshot $DATE" -f branch=master -f sha="$sha" \
  -f content="$(printf '%s\n' "$new" | sed '/^$/d' | base64 -w0)" --jq '"§TRAFFIC committed " + .commit.sha[0:9]'
