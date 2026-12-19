'use strict';
const L = require('./lib.js'), cp = require('child_process');
(async () => {
  const fs = require('fs'); fs.rmSync('/tmp/film_explore_udd2', { recursive: true, force: true }); fs.mkdirSync('/tmp/film_explore_udd2/Default', { recursive: true }); fs.writeFileSync('/tmp/film_explore_udd2/Default/Preferences', JSON.stringify({ selectfile: { last_directory: '/tmp/RevitFiles' }, savefile: { default_directory: '/tmp/RevitFiles' }, download: { default_directory: '/tmp/RevitFiles' } }));
  const X = await L.startX(), br = await L.launch(X, '/tmp/film_explore_udd2'), pg = (await br.pages())[0] || await br.newPage();
  const S = await L.serve('/tmp/fx_pick', 0); await pg.goto('http://127.0.0.1:' + S.port + '/pick.html'); pg.on('console', m => { if (m.text().includes('§')) console.log(m.text()); }); await pg.mouse.click(100, 80); await L.sleep(3000);
  const run = a => cp.spawnSync('xdotool', a, { env: X.env, encoding: 'utf8' });
  const wid = run(['search', '--onlyvisible', '--name', '^(Open|Select|Choose)']).stdout.trim().split('\n').pop(); console.log('wid', wid, run(['getwindowgeometry', '--shell', wid]).stdout.replace(/\n/g, ' '));
  run(['windowfocus', wid]); await L.sleep(300); cp.spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'x11grab', '-video_size', '1920x1080', '-i', ':77.0', '-frames:v', '1', '/tmp/ex_ch0.png'], { env: X.env }); run(['key', 'ctrl+l']); await L.sleep(400); run(['type', '--delay', '30', '/tmp/RevitFiles/PJAM - S.rvt']); await L.sleep(800); cp.spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'x11grab', '-video_size', '1920x1080', '-i', ':77.0', '-frames:v', '1', '/tmp/ex_ch1.png'], { env: X.env });
  run(['mousemove', String(359 + 1203 - 50), String(119 + 902 - 28 + 3), 'click', '1']); await L.sleep(2500);
  console.log('after file Return, dialog present:', !!run(['search', '--onlyvisible', '--name', '^(Open|Select|Choose)']).stdout.trim());
  cp.spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'x11grab', '-video_size', '1920x1080', '-i', ':77.0', '-frames:v', '1', '/tmp/ex_ch2.png'], { env: X.env });
  await L.sleep(1500); await br.close(); X.stop(); process.exit(0);
})();
