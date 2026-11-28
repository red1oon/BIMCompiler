// ⚠ DO NOT REMOVE — FILM-M2: the THROWAWAY team made for this recording (nothing on screen names it; no real token, no real team folder).
// The same arrangement the mission witnesses use (viewer/tests/witness_mission_delivery.js scenario(): founder in node, page-made devices, the folder relay served by serve.js at /pipe).
// Exports arrange(officePage, phonePage, relayFolder, appRoot) -> {space, log}. Read the § lines.
'use strict';
const os = require('os'), path = require('path');
if (typeof globalThis.crypto === 'undefined' || !globalThis.crypto.subtle) globalThis.crypto = require('crypto').webcrypto;
const makeDevice = page => page.evaluate(async () => {
  for (const n of ['comm_envelope', 'comm_order', 'team_keys', 'comm_roster', 'comm_admit', 'comm_pipe', 'comm_store']) {
    if (n === 'comm_store' && window.CommStore) continue;
    await new Promise((res, rej) => { const s = document.createElement('script'); s.src = '../common/comm/' + n + '.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  const dev = await window.CommStore.newDevice(); dev.person_uu = crypto.randomUUID();
  await new Promise((res, rej) => { const r = indexedDB.open('comm_phone', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => { const t = r.result.transaction('kv', 'readwrite'); t.objectStore('kv').put(dev, 'device'); t.oncomplete = res; t.onerror = rej; }; r.onerror = rej; });
  return { kid: dev.kid, pubJwk: dev.pubJwk, dhPubJwk: dev.dhPubJwk, person_uu: dev.person_uu }; });
const setCfg = (page, cfg) => page.evaluate(cfg => new Promise((res, rej) => { const r = indexedDB.open('comm_phone', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => { const t = r.result.transaction('kv', 'readwrite'); t.objectStore('kv').put(cfg, 'cfg'); t.oncomplete = res; t.onerror = rej; }; r.onerror = rej; }), cfg);
async function arrange(office, phone, folder, root, say) {
  const COMM = path.join(root, 'common', 'comm'), NM = os.homedir() + '/bim-ootb/tests/node_modules/';
  const STORE = require(path.join(COMM, 'comm_store.js')), PIPE = require(path.join(COMM, 'comm_pipe.js'));
  const SQL = await require(NM + 'sql.js')(), relay = PIPE.folderPipe(folder, 'folder');
  const hq = await makeDevice(office), ph = await makeDevice(phone);
  const founder = await STORE.newDevice(); founder.person_uu = require('crypto').randomUUID();
  const sp = await STORE.newSpace('film-m2-site', founder, founder.person_uu, 'Founder', 102);
  const H = STORE.open(new SQL.Database(), { SQL, space: sp.space, self: founder, access: () => ({ allowed: true }), tableId: () => null, log: () => {} });
  await H.genesis(sp.params);
  for (const [d, nm] of [[hq, 'HQ desk'], [ph, 'Site phone']]) { await H.addPerson({ person_uu: d.person_uu, name: nm, ad_role_id: 103, comm_admin: false }); await H.enroll(d.kid, d.pubJwk, d.person_uu, d.dhPubJwk); }
  await H.sync(relay);
  await setCfg(office, { space: sp.space, founder: false }); await setCfg(phone, { space: sp.space, founder: false });
  say('§M2_TEAM throwaway team made for this recording: founder in node, two page-made devices (HQ desk, site phone), folder relay served locally (no real token, no real team folder) space=' + sp.space.slice(0, 8) + '… hq=' + hq.kid + ' phone=' + ph.kid);
  return { space: sp.space };
}
module.exports = { arrange };
