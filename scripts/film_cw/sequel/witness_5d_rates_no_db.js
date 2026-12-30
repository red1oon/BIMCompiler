#!/usr/bin/env node
// §14.2 separation witness — THE ISSUE it proves/disproves: can 5D cost be computed from the 5d.v1 quantity JSON and a rates-pack JSON ALONE, with no
// building database and no geometry? (owner 2026-12-19; viewer apply5DRates is the function the page uses.) A cost computed any other way FAILS.
// Usage: node witness_5d_rates_no_db.js <5d.json> <rates.json> <bim-ootb viewer/analysis_sidecar.js>
'use strict';
const fs = require('fs');
const [f5, fr, fsc] = process.argv.slice(2);
if (!f5 || !fr || !fsc || ![f5, fr, fsc].every((f) => fs.existsSync(f))) { console.log('§CW-5D-VERDICT INCONCLUSIVE inputs missing - nothing judged'); process.exit(2); }
global.window = {};                                   // the module attaches itself to window; no DOM, no OPFS, no DB is touched
require(fsc);
const API = global.window.AnalysisSidecar;
const sc = JSON.parse(fs.readFileSync(f5, 'utf8')), RATES = JSON.parse(fs.readFileSync(fr, 'utf8'));
let judged = 0, failed = 0; const chk = (n, ok, i) => { judged++; if (!ok) failed++; console.log('§CW-5D-CHECK ' + n + ' ' + i + ' ' + (ok ? 'OK' : 'FAIL')); };
chk('api', !!API && typeof API.apply5DRates === 'function', 'apply5DRates exported');
const out = API.apply5DRates(sc, RATES, 'BDT');
chk('rows', out.length === sc.rows.length && out.length > 0, 'one cost row per quantity row (' + out.length + ')');
chk('every-rate-in-pack', out.every((r) => RATES[r.cls] && r.rate === RATES[r.cls].rate), 'each row priced from the pack JSON, not a constant');
chk('cost-is-qty-x-rate', out.every((r) => r.cost === Math.round(r.rate * r.qty)), 'cost = round(rate x quantity)');
chk('no-unpriced', out.every((r) => r.rate > 0), 'no row falls back to rate 0');
console.log('§CW-5D-VERDICT ' + (!judged ? 'INCONCLUSIVE' : failed ? 'FAIL' : 'PASS') + ' judged=' + judged + ' failed=' + failed + ' total_BDT=' + out.reduce((a, r) => a + r.cost, 0));
process.exit(failed ? 1 : 0);
