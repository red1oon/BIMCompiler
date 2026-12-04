// ⚠ DO NOT REMOVE — film 7: the RED CONTROLS of the encoded-file check (PRIMAL LAW 4: a witness that cannot report its own failure is not a witness). Each control runs `timeline.js verify` on the finished film with ONE wrong expectation planted (VERIFY_BREAK) and it must exit 1 with FAIL;
//   the unplanted run (out/film/shown_pixels.log) is the control and must be PASS. Usage: node film_controls.js <film.mp4>. READ `§FILM_RED`.
'use strict';
const cp = require('child_process'), fs = require('fs'), path = require('path'); const mp4 = process.argv[2]; if (!mp4) { console.log('usage: node film_controls.js <film.mp4>'); process.exit(2); }
const real = fs.readFileSync(path.join(__dirname, 'out', 'film', 'shown_pixels.log'), 'utf8'), realV = /§FILM_SHOWN_PIXELS_DONE .* VERDICT (\w+)/.exec(real); let bad = 0;
console.log('§FILM_RED control=none verdict_line=' + (realV ? realV[1] : 'missing') + ' ' + (realV && realV[1] === 'PASS' ? 'PASS' : 'FAIL')); if (!realV || realV[1] !== 'PASS') bad++;
['shift', 'late'].forEach((b) => { const r = cp.spawnSync(process.execPath, [path.join(__dirname, 'timeline.js'), 'verify', mp4], { encoding: 'utf8', env: Object.assign({}, process.env, { VERIFY_BREAK: b }), maxBuffer: 1 << 26 }), m = /§FILM_SHOWN_PIXELS_DONE highlights=(\d+) on_ok=(\d+) .* VERDICT (\w+)/.exec(r.stdout || ''), ok = r.status === 1 && m && m[3] === 'FAIL' && +m[2] < +m[1];
  console.log('§FILM_RED control=' + b + ' exit=' + r.status + ' highlights=' + (m && m[1]) + ' on_ok=' + (m && m[2]) + ' verdict=' + (ok ? 'DETECTED' : 'MISSED')); if (!ok) bad++; });
console.log('§FILM_RED_DONE controls=2 bad=' + bad); process.exit(bad ? 1 : 0);
