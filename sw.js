/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-csuq4etu'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/visual-novo.min.css', 'css/divertido.min.css', 'css/v4.min.css', 'media/lp/snh-acena.webp', 'media/lp/snh-surpreso.webp', 'media/lp/snh-comemora.webp', 'media/lp/snh-danca.webp', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-RFX37BAE.js', 'dist/c-KWE6KTHC.js', 'dist/c-KZBYYM3E.js', 'dist/c-5EFPVAX7.js', 'dist/c-HWJTERIZ.js', 'dist/c-VGWI2SXO.js', 'dist/c-B2DLG725.js', 'dist/c-5JDUCQ3R.js', 'dist/c-BZXNNNKE.js', 'dist/c-BEZR6XJQ.js', 'dist/c-7PYJQQJF.js', 'dist/c-INCDV2XI.js', 'dist/c-RLDBY633.js', 'dist/c-OYIW6ZJM.js', 'dist/c-XJ6T3IKQ.js', 'dist/c-D4735GB5.js', 'dist/c-WBQT2Q74.js', 'dist/c-XQJ6PJOF.js', 'dist/c-VKTEDP7S.js', 'dist/c-D4LYT4V3.js', 'dist/c-7CVL6PK3.js', 'dist/c-WUMHEAXI.js', 'dist/c-AGYOL62G.js', 'dist/c-ZF2KQZGC.js', 'dist/c-FONINOYL.js', 'dist/c-A6O2B5YS.js', 'dist/c-VCRRS6ZI.js', 'dist/c-IEKR25WQ.js', 'dist/c-KSURA3I4.js', 'dist/c-XJYRWUUS.js', 'dist/c-DOD2ULRD.js', 'dist/c-ZGNV4QOX.js', 'dist/c-PERKFGA7.js', 'dist/c-OGBM7ACR.js', 'dist/c-NZNDNPBZ.js', 'dist/c-6NYTYS7C.js', 'dist/c-6VUCZMJV.js', 'dist/c-GBLTASXP.js', 'dist/c-PMXKQFKZ.js', 'dist/c-O37S3LU4.js', 'dist/c-GDE7V6ZX.js', 'dist/c-NIJYF3OO.js', 'dist/c-HESC7T3U.js', 'dist/c-WGRW3SQS.js', 'dist/c-5MKQIJZB.js', 'dist/c-DNL27OCW.js', 'dist/c-Q2IQAVH5.js', 'dist/c-433PVAXG.js', 'dist/c-OWE3CR27.js', 'dist/c-P5UYRDNN.js', 'dist/c-XOD724JC.js', 'dist/c-IZYPEILB.js', 'dist/c-KNWG6CXM.js', 'dist/c-HKUZTKC7.js', 'dist/c-LGQZFAF2.js', 'dist/c-JOWKN3ZV.js', 'dist/c-GV34QWDW.js', 'dist/c-XDDHLZJM.js', 'dist/c-7KH65WYP.js', 'dist/c-YDF7SNEW.js', 'dist/c-JSGHM4OV.js', 'dist/c-3HUFEOXH.js', 'dist/c-FVY6HUI4.js', 'dist/c-BDBDWJZB.js', 'dist/c-DUE7LVIB.js', 'dist/c-TIBBDE5O.js', 'dist/c-XGTHPUHS.js', 'dist/c-CFNXC3PB.js', 'dist/c-L6SSN6KX.js', 'dist/c-IZ3BTZ4R.js', 'dist/c-4HXVDX2I.js', 'dist/c-RURY3AZB.js', 'dist/c-UBTNP4OE.js', 'dist/c-5MSEUXQO.js', 'dist/c-T2ETKTJ3.js', 'dist/c-ZDSZHCJT.js', 'dist/c-MC46FCT6.js', 'dist/c-XCVCROSF.js', 'dist/c-UXDIO2ZO.js', 'dist/c-NZMOO6IJ.js', 'dist/c-ACF5DECF.js', 'dist/c-SNY5HH5G.js', 'dist/c-SPUGQFD6.js', 'dist/c-K54BISF7.js', 'dist/c-PVWI5LCW.js', 'dist/c-TM2ACXMF.js', 'dist/c-UAM3JVET.js', 'dist/c-M34WHPE3.js', 'dist/c-LFGH6UTW.js', 'dist/c-PWMANIKM.js', 'dist/c-O4MYBV5R.js', 'dist/c-GS35EUVJ.js', 'dist/c-7R6PZGQS.js', 'dist/c-ALPQHWXS.js', 'dist/c-WRWLLNCE.js', 'dist/c-34KSLGSX.js', 'dist/c-BQWJALSO.js', 'dist/c-QA2IKFXS.js', 'dist/c-NOXN4SQ5.js', 'dist/c-TDWREU7I.js', 'dist/c-NU5MTA6Z.js', 'dist/c-37ILH7EY.js', 'dist/c-F6EUKHFI.js', 'dist/c-HFNKRAX3.js', 'dist/c-EWWENYAQ.js', 'dist/c-CQVGXOTL.js', 'dist/c-SGLWWVEJ.js', 'dist/c-QM6C4LFZ.js', 'dist/c-IX4YWZ3U.js', 'dist/c-ZWSG2P4B.js', 'dist/c-GRDADWVC.js', 'dist/c-EINRFIX6.js', 'dist/c-MZA27J26.js', 'dist/c-UIQIBUJK.js', 'dist/c-OPF3MDDI.js', 'dist/c-CTSGU7XM.js', 'dist/c-ZKLSIWWN.js', 'dist/c-7CHBEO4X.js', 'dist/c-2AZCXHEU.js', 'dist/c-KTNRS3HZ.js', 'dist/c-2J5G4K36.js', 'dist/c-LIWFD4UO.js', 'dist/c-DNCQAXVB.js', 'dist/c-GTORH3HF.js', 'dist/c-TAFCGMSE.js', 'dist/c-IRZ6FUUP.js', 'dist/c-3NIDVUTO.js', 'dist/c-YLJESWSC.js', 'dist/c-DKF2GMH7.js', 'dist/c-UCSRVJ2K.js', 'dist/c-6HNOP2QK.js', 'dist/c-LRMOUIVQ.js', 'dist/c-IJRBUOVV.js', 'dist/c-LB3G3VE4.js', 'dist/c-H2QAEHHY.js', 'dist/c-IH24FQ4W.js', 'dist/c-6SGA2LYW.js', 'dist/c-QLO3777U.js', 'dist/c-6JYX6R2T.js', 'dist/c-D6X36YE3.js', 'dist/c-MFGURKLS.js', 'dist/c-UKWRX2SC.js', 'dist/c-J322EJJA.js', 'dist/c-QN53RWAU.js', 'dist/c-PODOUZ3M.js', 'dist/c-BZ24BL46.js', 'dist/c-VFZRNCAS.js', 'dist/c-ZGPDY2JW.js', 'dist/c-TUBFY25A.js', 'dist/c-F3GOGDBW.js', 'dist/c-BGSTJHSM.js', 'dist/c-WJPGQRSY.js', 'dist/c-4U2JSYMR.js', 'dist/c-SQJJTCVW.js', 'dist/c-G3IYWPZY.js', 'dist/c-YFSHM6XV.js', 'dist/c-4UYNP4N7.js', 'dist/c-WSEPI6QZ.js', 'dist/a-CSUQ4ETU.js', 'dist/c-K2ALMTCY.js', 'dist/c-7BW7P4T2.js', 'dist/c-AQD67AVQ.js', 'dist/c-TFIQHXYX.js', 'dist/c-WOM5KZ4A.js', 'dist/c-ZKHLKDOY.js', 'dist/c-6FERDWLN.js', 'dist/c-ABEVRKDB.js', 'dist/c-FUBI3CMI.js', 'dist/c-SVALLXLE.js', 'dist/c-HBCI3KD6.js', 'dist/c-IUY2JQ5S.js', 'dist/c-DBV6CA7Q.js', 'dist/c-4KT46SH2.js', 'dist/c-QO4O4TBL.js', 'dist/c-D3YPZ33I.js', 'dist/c-PALUBYUO.js', 'dist/c-JVLXYATI.js', 'dist/c-D6M44QAV.js', 'dist/c-MRFVRZ35.js', 'dist/c-AVSSYXRP.js', 'dist/c-LCXYBXYI.js', 'dist/c-O67SAMYS.js', 'dist/c-IBNUOAWJ.js', 'dist/c-SZWGUO57.js', 'dist/c-EQL7XNWP.js', 'dist/c-IIKBZEFH.js', 'dist/c-EYA4HP2C.js', 'dist/c-UYVMCCWF.js', 'dist/c-EUQNQAEQ.js', 'dist/c-6FLX3KOP.js', 'dist/c-AB5GIBT6.js', 'dist/c-F7ZY6N4X.js', 'dist/c-PPQMJBTV.js', 'dist/c-YCVYKSRD.js', 'dist/c-MR6SIVAY.js', 'dist/c-Z5PSH57A.js', 'dist/c-PEJ6LLPO.js', 'dist/c-P46GBT2R.js', 'dist/c-SNLCTAP4.js', 'dist/c-OLGOJABJ.js', 'dist/c-6YOH7SJA.js', 'dist/c-KGY2T7K3.js', 'dist/c-EEEMUVBW.js', 'dist/c-7SEBUNUZ.js', 'dist/c-FPB5HN4J.js', 'dist/c-V5RPF6DU.js', 'dist/c-XYE6HYXF.js', 'dist/c-YJOKDLGT.js', 'dist/c-SLBV3G7T.js', 'dist/c-EBO24QQE.js', 'dist/c-ULXWHOZS.js', 'dist/c-IZSMSV34.js', 'dist/c-SNR4KJYN.js', 'dist/c-RKFIVFAO.js', 'dist/c-JNWLRCFL.js', 'dist/c-GMTGVJKQ.js', 'dist/c-JQHH6Q4A.js', 'dist/c-7BSRKIC7.js', 'dist/c-OKZHZZF2.js', 'dist/c-KVTKYXV3.js', 'dist/c-HXJRKT7E.js', 'dist/c-H2Q4CHZ2.js', 'dist/c-VKFNEWBW.js', 'dist/c-BNWP3LTC.js', 'dist/c-OIELI4HD.js', 'dist/c-ELFWEKE6.js', 'dist/c-X2YELTSA.js', 'dist/c-AFUQG2IC.js', 'dist/c-2HL3D5MH.js', 'dist/c-DOULCBQC.js', 'dist/c-FVTTZF7S.js', 'dist/c-27ZU6GJL.js', 'dist/c-4RFJHBP3.js', 'dist/c-4YY3RYVH.js', 'dist/c-7XKRN5SU.js', 'dist/c-ZCGZACAC.js', 'dist/c-Z52PNIJ3.js', 'dist/c-SQ66TE4J.js', 'dist/c-27LAUIRK.js', 'dist/c-W3VEB6RF.js', 'dist/c-R5V2MXKQ.js', 'dist/c-D6XBLJAS.js', 'dist/c-V424TOQI.js', 'dist/c-Y67EDGTJ.js', 'dist/c-YQMMZZSV.js', 'dist/c-N56BMEIY.js', 'dist/c-BDFJ2FIK.js', 'dist/c-MBTKEO7N.js', 'dist/c-3PFB7ZU5.js', 'dist/c-2Q77XUKL.js', 'dist/c-A7ADDBZV.js', 'dist/c-B6OB5SNT.js', 'dist/c-BL455NGC.js', 'dist/c-D36JTCFS.js', 'dist/c-CVD22X7P.js', 'dist/c-3ZIAOSLM.js', 'dist/c-BPHGIYLU.js', 'dist/c-EZUGW26M.js', 'dist/c-T5ZXRIQK.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
