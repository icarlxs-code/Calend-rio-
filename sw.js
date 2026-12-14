/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-yx2vf5nt'/*CACHE*/;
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
  /*FILES*/ 'dist/c-ZXFMPGZJ.js', 'dist/c-LX3KQ6BC.js', 'dist/c-FCAQCIFB.js', 'dist/c-XIBZMUMD.js', 'dist/c-QJGTM27H.js', 'dist/c-CYMQWVQV.js', 'dist/c-MKKO55MZ.js', 'dist/c-K7LJSSM7.js', 'dist/c-QPZ6FIQG.js', 'dist/c-DCENPDAD.js', 'dist/c-AWC4ISYM.js', 'dist/c-4ORDLFCN.js', 'dist/c-VB7EQB3D.js', 'dist/c-RZHY4B4L.js', 'dist/c-WOG6NEFA.js', 'dist/c-UGJRT3GE.js', 'dist/c-H2BZXCDT.js', 'dist/c-2ZNLIUQF.js', 'dist/c-ZJUV4HAE.js', 'dist/c-AUIUFXPV.js', 'dist/c-E5F5RMWN.js', 'dist/c-7LEAZGZY.js', 'dist/c-D36TJS2P.js', 'dist/c-EUQA5MUK.js', 'dist/c-N6OZNIW6.js', 'dist/c-BS3PWZ2J.js', 'dist/c-JFF7MAFH.js', 'dist/c-XEFYPKC5.js', 'dist/c-7KJIN3JP.js', 'dist/c-E5EBOGUL.js', 'dist/c-YDTD7EJZ.js', 'dist/c-TS2GWQ2G.js', 'dist/c-YM5KMF2T.js', 'dist/c-EL4V5XC4.js', 'dist/c-TGT7O5AR.js', 'dist/c-BUXOONIL.js', 'dist/c-XNJHN3OB.js', 'dist/c-HT6WLMBI.js', 'dist/c-OY5JADUM.js', 'dist/c-DMPXCFZL.js', 'dist/c-27OIJAU3.js', 'dist/c-VUL62BUX.js', 'dist/c-U5OJRJPY.js', 'dist/c-QWVMPJH5.js', 'dist/c-47FQN2HF.js', 'dist/c-MPRBC3CF.js', 'dist/c-26F7TOWS.js', 'dist/c-BPTT2JMT.js', 'dist/c-VQDVEQPE.js', 'dist/c-SUTSVNV7.js', 'dist/c-XAADM6MK.js', 'dist/c-TRPJHWUN.js', 'dist/c-Q2WOO7VG.js', 'dist/c-CIQPXWQG.js', 'dist/c-37RHXNXE.js', 'dist/c-HE3GEWXJ.js', 'dist/c-REKD5VWI.js', 'dist/c-BUHYP5CC.js', 'dist/c-WN7M4RBE.js', 'dist/c-XD56HZ7G.js', 'dist/c-KD6C7YWT.js', 'dist/c-5EF6CPKD.js', 'dist/c-3MYB73OG.js', 'dist/c-IXLY7P6W.js', 'dist/c-6AADDQEZ.js', 'dist/c-3D72NOHY.js', 'dist/c-UXY5R22X.js', 'dist/c-DKIDPDDN.js', 'dist/c-I4Y6TBY5.js', 'dist/c-LBP3EWV3.js', 'dist/c-PD5LDNGF.js', 'dist/c-SJVPSE33.js', 'dist/c-6NYII73S.js', 'dist/c-FNKTHSUS.js', 'dist/c-KF65HPJG.js', 'dist/c-MKGZQPQ7.js', 'dist/c-A55NHZ4U.js', 'dist/c-XWFYQUUO.js', 'dist/c-WGJ66BNB.js', 'dist/c-7AXLN2CM.js', 'dist/c-6ACJKNMZ.js', 'dist/c-OEUCPYW5.js', 'dist/c-M3247DF5.js', 'dist/c-R5KFBYVS.js', 'dist/c-GCPHI5SY.js', 'dist/c-45BWIWOD.js', 'dist/c-INGIJ45L.js', 'dist/c-DA2FSWRK.js', 'dist/c-WKSTK75W.js', 'dist/c-4O45LBDJ.js', 'dist/c-2VJPBF6L.js', 'dist/c-DJMWB2NJ.js', 'dist/c-OB4RFJ2J.js', 'dist/c-AVVS2L3B.js', 'dist/c-ZWKRMWLY.js', 'dist/c-TJGOFBIA.js', 'dist/c-EEFNHXXG.js', 'dist/c-733X2LMH.js', 'dist/c-CKA2RF2I.js', 'dist/c-DHHG42KP.js', 'dist/c-YWK4SKPA.js', 'dist/c-QZSGIH7P.js', 'dist/c-RBQXTMNL.js', 'dist/c-LTMI25CP.js', 'dist/c-QRWYPMAK.js', 'dist/c-R22MILDE.js', 'dist/c-GBLE4MAQ.js', 'dist/c-3W7WPRYF.js', 'dist/c-NMZIJX3R.js', 'dist/c-IZBZ2GLG.js', 'dist/c-QUJPY46M.js', 'dist/c-DD5WCCNL.js', 'dist/c-CMELCTYT.js', 'dist/c-KOHCDJNY.js', 'dist/c-NM5V4JTA.js', 'dist/c-ML26OZVJ.js', 'dist/c-X26EYX53.js', 'dist/c-EFKQNE4S.js', 'dist/c-V5UYKKCN.js', 'dist/c-7TVE4FPW.js', 'dist/c-STDI6MO5.js', 'dist/c-ER52L2OQ.js', 'dist/c-JDBIAVO3.js', 'dist/c-UEHUT3B6.js', 'dist/c-GATD6Z5K.js', 'dist/c-TUDWEJHE.js', 'dist/c-5DCDWF5K.js', 'dist/c-7LOKOL76.js', 'dist/c-UN7Z3THP.js', 'dist/c-NAEW3IKN.js', 'dist/c-MGHIWCYO.js', 'dist/c-AMHHOOFP.js', 'dist/c-D2WKPRIG.js', 'dist/c-TYLUJ3W2.js', 'dist/c-45JGWDNX.js', 'dist/c-MRXITBJZ.js', 'dist/c-P2KCQKAT.js', 'dist/c-SWEDJNKH.js', 'dist/c-GBMKMJ6C.js', 'dist/c-TTAVRCO3.js', 'dist/c-YBOO5SIA.js', 'dist/c-KTWDTPQ5.js', 'dist/c-JMKFJNEL.js', 'dist/c-3YVZDEOX.js', 'dist/c-C35WOCXI.js', 'dist/c-OQEIVATC.js', 'dist/c-AZZ5BBM2.js', 'dist/c-YLQKF7MY.js', 'dist/c-6NHT5W52.js', 'dist/c-3G3EASN2.js', 'dist/c-PQ6IYQPU.js', 'dist/c-YDXPO5CL.js', 'dist/c-3DNVVGYP.js', 'dist/c-XAOF7KKC.js', 'dist/c-6YQPVOPU.js', 'dist/c-66TDCATD.js', 'dist/c-UX4RUW5D.js', 'dist/c-3SNYVRU5.js', 'dist/c-3FQ5JCI3.js', 'dist/c-IGULQEMA.js', 'dist/a-YX2VF5NT.js', 'dist/c-2GQRZT2L.js', 'dist/c-SSYWLSGI.js', 'dist/c-PRLCSKSU.js', 'dist/c-BAV6EAST.js', 'dist/c-6EBWG5ZT.js', 'dist/c-KWFBLBI3.js', 'dist/c-RSBEETF2.js', 'dist/c-27X6ZDNS.js', 'dist/c-ZEI4F66D.js', 'dist/c-QNKNS6XM.js', 'dist/c-RL4MNFJ7.js', 'dist/c-OG2RJMQQ.js', 'dist/c-K3RTLOJM.js', 'dist/c-2HKBB5DV.js', 'dist/c-ANHXTDDE.js', 'dist/c-Z6O2XNAB.js', 'dist/c-572CHWGO.js', 'dist/c-4J55UIPI.js', 'dist/c-DHWIGOQK.js', 'dist/c-7ZQ776FE.js', 'dist/c-AUI4RN3X.js', 'dist/c-FRPN32JW.js', 'dist/c-7MD2DE5X.js', 'dist/c-SPEGMB4A.js', 'dist/c-U7V3J4AD.js', 'dist/c-OMZLVT72.js', 'dist/c-GEW4UNU5.js', 'dist/c-UTTEX4IW.js', 'dist/c-6Y66KOTO.js', 'dist/c-JKZGYXYW.js', 'dist/c-HJRMYIYA.js', 'dist/c-MQUDQNLG.js', 'dist/c-M6LHVE3U.js', 'dist/c-KLDLK3G7.js', 'dist/c-ZR57KK6K.js', 'dist/c-CNCYHNX6.js', 'dist/c-D42IPAR3.js', 'dist/c-3GS6OHQR.js', 'dist/c-PZRUYR4N.js', 'dist/c-NE2XXHBF.js', 'dist/c-TGDKWWTK.js', 'dist/c-4BV77XRP.js', 'dist/c-BJDS4265.js', 'dist/c-Y465ANDM.js', 'dist/c-BN25BNLZ.js', 'dist/c-XSWXB2J7.js', 'dist/c-JTMKXI6D.js', 'dist/c-FSNBMOTY.js', 'dist/c-FZBYASPQ.js', 'dist/c-6WFKIYTY.js', 'dist/c-2W7G56AC.js', 'dist/c-ZAQ4WO77.js', 'dist/c-NIFXSEMJ.js', 'dist/c-MHFW3EAC.js', 'dist/c-B2EA2N52.js', 'dist/c-WPZDFTH4.js', 'dist/c-EIT5I534.js', 'dist/c-TFE3XZ7A.js', 'dist/c-3W7DRU2T.js', 'dist/c-T6HBKEN7.js', 'dist/c-F5FHBFFO.js', 'dist/c-BZ2T6GWN.js', 'dist/c-6LST3I7I.js', 'dist/c-DJVP3UOM.js', 'dist/c-RTNU7FP5.js', 'dist/c-QX7SNNDM.js', 'dist/c-YUHSOT3A.js', 'dist/c-6DTPTLGK.js', 'dist/c-K33SZAEA.js', 'dist/c-WABPI4PB.js', 'dist/c-QEA3BNYQ.js', 'dist/c-O7TXCQL2.js', 'dist/c-LZCHSW4D.js', 'dist/c-V64643O7.js', 'dist/c-5TQAH3R4.js', 'dist/c-HFMSDZY5.js', 'dist/c-IAJ4N6PC.js', 'dist/c-VYJWCQBG.js', 'dist/c-GAXRJELV.js', 'dist/c-JYE4NUXV.js', 'dist/c-K4WMKVYD.js', 'dist/c-2YG3EJIV.js', 'dist/c-PRCNHNBE.js', 'dist/c-E5PYSRJD.js', 'dist/c-H2X6QT5Y.js', 'dist/c-EER742UF.js', 'dist/c-PUF57S4I.js', 'dist/c-KNVMKE4O.js', 'dist/c-2XR4ZGOE.js', 'dist/c-AMGU5DO3.js', 'dist/c-KREVQEDA.js', 'dist/c-2TEYJJIQ.js', 'dist/c-K7EYT7CH.js', 'dist/c-4Y7YKLO3.js', 'dist/c-HXUR6WG6.js', 'dist/c-YKGTAAEL.js', 'dist/c-EBNLVYQE.js', 'dist/c-JJA6AK7X.js', 'dist/c-3QTSJBVB.js', 'dist/c-NWRBYVBX.js', 'dist/c-PUGYAKJO.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
