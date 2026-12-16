/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-635opeta'/*CACHE*/;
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
  /*FILES*/ 'dist/c-BBLPF23U.js', 'dist/c-HYJSEC2B.js', 'dist/c-44T6ZNAS.js', 'dist/c-MLPLD4IX.js', 'dist/c-3VQNMSFY.js', 'dist/c-LEVWSQHJ.js', 'dist/c-CP6FIBWA.js', 'dist/c-XEYWW3NA.js', 'dist/c-MD4R2F5M.js', 'dist/c-MNLPPXUS.js', 'dist/c-SRKZDSZH.js', 'dist/c-RK2EDOKF.js', 'dist/c-U7PY3VMY.js', 'dist/c-YXAZYQE6.js', 'dist/c-WRQOAK2D.js', 'dist/c-PMIZM5RV.js', 'dist/c-CK7ADI72.js', 'dist/c-DFTKTQ2G.js', 'dist/c-JA5BXV3U.js', 'dist/c-Z6UXHEK2.js', 'dist/c-IVLMPUZH.js', 'dist/c-XVABIZEN.js', 'dist/c-MNX7BN4J.js', 'dist/c-ZBESQ6KB.js', 'dist/c-ILS7MIXZ.js', 'dist/c-5BCN5FKB.js', 'dist/c-SAZFF64T.js', 'dist/c-ULPOAK7W.js', 'dist/c-TNNZTRTO.js', 'dist/c-OULKRAUK.js', 'dist/c-RMQ336RV.js', 'dist/c-FDJ72SPS.js', 'dist/c-P7WWPSBR.js', 'dist/c-VB3OY7J6.js', 'dist/c-Z2YFNCOO.js', 'dist/c-TGS73A3H.js', 'dist/c-HN5O2PWI.js', 'dist/c-ABWBPKLV.js', 'dist/c-EC2ZVH3J.js', 'dist/c-D6MXBXSV.js', 'dist/c-U3LEAQB7.js', 'dist/c-W6GF6HI6.js', 'dist/c-2HOM7MDK.js', 'dist/c-6CF77WOU.js', 'dist/c-D6B7EP5R.js', 'dist/c-VS6G5HML.js', 'dist/c-UDSALRRQ.js', 'dist/c-2S4354HW.js', 'dist/c-3NODOGIH.js', 'dist/c-QEMG25LT.js', 'dist/c-BLZ3H3SJ.js', 'dist/c-AFBN45ZO.js', 'dist/c-GZPBAWCY.js', 'dist/c-DKP25CDH.js', 'dist/c-EOJINQSL.js', 'dist/c-GMGXATLP.js', 'dist/c-JQ6JTZHP.js', 'dist/c-UDAIOSQU.js', 'dist/c-NZJQISSX.js', 'dist/c-3GSO7Y6D.js', 'dist/c-PR56IAHY.js', 'dist/c-GIW5B24P.js', 'dist/c-3UVX7N2A.js', 'dist/c-2Z76B4X5.js', 'dist/c-2RGVNJ2A.js', 'dist/c-RYHPNV2Y.js', 'dist/c-SJLNGAJ4.js', 'dist/c-6DQ6RSDM.js', 'dist/c-D7N7SFRN.js', 'dist/c-FNGPCDXQ.js', 'dist/c-T74K7M6T.js', 'dist/c-F6P5RNUP.js', 'dist/c-ALREWMAC.js', 'dist/c-LVZHVGKH.js', 'dist/c-5RYHQAVF.js', 'dist/c-EMHEICOQ.js', 'dist/c-5H3NFFQV.js', 'dist/c-VTBYWKXN.js', 'dist/c-R3VOWWVQ.js', 'dist/c-K4J4UZUP.js', 'dist/c-GALLKMJD.js', 'dist/c-GVWEDOJA.js', 'dist/c-YEZGA7J6.js', 'dist/c-PD4NGOZ2.js', 'dist/c-3QCGODRR.js', 'dist/c-NOQVPYZY.js', 'dist/c-63M3SUKT.js', 'dist/c-EUGTMUSH.js', 'dist/c-7K6XKDW2.js', 'dist/c-A63FBGCG.js', 'dist/c-3JE77B4J.js', 'dist/c-5OOCDIU6.js', 'dist/c-T7FDVVN5.js', 'dist/c-C5AVTPQ2.js', 'dist/c-WUFJCDSE.js', 'dist/c-LLPFDC4T.js', 'dist/c-ERFGUJO5.js', 'dist/c-C7KYM6J2.js', 'dist/c-DE7NS5BW.js', 'dist/c-KMSM5BMG.js', 'dist/c-SDSWDJAW.js', 'dist/c-7NBW7CC3.js', 'dist/c-2Y35L57U.js', 'dist/c-UTRLTVEB.js', 'dist/c-NELXPTU3.js', 'dist/c-6VI6HVTC.js', 'dist/c-IYZSB5FU.js', 'dist/c-N7N6V6B4.js', 'dist/c-QVBE77L4.js', 'dist/c-3ZJZGE6O.js', 'dist/c-62AA2L6F.js', 'dist/c-FIBKDZV4.js', 'dist/c-77DUPRZ3.js', 'dist/c-5GOP3PSF.js', 'dist/c-HYFEINHF.js', 'dist/c-LJRCSMR3.js', 'dist/c-PKUU7LQ3.js', 'dist/c-2E6EM6PD.js', 'dist/c-OBIPDJET.js', 'dist/c-DIMXOSUQ.js', 'dist/c-OYW6XNGE.js', 'dist/c-I7ZJ3Z6Z.js', 'dist/c-ROLDRFUA.js', 'dist/c-GFFOJSNN.js', 'dist/c-L5NS4MUA.js', 'dist/c-WQN7LXYJ.js', 'dist/c-ECL2FRSZ.js', 'dist/c-W2FBOHRC.js', 'dist/c-DGH6SSS4.js', 'dist/c-EO6RF5Q2.js', 'dist/c-VDEKXCTX.js', 'dist/c-6S7MFHZ5.js', 'dist/c-PEQJHGUB.js', 'dist/c-LFGL2FSN.js', 'dist/c-JM5OMORO.js', 'dist/c-LJ3R5GNS.js', 'dist/c-X3PZMXZM.js', 'dist/c-FSIWXNYH.js', 'dist/c-LDIIBZX7.js', 'dist/c-JHMUXD6H.js', 'dist/c-G6P7KDUY.js', 'dist/c-KIXS5FH5.js', 'dist/c-3B7GFYOE.js', 'dist/c-UM7YTRQ3.js', 'dist/c-FJ53YWCQ.js', 'dist/c-CYB3HCBJ.js', 'dist/c-JPLWBFFQ.js', 'dist/c-AR7NBOP6.js', 'dist/c-OJALTG6U.js', 'dist/c-D6JEHNM3.js', 'dist/c-O5VHIGIM.js', 'dist/c-L7IIV7BJ.js', 'dist/c-VD27MM3H.js', 'dist/c-HSHQCL34.js', 'dist/c-HLS67M4H.js', 'dist/c-45VURSQI.js', 'dist/c-3QMFRX32.js', 'dist/c-NNO6LBOH.js', 'dist/c-6ESLJUUT.js', 'dist/c-P3IOJSBZ.js', 'dist/a-635OPETA.js', 'dist/c-EXEGLDMO.js', 'dist/c-RRM673C6.js', 'dist/c-72D5FKAP.js', 'dist/c-ZR432ZY5.js', 'dist/c-FKWEE66M.js', 'dist/c-XBYT3RRN.js', 'dist/c-5ZGDUBOC.js', 'dist/c-OVNOJTVB.js', 'dist/c-UO6OJR3B.js', 'dist/c-BEUXSVHR.js', 'dist/c-655EBTYL.js', 'dist/c-JTDESW6Y.js', 'dist/c-2UBA3DQE.js', 'dist/c-YIZV3UAM.js', 'dist/c-MIDVZKEC.js', 'dist/c-HHUBVZ2N.js', 'dist/c-BZX7JM5C.js', 'dist/c-Z3NNGIJB.js', 'dist/c-G3IIRSS5.js', 'dist/c-5HK5EJZU.js', 'dist/c-DQ3AJYC7.js', 'dist/c-VDNKE6IN.js', 'dist/c-EPSC2UXX.js', 'dist/c-HUQBJSDV.js', 'dist/c-7RID6KDK.js', 'dist/c-HQXAY3IR.js', 'dist/c-5QYUDRIU.js', 'dist/c-SWF5HROT.js', 'dist/c-NMGAKGOZ.js', 'dist/c-XUUO5TZU.js', 'dist/c-BG3IWJTL.js', 'dist/c-GMA7NYLL.js', 'dist/c-ZES3HKXN.js', 'dist/c-YSTPV5PC.js', 'dist/c-KWCLCX7J.js', 'dist/c-KFROYVWU.js', 'dist/c-DU7XUGS6.js', 'dist/c-B4HQB4CD.js', 'dist/c-635FYECE.js', 'dist/c-WA7QQG25.js', 'dist/c-IAOH7TF4.js', 'dist/c-N5MO6C6A.js', 'dist/c-RLQAVMKV.js', 'dist/c-PJQJLMWB.js', 'dist/c-UPYAZRJS.js', 'dist/c-GEH64IMX.js', 'dist/c-ITFG7DQB.js', 'dist/c-CQOAWFRE.js', 'dist/c-PFMXY7HZ.js', 'dist/c-WETFERKJ.js', 'dist/c-4NKNGGJD.js', 'dist/c-TT5I5HC3.js', 'dist/c-KSDNMEEB.js', 'dist/c-HCLYXETV.js', 'dist/c-FKJOIZFM.js', 'dist/c-3MZTNAEO.js', 'dist/c-ZZEVIMOM.js', 'dist/c-DMXJ56BQ.js', 'dist/c-OYOVQ4HN.js', 'dist/c-3FIV76B4.js', 'dist/c-AWYQBNM2.js', 'dist/c-HKMIADJ6.js', 'dist/c-X3YUUXMU.js', 'dist/c-WT7VGF52.js', 'dist/c-6LATJDX4.js', 'dist/c-TBDA4RBP.js', 'dist/c-OGSCHOUP.js', 'dist/c-TT6LOZ5R.js', 'dist/c-B3ZCUJCH.js', 'dist/c-HLDN3XYQ.js', 'dist/c-4FVQKOPR.js', 'dist/c-X7QWPIP6.js', 'dist/c-NSCUVC4T.js', 'dist/c-3BJXOQ5F.js', 'dist/c-VHH4NY2I.js', 'dist/c-TFYFVX6O.js', 'dist/c-XEXDZQC4.js', 'dist/c-S4EGILHQ.js', 'dist/c-XDEMFHAB.js', 'dist/c-Y3TMX47A.js', 'dist/c-R34PXBW2.js', 'dist/c-KS5NRNB4.js', 'dist/c-ZSZUIK3F.js', 'dist/c-QT5KMHK5.js', 'dist/c-SGEKE4E4.js', 'dist/c-LYSOXDA3.js', 'dist/c-OX6V7WUD.js', 'dist/c-ZISVDLN6.js', 'dist/c-RQGGO7SY.js', 'dist/c-6ACGAO4H.js', 'dist/c-4MN6GWFK.js', 'dist/c-WEAXCUCV.js', 'dist/c-GPTU23E5.js', 'dist/c-EQA6ZY7B.js', 'dist/c-UTRS7H3M.js', 'dist/c-MLGLMYPH.js', 'dist/c-IB2BL65A.js', 'dist/c-HYYJFW4W.js', 'dist/c-WOOHRSU2.js', 'dist/c-6RBQJDPK.js', 'dist/c-E6XFMQDN.js', 'dist/c-Y4YGOKXJ.js', 'dist/c-NKO4JOS4.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
