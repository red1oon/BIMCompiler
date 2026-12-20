// ⚠ DO NOT REMOVE — JASAD tutorial series (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES"): the one place that knows which episode is being built.
// EP=NN picks episodes/NN_*.js (commands, beats, cards) and episodes/NN.vsc.js (what is done inside the real editor); its logs and facts live in out/epNN/, the series-wide ones in out/shared/.
'use strict';
const fs = require('fs'), path = require('path');
const EPN = process.env.EP; if (!EPN) throw new Error('set EP=NN (an episode number, see episodes/)');
const dir = path.join(__dirname, 'episodes'), file = fs.readdirSync(dir).find(f => f.startsWith(EPN + '_') && f.endsWith('.js'));
if (!file) throw new Error('no episodes/' + EPN + '_*.js');
exports.EPN = EPN; exports.file = file; exports.ep = require(path.join(dir, file)); exports.OUT = path.join(__dirname, 'out', 'ep' + EPN); exports.SHARED = path.join(__dirname, 'out', 'shared');
fs.mkdirSync(exports.OUT, { recursive: true }); fs.mkdirSync(exports.SHARED, { recursive: true });
exports.rd = (f, d) => fs.readFileSync(path.join(d || exports.OUT, f), 'utf8');
exports.readJson = (f, d) => JSON.parse(exports.rd(f, d));
