/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-vivh7u56'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
  ...['arte-aprovada.png','olhos.png','expressoes.png','placa.webp','repouso.webp','mao-solta.webp','repouso-com-rosto.webp','rig.json',...Array.from({length:6},(_,n)=>'mao-v1-'+n+'.mesh')].map((p) => 'assets/mascot/original/' + p), 'assets/mascot/rig/layout.json',
  ...['corpo','olho-l','olho-r','pupila-l','pupila-r','sob-l','sob-r','pe-l','pe-r',
    ...['fechada','aberta','riso','a','e','o','oo','beijo','tristinha','choro','grito','lingua','dentes','cerrado','canto'].map((m) => 'boca-' + m),
    ...['baixo','cima','aberto'].flatMap((p) => ['l','r'].map((l) => 'braco-' + p + '-' + l)),
  ].map((p) => `assets/mascot/rig/${p}.webp`),
  ...['corpo', 'olho', 'pupila', 'sob-l', 'sob-r'].map((p) => `assets/mascot/refinado/${p}.webp`),
  ...['base', 'olho-l', 'olho-r', 'pupila-l', 'pupila-r', 'sob-l', 'sob-r', 'boca'].map((p) => `assets/mascot/icone/${p}.png`),
  'assets/mascot/icone/layout.json',
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-MJ3WDHZV.js', 'dist/c-OUS6X66X.js', 'dist/c-XDTZ74AJ.js', 'dist/c-QL47KHMB.js', 'dist/c-SHJUKDJL.js', 'dist/c-HKEAHUKA.js', 'dist/c-YQYK4W6Y.js', 'dist/c-4U6HN73H.js', 'dist/c-J74G57G6.js', 'dist/c-C6YL3H7D.js', 'dist/c-E4CRCDKQ.js', 'dist/c-CZ4HHIXM.js', 'dist/c-ODGRX72N.js', 'dist/c-OHGDTOHV.js', 'dist/c-LSIO32KO.js', 'dist/c-PSHM3EQ6.js', 'dist/c-55UKBBMV.js', 'dist/c-YRMZ6WQX.js', 'dist/c-33SDCEGJ.js', 'dist/c-6INUN2TR.js', 'dist/c-PSRSD4NX.js', 'dist/c-J54TJHST.js', 'dist/c-KRPLKOTP.js', 'dist/c-7FYFAGYZ.js', 'dist/c-QZSO5TBC.js', 'dist/c-BY7TSKCK.js', 'dist/c-VIUZRYPK.js', 'dist/c-I5FSMA74.js', 'dist/c-OYKD4ZOY.js', 'dist/c-XBPOYSV7.js', 'dist/c-BUSWRBBS.js', 'dist/c-ZUULKBPW.js', 'dist/c-OB3XQVQP.js', 'dist/c-G7LPXIER.js', 'dist/c-GXAUCNNO.js', 'dist/c-6ADBA7TV.js', 'dist/c-DA3GURUA.js', 'dist/c-SIFN5ZAD.js', 'dist/c-EHPS5TKR.js', 'dist/c-6ZILLOM3.js', 'dist/c-ZZNF3D5I.js', 'dist/c-JLS6Z4WK.js', 'dist/c-BL4DGI2U.js', 'dist/c-LOQAG3TH.js', 'dist/c-LJVERCRT.js', 'dist/c-W2VBQAPC.js', 'dist/c-NK6BQ6FZ.js', 'dist/c-M3WLRWIM.js', 'dist/c-JFK35VTM.js', 'dist/c-3E7RBVPI.js', 'dist/c-INVTAA44.js', 'dist/c-ZDMXSQCL.js', 'dist/c-CSB4WYEZ.js', 'dist/c-WHOBQF6T.js', 'dist/c-JCGB6W7D.js', 'dist/c-2CI3G4TZ.js', 'dist/c-2ZMVTRVH.js', 'dist/c-XK6QZHLJ.js', 'dist/c-ZRXXUYCH.js', 'dist/c-NN3RSNUL.js', 'dist/c-722FYDEJ.js', 'dist/c-2TETAWD4.js', 'dist/c-GPIB73KA.js', 'dist/c-6DH2P2SW.js', 'dist/c-DIUEZQSZ.js', 'dist/c-VCPD3UZV.js', 'dist/c-RXUKO5NM.js', 'dist/c-PSX2RNK4.js', 'dist/c-Y2PR5RKJ.js', 'dist/c-3WAP6QR5.js', 'dist/c-XJKEFMSW.js', 'dist/c-2UW37C56.js', 'dist/c-3JRX47Q4.js', 'dist/c-R6LVXVHR.js', 'dist/c-SDHF5N56.js', 'dist/c-EBMYFJND.js', 'dist/c-LLSPK3AU.js', 'dist/c-RWHRW73Z.js', 'dist/c-FB2UVHHN.js', 'dist/c-4B4LRHKO.js', 'dist/c-MSQNTGIY.js', 'dist/c-NISEGX6H.js', 'dist/c-6GGAESBZ.js', 'dist/c-BDBK763K.js', 'dist/c-DMXEQYAQ.js', 'dist/c-OFBEFTXZ.js', 'dist/c-NMFITNZP.js', 'dist/c-R6UUHXGO.js', 'dist/c-7XGENVD5.js', 'dist/c-EJPVEQRB.js', 'dist/c-QQ7M52D6.js', 'dist/c-J6UXD2DH.js', 'dist/c-VZACVTLF.js', 'dist/c-SJDNDW6O.js', 'dist/c-FABWAS6A.js', 'dist/c-6PIS6LSD.js', 'dist/c-I24MN7F3.js', 'dist/c-I4VEVR4E.js', 'dist/c-DT523RKA.js', 'dist/c-CFKWZUBJ.js', 'dist/c-ATRXZ42L.js', 'dist/c-C3I4GODD.js', 'dist/c-3FUTT3ZQ.js', 'dist/c-N7ZOBT7J.js', 'dist/c-57WFKDUS.js', 'dist/c-NGTZCN2P.js', 'dist/c-PO4PJWGM.js', 'dist/c-4IYBJ4ST.js', 'dist/c-MKZSWB5N.js', 'dist/c-UKBTKAVX.js', 'dist/c-LOEWR6O5.js', 'dist/c-SWPO6MM7.js', 'dist/c-YSG44FH6.js', 'dist/c-LFDN4VLL.js', 'dist/c-HK6DLA5Y.js', 'dist/c-F7S6MSLF.js', 'dist/c-GQZF3I6F.js', 'dist/c-35F5OM6A.js', 'dist/c-RFAAGRES.js', 'dist/c-V7SDKBSX.js', 'dist/c-T42OCJGV.js', 'dist/c-FO4WGDZR.js', 'dist/c-RRD7XR2O.js', 'dist/c-PZ7KTVH5.js', 'dist/c-AJ7JEDGY.js', 'dist/c-ZX3EUAZW.js', 'dist/c-OAUPNIEC.js', 'dist/c-RSTZDXGR.js', 'dist/c-WM2EYVS6.js', 'dist/c-XAPYPL5R.js', 'dist/c-MM2CDUQY.js', 'dist/c-EZ6AGKPW.js', 'dist/c-IXUHFIDR.js', 'dist/c-L3OAXLMN.js', 'dist/c-NLU43FQH.js', 'dist/c-TNJYVHMJ.js', 'dist/c-WXQKSBSD.js', 'dist/c-ND7CPO4S.js', 'dist/c-XCHNBRZJ.js', 'dist/c-G6VV7H65.js', 'dist/c-VQVOKGUG.js', 'dist/c-K5C4PRT4.js', 'dist/c-75UVRJKE.js', 'dist/c-PFEVY63N.js', 'dist/c-BQZ5ZKPX.js', 'dist/c-AI3GYLIT.js', 'dist/c-P5OZQNZM.js', 'dist/c-SC4WLFGS.js', 'dist/c-YWBPJ4S6.js', 'dist/c-N4RSUGQY.js', 'dist/c-AKN3T4PB.js', 'dist/c-TXSGXXUN.js', 'dist/c-TQY3SHAF.js', 'dist/c-KJCXPEQ4.js', 'dist/a-VIVH7U56.js', 'dist/c-GAC7WYU6.js', 'dist/c-QUXQZ72S.js', 'dist/c-LKCFVHU3.js', 'dist/c-WUANWYCU.js', 'dist/c-2GPSRCW7.js', 'dist/c-IRGHS4EO.js', 'dist/c-5AV2ERM2.js', 'dist/c-3EFMDX3T.js', 'dist/c-T6W6HXW7.js', 'dist/c-X4A34I7P.js', 'dist/c-LBWMUIXR.js', 'dist/c-23W3D2NB.js', 'dist/c-3GRTCEKY.js', 'dist/c-77BW6GYF.js', 'dist/c-YNTRO222.js', 'dist/c-YRZHVGZJ.js', 'dist/c-SAGSH5VV.js', 'dist/c-JMDXVUO2.js', 'dist/c-EDFNANSG.js', 'dist/c-U4K3UNYY.js', 'dist/c-EJ4WY2YZ.js', 'dist/c-YY2GSCBE.js', 'dist/c-CX7G6QSF.js', 'dist/c-7IQ2BSS5.js', 'dist/c-ZHBSMQSF.js', 'dist/c-NBDY5TUP.js', 'dist/c-SFPV6ZAI.js', 'dist/c-GEFRW5VU.js', 'dist/c-VED3BUVS.js', 'dist/c-WWT6MLBQ.js', 'dist/c-K3UHIWPX.js', 'dist/c-V2OZPMOD.js', 'dist/c-W75AMZTL.js', 'dist/c-IO2EKZM7.js', 'dist/c-NKZCJXIY.js', 'dist/c-RY63OCZE.js', 'dist/c-MIQ2VIFN.js', 'dist/c-SVXK56M4.js', 'dist/c-JAARTQZH.js', 'dist/c-FMNXSBXZ.js', 'dist/c-MN5SLXPP.js', 'dist/c-6H6OHEMJ.js', 'dist/c-KYLPCLUK.js', 'dist/c-NI5FNXBN.js', 'dist/c-HTF3OYL7.js', 'dist/c-H5XXAGVU.js', 'dist/c-7BC3GCCZ.js', 'dist/c-XQTYRTRU.js', 'dist/c-DPVLEV2Z.js', 'dist/c-DZ5A3KFT.js', 'dist/c-YGZFUPV7.js', 'dist/c-QJIKC2OG.js', 'dist/c-UATV6KCJ.js', 'dist/c-VOTYYL7J.js', 'dist/c-NWAW3FUV.js', 'dist/c-NGA6VVGV.js', 'dist/c-3JZXB3B4.js', 'dist/c-GQCXQ2SE.js', 'dist/c-G3U33NVK.js', 'dist/c-4SE54OOX.js', 'dist/c-3WCYW4CS.js', 'dist/c-VAH3NP7Z.js', 'dist/c-RHUKBYLM.js', 'dist/c-2SGCTN6M.js', 'dist/c-LT726TG6.js', 'dist/c-EH6MLL5Q.js', 'dist/c-4KGLTWQ2.js', 'dist/c-GSE2XEI5.js', 'dist/c-F57W3V5R.js', 'dist/c-2EDB6DT5.js', 'dist/c-WPY765IH.js', 'dist/c-6NUT72T5.js', 'dist/c-XR7PPEOY.js', 'dist/c-SCIEZMZG.js', 'dist/c-HPZTTQ6B.js', 'dist/c-LMTGUTJF.js', 'dist/c-ZKQ4CRHM.js', 'dist/c-B3HNBWYQ.js', 'dist/c-SW23QEC4.js', 'dist/c-JLCWXLHH.js', 'dist/c-KALIES5W.js', 'dist/c-YLRONELC.js', 'dist/c-YUY4OZFO.js', 'dist/c-S4EWMSCI.js', 'dist/c-AC5XV7UW.js', 'dist/c-A5MSQHF2.js', 'dist/c-2LNVNGGL.js', 'dist/c-6OFDVR4U.js', 'dist/c-PBMNTAAI.js', 'dist/c-VOKONLQB.js', 'dist/c-7M66QKRW.js', 'dist/c-ZFVDM2RX.js', 'dist/c-P4UO5UII.js', 'dist/c-RBPHVUAQ.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
