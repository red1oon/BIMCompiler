#!/usr/bin/env node
// ⚠ DO NOT REMOVE — PDF2BIM_VECTOR_PROBE.md §88 (bim-ootb master). Read the log after every run; exit code is not evidence.
// Implementing §88 rule 3 — Witness: W-S88a (prints 2210 for Compact 56's unlabelled doors), W-S88d (no style stated -> the base value).
// LIBRARY STAGING, not a sheet writer (W-NO-LAUNDER scope): a parts file a writer leaves WITHOUT a value (work/parts_doors_default.json) names the
// @DEFAULT pairs the writer stated on its sheets; this asks the Modeller's ONE resolver (modeller/dxf2defaults.js) for <key> under exactly those pairs,
// so the generated family has the height the Modeller will give the door (yellow). Prints the value in mm on stdout, a § line on stderr.
// Usage: node registry_value.js <bim-ootb checkout> <parts file with "stated": [[key, value], ...]> <key>
'use strict';
const path = require('path'), fs = require('fs');
const [OO, parts, key] = process.argv.slice(2);
if (!OO || !parts || !key) { console.error('usage: registry_value.js <bim-ootb> <parts.json> <key>'); process.exit(2); }
const DF = require(path.join(path.resolve(OO), 'modeller', 'dxf2defaults.js'));
const stated = (JSON.parse(fs.readFileSync(parts, 'utf8')).stated || []).map(([k, v]) => ({ key: k, value: v, by: path.basename(parts) }));
const r = DF.create(null, [{ desc: { defaults: stated } }]);
const v = r.num(key), bad = r.invalid ? r.invalid() : [];
console.error(`§REGISTRY_VALUE key=${key} value=${v} source=${r.source ? r.source(key) : '?'} stated=${JSON.stringify(stated.map(q => q.key + '=' + q.value))} invalid=${bad.length}${bad.length ? ' ' + JSON.stringify(bad) : ''}`);
if (typeof v !== 'number' || !isFinite(v) || bad.length) process.exit(1);
console.log(Math.round(v * 1000));
