// ⚠ DO NOT REMOVE — FILM 11: the ONE reader of the take's raw logs (out/cmd_*.log, out/shots_vsc.log, out/drill/, out/book.log). facts.js and guard.js both call it; guard.js never reads facts.json for a number.
'use strict';
const fs = require('fs'), path = require('path'), OUT = path.join(__dirname, 'out');
const rd = f => { try { return fs.readFileSync(path.join(OUT, f), 'utf8'); } catch (e) { return ''; } };
/** one command's raw log -> { typed, body (lines), exit, seconds } */
const cmd = (id, dir) => { const t = rd((dir ? dir + '/' : '') + 'cmd_' + id + '.log'), L = t.split('\n'); return { typed: (L[0] || '').replace(/^\$ /, ''), body: L.slice(1).filter(l => l && !/^§(EXIT|SECONDS) /.test(l)), text: t, exit: +((/§EXIT (-?\d+)/.exec(t) || [])[1]), seconds: +((/§SECONDS ([\d.]+)/.exec(t) || [])[1]) }; };
const tagged = (file, tag) => { const o = {}; rd(file).split('\n').forEach(l => { const m = new RegExp('^§' + tag + ' name=(\\S+) (.*)$').exec(l); if (m) o[m[1]] = JSON.parse(m[2]); }); return o; };
const shots = dir => tagged((dir ? dir + '/' : '') + 'shots_vsc.log', 'FILM_SHOT'), boxes = dir => tagged((dir ? dir + '/' : '') + 'shots_vsc.log', 'FILM_BOXES');
const bookShots = () => tagged('book.log', 'BOOK_SHOT'), bookBoxes = () => tagged('book.log', 'BOOK_BOXES');
const bookLine = tag => { const l = rd('book.log').split('\n').filter(x => x.startsWith('§' + tag + ' ')).pop() || ''; return l.slice(tag.length + 2); };
const m1 = (s, re) => { const m = re.exec(s); return m ? m[1] : null; };
module.exports = { OUT, rd, cmd, shots, boxes, bookShots, bookBoxes, bookLine, m1 };
