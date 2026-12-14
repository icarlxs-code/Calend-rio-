/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-ds5blsan'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/visual-novo.min.css', 'css/divertido.min.css', 'media/lp/snh-acena.webp', 'media/lp/snh-surpreso.webp', 'media/lp/snh-comemora.webp', 'media/lp/snh-danca.webp', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
  'assets/mascot/vivo/corpo-refinado-sdf.bin',
  ...['arte-aprovada.png','olhos.png','expressoes.png','placa.webp','repouso.webp','mao-solta.webp','repouso-com-rosto.webp','rig.json',...Array.from({length:6},(_,n)=>'mao-v1-'+n+'.mesh')].map((p) => 'assets/mascot/original/' + p), 'assets/mascot/rig/layout.json',
  ...['corpo','olho-l','olho-r','pupila-l','pupila-r','sob-l','sob-r','pe-l','pe-r',
    ...['fechada','aberta','riso','a','e','o','oo','beijo','tristinha','choro','grito','lingua','dentes','cerrado','canto'].map((m) => 'boca-' + m),
    ...['baixo','cima','aberto'].flatMap((p) => ['l','r'].map((l) => 'braco-' + p + '-' + l)),
  ].map((p) => `assets/mascot/rig/${p}.webp`),
  ...['corpo', 'olho', 'pupila', 'sob-l', 'sob-r'].map((p) => `assets/mascot/refinado/${p}.webp`),
  ...['base', 'olho-l', 'olho-r', 'pupila-l', 'pupila-r', 'sob-l', 'sob-r', 'boca'].map((p) => `assets/mascot/icone/${p}.png`),
  'assets/mascot/icone/layout.json',
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-6MAVTMA3.js', 'dist/c-72SVPPNZ.js', 'dist/c-O3KG55LE.js', 'dist/c-WUHKRCGR.js', 'dist/c-OEJHH3QT.js', 'dist/c-6JFDVLYV.js', 'dist/c-DQMU7T76.js', 'dist/c-ZEYE2CTY.js', 'dist/c-PRVVWFDJ.js', 'dist/c-4POYVN44.js', 'dist/c-AUF6NDHH.js', 'dist/c-ONAHTIXH.js', 'dist/c-FNE6FTYR.js', 'dist/c-DDQC2DUD.js', 'dist/c-V4Q6TBAQ.js', 'dist/c-ZU6HDUU6.js', 'dist/c-EWTJIGEB.js', 'dist/c-5MGQYVQF.js', 'dist/c-TEFDOVZK.js', 'dist/c-KVZL5IGE.js', 'dist/c-KMW3X6TB.js', 'dist/c-3ADXFFW6.js', 'dist/c-NJ7IXCNC.js', 'dist/c-FJDCBEN3.js', 'dist/c-IYMTOTLB.js', 'dist/c-WYE4MOMI.js', 'dist/c-KMRE2DZY.js', 'dist/c-H5TYPHKP.js', 'dist/c-DC7K3QZK.js', 'dist/c-UH4VICNV.js', 'dist/c-DVIOUKEV.js', 'dist/c-HVCWWE3M.js', 'dist/c-33L56XLN.js', 'dist/c-X2DGJZZL.js', 'dist/c-6RWGGWHB.js', 'dist/c-4JRNYSR5.js', 'dist/c-BTZWXAG5.js', 'dist/c-JFGWBCR7.js', 'dist/c-LTRBJGED.js', 'dist/c-VULF6IB7.js', 'dist/c-NBCEPA6S.js', 'dist/c-RCAJADCO.js', 'dist/c-JD77MB57.js', 'dist/c-GYSWJGLI.js', 'dist/c-ZISTZGOA.js', 'dist/c-IX3SJTPY.js', 'dist/c-L6542XOO.js', 'dist/c-33F44ERE.js', 'dist/c-UDKQW7YN.js', 'dist/c-L45764U5.js', 'dist/c-2WF3GYJL.js', 'dist/c-KI4WP5MD.js', 'dist/c-ZN442VWC.js', 'dist/c-LZ4GFZAC.js', 'dist/c-MCJMQRXF.js', 'dist/c-PTN762BR.js', 'dist/c-7WIW45DX.js', 'dist/c-JVMLHNTL.js', 'dist/c-6DXHYUVN.js', 'dist/c-RNYPW5RF.js', 'dist/c-NE3MUVO3.js', 'dist/c-ISXU6HET.js', 'dist/c-XQ23B6Z2.js', 'dist/c-FDCAIWED.js', 'dist/c-HLSR745X.js', 'dist/c-QFVPNO3R.js', 'dist/c-T4Y62RQW.js', 'dist/c-IKGIZS3Z.js', 'dist/c-4AWCN3IC.js', 'dist/c-ERH32WFH.js', 'dist/c-JF66QQZ5.js', 'dist/c-K5TUPPEG.js', 'dist/c-SAWALWGC.js', 'dist/c-YIDUCROU.js', 'dist/c-GODAZHRV.js', 'dist/c-S75KP5YO.js', 'dist/c-E3ILY3QJ.js', 'dist/c-ETCVVGJX.js', 'dist/c-LJPOH5B4.js', 'dist/c-UVUV7ORW.js', 'dist/c-RJFNOLML.js', 'dist/c-TFYEK6AG.js', 'dist/c-ZL45DH6F.js', 'dist/c-COSB6YMZ.js', 'dist/c-VTYZ5ZOO.js', 'dist/c-6L5773TQ.js', 'dist/c-QICP7LLQ.js', 'dist/c-PIXJ3BXK.js', 'dist/c-HCNXUCDK.js', 'dist/c-APSYP77D.js', 'dist/c-SU5475M7.js', 'dist/c-WHPCZG5N.js', 'dist/c-IDS3CXTQ.js', 'dist/c-73DAADKP.js', 'dist/c-7OYAIRUX.js', 'dist/c-TI6CHXYK.js', 'dist/c-N7M3GD6K.js', 'dist/c-BAJEK7AQ.js', 'dist/c-EA4RYNTS.js', 'dist/c-UATUTO4U.js', 'dist/c-MHVSGUIJ.js', 'dist/c-S2DJHVRK.js', 'dist/c-VTOYAG2N.js', 'dist/c-RMOTZBHG.js', 'dist/c-Z777XZZG.js', 'dist/c-DSGGXPE2.js', 'dist/c-TD3GXFBB.js', 'dist/c-HA5HEW23.js', 'dist/c-YZ2XOQ7R.js', 'dist/c-6SM7UVZL.js', 'dist/c-GBI3BRWT.js', 'dist/c-JVMLL4UR.js', 'dist/c-GVKWTCJQ.js', 'dist/c-DFKKJCLH.js', 'dist/c-PZAS5IVL.js', 'dist/c-H7JDVFMP.js', 'dist/c-5CBWW52A.js', 'dist/c-NB77AH2R.js', 'dist/c-J56S3YEK.js', 'dist/c-ESELTB47.js', 'dist/c-CGDB5COD.js', 'dist/c-Z5TELCTT.js', 'dist/c-YQXUEDIW.js', 'dist/c-PGE7HQNQ.js', 'dist/c-X6KQF422.js', 'dist/c-FO6CMTQO.js', 'dist/c-UDT63DPT.js', 'dist/c-5J24SSH2.js', 'dist/c-DQIFI6DF.js', 'dist/c-OVSIGF2V.js', 'dist/c-UMWK5VXX.js', 'dist/c-ASQWK2CF.js', 'dist/c-L3TVQ5WX.js', 'dist/c-DRVI3D5A.js', 'dist/c-GFRXZAIQ.js', 'dist/c-WL343RJF.js', 'dist/c-DC5ENXO6.js', 'dist/c-RFTQVSKU.js', 'dist/c-7PGUY4AC.js', 'dist/c-UXL3YYXH.js', 'dist/c-CYUWCQ6N.js', 'dist/c-KBP53YM4.js', 'dist/c-RQXW5HKU.js', 'dist/c-QVX2B3GV.js', 'dist/c-NSRSCAQ5.js', 'dist/c-3UZ7V2VH.js', 'dist/c-RAVGY564.js', 'dist/c-S6QGUKC6.js', 'dist/c-LSST5UNM.js', 'dist/c-LBVMXTDX.js', 'dist/c-WJ6IGIR6.js', 'dist/c-MR7IIYEI.js', 'dist/c-GFCWYEE2.js', 'dist/c-JVAJXTIM.js', 'dist/c-LCJFKOBY.js', 'dist/c-R6IZZRMX.js', 'dist/c-Q5NDETAX.js', 'dist/c-6RVIAW7K.js', 'dist/c-IK2W3FA3.js', 'dist/c-Q2PS5PI2.js', 'dist/a-DS5BLSAN.js', 'dist/c-DBG36LJI.js', 'dist/c-KG5SOX6A.js', 'dist/c-KZIZFDJ2.js', 'dist/c-VWPLI5OJ.js', 'dist/c-5QAKJKIS.js', 'dist/c-2CPQCXE4.js', 'dist/c-HRPTR7XC.js', 'dist/c-RNPGQ5TR.js', 'dist/c-DFCHDXXM.js', 'dist/c-CVYRRNNJ.js', 'dist/c-6RLPFMZ5.js', 'dist/c-IO6O76TS.js', 'dist/c-CZ7CVPBN.js', 'dist/c-XWGHANH4.js', 'dist/c-3ZDIQGIM.js', 'dist/c-AYLX4Z3G.js', 'dist/c-EOEWW4EK.js', 'dist/c-Q3EIJ6M5.js', 'dist/c-JIFW22SJ.js', 'dist/c-DA6IXDDX.js', 'dist/c-YQ435PA2.js', 'dist/c-GVYXET2G.js', 'dist/c-QMGBOKXA.js', 'dist/c-FN5B7GYH.js', 'dist/c-KE43M2MN.js', 'dist/c-44O5XQYZ.js', 'dist/c-Y2TS7WQA.js', 'dist/c-4XW3XKAK.js', 'dist/c-GKWBQPQF.js', 'dist/c-UQU64TEX.js', 'dist/c-IXDVE7QD.js', 'dist/c-FUKKTBGN.js', 'dist/c-YAOLFUXU.js', 'dist/c-KZDILH73.js', 'dist/c-MRA3QZJQ.js', 'dist/c-W6ZHVAKV.js', 'dist/c-GID5QAVJ.js', 'dist/c-GMIWNIRN.js', 'dist/c-RTMDVHZ3.js', 'dist/c-2ZJ3SUZP.js', 'dist/c-EIHO6RJH.js', 'dist/c-47JT73FJ.js', 'dist/c-ZM7ZQOOA.js', 'dist/c-6JYLTZZR.js', 'dist/c-JB2QECAJ.js', 'dist/c-PKDIECHW.js', 'dist/c-777EO4XR.js', 'dist/c-DP4MQB6U.js', 'dist/c-HTW3VH47.js', 'dist/c-A52GY7KF.js', 'dist/c-RGLSQKM6.js', 'dist/c-UDMQW7VT.js', 'dist/c-D7Y4NPRR.js', 'dist/c-72F3APTG.js', 'dist/c-7FGYT5VN.js', 'dist/c-2XWPDFNH.js', 'dist/c-IV77A3P4.js', 'dist/c-2NPIZKEG.js', 'dist/c-LHNGZVSB.js', 'dist/c-TA6LELYV.js', 'dist/c-5WE4U6SA.js', 'dist/c-5R2DAUG3.js', 'dist/c-UACPXL4I.js', 'dist/c-4VCJYCWN.js', 'dist/c-M6UEGAMS.js', 'dist/c-A3HSYYLL.js', 'dist/c-G72TIZL7.js', 'dist/c-654E3K5L.js', 'dist/c-LS6WCNQ6.js', 'dist/c-A2PUTCP4.js', 'dist/c-MYOZFKF3.js', 'dist/c-TOOMUBF5.js', 'dist/c-QDLSDWUR.js', 'dist/c-JZTSDRD5.js', 'dist/c-XG4ZRYJJ.js', 'dist/c-TL53F2RT.js', 'dist/c-EVYNU3V2.js', 'dist/c-35ZNTKY6.js', 'dist/c-4DBO7PIB.js', 'dist/c-552N4KUK.js', 'dist/c-WAAF24D4.js', 'dist/c-HHMQZFKN.js', 'dist/c-VT5QCWTX.js', 'dist/c-6WLMURR4.js', 'dist/c-HBLIB6NK.js', 'dist/c-3KFQTBSM.js', 'dist/c-KYQDKEJF.js', 'dist/c-AEXSOPSY.js', 'dist/c-EGA5ZBIZ.js', 'dist/c-XYSG5SGN.js', 'dist/c-5UDY6HOY.js', 'dist/c-DCWBSA6G.js', 'dist/c-RQJS7RLL.js', 'dist/c-YG3J7VGU.js', 'dist/c-UPSER5DQ.js', 'dist/c-JAOQSGFS.js', 'dist/c-2RRXUYLL.js', 'dist/c-4DUVVZAL.js', 'dist/c-NHDEOCRD.js', 'dist/c-FS5J32WM.js', 'dist/c-LYVXDL6Y.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
];

/* o que precisa estar no celular para o app abrir: se faltar um, a versão nova não entra no lugar da antiga */
const OBRIGATORIO = (u) => u === 'index.html' || /\.(css|js|woff2|webmanifest)$/.test(u);
const limpa = async (res) => (res.redirected ? unredirect(res) : res);
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    const pega = async (u) => {
      if (u.startsWith('dist/')) { const v = await caches.match(u); if (v) return c.put(u, v); } // o nome muda a cada versão: o que já está no celular serve
      const res = await fetch(u, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`${u} ${res.status}`);
      await c.put(u, await limpa(res));
    };
    const ob = SHELL.filter(OBRIGATORIO), ex = SHELL.filter((u) => !OBRIGATORIO(u));
    for (let i = 0; i < ob.length; i += 12) await Promise.all(ob.slice(i, i + 12).map((u) => pega(u).catch(() => pega(u)))); // duas tentativas
    await Promise.all(ex.map((u) => pega(u).catch(() => {})));
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  // só apaga o cache antigo do app (cal-…) e só com o novo inteiro; mídia, stories e avisos ficam
  e.waitUntil((async () => {
    const c = await caches.open(CACHE), tem = new Set((await c.keys()).map((r) => new URL(r.url).pathname.replace(new URL(self.registration.scope).pathname, '')));
    if (SHELL.filter(OBRIGATORIO).every((u) => tem.has(u))) await Promise.all((await caches.keys()).filter((k) => k.startsWith('cal-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});
const PAGINA_VAZIA = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lembra</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;text-align:center;padding:24px;background:#FFF6EE;color:#201008;font:700 18px/1.5 Nunito,system-ui,sans-serif}@media(prefers-color-scheme:dark){body{background:#0A0A0A;color:#fff}}</style><p>Abra o Lembra uma vez com internet.<br>Depois ele abre até sem.</p>';
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // vídeo: o iPhone pede em pedaços (Range); deixa o navegador cuidar direto
  if (url.pathname.endsWith('.mp4')) return;
  // emblemas, brasões, peças do mascote e fundos: ficam guardados no celular (abrem na hora, mesmo sem internet)
  // e são conferidos em segundo plano; o cache deles não é apagado a cada versão
  if (/\/(media\/emblemas|media\/triunfos|media\/mes|assets\/mascot|assets\/fundos|assets\/stories|media\/marca|media\/org)\//.test(url.pathname)) {
    e.respondWith(caches.open(MEDIA).then((c) => c.match(e.request, { ignoreSearch: true }).then(async (memo) => {
      const hit = memo || await caches.match(e.request, { cacheName: CACHE, ignoreSearch: true });
      const net = fetch(e.request).then((res) => { if (res.ok && res.status === 200 && !res.redirected) c.put(e.request, res.clone()); return res; }).catch(() => hit || Response.error());
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      return net;
    })));
    return;
  }
  // abertura animada: quadros sempre do celular (instantâneo e sem internet)
  if (url.pathname.includes('/media/intro5/')) {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    })));
    return;
  }
  const cam = url.pathname.replace(new URL(self.registration.scope).pathname, '');
  // teste de internet de verdade: nunca responde pelo cache
  if (url.searchParams.has('ping')) return;
  // ABRIR A PÁGINA: rede com pouco tempo; não respondeu (avião, Wi-Fi morto, servidor fora), abre a cópia do celular.
  // Nunca decide por navigator.onLine: ele diz "conectado" mesmo sem internet.
  if (e.request.mode === 'navigate') {
    const app = cam === '' || cam === 'index.html';
    // atualização forçada (?u= ou ?r=): SÓ a rede, nunca a cópia velha — assim o celular nunca fica preso numa versão antiga
    const forcar = url.searchParams.has('u') || url.searchParams.has('r');
    e.respondWith((async () => {
      const c = new AbortController(), t = setTimeout(() => c.abort(), forcar ? 12000 : 3200);
      try { const r = await fetch(e.request, { cache: 'reload', signal: c.signal }); if (r.status < 500) return r; } catch { /* sem rede */ } finally { clearTimeout(t); }
      if (forcar) return new Response(PAGINA_VAZIA, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      const g = (await caches.match(app ? 'index.html' : e.request, { ignoreSearch: true })) || (app ? await caches.match('./') : null);
      return g ? unredirect(g) : new Response(PAGINA_VAZIA, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    })());
    return;
  }
  const guarda = (res) => { if (res.ok && res.status === 200 && !res.redirected) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}); } return res; };
  // nome versionado: o conteúdo nunca muda
  if (cam.startsWith('dist/')) { e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then(guarda))); return; }
  // letras, ícones e estilos: na hora do celular, conferindo por trás
  if (/^(media\/fonts|icons)\//.test(cam)) { e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => { const net = fetch(e.request).then(guarda).catch(() => hit || Response.error()); if (hit) { e.waitUntil(net.catch(() => {})); return hit; } return net; })); return; }
  // demais: rede primeiro (recebe atualização), com pouco tempo; sem rede, a cópia do celular
  e.respondWith((async () => {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 6000);
    try { const res = await fetch(e.request, { cache: 'no-cache', signal: c.signal }); if (res.redirected && new URL(res.url).origin !== location.origin) return res; if (res.status < 500) return guarda(res); } catch { /* sem rede */ } finally { clearTimeout(t); }
    const r = await caches.match(e.request, { ignoreSearch: true }); return r ? unredirect(r) : Response.error();
  })());
});
/* resposta guardada que veio de um redirecionamento: vira uma resposta "nova", que o Safari aceita */
async function unredirect(r) {
  if (!r.redirected) return r;
  return new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: r.headers });
}

/* ---------- notificações ---------- */
/* dados da frase que vieram no aviso (só texto curto e conhecido) */
function dados(x) {
  x = x && typeof x === 'object' ? x : {};
  const t = (k, n, re) => { const v = String(x[k] || '').slice(0, n); return !re || re.test(v) ? v : ''; };
  return { id: t('id', 40, /^[A-Za-z0-9-]*$/), cat: t('cat', 20, /^[a-z]*$/), fid: t('fid', 60, /^[a-z0-9-]*$/), t: t('t', 8, /^[a-z]*$/), arte: t('arte', 320), eyebrow: t('eyebrow', 80), ref: t('ref', 60), remedio: t('remedio', 80), corpo: t('corpo', 300) };
}
/* A Apple/Google trocou a inscrição deste aparelho: refaz na hora com a mesma chave e avisa o app para
   cadastrar a nova no servidor assim que abrir (sem isso os avisos param em silêncio). */
self.addEventListener('pushsubscriptionchange', (e) => {
  e.waitUntil((async () => {
    try {
      const key = e.oldSubscription?.options?.applicationServerKey;
      if (key) await self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
    } catch { /* o app refaz quando abrir */ }
    const cs = await self.clients.matchAll({ includeUncontrolled: true });
    for (const c of cs) c.postMessage({ t: 'push-renovar' });
  })());
});

self.addEventListener('push', (e) => {
  let d = {};
  try {
    d = e.data ? e.data.json() : {};
  } catch {
    d = { title: 'Lembra', body: e.data ? e.data.text() : '' };
  }
  const jobs = [
    self.registration.showNotification(d.title || 'Lembra', {
      body: d.body || '',
      icon: typeof d.icon === 'string' && /^https:\/\/[\w.-]+\/public\/rosto\/[a-z2-9]{18}$/.test(d.icon) ? d.icon : 'icons/icon-192.png', // evento com amigo: a foto dele
      badge: 'icons/icon-192.png',
      tag: d.tag || undefined,
      renotify: !!d.tag,
      data: { url: d.url || './', title: d.title || '', body: d.body || '', kind: d.kind || '', tag: d.tag || '', ...dados(d.data) },
    }),
  ];
  // número no ícone do app (tarefas pendentes de hoje)
  if (typeof d.badge === 'number' && self.navigator.setAppBadge) {
    jobs.push((d.badge > 0 ? self.navigator.setAppBadge(d.badge) : self.navigator.clearAppBadge()).catch(() => {}));
  }
  e.waitUntil(Promise.all(jobs));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  // segurança: só abre telas do próprio app (nunca um site de fora, mesmo que a mensagem traga outro endereço)
  let target = self.registration.scope;
  try {
    const u = new URL(e.notification.data?.url || './', self.registration.scope);
    if (u.origin === self.location.origin && u.href.startsWith(self.registration.scope) && /^(#\/[\w/-]{0,120})?$/.test(u.hash)) target = u.href;
  } catch { /* endereço inválido: abre o início */ }
  // a frase (motivacional, bíblica, dica…) abre dentro do app: guarda o aviso pro app mostrar quando carregar
  const dd = e.notification.data || {};
  const notif = { title: String(dd.title || e.notification.title || '').slice(0, 200), body: String(dd.body || e.notification.body || '').slice(0, 1000), kind: String(dd.kind || '').slice(0, 20), tag: String(dd.tag || '').slice(0, 40), ...dados(dd), at: Date.now() };
  const guarda = caches.open('lembra-notif').then((c) => c.put('/__notif', new Response(JSON.stringify(notif), { headers: { 'Content-Type': 'application/json' } }))).catch(() => {});
  e.waitUntil(guarda.then(() =>
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
      const c = cs.find((x) => x.url.startsWith(self.registration.scope));
      if (c) {
        c.postMessage({ type: 'open', url: target, notif });
        return c.focus();
      }
      // abriu pelo aviso: o app conta isso (ajuda a acertar o melhor horário dos próximos avisos)
      let t2 = target; try { const u = new URL(target); u.searchParams.set('src', 'notif'); t2 = u.href; } catch { /* ok */ }
      return self.clients.openWindow(t2);
    })),
  );
});
