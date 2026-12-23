// ⚠ DO NOT REMOVE — FILM 11: the beats of the case (cases/01_change_and_prove.js), each spoken number built from the raw logs by the case's own resolvers; guard.js re-reads them. READ out/guard.log.
'use strict';
const C = require('./cases/01_change_and_prove.js');
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const W = n => { n = Math.round(n); if (n < 20) return ONES[n]; if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''); if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + W(n % 100) : '');
  return W(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + W(n % 1000) : ''); };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
let beats = []; try { beats = C.beats(null, W, cap); } catch (e) { console.error('§NARR_FAIL ' + e.message); }
exports.lang = 'en'; exports.beats = beats; exports.W = W; exports.cap = cap;
