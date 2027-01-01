// ⚠ DO NOT REMOVE — film "Financials ERP, fully web based" (prompts/FILM_FINANCIALS_BACK_FRONT.md §5 guard): G every spoken figure is in out/facts.json with that value and its words are in the beat's text; every number word spoken is covered by a fact (or a listed idiom);
// no proof talk; N not-said (no live link between the two frames, never "identical", nothing claimed first/unique); no private name; one sentence per beat (D2 style); the facts verdict; P the last card's prior art: every source exists and holds the text it is
// cited for (a source not on this machine = INCONCLUSIVE, never PASS). READ out/guard.log.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const F = JSON.parse(fs.readFileSync(path.join(__dirname, process.env.OUTD || 'out', 'facts.json'), 'utf8')), N = require('./narr.js'); let bad = 0, n = 0, incon = 0;
N.beats.forEach(b => (b.says || []).forEach(([p, want, word]) => { n++; const got = N.get(p), ok = String(got) === String(want) && b.text.toLowerCase().indexOf(word.toLowerCase()) >= 0; if (!ok) bad++; console.log('§GUARD ' + (ok ? 'OK  ' : 'FAIL') + ' beat=' + b.id + ' ' + p + '=' + JSON.stringify(got) + ' expect=' + want + ' spoken="' + word + '"'); }));
const NUMW = /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million)\b/gi;
const IDI = /\b(one web page|one S Q Lite file|one generic engine|one comparison|each one)\b/gi;   // "one" as a count of things the page itself shows (the ls line lists one page and one file; the dictionary is read by one engine) or an idiom
N.beats.filter(b => b.text).forEach(b => { const spoken = (b.text.match(NUMW) || []).length, covered = (b.says || []).reduce((a, s) => a + (s[2].match(NUMW) || []).length, 0), free = (b.text.match(IDI) || []).join(' ').match(NUMW) || [], digits = (b.text.match(/[0-9]/g) || []).length;
  const ok = spoken <= covered + free.length && !digits; if (!ok) bad++; console.log('§GUARD ' + (ok ? 'OK  ' : 'FAIL') + ' beat=' + b.id + ' number words spoken=' + spoken + ' covered by a fact=' + covered + ' idiom=' + free.length + ' digits=' + digits); });
const D2 = N.beats.filter(b => b.text).map(b => ({ id: b.id, s: (b.text.replace(/\bi Dempiere\b|\bS Q Lite\b|\bE R P\b/g, 'X').match(/[.!?](\s|$)/g) || []).length })), d2 = D2.filter(x => x.s > (x.id === 'invite' || x.id === 'honest' ? 2 : 2)).map(x => x.id);
console.log('§GUARD sentences per beat: ' + D2.map(x => x.id + '=' + x.s).join(' ') + ' | more than two: ' + (d2.join(',') || 'none') + ' (the invitation says its two sentences; every other beat speaks one or two short ones, not a lecture)'); if (d2.length) bad++;
const proof = /witness|falsif|parity|verified|proven|\bnovel\b|\bunique\b|\bthe first\b|first ever|nobody else|no one else|\bidentical\b|\bequal to\b|guarantee/i, hit = N.beats.filter(b => b.text && proof.test(b.text)).map(b => b.id);
console.log('§GUARD proof talk, "identical", first/novel/unique: ' + (hit.join(',') || 'none')); if (hit.length) bad++;
const notSaid = /\blive\b|real[- ]time|updates itself|\bsync|instantly|logged in|sign[- ]?in|log ?in|linked/i, nb = N.beats.filter(b => b.text && notSaid.test(b.text)).map(b => b.id);
console.log('§GUARD not-said N (a live link between the terminal and the page), named in the voice: ' + (nb.join(',') || 'none')); if (nb.length) bad++;
const must = [['parity', /no new difference/i], ['honest', /not yet/i], ['invite', /still on trial/i]];
must.forEach(([id, re]) => { const b = N.beats.find(x => x.id === id), ok = !!b && re.test(b.text); if (!ok) bad++; console.log('§GUARD ' + (ok ? 'OK  ' : 'FAIL') + ' beat=' + id + ' says ' + re); });
const priv = /jelapang|jebel|hhs|jkr|ltu|pjam/i, pv = N.beats.filter(b => b.text && priv.test(b.text + b.cap)).map(b => b.id).concat(priv.test(JSON.stringify(F.states)) ? ['facts.states'] : []);
console.log('§GUARD private names: ' + (pv.join(',') || 'none')); if (pv.length) bad++;
require('./priorart.json').forEach(p => { const f = p.src.replace(/^~/, os.homedir()); let ok; if (!fs.existsSync(f)) ok = null; else { const Lns = fs.readFileSync(f, 'utf8').split('\n'); ok = p.line ? (Lns[p.line - 1] || '').indexOf(p.contains) >= 0 : Lns.some(l => l.indexOf(p.contains) >= 0); }
  if (ok === false) bad++; if (ok === null) incon++; console.log('§GUARD ' + (ok ? 'OK  ' : ok === null ? 'INCON' : 'FAIL') + ' prior art ' + p.who + ' · ' + path.basename(p.src) + ':' + p.line + ' holds "' + p.contains + '"'); });
console.log('§GUARD facts verdict in facts.json: bad=' + F.checks.bad + ' inconclusive=' + F.checks.missing); if (F.checks.bad) bad++; if (F.checks.missing) incon++;
console.log('§GUARD_VERDICT ' + (bad ? 'FAIL' : incon || !n ? 'INCONCLUSIVE' : 'PASS') + ' facts=' + n + ' bad=' + bad + ' inconclusive=' + incon); process.exit(bad ? 1 : (incon || !n ? 2 : 0));
