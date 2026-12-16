/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-762honva'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/sobrio.min.css', 'media/lp/snh-acena.webp', 'media/lp/snh-surpreso.webp', 'media/lp/snh-comemora.webp', 'media/lp/snh-danca.webp', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-D3DN6VTL.js', 'dist/c-VL2GJRTN.js', 'dist/c-URGVFXFC.js', 'dist/c-AJANDXXZ.js', 'dist/c-T6WATBRQ.js', 'dist/c-DTNR2M2M.js', 'dist/c-VUSR6OK6.js', 'dist/c-K75KY2B7.js', 'dist/c-PXUIGJ2S.js', 'dist/c-GCRUXU5A.js', 'dist/c-X7UJRHWJ.js', 'dist/c-DFYRBPAR.js', 'dist/c-ROKCNLEH.js', 'dist/c-7JXZWGWQ.js', 'dist/c-47E5VPWR.js', 'dist/c-3C4G3PRB.js', 'dist/c-3KQKF5IY.js', 'dist/c-DELIDH2C.js', 'dist/c-DZGALMH2.js', 'dist/c-RYTB46IB.js', 'dist/c-DQIMZEYJ.js', 'dist/c-S2NHGB4S.js', 'dist/c-KDKEEKOS.js', 'dist/c-PUM3UAR6.js', 'dist/c-GWJZAVKJ.js', 'dist/c-AWQ7PJ6T.js', 'dist/c-SLY7UIO3.js', 'dist/c-QOLHEZDJ.js', 'dist/c-XWBBDEBG.js', 'dist/c-3OPRYIQC.js', 'dist/c-XX5U2T5Z.js', 'dist/c-6UF6NSP3.js', 'dist/c-HKOAGHEZ.js', 'dist/c-4ZRCGIHH.js', 'dist/c-XCABBZK3.js', 'dist/c-IQAHHTC4.js', 'dist/c-5FY677DY.js', 'dist/c-SUYGPFQ3.js', 'dist/c-WR4PFDHT.js', 'dist/c-ZBJGJJNB.js', 'dist/c-D7HDY5UQ.js', 'dist/c-WHHBUMSV.js', 'dist/c-PTXLWBG6.js', 'dist/c-IT3VUPKO.js', 'dist/c-Q5QU4AJH.js', 'dist/c-GT3K462O.js', 'dist/c-4C6Y4DLT.js', 'dist/c-YIKHWXRP.js', 'dist/c-Y3SG572E.js', 'dist/c-QMDEIKMZ.js', 'dist/c-NHWFRVDX.js', 'dist/c-7BMITSPF.js', 'dist/c-YIZLNK54.js', 'dist/c-3ZFTSR56.js', 'dist/c-5OAZ6YAS.js', 'dist/c-EJIKD2Q6.js', 'dist/c-RMZBQLRU.js', 'dist/c-6XPTDDBU.js', 'dist/c-L2WT47A6.js', 'dist/c-3PL3OGNN.js', 'dist/c-UQX3DDR4.js', 'dist/c-7JFQX3KN.js', 'dist/c-DCDDLIXR.js', 'dist/c-UAQNW43F.js', 'dist/c-LWCID2IQ.js', 'dist/c-WP3W3T3G.js', 'dist/c-CC7Y6BX5.js', 'dist/c-BXG3QEVR.js', 'dist/c-OOQK7UOZ.js', 'dist/c-A3AL5U2N.js', 'dist/c-COIFLU6C.js', 'dist/c-YAVOE7DV.js', 'dist/c-J5A74BQG.js', 'dist/c-UAEUUJVP.js', 'dist/c-OMD6QV4Z.js', 'dist/c-57VITKA5.js', 'dist/c-ANC3ODS2.js', 'dist/c-ALF7A6H4.js', 'dist/c-PVPF3KPB.js', 'dist/c-45JFM4DE.js', 'dist/c-42VIWVCV.js', 'dist/c-54CFWXVB.js', 'dist/c-6CDF7SBH.js', 'dist/c-LRLTXMNK.js', 'dist/c-INNOPUMW.js', 'dist/c-3TVJ653G.js', 'dist/c-OMTJCMBV.js', 'dist/c-K7EUEFF7.js', 'dist/c-FA2CQN7D.js', 'dist/c-RXN77QWT.js', 'dist/c-NJCDEOWL.js', 'dist/c-U6UDAF2X.js', 'dist/c-VZ2JXKPF.js', 'dist/c-6O5U6T3O.js', 'dist/c-2VCR6WZW.js', 'dist/c-XNYH2SVZ.js', 'dist/c-B4B4P3BI.js', 'dist/c-D63LQG2Y.js', 'dist/c-57BRO7OG.js', 'dist/c-DQVK4NQS.js', 'dist/c-372IMWRR.js', 'dist/c-BLGLMRZ2.js', 'dist/c-5WWGR7JU.js', 'dist/c-BRKR3ANY.js', 'dist/c-E6JRR3LM.js', 'dist/c-6JYXA53Y.js', 'dist/c-PZNT6LYH.js', 'dist/c-HNR4VWTA.js', 'dist/c-DWEFIQ7E.js', 'dist/c-3LRZN2NN.js', 'dist/c-PMEJAORZ.js', 'dist/c-ZG2BCMYZ.js', 'dist/c-5RQVFSIV.js', 'dist/c-EHZX2RG5.js', 'dist/c-QU526BFG.js', 'dist/c-PLIHUOYO.js', 'dist/c-GFXJC73E.js', 'dist/c-BRMNCY52.js', 'dist/c-JHZF2XS2.js', 'dist/c-VTF3FJ3V.js', 'dist/c-IE6CGPKI.js', 'dist/c-NBINVIC7.js', 'dist/c-UJCZSBMS.js', 'dist/c-N3QBG2XP.js', 'dist/c-7WRXSOCQ.js', 'dist/c-JC4HZKYO.js', 'dist/c-3TAYOYZY.js', 'dist/c-3RFNQVKX.js', 'dist/c-4MZI5M36.js', 'dist/c-FY4KRCHK.js', 'dist/c-YNV2VOXG.js', 'dist/c-TZFEAVD4.js', 'dist/c-WOW4OQCS.js', 'dist/c-UCX4JGP5.js', 'dist/c-MO5NDL5E.js', 'dist/c-VFJUU3K4.js', 'dist/c-WBLEJETO.js', 'dist/c-RIUVDGTY.js', 'dist/c-AW3ONNCM.js', 'dist/c-UVWOYBPB.js', 'dist/c-7L2XMPLH.js', 'dist/c-MFCUIMN2.js', 'dist/c-V37KVQ2F.js', 'dist/c-FB4BQVJ5.js', 'dist/c-7UA72CEC.js', 'dist/c-SMEAQUCK.js', 'dist/c-LUI6WBIR.js', 'dist/c-4Z6GTZSX.js', 'dist/c-EJDZV3BI.js', 'dist/c-JVR4LVJ5.js', 'dist/c-33VI7K6K.js', 'dist/c-DMBETCJA.js', 'dist/c-HR6DCLWW.js', 'dist/c-BCHLZXPU.js', 'dist/c-YK4X7G5P.js', 'dist/c-ODB24Z5I.js', 'dist/c-6KCG67QO.js', 'dist/c-3KWU66CM.js', 'dist/c-XI5VDJKP.js', 'dist/c-JNMQ4ZP4.js', 'dist/c-H4FXWEDT.js', 'dist/a-762HONVA.js', 'dist/c-J4XITSDY.js', 'dist/c-UAGNBZGQ.js', 'dist/c-ZJD5A4KZ.js', 'dist/c-C2LQXILY.js', 'dist/c-2VYZV6WX.js', 'dist/c-ITCFPB2A.js', 'dist/c-Y7M3RV2A.js', 'dist/c-J7R2S5V6.js', 'dist/c-RXBDTFEI.js', 'dist/c-DOQIUOLH.js', 'dist/c-NGPGIH2W.js', 'dist/c-G5PL6U5E.js', 'dist/c-UJ5JP5F2.js', 'dist/c-GSX3C2DL.js', 'dist/c-J7JPRV3G.js', 'dist/c-2T7YJRMJ.js', 'dist/c-XLWQBZU6.js', 'dist/c-TDSBCWHW.js', 'dist/c-XJVZZ7RS.js', 'dist/c-S6WT5XGC.js', 'dist/c-UNKX2IXV.js', 'dist/c-NKIDAWD3.js', 'dist/c-XIQNZFJ3.js', 'dist/c-7KRTRVTH.js', 'dist/c-KG56RKV4.js', 'dist/c-4GOWH6KI.js', 'dist/c-OIRJWUE3.js', 'dist/c-GCM423A3.js', 'dist/c-HA2OFMUN.js', 'dist/c-VKYAUO2E.js', 'dist/c-EZBHKAGQ.js', 'dist/c-DOQKVEB3.js', 'dist/c-VNMLBWGU.js', 'dist/c-LOXRH5JY.js', 'dist/c-AQE6P424.js', 'dist/c-3KV7WMO7.js', 'dist/c-4EZL6OCA.js', 'dist/c-WBXPRFFS.js', 'dist/c-EGX2XEQB.js', 'dist/c-6UYTEZCJ.js', 'dist/c-JHECWYTU.js', 'dist/c-BXCZRMGG.js', 'dist/c-H3WRRLBP.js', 'dist/c-DH3EDKIK.js', 'dist/c-4BLYGUUX.js', 'dist/c-ZXUA4LMM.js', 'dist/c-N6I5ZHUJ.js', 'dist/c-BENVHEMX.js', 'dist/c-6S3GMXDL.js', 'dist/c-OJYLVLAL.js', 'dist/c-MOMXWHJ4.js', 'dist/c-U6DUQXN3.js', 'dist/c-CT73VZHV.js', 'dist/c-7P5E4S3R.js', 'dist/c-3O4XEKVH.js', 'dist/c-TWAUP34Y.js', 'dist/c-H74NOZJA.js', 'dist/c-QPBI3BPO.js', 'dist/c-ADDNYYDS.js', 'dist/c-YVY72UOE.js', 'dist/c-IA4ZULIZ.js', 'dist/c-5HUV5L24.js', 'dist/c-5UPJF7YQ.js', 'dist/c-OTOBUVCT.js', 'dist/c-NWZYC3U6.js', 'dist/c-WL6HPRMM.js', 'dist/c-NAKSYGMV.js', 'dist/c-FVV3QAOF.js', 'dist/c-SXFN5ZHX.js', 'dist/c-PCGM4SVZ.js', 'dist/c-6GTSG6RC.js', 'dist/c-HZW6M6RN.js', 'dist/c-7YDNC2UR.js', 'dist/c-QCQYI6W7.js', 'dist/c-YBTKTOEB.js', 'dist/c-H6DLLPIL.js', 'dist/c-VHIQAROR.js', 'dist/c-R5ZPSBIJ.js', 'dist/c-IXMUHLZU.js', 'dist/c-LIZDHYJY.js', 'dist/c-I5TPUM77.js', 'dist/c-YYTBVEKL.js', 'dist/c-DBJWZCUK.js', 'dist/c-BFHMYZ2D.js', 'dist/c-EVEPLOSZ.js', 'dist/c-O5O5G4ZQ.js', 'dist/c-5DV2PT7A.js', 'dist/c-BGNDH3P4.js', 'dist/c-KAGXUYBU.js', 'dist/c-MV5AFSFD.js', 'dist/c-SAFFRFEN.js', 'dist/c-P3IOAP3J.js', 'dist/c-X2W4UOUO.js', 'dist/c-X67QSUCO.js', 'dist/c-HJAD37IY.js', 'dist/c-Q3IQLKLX.js', 'dist/c-D4CFATS4.js', 'dist/c-PYK7LEB2.js', 'dist/c-IOGARYQZ.js', 'dist/c-PE2WT7V6.js', 'dist/c-34JBP6NW.js', 'dist/c-HA2PIICP.js', 'dist/c-LINMLEO3.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
