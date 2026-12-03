#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — film 7 "CH 0 · The SQL Doctor": fetches the web pages the prior-art rows quote into out/prior/ (guard.js check P reads those copies; they are not committed). One plain GET each, no cookies, nothing about this project sent.
# Usage: ./fetch_prior.sh      READ the byte counts it prints.
set -eu; cd "$(dirname "$0")"; mkdir -p out/prior
fetch(){ curl -sL -m 60 -A "film-prior-art-fetch" -o "out/prior/$1" "$2"; echo "§PRIOR_FETCH $1 $(wc -c < "out/prior/$1") bytes <- $2"; }
fetch dolt_cellhistory.html https://dolthub.com/blog/2020-06-05-introducing-cell-history
fetch temporal_vscode.md https://raw.githubusercontent.com/temporalio/vscode-debugger-plugin/main/README.md
fetch vue_c2c.md https://raw.githubusercontent.com/click-to-component/vue-click-to-component/master/README.md
fetch redux_devtools.md https://raw.githubusercontent.com/reduxjs/redux-devtools/main/README.md
