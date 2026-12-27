// ⚠ DO NOT REMOVE — the offline film's side measurement (not filmed): which files the live apps cannot load with the network cut, after ONE online visit vs TWO. READ §FIND lines.
const { rig, sleep, ROOT, ERP } = require('./lib'); const OUT = process.argv[2];
const V = ROOT + 'viewer/viewer.html?db=https://objectstorage.ap-kulai-2.oraclecloud.com/n/ax3cp6tzwuy2/b/bim-ootb/o/buildings/Duplex_extracted.db&ghost=1';
(async () => {
  for (const visits of [1, 2]) {
    const R = await rig(OUT + '/v' + visits, 'main'), pg = R.pg; let dead = [], bad = [];
    pg.on('requestfailed', r => bad.push(r.url().replace(ROOT, '').split('?')[0]));
    const vdone = () => pg.waitForFunction(() => /DONE — /.test(document.body.innerText), null, { timeout: 240000 });
    const erp = () => pg.waitForSelector('#idmp-login-clients .nm', { timeout: 180000 });
    for (let i = 0; i < visits; i++) { await pg.goto(V); await vdone(); await sleep(6000); await pg.goto(ERP + 'idempiere.html'); await erp(); await sleep(8000); }
    console.log('§FIND visits=' + visits + ' online_load_fail=' + R.slog.filter(l => /LOAD_FAIL|kind=resource/.test(l)).length);
    await R.netOff();
    for (const [name, url, done] of [['viewer', V, vdone], ['erp', ERP + 'idempiere.html', erp]]) {
      const n = R.slog.length; bad = []; await pg.goto(url); await done(); await sleep(8000);
      const files = [...new Set([...bad.filter(u => /\.(js|mjs|css|json|wasm)$/.test(u)), ...R.slog.slice(n).filter(l => /LOAD_FAIL|kind=resource/.test(l)).map(l => (l.match(/LOAD_FAIL (?:hr )?(\S+)/) || l.match(/SCRIPT \S+\/([^/?"]+)/) || [])[1]).filter(Boolean)])];
      console.log('§FIND visits=' + visits + ' app=' + name + ' offline_failed=' + files.length + ' ' + JSON.stringify(files));
    }
    await R.br.close(); R.P.close();
  }
})().catch(e => { console.log('§FIND_FAIL ' + e.stack); process.exit(1); });
