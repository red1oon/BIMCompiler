// erp_tabs.js — how a script of this repository reaches a tab of the ERP's open window (prompts/ERP_IDEMPIERE_UX_PARITY.md §LF-DETAILPANE). The window's tab strip is gone since bim-ootb #4337: child tabs
// stand in the pane under the form, the way up is the path row. The gesture has ONE owner, bim-ootb erp/tests/tab_nav.js; this file only finds it and turns "did not get there" into an error.
'use strict';
const os = require('os'), path = require('path');
const ootb = () => process.env.WITNESS_ROOT || process.env.BRIDGE_OOTB || process.env.OOTB || path.join(os.homedir(), 'bim-ootb');
const nav = () => require(path.join(ootb(), 'erp', 'tests', 'tab_nav.js'));
const tabs = (page) => nav().tabs(page), tabNames = async (page) => (await tabs(page)).map((t) => t.name.trim());
// spec: a tab's index, its name, a RegExp over the names, { table }, or the old strip's title 'TabLevel 1 · C_OrderLine'; an array = the first of them the window has. -> the tab's index, -1 when absent
async function indexOf(page, spec) {
  const ts = await tabs(page);
  for (const s of [].concat(spec)) {
    const old = typeof s === 'string' && /^TabLevel (\d+) · (\w+)$/.exec(s), low = (x) => String(x).toLowerCase();
    const i = typeof s === 'number' ? (ts[s] ? s : -1) : ts.findIndex((t) => old ? t.level === Number(old[1]) && low(t.table) === low(old[2]) : s instanceof RegExp ? s.test(t.name.trim()) : typeof s === 'string' ? t.name.trim() === s : low(t.table) === low(s.table));
    if (i >= 0) return i;
  }
  return -1;
}
// openTab(page, spec, { click, timeout }): click(selector) = the script's own pointer (a film's visible one). Throws when the window has no such tab or stayed where it was.
async function openTab(page, spec, opts) {
  const max = (opts && opts.timeout) || 9000; let i = -1;
  for (const t0 = Date.now(); (i = await indexOf(page, spec)) < 0 && Date.now() - t0 < max;) await page.waitForTimeout(100);
  if (i < 0) throw new Error('no tab ' + String(spec && spec.table ? spec.table : spec) + ' in ' + JSON.stringify(await tabNames(page)));
  if (!(await nav().goTab(page, i, opts))) throw new Error('the window did not open tab ' + String(spec && spec.table ? spec.table : spec));
}
module.exports = { openTab, tabs, tabNames, indexOf };
