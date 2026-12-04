#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — film 7 v2: fetches the web pages the prior-art rows quote into out/prior/ (guard check P reads them; not committed). One plain GET each. READ the byte counts.
set -eu; cd "$(dirname "$0")"; mkdir -p out/prior
fetch(){ curl -sL -m 60 -A "film-prior-art-fetch" -o "out/prior/$1" "$2"; echo "§PRIOR_FETCH $1 $(wc -c < "out/prior/$1") bytes <- $2"; }
fetch dolt_cellhistory.html https://dolthub.com/blog/2020-06-05-introducing-cell-history
fetch git_bisect.html https://git-scm.com/docs/git-bisect
fetch temporal_vscode.md https://raw.githubusercontent.com/temporalio/vscode-debugger-plugin/main/README.md
fetch redux_devtools.md https://raw.githubusercontent.com/reduxjs/redux-devtools/main/README.md
