#!/usr/bin/env node
// # ⚠ DO NOT REMOVE — scope: READ-ONLY population feed for scripts/probe_4d_rvt_referee.py (prompts/4D_MODEL_INTEGRITY.md §Q.38 RVT REFEREE, §Q.38R.2).
// Proves or disproves nothing alone: it prints, as JSON, every IfcBeam / IfcColumn of one persisted 4D run with the OWNERS' verdict on it (hanging = SupportSweep.midairAudit guid,
// or designatedSupport elected none) and the support the owner elected. Owners are CALLED, never re-derived (§I); loaded from bim-ootb origin/main via `git show` exactly as
// probe_4d_beam_midair.js does. Self-check: recount == playStats.midairPlayed, else `selfcheck:"MISMATCH"` and the consumer must refuse the run. Read the log after every run.
// usage: node scripts/probe_4d_rvt_referee_pop.js <cacheDir>   (BIM_OOTB=~/bim-ootb, REF=origin/main)  → JSON on stdout, one line of § on stderr
const fs = require('fs'), vm = require('vm'), path = require('path'), cp = require('child_process');
const REPO = process.env.BIM_OOTB || path.join(process.env.HOME, 'bim-ootb'), REF = process.env.REF || 'origin/main';
const src = f => cp.execFileSync('git', ['-C', REPO, 'show', REF + ':viewer/' + f], { maxBuffer: 1 << 26 }).toString();
const sha = cp.execFileSync('git', ['-C', REPO, 'rev-parse', '--short', REF]).toString().trim();
const ctx = { console: { log() {} } }; ctx.global = ctx; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(src('schedule_gate.js'), ctx); vm.runInContext(src('cpm_schedule.js'), ctx); vm.runInContext(src('support_sweep.js'), ctx);
const SG = ctx.ScheduleGate, SS = ctx.SupportSweep, EPS = SG.EPS, GAP = SG.GAP;
const rel = (A, T) => (A.bz < T.bz - EPS && A.tz >= T.bz - GAP) ? 'bearing-below' : (A.bz <= T.bz + EPS && A.tz >= T.tz - EPS) ? 'embedded' : 'carrier-above';   // read-back of the elected relation, as the probes do
const dir = process.argv[2], r = JSON.parse(fs.readFileSync(path.join(dir, 'run.json')));
const items = r.els.filter(e => r.play[e.guid]).map(e => Object.assign({}, e, { s: r.play[e.guid].s, e: r.play[e.guid].e }));
const G = SS.contactGraph(items), des = SS.designatedSupport(items, G), ma = SS.midairAudit(items), mid = new Set(ma.guids);
const byCls = {}; items.forEach(e => { if (mid.has(e.guid)) byCls[e.cls] = (byCls[e.cls] || 0) + 1; });
const out = { bld: r.bld, judge: 'bim-ootb ' + REF + '@' + sha, judged: items.length, midair: ma.midair, persisted: r.playStats.midairPlayed,
  selfcheck: ma.midair === r.playStats.midairPlayed ? 'MATCH' : 'MISMATCH', midairByClass: byCls, items: [] };
items.forEach((T, i) => {
  if (T.cls !== 'IfcBeam' && T.cls !== 'IfcColumn') return;
  const A = des[i] >= 0 ? items[des[i]] : null;
  out.items.push({ guid: T.guid, cls: T.cls, name: T.name, midair: mid.has(T.guid), noElected: !A, x0: T.x0, x1: T.x1, y0: T.y0, y1: T.y1, bz: T.bz, tz: T.tz, storey: T.storey,
    sup: A ? { guid: A.guid, cls: A.cls, rel: rel(A, T) } : null });
});
console.error('§RVT_REFEREE_POP ' + out.bld + ' judge=' + out.judge + ' judged=' + out.judged + ' midair=' + out.midair + ' persisted=' + out.persisted + ' selfcheck=' + out.selfcheck +
  ' beams=' + out.items.filter(x => x.cls === 'IfcBeam').length + ' columns=' + out.items.filter(x => x.cls === 'IfcColumn').length +
  ' hanging=' + out.items.filter(x => x.midair || x.noElected).length + ' midairByClass=' + JSON.stringify(byCls));
process.stdout.write(JSON.stringify(out));
