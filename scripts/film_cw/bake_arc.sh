#!/usr/bin/env bash
# One Civil Works arc snip: real GPU, finished model (no build-up), HUD clutter and the sun compass (place name) off. Read <name>.log after.
set -u; N="$1"; D=/home/red1/bim-compiler/build/film_cw; S=/tmp/claude-1000/s/417788773133/scratchpad
cd /tmp/wt-cw-film && flock /tmp/claude-1000/gpu.lock node cli_silent_bake.js --root /tmp/wt-cw-film --db CivilWorksPath \
  --override "$D/arcs/$N.json" --out "$D/snips/$N.mp4" --gpu real --width 1920 --height 1080 --fps 24 \
  --no-buildup --no-label --no-reveal --no-clash --no-measure --no-sun-compass --day off --no-cost --no-ledger \
  --no-load-path --no-storey-reveal --no-escape-route --profile "$S/bakeprof_film" --log "$D/snips/$N.log" > "$D/snips/$N.out" 2>&1
echo "rc=$?" >> "$D/snips/$N.out"
