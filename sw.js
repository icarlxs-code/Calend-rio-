/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-5bmdp4kc'/*CACHE*/;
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
  /*FILES*/ 'dist/c-3FCGJAMU.js', 'dist/c-FU3MKYKW.js', 'dist/c-CGYCWFST.js', 'dist/c-OVMAV2NC.js', 'dist/c-GIT5OH54.js', 'dist/c-4PH6UGZ3.js', 'dist/c-75HLP56W.js', 'dist/c-KZWISTHR.js', 'dist/c-JLP3NJOP.js', 'dist/c-SMW6VJBG.js', 'dist/c-TSTLHLUJ.js', 'dist/c-PVYZ6DRO.js', 'dist/c-ZSNI6XRW.js', 'dist/c-RJSOOWUW.js', 'dist/c-KQC7M2PQ.js', 'dist/c-ROOIGGN2.js', 'dist/c-4EVOX66C.js', 'dist/c-RSLYIRNT.js', 'dist/c-H4MJWEUW.js', 'dist/c-BQYUKIK3.js', 'dist/c-OYBLNLNT.js', 'dist/c-K237QIJE.js', 'dist/c-BK4PNCJF.js', 'dist/c-TNGY7CZE.js', 'dist/c-6JK4QT7A.js', 'dist/c-ML6OYK75.js', 'dist/c-TJ3DOYB2.js', 'dist/c-IZTFTQHQ.js', 'dist/c-ANOWM4RN.js', 'dist/c-RIDZ3IX3.js', 'dist/c-AUUIHFPF.js', 'dist/c-F5OX4L6A.js', 'dist/c-KRSCYKVR.js', 'dist/c-FF3FP5TR.js', 'dist/c-ILWCKNXZ.js', 'dist/c-BBIB374M.js', 'dist/c-CPYAB25J.js', 'dist/c-JBK7CHCH.js', 'dist/c-SA5N54BX.js', 'dist/c-YY4OKFNS.js', 'dist/c-HYMZJUCH.js', 'dist/c-S43MIYY3.js', 'dist/c-KBYA4GOZ.js', 'dist/c-KPYAKWBC.js', 'dist/c-IKA4PQOW.js', 'dist/c-43HD7VEW.js', 'dist/c-D4EFMSXE.js', 'dist/c-TLIF5WOQ.js', 'dist/c-7CFSZ6NB.js', 'dist/c-PVODOIBK.js', 'dist/c-AHEXUBYL.js', 'dist/c-EXHDFASN.js', 'dist/c-3A5O5OO4.js', 'dist/c-KTUX46XG.js', 'dist/c-ZGMMQWFK.js', 'dist/c-FFRDO7LS.js', 'dist/c-OBZIAHT5.js', 'dist/c-T6Y7UGTS.js', 'dist/c-6FZG4GFS.js', 'dist/c-MVZQ33JL.js', 'dist/c-XPH4CE24.js', 'dist/c-K3URI57X.js', 'dist/c-SX3PLOKE.js', 'dist/c-QGEXJFT3.js', 'dist/c-3SZH6YPQ.js', 'dist/c-NQZ4H65I.js', 'dist/c-KTQ3BA5X.js', 'dist/c-Q5SYUTRE.js', 'dist/c-IPGFD7HA.js', 'dist/c-57TR72KL.js', 'dist/c-5LHWHUON.js', 'dist/c-YKCJ2ZZB.js', 'dist/c-HHWWLZ7N.js', 'dist/c-US5XFDYJ.js', 'dist/c-QJKUFPW5.js', 'dist/c-45QWM335.js', 'dist/c-VPROZ7A3.js', 'dist/c-FGIUWAI3.js', 'dist/c-Y4SPH4IF.js', 'dist/c-DICFF344.js', 'dist/c-GBIKAFEI.js', 'dist/c-3ZCCHLY3.js', 'dist/c-O6NBWPD2.js', 'dist/c-QJRE2L2C.js', 'dist/c-RIDY3JE6.js', 'dist/c-ALEOCHLR.js', 'dist/c-KQG4DLX7.js', 'dist/c-DCNFH6JN.js', 'dist/c-2T4LQSMQ.js', 'dist/c-ZLSAYRZD.js', 'dist/c-WTTYTSMW.js', 'dist/c-EGTBUL6K.js', 'dist/c-DLZAKQ6U.js', 'dist/c-MOVTR7IG.js', 'dist/c-XDZCKQ6B.js', 'dist/c-DN25U4C7.js', 'dist/c-AQT4YZFO.js', 'dist/c-TDQHTZGI.js', 'dist/c-2NZSWSBN.js', 'dist/c-I2LPHQHZ.js', 'dist/c-HQWSA42C.js', 'dist/c-OLJ64SRT.js', 'dist/c-LWVOHPKJ.js', 'dist/c-O5Y2F7X5.js', 'dist/c-Q6J3HNBO.js', 'dist/c-2J5H5ZM6.js', 'dist/c-3QD3EV6U.js', 'dist/c-TCQWNAHI.js', 'dist/c-4LI2QM6R.js', 'dist/c-JVFFMHX7.js', 'dist/c-ARYBOGTT.js', 'dist/c-VCLG2AQH.js', 'dist/c-5SPBBUB2.js', 'dist/c-U4UKKFAQ.js', 'dist/c-MCX7HWEJ.js', 'dist/c-GXTOP5YK.js', 'dist/c-B7S2C32H.js', 'dist/c-OIS32HAO.js', 'dist/c-AY42HU5Y.js', 'dist/c-4XIOSLC2.js', 'dist/c-XL5DS2WM.js', 'dist/c-5K2XHOWK.js', 'dist/c-6JU7W2IU.js', 'dist/c-CQVKEZWV.js', 'dist/c-NJQSDLYX.js', 'dist/c-42CSBUQL.js', 'dist/c-NV7GQM7R.js', 'dist/c-MHBGONTT.js', 'dist/c-YC7MAG3Z.js', 'dist/c-P4PGS2Q5.js', 'dist/c-HCMZ7CUK.js', 'dist/c-GU6W2T7F.js', 'dist/c-43AYRH3F.js', 'dist/c-425ZEMFS.js', 'dist/c-HGWSBVWI.js', 'dist/c-NPYOUJCW.js', 'dist/c-X52RXZOU.js', 'dist/c-AOORF2V4.js', 'dist/c-LYPEAJJS.js', 'dist/c-E62UIP6N.js', 'dist/c-PFFJ3PTE.js', 'dist/c-6Q3CWU32.js', 'dist/c-JJE7LPPY.js', 'dist/c-QLUIP24W.js', 'dist/c-K4BJYXDW.js', 'dist/c-EIPURZVP.js', 'dist/c-AZZBLUMO.js', 'dist/c-6KPIMALF.js', 'dist/c-QFYECQQZ.js', 'dist/c-EBUI5UO6.js', 'dist/c-IGJHZYBH.js', 'dist/c-TS5QZSZU.js', 'dist/c-J3ANTP5H.js', 'dist/c-II5F3GEI.js', 'dist/c-3MAOQ52Q.js', 'dist/c-RF5FRARR.js', 'dist/c-OWAU5FMU.js', 'dist/c-WXC6YR4U.js', 'dist/c-NS6VSC63.js', 'dist/c-CBT34WHD.js', 'dist/c-JFAYMERZ.js', 'dist/c-ARTSM7QR.js', 'dist/a-5BMDP4KC.js', 'dist/c-D5Y56QIP.js', 'dist/c-TCPAHZPB.js', 'dist/c-JAJIFZVH.js', 'dist/c-WTO6PFLT.js', 'dist/c-NSVTUD5K.js', 'dist/c-SRF4SQQI.js', 'dist/c-KC3WQLPD.js', 'dist/c-KXRXRKTU.js', 'dist/c-XIFX2QCP.js', 'dist/c-3JQHOCYI.js', 'dist/c-VXC3ACUA.js', 'dist/c-6LMFZW4M.js', 'dist/c-KYVIXN3U.js', 'dist/c-7DPXLS3Z.js', 'dist/c-TBJNLMGK.js', 'dist/c-AWWOAYD2.js', 'dist/c-XL5YNIAS.js', 'dist/c-O45T6RZA.js', 'dist/c-WNZJOIY2.js', 'dist/c-3FIZJDYD.js', 'dist/c-5JGECNLP.js', 'dist/c-RRD6IGXC.js', 'dist/c-QHEGBQDL.js', 'dist/c-KIWGR7FS.js', 'dist/c-FBVHKVQT.js', 'dist/c-XTCDAIK2.js', 'dist/c-WAFG7PND.js', 'dist/c-HCUNE6T6.js', 'dist/c-MXEB6QHY.js', 'dist/c-TZCNKAHP.js', 'dist/c-C2JOQ467.js', 'dist/c-N5OLJYW6.js', 'dist/c-SE35J7JR.js', 'dist/c-HQHZHEAO.js', 'dist/c-Y2JJDUD6.js', 'dist/c-AKGS2CGH.js', 'dist/c-FWWO23BX.js', 'dist/c-S6IWDCKF.js', 'dist/c-FCGZOQWI.js', 'dist/c-E6M6Q7QL.js', 'dist/c-JRKGH7B6.js', 'dist/c-OSXOKKKV.js', 'dist/c-4QDIQNOT.js', 'dist/c-SYRLKS4V.js', 'dist/c-4SPUDLVD.js', 'dist/c-HBCGQUKB.js', 'dist/c-EBHXZJW2.js', 'dist/c-PT5FNVBN.js', 'dist/c-TRCPPMUW.js', 'dist/c-6BJBUBCD.js', 'dist/c-2EE54QYI.js', 'dist/c-TYRU33BM.js', 'dist/c-FEN7ZPN3.js', 'dist/c-TZUOPPQF.js', 'dist/c-YQJTK5I6.js', 'dist/c-YIAQD4E6.js', 'dist/c-X76NIECX.js', 'dist/c-SFJ3IK3K.js', 'dist/c-T4IWACWO.js', 'dist/c-3TNLXPBB.js', 'dist/c-POHSVWTC.js', 'dist/c-SHB3E67M.js', 'dist/c-5NFEIIJ3.js', 'dist/c-3ZVCR7ZC.js', 'dist/c-B6B6SYMK.js', 'dist/c-4DXFEX5D.js', 'dist/c-DIE5NK4G.js', 'dist/c-3H5GLMOU.js', 'dist/c-U3PZGVAO.js', 'dist/c-FKDJQXZW.js', 'dist/c-WS3J3WIQ.js', 'dist/c-6QUVDED4.js', 'dist/c-VXQTP5DD.js', 'dist/c-2W47H4T2.js', 'dist/c-VY5MCRE4.js', 'dist/c-JU4FHUSE.js', 'dist/c-YCCBRWYW.js', 'dist/c-PRLQGXNL.js', 'dist/c-CYQY2V2G.js', 'dist/c-HQCWQ6JK.js', 'dist/c-QRZTAFRX.js', 'dist/c-QPKFAWBJ.js', 'dist/c-IO6TTC2W.js', 'dist/c-CYFB56WR.js', 'dist/c-FW6VFK3X.js', 'dist/c-LKIECUXE.js', 'dist/c-6LY5ETMA.js', 'dist/c-SK6D2IYI.js', 'dist/c-MXYBPXCS.js', 'dist/c-WDYLAVWC.js', 'dist/c-ZABWB4SV.js', 'dist/c-RBGDS634.js', 'dist/c-TZUC32IJ.js', 'dist/c-3PGBYRM6.js', 'dist/c-EEVJ7QIB.js', 'dist/c-BG4ELLDM.js', 'dist/c-TOWYTWG3.js', 'dist/c-GB2HK2P4.js', 'dist/c-PNWBPZNI.js', 'dist/c-BK4OJA5N.js', 'dist/c-OVMGEZJ3.js', 'dist/c-INPWJFGW.js', 'dist/c-MSYEDGDZ.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
