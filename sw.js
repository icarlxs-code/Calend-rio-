/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-y42s23fs'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-E3DDEJHB.js', 'dist/c-ZR7KZORS.js', 'dist/c-NMKWMZ7C.js', 'dist/c-3CU3H2VE.js', 'dist/c-XBADKSJR.js', 'dist/c-7SL4BPLJ.js', 'dist/c-GLWWAIP6.js', 'dist/c-OBDH2JJ2.js', 'dist/c-XYJ7UJFH.js', 'dist/c-3FRVZKRY.js', 'dist/c-HVT5ZEM4.js', 'dist/c-66IDTIXW.js', 'dist/c-XLAJCF5X.js', 'dist/c-2ZCAO2RE.js', 'dist/c-KKQ2XG6R.js', 'dist/c-IBHBSCLN.js', 'dist/c-3TNNUJWN.js', 'dist/c-N2X3DYGB.js', 'dist/c-F4W425WD.js', 'dist/c-DP6EAOG6.js', 'dist/c-HAQSFEUY.js', 'dist/c-WD7WROKN.js', 'dist/c-R355NW5V.js', 'dist/c-5ZLJNJ3J.js', 'dist/c-DAINPBSC.js', 'dist/c-4YGZNIP5.js', 'dist/c-73OGA2AT.js', 'dist/c-N7WMCMEE.js', 'dist/c-FHVAP2X4.js', 'dist/c-KIZCI2OF.js', 'dist/c-ECQPYYP7.js', 'dist/c-D6TEISW7.js', 'dist/c-25FJJ2FG.js', 'dist/c-ZTF2VFCG.js', 'dist/c-M3O2ICRX.js', 'dist/c-TV7MJSQ6.js', 'dist/c-23XDDKJF.js', 'dist/c-NG65275Y.js', 'dist/c-NTUATONT.js', 'dist/c-EQDLC4CO.js', 'dist/c-HNX2UJ2J.js', 'dist/c-GCMERXI6.js', 'dist/c-4KPS6HEH.js', 'dist/c-J2SJR7KH.js', 'dist/c-AKSMNFE4.js', 'dist/c-TY2MOSJM.js', 'dist/c-ZSIPKERM.js', 'dist/c-ZCLB3B7J.js', 'dist/c-5BMMU5QW.js', 'dist/c-LNYKHDWW.js', 'dist/c-ALJAR7CB.js', 'dist/c-4GMCAWLP.js', 'dist/c-3ZVNFCPP.js', 'dist/c-RFFAURXZ.js', 'dist/c-I75AAJN7.js', 'dist/c-QPG7YUFT.js', 'dist/c-AB3H6LWW.js', 'dist/c-6D4UQCKC.js', 'dist/c-AGOMGXSZ.js', 'dist/c-SFDYEF4N.js', 'dist/c-LM74LPL5.js', 'dist/c-4HXX2VNX.js', 'dist/c-BW47755N.js', 'dist/c-3YO6EJMI.js', 'dist/c-URPXMR7Y.js', 'dist/c-EXO4Y2XC.js', 'dist/c-IP6DX6M6.js', 'dist/c-YMBAGYM6.js', 'dist/c-BDEA4K46.js', 'dist/c-XCGANTFF.js', 'dist/c-LKKSGMUA.js', 'dist/c-7FPW7R3Z.js', 'dist/c-4OJSSCMP.js', 'dist/c-GKUX5KZW.js', 'dist/c-A7FZ22PZ.js', 'dist/c-WC5HGM3U.js', 'dist/c-H2DVG2EN.js', 'dist/c-TF2RXYKE.js', 'dist/c-CWTVLDMN.js', 'dist/c-ZC3TIPCM.js', 'dist/c-RGSLAURO.js', 'dist/c-RUE7WWA6.js', 'dist/c-RRC6N4NF.js', 'dist/c-4H6KW5AU.js', 'dist/c-EBHNBPSL.js', 'dist/c-KRTVE2A5.js', 'dist/c-5OKXBYGW.js', 'dist/c-PBBAFGHA.js', 'dist/c-ZZFDNYUY.js', 'dist/c-W3CAYRDD.js', 'dist/c-CDQXFL5A.js', 'dist/c-UTPBWMLA.js', 'dist/c-HTR53DKX.js', 'dist/c-EICQSRZ5.js', 'dist/c-ZNXIAL6U.js', 'dist/c-6DZWQ3GX.js', 'dist/c-2XYVBOET.js', 'dist/c-GJYOBGSN.js', 'dist/c-SPEAXTWV.js', 'dist/c-QDYO2MJY.js', 'dist/c-W6K3HSEV.js', 'dist/c-ITYTXPJW.js', 'dist/c-IV3TYJFU.js', 'dist/c-FBZJFST3.js', 'dist/c-F4HO7YGN.js', 'dist/c-C6ABP47C.js', 'dist/c-R5VHPY2O.js', 'dist/c-L5HRKE6G.js', 'dist/a-Y42S23FS.js', 'dist/c-QC4WG5XS.js', 'dist/c-ZDVPFQAG.js', 'dist/c-L2DFM5OT.js', 'dist/c-QJMON3RA.js', 'dist/c-XHGK2FVF.js', 'dist/c-EIVFO6WZ.js', 'dist/c-PUQC73OP.js', 'dist/c-NO7CI3PP.js', 'dist/c-WGM3IPYD.js', 'dist/c-OJS664TE.js', 'dist/c-BKHHLWLU.js', 'dist/c-FQQH7PGA.js', 'dist/c-KCNKDV6U.js', 'dist/c-GXLEURSU.js', 'dist/c-HBOJZBOH.js', 'dist/c-YPQWYCRO.js', 'dist/c-FQ3DTYVO.js', 'dist/c-JDSTRKJU.js', 'dist/c-ZIX3YAA5.js', 'dist/c-5JZAWQ3Z.js', 'dist/c-TV2C7BNH.js', 'dist/c-PY775ZAZ.js', 'dist/c-G55GALCH.js', 'dist/c-WCXXK74E.js', 'dist/c-YPQOY77L.js', 'dist/c-BINKCQZE.js', 'dist/c-IFNWJNGY.js', 'dist/c-J7OCNLR5.js', 'dist/c-DKHZO3EW.js', 'dist/c-MD223K7U.js', 'dist/c-I6JXCWW7.js', 'dist/c-XLEXKK7T.js', 'dist/c-HKFALVYQ.js', 'dist/c-2WR7C4KE.js', 'dist/c-QQ6XKXH4.js', 'dist/c-CHWERCLX.js', 'dist/c-EWVP3RVS.js', 'dist/c-KZHUUVIE.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-3H5SOMTI.js', 'dist/c-Q6I7IEDH.js', 'dist/c-XYG6WTXB.js', 'dist/c-FUIKRSW4.js', 'dist/c-LQHSYBJH.js', 'dist/c-FDYRWPOA.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-VENOKWGD.js', 'dist/c-JXA4WMB2.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-L3S5OJHM.js', 'dist/c-K3V6K5L5.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-27KKBUZA.js', 'dist/c-UZK2WURA.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-CBZAFULZ.js', 'dist/c-YNLJSPQZ.js', 'dist/c-EOEQG2RD.js', 'dist/c-IEC476XV.js', 'dist/c-KWMQTJDC.js', 'dist/c-JP6REHLA.js', 'dist/c-C3JVE53R.js', 'dist/c-VQOGBTBV.js', 'dist/c-XADQNHRI.js', 'dist/c-IPV7JVP6.js', 'dist/c-3YR3BBEZ.js', 'dist/c-CM3MKWPA.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-IKV2CVAU.js', 'dist/c-TIOICNZZ.js', 'dist/c-O3FH637C.js', 'dist/c-TU6EZC4T.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
  if (/\/(media\/emblemas|assets\/mascot|assets\/fundos|assets\/stories|media\/marca)\//.test(url.pathname)) {
    e.respondWith(caches.open(MEDIA).then((c) => c.match(e.request, { ignoreSearch: true }).then((hit) => {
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
