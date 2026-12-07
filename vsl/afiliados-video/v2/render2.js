// node render2.js v1 previa 3,10,20   → prev/v1_3.jpg …
// node render2.js v1 video [desde hasta] → out/v1_mudo.mp4 + out/v1.json (señales de sonido y voz)
const {chromium} = require('/opt/npm-tools/node_modules/playwright'), http = require('http'), fs = require('fs'), path = require('path'), {spawn} = require('child_process');
const RAIZ = path.resolve(__dirname, '../../..'), PORT = 20000 + (process.pid % 20000);
const tipos = {'.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp'};
const srv = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type': tipos[path.extname(f)] || 'application/octet-stream'}); r.end(b); }); });
(async () => {
  await new Promise((r) => srv.listen(PORT, r));
  const ver = process.argv[2], modo = process.argv[3] || 'previa';
  const voz = fs.readFileSync(path.join(__dirname, 'voz.json'), 'utf8');
  const b = await chromium.launch({args: ['--font-render-hinting=none']});
  const p = await b.newPage({viewport: {width: 1920, height: 1080}, deviceScaleFactor: 1});
  p.on('pageerror', (e) => console.log('ERROR', e.message));
  await p.addInitScript(`window.__VOZ = ${voz};`);
  await p.goto(`http://localhost:${PORT}/vsl/afiliados-video/v2/${ver}.html`);
  await p.evaluate(() => window.listo());
  const info = await p.evaluate(() => ({TOTAL: window.TOTAL, CUES: window.CUES, VOICE: window.VOICE}));
  fs.mkdirSync(path.join(__dirname, 'out'), {recursive: true}); fs.mkdirSync(path.join(__dirname, 'prev'), {recursive: true});
  fs.writeFileSync(path.join(__dirname, 'out', ver + '.json'), JSON.stringify(info));
  console.log(ver, 'TOTAL', info.TOTAL.toFixed(2), 'cues', info.CUES.length);
  const frame = async (t) => { await p.evaluate(async (t) => { window.render(t); if (window.ESPERA) await window.ESPERA(t); }, t); return p.screenshot({type: 'jpeg', quality: 92}); };
  if (modo === 'previa') {
    for (const t of (process.argv[4] || '5').split(',').map(Number)) fs.writeFileSync(path.join(__dirname, 'prev', `${ver}_${t}.jpg`), await frame(t));
  } else {
    const fps = 30, a = +(process.argv[4] || 0), z = +(process.argv[5] || info.TOTAL), out = path.join(__dirname, 'out', process.argv[6] || (ver + '_mudo.mp4'));
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', out]);
    const t0 = Date.now(), N = Math.round((z - a) * fps);
    for (let i = 0; i < N; i++) { const buf = await frame(a + i / fps); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); if (i % 300 === 0) console.log(ver, i, '/', N, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r));
    console.log(ver, 'listo', ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  await b.close(); srv.close();
})();
