'use strict';
const L = require('./lib.js'), cp = require('child_process');
(async () => {
  const WARM = '<button id=s style="position:fixed;left:50px;top:160px;width:300px;height:80px">save</button><script>s.onclick=async()=>{console.log("§WARM click");try{const h=await showSaveFilePicker({suggestedName:"warm.db"});console.log("§WARM save ok "+h.name)}catch(e){console.log("§WARM save "+e.name+" "+e.message)}}</script>';
  const X = await L.startX(), S = await L.serve('/tmp', 0, { '/w.html': WARM }), br = await L.launch(X, '/tmp/film_explore_udd3'), pg = (await br.pages())[0] || await br.newPage(), R = L.rig(pg, '/tmp', 'T'); R.setX(X);
  pg.on('console', m => { if (m.text().includes('§')) console.log(m.text()); });
  await pg.goto('http://127.0.0.1:' + S.port + '/w.html'); await L.sleep(800);
  await R.glide(200, 200, 300); await R.press(); await L.sleep(3000);
  const run = a => cp.spawnSync('xdotool', a, { env: X.env, encoding: 'utf8' });
  const ids = run(['search', '--onlyvisible', '--name', '.']).stdout.trim().split('\n'); console.log('windows', ids.map(i => i + ':' + run(['getwindowname', i]).stdout.trim()).join(' | '));
  cp.spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'x11grab', '-video_size', '1920x1080', '-i', ':77.0', '-frames:v', '1', '/tmp/ex_save.png'], { env: X.env });
  await br.close(); X.stop(); process.exit(0);
})();
