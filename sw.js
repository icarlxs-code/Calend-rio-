/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-fe5vnibe'/*CACHE*/;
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
  /*FILES*/ 'dist/c-JPPGYEYD.js', 'dist/c-PDRXIXFN.js', 'dist/c-475T2CUE.js', 'dist/c-A43VX7K4.js', 'dist/c-NWWDNQBG.js', 'dist/c-5VZLTLDW.js', 'dist/c-J2OJPK4Y.js', 'dist/c-TEJCG4A6.js', 'dist/c-UQ2S22FB.js', 'dist/c-XVIZ4J6L.js', 'dist/c-2ISNWTGB.js', 'dist/c-OZ2VXKCV.js', 'dist/c-UQNVAMGY.js', 'dist/c-K4ACSJW4.js', 'dist/c-2TMHCHP6.js', 'dist/c-76LCM7YO.js', 'dist/c-MQXSB6BB.js', 'dist/c-FYR4DKDU.js', 'dist/c-25CJP62H.js', 'dist/c-TL5CX4T4.js', 'dist/c-EEPESV4G.js', 'dist/c-LE3X4NOI.js', 'dist/c-A4VEZDCT.js', 'dist/c-OLFSBW2C.js', 'dist/c-6Z33LQON.js', 'dist/c-XNUANOOA.js', 'dist/c-RSQNFJHD.js', 'dist/c-Y2EFOTFU.js', 'dist/c-KHQWTDBO.js', 'dist/c-446IMMYG.js', 'dist/c-3OJGANSO.js', 'dist/c-DXZ7PPLO.js', 'dist/c-QOLX3OKS.js', 'dist/c-BDNM37KK.js', 'dist/c-OZQQGVBV.js', 'dist/c-ZE7YF5DY.js', 'dist/c-CGBTGI75.js', 'dist/c-2KWG5M5A.js', 'dist/c-Q3FOPIJD.js', 'dist/c-KUVLOH45.js', 'dist/c-QNZTR3W3.js', 'dist/c-MVA2IE7J.js', 'dist/c-MMUJFHHD.js', 'dist/c-DPGRCGPL.js', 'dist/c-XSK2DKTW.js', 'dist/c-EJR4YT45.js', 'dist/c-Z5PMAHBQ.js', 'dist/c-IFM6QRM5.js', 'dist/c-CZB6AFD7.js', 'dist/c-OEGFY3JD.js', 'dist/c-AKVIDYGK.js', 'dist/c-3C6L3B5L.js', 'dist/c-CEYGMM2Z.js', 'dist/c-UJ4TIVSY.js', 'dist/c-5GSWHT4Q.js', 'dist/c-TMFTCOKX.js', 'dist/c-R2Z3VTJG.js', 'dist/c-WDLVW5CK.js', 'dist/c-LKKSGMUA.js', 'dist/c-FIYLSR5H.js', 'dist/c-I75AAJN7.js', 'dist/c-UNDGUVGI.js', 'dist/c-M55AC2HI.js', 'dist/c-3NA4KKEE.js', 'dist/c-LM74LPL5.js', 'dist/c-DIAA2ZJ4.js', 'dist/c-TXF4LKSI.js', 'dist/c-RVTRNW3H.js', 'dist/c-BGYLPHGP.js', 'dist/c-HQVM2IAL.js', 'dist/c-URPXMR7Y.js', 'dist/c-XGN5TLFE.js', 'dist/c-7FC5YGVP.js', 'dist/c-GINBVZ6V.js', 'dist/c-ITOLHIX4.js', 'dist/c-CUGF566Q.js', 'dist/c-HQJX4BKO.js', 'dist/c-X22G3BH7.js', 'dist/c-XIJPICY7.js', 'dist/c-TPRPESN5.js', 'dist/c-HVMKFIRQ.js', 'dist/c-ABGIRRBR.js', 'dist/c-L4U7BOYQ.js', 'dist/c-SKHY5MBK.js', 'dist/c-RGSLAURO.js', 'dist/c-RISTQD5H.js', 'dist/c-3JUTNC5X.js', 'dist/c-PGODQ5DK.js', 'dist/c-5BKMZFG5.js', 'dist/c-F3M3MLSI.js', 'dist/c-PWTFFIMY.js', 'dist/c-N5OKDHU7.js', 'dist/c-RYAFSYH3.js', 'dist/c-WM7XTZBD.js', 'dist/c-RSNB2GOM.js', 'dist/c-RSXDHDKQ.js', 'dist/c-OPUHKQA2.js', 'dist/c-PXOIPCOZ.js', 'dist/c-Y2G454HY.js', 'dist/c-FH4IR7AE.js', 'dist/c-THBNZEST.js', 'dist/c-GJYOBGSN.js', 'dist/c-WNJKQ7L6.js', 'dist/c-UIBGXNJY.js', 'dist/c-54RAI225.js', 'dist/c-P7DCN6CJ.js', 'dist/c-W6ACUWSJ.js', 'dist/c-ZUV55OFO.js', 'dist/c-MST7OBS7.js', 'dist/c-6Z43XL4A.js', 'dist/c-WW35ZKDQ.js', 'dist/a-FE5VNIBE.js', 'dist/c-CDXKJNVE.js', 'dist/c-4FUD566F.js', 'dist/c-QJMON3RA.js', 'dist/c-UM26O3EJ.js', 'dist/c-2SG67ZZT.js', 'dist/c-TEKJXHQ5.js', 'dist/c-ZL25PPRB.js', 'dist/c-FQ3DTYVO.js', 'dist/c-7CM4GSZA.js', 'dist/c-22GKPDXI.js', 'dist/c-Q3TOOE3G.js', 'dist/c-3ZMUFISC.js', 'dist/c-3LL24PHR.js', 'dist/c-KBYSIK4U.js', 'dist/c-M5JZD5TR.js', 'dist/c-EOOEID36.js', 'dist/c-GXLEURSU.js', 'dist/c-ZIX3YAA5.js', 'dist/c-GOI2ZLOV.js', 'dist/c-YB24N34C.js', 'dist/c-22EPQS3C.js', 'dist/c-QYJFRW55.js', 'dist/c-CVFI3U6Z.js', 'dist/c-IONSJ36N.js', 'dist/c-2PS7ZHPO.js', 'dist/c-XJAAM4ZK.js', 'dist/c-WCX6FQE5.js', 'dist/c-GWMYCDKF.js', 'dist/c-G55GALCH.js', 'dist/c-IFNWJNGY.js', 'dist/c-DZK3UX3N.js', 'dist/c-J4ARQU6A.js', 'dist/c-RMSRKBOV.js', 'dist/c-75DD5XOB.js', 'dist/c-MD223K7U.js', 'dist/c-4PKVMEZG.js', 'dist/c-XLEXKK7T.js', 'dist/c-FRMWIG3S.js', 'dist/c-NMMJHR5E.js', 'dist/c-DRAQA7WI.js', 'dist/c-JKSCRSKR.js', 'dist/c-EWVP3RVS.js', 'dist/c-4CHJJMPE.js', 'dist/c-IQHMQSAS.js', 'dist/c-Q6I7IEDH.js', 'dist/c-U7MVB2KG.js', 'dist/c-NPXQ7GZM.js', 'dist/c-ZOU7HAHJ.js', 'dist/c-YIIWEPT3.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-PY6CCKRH.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-DZEJZE2C.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-ZRTZZWBJ.js', 'dist/c-FXEGUWMV.js', 'dist/c-E7QFTAA6.js', 'dist/c-HFNPGPCE.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-3YR3BBEZ.js', 'dist/c-BBNM6TQM.js', 'dist/c-RR7VYMMD.js', 'dist/c-UNVOYRD2.js', 'dist/c-IEC476XV.js', 'dist/c-DQR4KNRX.js', 'dist/c-UAGLF3VE.js', 'dist/c-BGNH6H2X.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-LA4SIL64.js', 'dist/c-225COFK5.js', 'dist/c-2PKRQOJR.js', 'dist/c-GUJQPAAI.js', 'dist/c-TIOICNZZ.js', 'dist/c-MONNW7PS.js', 'dist/c-DWX2JIHN.js', 'dist/c-R2N4H6WK.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
