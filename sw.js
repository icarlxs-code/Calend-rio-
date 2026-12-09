/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-kufnij5h'/*CACHE*/;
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
  /*FILES*/ 'dist/c-5PYRDAY7.js', 'dist/c-3HHCMOFF.js', 'dist/c-MWJ7V5YW.js', 'dist/c-TBBAWCKE.js', 'dist/c-KAT5G47O.js', 'dist/c-A4NKWRR3.js', 'dist/c-PYDIUBN6.js', 'dist/c-T75J7JBK.js', 'dist/c-BYHUNXPV.js', 'dist/c-EMIPPLZG.js', 'dist/c-PCDK73A5.js', 'dist/c-YN5TQ6CL.js', 'dist/c-YCS3Q3PS.js', 'dist/c-6RIRYQC6.js', 'dist/c-BYPUPGXY.js', 'dist/c-57R363L6.js', 'dist/c-ALBCDWAS.js', 'dist/c-CGY2LI2B.js', 'dist/c-O73TOXIW.js', 'dist/c-Z5ICAWFT.js', 'dist/c-HOYPLIDF.js', 'dist/c-FS6N5YQL.js', 'dist/c-OI25CNHG.js', 'dist/c-LS6JQNKO.js', 'dist/c-RMD76HDX.js', 'dist/c-UY73IROO.js', 'dist/c-SLPGYUNR.js', 'dist/c-6LACQL3I.js', 'dist/c-AYUWXABV.js', 'dist/c-HNEVVCBU.js', 'dist/c-EZR7JRKO.js', 'dist/c-U32TOPCH.js', 'dist/c-4D7WYWDS.js', 'dist/c-CNQ54E7Y.js', 'dist/c-M5H4LR25.js', 'dist/c-FRTU5665.js', 'dist/c-EVKV223O.js', 'dist/c-TPUCYZLV.js', 'dist/c-CCTC5QMS.js', 'dist/c-HAEK4ZQZ.js', 'dist/c-T6SFHMS5.js', 'dist/c-P6GOJWUD.js', 'dist/c-EYLG7JXQ.js', 'dist/c-QQRFWP2T.js', 'dist/c-P7CU3CKA.js', 'dist/c-PIJCTJYD.js', 'dist/c-RRYXP3U6.js', 'dist/c-755WHZPC.js', 'dist/c-3WICE5JV.js', 'dist/c-FIXSNIPF.js', 'dist/c-43QBKSDV.js', 'dist/c-ZZOUIKYD.js', 'dist/c-UWKXZJWV.js', 'dist/c-SDBHH6C7.js', 'dist/c-SNWF64E6.js', 'dist/c-QENWL7TH.js', 'dist/c-22NGHC5C.js', 'dist/c-NFMRJHLO.js', 'dist/c-RKGLMZDQ.js', 'dist/c-EOEST32Y.js', 'dist/c-M7R63PRA.js', 'dist/c-H2CJHHKN.js', 'dist/c-4IOJ7JC3.js', 'dist/c-7GCK6SIN.js', 'dist/c-5MK225TT.js', 'dist/c-4SNIIIYK.js', 'dist/c-W7MMXLQF.js', 'dist/c-KT7KYF7W.js', 'dist/c-Y4X42IHZ.js', 'dist/c-BJ53VIWQ.js', 'dist/c-VVY4RE4E.js', 'dist/c-FJ2VKI2Z.js', 'dist/c-QMKUD4N7.js', 'dist/c-OD5H5EOR.js', 'dist/c-5AAMJ5A4.js', 'dist/c-VYDRBXTI.js', 'dist/c-JXNSUT5Y.js', 'dist/c-OJD53KDG.js', 'dist/c-UB7AZTFF.js', 'dist/c-VJNOUQF5.js', 'dist/c-GPNIDR6P.js', 'dist/c-YR6QXX7Z.js', 'dist/c-PM2YZ54W.js', 'dist/c-RGCPE2CE.js', 'dist/c-RYPMB4KL.js', 'dist/c-GCX4Z7XS.js', 'dist/c-7RPTZSEJ.js', 'dist/c-E7625OXI.js', 'dist/c-UUUIAE7R.js', 'dist/c-X5524QIT.js', 'dist/c-BTNOZNVM.js', 'dist/c-3F7FJK7R.js', 'dist/c-ZYSS3UR2.js', 'dist/c-U25XGPIQ.js', 'dist/c-JT3THRKZ.js', 'dist/c-O7JGWY4R.js', 'dist/c-LVZCJQXE.js', 'dist/c-I3ZSDMM4.js', 'dist/c-H2LNFWDL.js', 'dist/c-CEGFVPTR.js', 'dist/c-W6K6IGUA.js', 'dist/c-I3I7WZCN.js', 'dist/c-HCY5NV65.js', 'dist/c-TUUOQJ3E.js', 'dist/c-WXQE2UO3.js', 'dist/c-SL4ASO3Z.js', 'dist/c-CO4GGWL5.js', 'dist/c-UTS2U7XP.js', 'dist/c-JIEUJ3P3.js', 'dist/c-B2CKQ6YK.js', 'dist/c-5DUJN3XC.js', 'dist/c-PN32OML7.js', 'dist/c-RJDU3653.js', 'dist/c-FECYS55J.js', 'dist/c-YXWKSWR5.js', 'dist/c-SX5OMGH4.js', 'dist/c-OACOVZ6C.js', 'dist/c-7IQ6WHGP.js', 'dist/c-7Y7Q2K5W.js', 'dist/c-O7U6RSBZ.js', 'dist/c-RJNEMG2Z.js', 'dist/c-OYTP4M5K.js', 'dist/c-DQ5UPUV5.js', 'dist/c-SQRYSXMD.js', 'dist/c-M2JWV7SO.js', 'dist/c-XVKC2IA2.js', 'dist/c-YATGSBML.js', 'dist/c-HPYE2XDV.js', 'dist/c-SOI45Q6C.js', 'dist/c-47MRIVBF.js', 'dist/c-YAK464NK.js', 'dist/c-P2E7ATQG.js', 'dist/c-YU4C7TBO.js', 'dist/c-EI2V2VQR.js', 'dist/c-ULJN6CZG.js', 'dist/c-OT45FUF5.js', 'dist/c-MVIQQAEI.js', 'dist/c-E2RE3XXT.js', 'dist/c-BJK4Z2SU.js', 'dist/c-UIKHA7ND.js', 'dist/c-E5N43S74.js', 'dist/c-QGF3EHJW.js', 'dist/c-7XZJYC5Z.js', 'dist/c-IXXC3ZEC.js', 'dist/c-B7K6UGL2.js', 'dist/c-2CTHPWSY.js', 'dist/c-DDKXYMFL.js', 'dist/a-KUFNIJ5H.js', 'dist/c-XZLGOEY5.js', 'dist/c-42CAL2DN.js', 'dist/c-PRSARSJS.js', 'dist/c-FUIN5E4L.js', 'dist/c-A6442VII.js', 'dist/c-TC7VEELW.js', 'dist/c-2DMNE2PP.js', 'dist/c-OVWMQKIV.js', 'dist/c-7XW4ES5U.js', 'dist/c-JKNBXJ4T.js', 'dist/c-H3JRS2U7.js', 'dist/c-AWZ5SBQQ.js', 'dist/c-YISMBIMF.js', 'dist/c-ZP3537FH.js', 'dist/c-XYALA22V.js', 'dist/c-XVRDUYL7.js', 'dist/c-WAWTVXY4.js', 'dist/c-XAX4TFO7.js', 'dist/c-6MLW3K6K.js', 'dist/c-OXO7YEX3.js', 'dist/c-FMH6MTF3.js', 'dist/c-TXZXPIAD.js', 'dist/c-T2RPCWOX.js', 'dist/c-6JPXKZYL.js', 'dist/c-5Q5R5NGT.js', 'dist/c-J3HJXDDY.js', 'dist/c-LC4TG6TO.js', 'dist/c-7AMVP634.js', 'dist/c-UZPJZJGI.js', 'dist/c-YN2SFEIC.js', 'dist/c-DMIW23TL.js', 'dist/c-RCOLDNY4.js', 'dist/c-V6CK6ZJV.js', 'dist/c-AWUXGH3C.js', 'dist/c-FAHJXQ2V.js', 'dist/c-G6OWTDLL.js', 'dist/c-L2PBEQOJ.js', 'dist/c-XR4DPPRY.js', 'dist/c-QBSSLVJ4.js', 'dist/c-AQS3OKOU.js', 'dist/c-V7MT6VAS.js', 'dist/c-KGUNDMQI.js', 'dist/c-KVNQ5ONJ.js', 'dist/c-J6NQDOYH.js', 'dist/c-WSVXFPQO.js', 'dist/c-VNIYBZON.js', 'dist/c-CUTGFHKG.js', 'dist/c-TB3UIJYQ.js', 'dist/c-QN5PQZFR.js', 'dist/c-AET2K6KY.js', 'dist/c-5FLRC37B.js', 'dist/c-CXKW6QMB.js', 'dist/c-4XVZFMK3.js', 'dist/c-UAEL72CV.js', 'dist/c-CCMNJEAZ.js', 'dist/c-ZPFF7UGO.js', 'dist/c-VW4CPGG2.js', 'dist/c-5ATVQSW7.js', 'dist/c-BWVVDYPG.js', 'dist/c-NZMHJWWG.js', 'dist/c-GXA7W3FR.js', 'dist/c-W5SS3I6O.js', 'dist/c-MG7GTR3X.js', 'dist/c-TR6D5H54.js', 'dist/c-ITTNKZOH.js', 'dist/c-NNMB3YSU.js', 'dist/c-UFB6VRTV.js', 'dist/c-Y6NHPMW4.js', 'dist/c-TZE4QBD5.js', 'dist/c-RKGAUUYB.js', 'dist/c-PEUDFC7Y.js', 'dist/c-QALEKCOO.js', 'dist/c-NTQRR4OC.js', 'dist/c-GC5FFSGY.js', 'dist/c-5SSCRH7B.js', 'dist/c-UCOEHIWJ.js', 'dist/c-AHAJ2K7O.js', 'dist/c-7ETLRJHB.js', 'dist/c-IZU7KLRV.js', 'dist/c-BMTMMCAQ.js', 'dist/c-GR22KHY5.js', 'dist/c-RFRH7Y6M.js', 'dist/c-4VUZOR4N.js', 'dist/c-E46I2CDQ.js', 'dist/c-IL63UE35.js', 'dist/c-GVW6L5EQ.js', 'dist/c-QS5SHU5Y.js', 'dist/c-BXJRH3X5.js', 'dist/c-P2CHEU6K.js', 'dist/c-IJRQCJTQ.js', 'dist/c-CZXKGEU7.js', 'dist/c-CBZCT7ID.js', 'dist/c-226AFX7X.js', 'dist/c-5LYZG2LT.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
