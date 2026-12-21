#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
# ⚠ DO NOT REMOVE — scope: put the building databases a clean clone does not carry into deploy/buildings/ (git-ignored),
# from the project's OCI bucket, the same objects the live site serves. Read the log: every file prints its size; a 404 is printed, not hidden.
# Why: databases are never committed (.gitattributes header; BIMCompiler#94/#95). deploy/dev/config.js defaults to buildings/Duplex_extracted.db and
# deploy/dev/tests/fixtures/*.db are symlinks to deploy/buildings/. Run once from the repo root:  ./scripts/fetch_fixture_dbs.sh
set -u
BASE="https://objectstorage.ap-kulai-2.oraclecloud.com/n/ax3cp6tzwuy2/b/bim-ootb/o/buildings"
DEST="$(cd "$(dirname "$0")/.." && pwd)/deploy/buildings"
mkdir -p "$DEST"
rc=0
for f in Duplex_extracted.db Duplex_meta.db SampleHouse_extracted.db; do
  if [ -s "$DEST/$f" ]; then echo "§FIXTURE present $f $(wc -c < "$DEST/$f") bytes"; continue; fi
  if curl -fsSL -o "$DEST/$f.part" "$BASE/$f" && [ -s "$DEST/$f.part" ]; then
    mv "$DEST/$f.part" "$DEST/$f"; echo "§FIXTURE fetched $f $(wc -c < "$DEST/$f") bytes"
  else rm -f "$DEST/$f.part"; echo "§FIXTURE FAILED $f ($BASE/$f)"; rc=1; fi
done
# Duplex_library.db / SampleHouse_library.db (the other two fixture symlinks) are NOT published to OCI today: see BIMCompiler#94.
exit $rc
