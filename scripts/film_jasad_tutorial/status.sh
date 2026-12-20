#!/bin/bash
# ⚠ DO NOT REMOVE — prints the checks of one built episode from its own logs, in the shape the BUILD STATUS lines of the prompt use. Usage: EP=NN ./status.sh <mp4>
cd "$(dirname "$0")/out/ep$EP"; g() { grep -h "$1" "$2" | tail -1 | sed 's/^§//' | cut -c1-230; }
echo "**Checks (out/ep$EP/):** \`§$(g '^§GUARD ep' guard.log)\` · \`§$(g '^§CARDS_DONE' cards.log | sed 's/ chars_per_line.*//')\` · \`§$(g '^§FILM_DONE' record.log)\` · \`§$(g '^§FIT' fit_summary.log)\` · \`§$(g '^§K2_VERDICT' k2.log)\` · \`§$(g '^§AUDIO' audio.log | sed 's/longest_silence_s=[0-9.]* //')\` (longest silence $(grep -o 'longest_silence_s=[0-9.]*' audio.log | cut -d= -f2) s) · \`§$(g '^§PROBE' probe.log)\` · \`§$(g '^§FRAMES' framecheck.log)\`"
