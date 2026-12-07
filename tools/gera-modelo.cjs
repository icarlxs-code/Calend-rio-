// Gera o modelo do Lembra (pele + malha + esqueleto) a partir da arte oficial: node tools/gera-modelo.cjs
// Saída: assets/mascot/modelo/pele.webp (atlas) e modelo.json
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), MT = { js: 'text/javascript', json: 'application/json', webp: 'image/webp', png: 'image/png' };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  p.on('pageerror', (e) => console.log('erro', e.message)); p.on('console', (m) => console.log(m.text()));
  await p.route(/^http:\/\/modelo\.local\//, (r) => {
    const u = new URL(r.request().url()); if (u.pathname === '/g.html') return r.fulfill({ body: '<!doctype html><meta charset=utf-8><body>', contentType: 'text/html' });
    const f = path.join(ROOT, decodeURIComponent(u.pathname)); if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    r.fulfill({ body: fs.readFileSync(f), contentType: MT[path.extname(f).slice(1)] || 'application/octet-stream' });
  });
  await p.goto('http://modelo.local/g.html');
  const out = await p.evaluate(async () => { const m = await import('/js/lembra/construtor.js'); const t0 = performance.now(); const { atlas, modelo } = await m.construir(); return { png: atlas.toDataURL('image/webp', 0.9), modelo, ms: performance.now() - t0 }; });
  const dir = path.join(ROOT, 'assets/mascot/modelo'); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'pele.webp'), Buffer.from(out.png.split(',')[1], 'base64'));
  fs.writeFileSync(path.join(dir, 'modelo.json'), JSON.stringify(out.modelo));
  const nv = out.modelo.malhas.reduce((s, m) => s + m.v.length / 2, 0), nt = out.modelo.malhas.reduce((s, m) => s + m.t.length / 3, 0);
  console.log(`modelo: ${out.modelo.ossos.length} ossos, ${out.modelo.malhas.length} camadas, ${nv} pontos, ${nt} triângulos, atlas ${out.modelo.atlas.join('x')} (${Math.round(out.ms)} ms)`);
  await b.close();
})();
