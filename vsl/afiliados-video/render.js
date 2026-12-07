// node render.js previa 5,20,40  → capturas | node render.js video [desde hasta] → mudo.mp4 (30 fps)
const {chromium} = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), {spawn} = require('child_process');
const RAIZ = path.resolve(__dirname, '../..'), PORT = 8890;
const tipos = {'.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.js': 'text/javascript'};
const srv = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type': tipos[path.extname(f)] || 'application/octet-stream'}); r.end(b); }); });
(async () => {
  await new Promise((r) => srv.listen(PORT, r));
  const voz = fs.readFileSync(path.join(__dirname, 'voz.json'), 'utf8');
  const html = fs.readFileSync(path.join(__dirname, 'video.html'), 'utf8').replace('__VOZ__', voz);
  fs.writeFileSync(path.join(__dirname, '_v.html'), html);
  const b = await chromium.launch({args: ['--font-render-hinting=none']});
  const p = await b.newPage({viewport: {width: 1920, height: 1080}, deviceScaleFactor: 1});
  await p.goto(`http://localhost:${PORT}/vsl/afiliados-video/_v.html`);
  await p.evaluate(async () => { await window.listo(); for (let n = 1; n <= 210; n++) { const i = new Image(); i.src = 'plat/f' + String(n).padStart(3, '0') + '.jpg'; await i.decode().catch(() => {}); } });
  const TOTAL = await p.evaluate(() => window.TOTAL); console.log('TOTAL', TOTAL.toFixed(2), JSON.stringify(await p.evaluate(() => window.SCENES)));
  const modo = process.argv[2] || 'previa';
  const frame = async (t) => { await p.evaluate(async (t) => { window.render(t); const im = document.getElementById('plat'); if (im) await im.decode().catch(() => {}); }, t); return p.screenshot({type: 'jpeg', quality: 93}); };
  if (modo === 'previa') {
    for (const t of (process.argv[3] || '5').split(',').map(Number)) fs.writeFileSync(path.join(__dirname, `prev_${t}.jpg`), await frame(t));
  } else {
    const fps = 30, a = +(process.argv[3] || 0), z = +(process.argv[4] || TOTAL), out = process.argv[5] || 'mudo.mp4';
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', path.join(__dirname, out)]);
    const t0 = Date.now(), N = Math.round((z - a) * fps);
    for (let i = 0; i < N; i++) { const buf = await frame(a + i / fps); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); if (i % 150 === 0) console.log(i, '/', N, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  }
  await b.close(); srv.close();
})();
