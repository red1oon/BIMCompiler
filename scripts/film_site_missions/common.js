// ⚠ DO NOT REMOVE — FILM-M2 shared constants + helpers (stage_m2.js, record_m2.js). Read the logs of those, not this file.
'use strict';
const os = require('os'), path = require('path'), fs = require('fs');
const NM = os.homedir() + '/bim-ootb/tests/node_modules/';
const WORK = process.env.M2_WORK || path.join(os.homedir(), 'Videos', 'film_m2_work');
const APP = process.env.M2_APP || '/tmp/wt-film-m2';                       // a clean bim-ootb origin/main checkout (never edited)
const OFFICE_DB = path.join(WORK, 'Office_extracted.db');                    // the Office sample under its public name (see serve.js)
const PORT = 18473;                                                          // fixed: the store (OPFS/IDB) is per origin, so the staged profile is reusable
const PANE = { w: 1400, h: 880 }, PHONE = { w: 456, h: 933 };               // office viewport / phone viewport
const UA = 'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Mobile Safari/537.36';
// the two elements the Project Order is pushed from (one of each class; both fell inside a compiled room of the Office model in an ad-hoc probe with the processor's own LocationAxis call: 216 of 400 sampled IfcFlowTerminal and 104 of 400 sampled IfcBuildingElementProxy did; the routed count itself is only judged by §MISSION_PREPARE, which this recording could not reach)
const GUIDS = { A: '07A8OFMrj5IeMQd6aflvMZ', B: '0fb1g47z9AuuGX3lzxBWLK' };
const CLASSES = { A: 'IfcFlowTerminal', B: 'IfcBuildingElementProxy' };
const SUMMARY = { A: 'Check the air diffuser', B: 'Check the electrical panel' };
const STDRESP = { name: 'Site check', text: 'Check it is fixed, clean and nothing blocks it' };
const MIME_DB = OFFICE_DB;
const readyViewer = async (page, tmo) => { for (let i = 0; i < (tmo || 300); i++) { await page.waitForTimeout(1000);
  if (await page.evaluate(() => !!(window.APP && APP.guidMap && Object.keys(APP.guidMap).length && APP.streaming === false && window.ProjFold && APP._SQL && window.ProjOrderState && APP.lazy)).catch(() => false)) return true; } return false; };
const waitLine = async (cons, re, ms, from, page) => { for (let i = 0; i < (ms || 20000) / 250; i++) { const l = cons.slice(from || 0).find(t => re.test(t)); if (l) return l; await (page ? page.waitForTimeout(250) : new Promise(r => setTimeout(r, 250))); } return null; };
const setFld = (page, col, val) => page.evaluate(([c, v]) => { const e = document.querySelector('#idmp-inline-mount select[data-col="' + c + '"], #idmp-inline-mount input[data-col="' + c + '"]'); if (!e) return false;
  e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); return true; }, [col, String(val)]);
module.exports = { NM, WORK, APP, OFFICE_DB, PORT, PANE, PHONE, UA, GUIDS, CLASSES, SUMMARY, STDRESP, readyViewer, waitLine, setFld, fs, path, os };
