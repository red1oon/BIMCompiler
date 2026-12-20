// ⚠ DO NOT REMOVE — JASAD tutorial series: the beats of the episode EP, built from its facts (out/epNN/facts.json) by episodes/NN_*.js `beats(F, W, cap)`. At most ONE number per beat (owner 2026-12-14);
// each `says` entry is [fact key, the value, the words the voice uses], re-read by guard.js from the raw logs. `slow: n` = seconds of hold after the voice. `lay: 'c'` = the compact strip + taller lower frame.
'use strict';
const fs = require('fs'), C = require('./common.js');
let F = null; try { F = C.readJson('facts.json'); } catch (e) { /* guard fails when facts.json is missing */ }
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const W = n => { n = Math.round(n); if (n < 20) return ONES[n]; if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''); if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + W(n % 100) : '');
  return W(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + W(n % 1000) : ''); };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const beats = F ? C.ep.beats(F, W, cap) : [];
exports.lang = 'en'; exports.beats = beats; exports.W = W; exports.cap = cap;
