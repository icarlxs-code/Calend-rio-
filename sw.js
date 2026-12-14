/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-uxazmk4w'/*CACHE*/;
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
  /*FILES*/ 'dist/c-YENC3RIS.js', 'dist/c-JBRMPF5V.js', 'dist/c-ROBIKZUU.js', 'dist/c-4Q3YK3VF.js', 'dist/c-52KNOKQU.js', 'dist/c-SO3SBPUK.js', 'dist/c-2GVVQKZS.js', 'dist/c-ZLTQEPSN.js', 'dist/c-NNQ6J2ZK.js', 'dist/c-AMVRAGCI.js', 'dist/c-YVS6JOVR.js', 'dist/c-73IRSU3X.js', 'dist/c-FNE6FTYR.js', 'dist/c-24DWJTNB.js', 'dist/c-UJJP6R2X.js', 'dist/c-YDHGH4GW.js', 'dist/c-QB3Y56TG.js', 'dist/c-ZSKJAKT4.js', 'dist/c-2SB4QYDI.js', 'dist/c-WI5GA43U.js', 'dist/c-KMW3X6TB.js', 'dist/c-3ADXFFW6.js', 'dist/c-AUEJS7AW.js', 'dist/c-VLPQOMZ5.js', 'dist/c-IYMTOTLB.js', 'dist/c-HCDPSCOR.js', 'dist/c-CVBLFK3L.js', 'dist/c-LLRN3JOG.js', 'dist/c-YB6TLRJ4.js', 'dist/c-SP7JHMFM.js', 'dist/c-QPTBIG27.js', 'dist/c-56QAAHBI.js', 'dist/c-AGLF6FN4.js', 'dist/c-X2DGJZZL.js', 'dist/c-6RWGGWHB.js', 'dist/c-7VSXKR62.js', 'dist/c-BONLHSPW.js', 'dist/c-BNCSUVD5.js', 'dist/c-VRI4XFUK.js', 'dist/c-VWKDV4BM.js', 'dist/c-3VXKE65I.js', 'dist/c-OUQY3OCC.js', 'dist/c-CHUCVWP4.js', 'dist/c-P56ESPQ6.js', 'dist/c-DUGTLILF.js', 'dist/c-VRQO4WRX.js', 'dist/c-JXXLCHVC.js', 'dist/c-6LHF6O4T.js', 'dist/c-NCYUIWZB.js', 'dist/c-L45764U5.js', 'dist/c-2WF3GYJL.js', 'dist/c-LXHEY53A.js', 'dist/c-CBOXNBFH.js', 'dist/c-LZ4GFZAC.js', 'dist/c-XM3LVTNY.js', 'dist/c-PTN762BR.js', 'dist/c-7WIW45DX.js', 'dist/c-I3WQHEZ4.js', 'dist/c-VVP24F6H.js', 'dist/c-RNYPW5RF.js', 'dist/c-LO67EPFB.js', 'dist/c-F4G7PPWE.js', 'dist/c-WTI2STA6.js', 'dist/c-EMAMW3FS.js', 'dist/c-HLSR745X.js', 'dist/c-U7M5WHUO.js', 'dist/c-T4Y62RQW.js', 'dist/c-YL3NB3KL.js', 'dist/c-3VS53IBV.js', 'dist/c-Z33B2BTX.js', 'dist/c-FVTSOD5I.js', 'dist/c-Z3OURRFG.js', 'dist/c-SAWALWGC.js', 'dist/c-PARKNCXQ.js', 'dist/c-RA3QI3SC.js', 'dist/c-DABXZPFD.js', 'dist/c-E3ILY3QJ.js', 'dist/c-ETCVVGJX.js', 'dist/c-IESR7ZI2.js', 'dist/c-B74TOKFC.js', 'dist/c-CYHGXGOG.js', 'dist/c-AS7L7IIQ.js', 'dist/c-ZL45DH6F.js', 'dist/c-COSB6YMZ.js', 'dist/c-7DEXM4K5.js', 'dist/c-6L5773TQ.js', 'dist/c-TIPK3L5B.js', 'dist/c-KY5QI5WG.js', 'dist/c-4WGM6QIM.js', 'dist/c-APSYP77D.js', 'dist/c-SU5475M7.js', 'dist/c-KMGLGI3P.js', 'dist/c-IDS3CXTQ.js', 'dist/c-2OZS2PZB.js', 'dist/c-OPKMT7X6.js', 'dist/c-53TN3JSR.js', 'dist/c-CYFBTWJO.js', 'dist/c-PJUP7TE2.js', 'dist/c-HBFQ7TUQ.js', 'dist/c-3DW2BDVZ.js', 'dist/c-WHN7S24L.js', 'dist/c-S2DJHVRK.js', 'dist/c-VTOYAG2N.js', 'dist/c-RMOTZBHG.js', 'dist/c-Z777XZZG.js', 'dist/c-DSGGXPE2.js', 'dist/c-TD3GXFBB.js', 'dist/c-B42Z7FLZ.js', 'dist/c-YZ2XOQ7R.js', 'dist/c-6A74LRY3.js', 'dist/c-KF6GOVQG.js', 'dist/c-JVMLL4UR.js', 'dist/c-GVKWTCJQ.js', 'dist/c-DFKKJCLH.js', 'dist/c-AQ4LRUDB.js', 'dist/c-H7JDVFMP.js', 'dist/c-5Y4KE7HI.js', 'dist/c-7GENZJKY.js', 'dist/c-J56S3YEK.js', 'dist/c-TEF4S63V.js', 'dist/c-CGDB5COD.js', 'dist/c-Z5TELCTT.js', 'dist/c-R6PWYXLR.js', 'dist/c-W3VZMVYR.js', 'dist/c-VR6KTEST.js', 'dist/c-EAKIDF3S.js', 'dist/c-DJQZLRMS.js', 'dist/c-DCBF5SZU.js', 'dist/c-DQIFI6DF.js', 'dist/c-LCCDES5C.js', 'dist/c-CFS2GXKV.js', 'dist/c-ASQWK2CF.js', 'dist/c-REHGQWAF.js', 'dist/c-DRVI3D5A.js', 'dist/c-GFRXZAIQ.js', 'dist/c-WL343RJF.js', 'dist/c-DC5ENXO6.js', 'dist/c-RFTQVSKU.js', 'dist/c-7PGUY4AC.js', 'dist/c-HBJDWNSN.js', 'dist/c-CYUWCQ6N.js', 'dist/c-KBP53YM4.js', 'dist/c-RQXW5HKU.js', 'dist/c-QVX2B3GV.js', 'dist/c-NSRSCAQ5.js', 'dist/c-3UZ7V2VH.js', 'dist/c-RAVGY564.js', 'dist/c-S6QGUKC6.js', 'dist/c-LSST5UNM.js', 'dist/c-LBVMXTDX.js', 'dist/c-WJ6IGIR6.js', 'dist/c-MR7IIYEI.js', 'dist/c-GFCWYEE2.js', 'dist/c-JVAJXTIM.js', 'dist/c-LCJFKOBY.js', 'dist/c-R6IZZRMX.js', 'dist/c-Q5NDETAX.js', 'dist/c-6RVIAW7K.js', 'dist/c-IK2W3FA3.js', 'dist/c-Q2PS5PI2.js', 'dist/a-UXAZMK4W.js', 'dist/c-CZFTTSKE.js', 'dist/c-5CDRRFJP.js', 'dist/c-DL2ZEQAC.js', 'dist/c-NTKTY5HZ.js', 'dist/c-LVG3DY6P.js', 'dist/c-NDXKGY7A.js', 'dist/c-HRPTR7XC.js', 'dist/c-RNPGQ5TR.js', 'dist/c-5K3FCYWF.js', 'dist/c-ABWKU2UA.js', 'dist/c-6RLPFMZ5.js', 'dist/c-BS65YYYK.js', 'dist/c-CZ7CVPBN.js', 'dist/c-K7KGQY2Y.js', 'dist/c-UWAKJSBI.js', 'dist/c-QAZCX7AV.js', 'dist/c-EOEWW4EK.js', 'dist/c-L7V6W56X.js', 'dist/c-M7KLBUG7.js', 'dist/c-R7JECTZT.js', 'dist/c-Z7B4XW3K.js', 'dist/c-7OGJ4ANL.js', 'dist/c-DBI7LIZA.js', 'dist/c-T4G6GJD5.js', 'dist/c-HVBLHX5T.js', 'dist/c-44O5XQYZ.js', 'dist/c-FATTKYVI.js', 'dist/c-4XW3XKAK.js', 'dist/c-Q5P73SW5.js', 'dist/c-K56P3OBW.js', 'dist/c-YIOHN2NU.js', 'dist/c-WT3CS3LG.js', 'dist/c-KHP7U4RN.js', 'dist/c-Q56NEQOK.js', 'dist/c-MRA3QZJQ.js', 'dist/c-YC5ESJTB.js', 'dist/c-GID5QAVJ.js', 'dist/c-FVDZJTIX.js', 'dist/c-DK75N22Q.js', 'dist/c-DQHNIQ6Z.js', 'dist/c-EIHO6RJH.js', 'dist/c-RNSI6LOG.js', 'dist/c-ZM7ZQOOA.js', 'dist/c-A4IH6OGS.js', 'dist/c-NHU5PG7Z.js', 'dist/c-4WLAWZNP.js', 'dist/c-CAMOZ5KS.js', 'dist/c-DP4MQB6U.js', 'dist/c-HTW3VH47.js', 'dist/c-A52GY7KF.js', 'dist/c-RGLSQKM6.js', 'dist/c-UDMQW7VT.js', 'dist/c-D7Y4NPRR.js', 'dist/c-VDIEHKB2.js', 'dist/c-QAVE7BCD.js', 'dist/c-2XWPDFNH.js', 'dist/c-N5OQAPTF.js', 'dist/c-2NPIZKEG.js', 'dist/c-RS63SK57.js', 'dist/c-TA6LELYV.js', 'dist/c-U6PDU43B.js', 'dist/c-HBFJRXKW.js', 'dist/c-NEZEJ7UE.js', 'dist/c-23RVDXFG.js', 'dist/c-M6UEGAMS.js', 'dist/c-YK4N4GYE.js', 'dist/c-AMCUMVJP.js', 'dist/c-654E3K5L.js', 'dist/c-LS6WCNQ6.js', 'dist/c-A2PUTCP4.js', 'dist/c-SIETXHZZ.js', 'dist/c-Y5MW3N2S.js', 'dist/c-OEDHVUXC.js', 'dist/c-KTVYZYFG.js', 'dist/c-QPFKNMJR.js', 'dist/c-TL53F2RT.js', 'dist/c-EVYNU3V2.js', 'dist/c-JRCWWZDE.js', 'dist/c-YZC7GQVH.js', 'dist/c-552N4KUK.js', 'dist/c-WAAF24D4.js', 'dist/c-HHMQZFKN.js', 'dist/c-VT5QCWTX.js', 'dist/c-6WLMURR4.js', 'dist/c-HBLIB6NK.js', 'dist/c-3KFQTBSM.js', 'dist/c-KYQDKEJF.js', 'dist/c-AEXSOPSY.js', 'dist/c-EGA5ZBIZ.js', 'dist/c-XYSG5SGN.js', 'dist/c-5UDY6HOY.js', 'dist/c-DCWBSA6G.js', 'dist/c-RQJS7RLL.js', 'dist/c-YG3J7VGU.js', 'dist/c-UPSER5DQ.js', 'dist/c-JAOQSGFS.js', 'dist/c-2RRXUYLL.js', 'dist/c-4DUVVZAL.js', 'dist/c-NHDEOCRD.js', 'dist/c-FS5J32WM.js', 'dist/c-LYVXDL6Y.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
