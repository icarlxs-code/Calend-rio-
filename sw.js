/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-o5e5sxur'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-326BDUIE.js', 'dist/c-CKP52ZH6.js', 'dist/c-W6ETQJFW.js', 'dist/c-NP22F66J.js', 'dist/c-7KYZXZEY.js', 'dist/c-VXFVSTKT.js', 'dist/c-OKQ5FZ4Q.js', 'dist/c-FMQTITZE.js', 'dist/c-HDXDISW6.js', 'dist/c-DKJ46V53.js', 'dist/c-FSGRFI77.js', 'dist/c-PCYFALTM.js', 'dist/c-ZWM72QNE.js', 'dist/c-FPO42HD4.js', 'dist/c-MV5HCIPL.js', 'dist/c-FONNJ5X2.js', 'dist/c-UHRALLNV.js', 'dist/c-NCIMMH4U.js', 'dist/c-PXFSHJAI.js', 'dist/c-3NIHOO5T.js', 'dist/c-EPCHDTT6.js', 'dist/c-P5L5X637.js', 'dist/c-3HFSQ3WO.js', 'dist/c-XADPYFSG.js', 'dist/c-2AVVU27J.js', 'dist/c-O5KBDRU7.js', 'dist/c-23EQWMEE.js', 'dist/c-HYDHKDXV.js', 'dist/c-7KAIDASF.js', 'dist/c-WOYM263M.js', 'dist/c-7HTLMKFF.js', 'dist/c-TM2WXVJC.js', 'dist/c-HBMRJFBH.js', 'dist/c-LKHE35HD.js', 'dist/c-BJMED7KI.js', 'dist/c-VN2YBVYO.js', 'dist/c-P3JKBTYJ.js', 'dist/c-ZXYYNPPA.js', 'dist/c-EPZHN6NQ.js', 'dist/c-VHN7WCJS.js', 'dist/c-FKAOJBTI.js', 'dist/c-Z2OB4ITI.js', 'dist/c-6ZFKE753.js', 'dist/c-WC6TOUN3.js', 'dist/c-WPJ56TB2.js', 'dist/c-E2TT3AM2.js', 'dist/c-RVLNGRAJ.js', 'dist/c-AX4ZYQGX.js', 'dist/c-KEZH2JUC.js', 'dist/c-TSKMAQX6.js', 'dist/c-KHSFH7VI.js', 'dist/c-I75AAJN7.js', 'dist/c-AHFDB7BA.js', 'dist/c-BFOIYLDJ.js', 'dist/c-XKSEXJPD.js', 'dist/c-TSGHGCFI.js', 'dist/c-5KD3YY5E.js', 'dist/c-FGJFJA34.js', 'dist/c-L2TGAGFW.js', 'dist/c-3EMSFZGP.js', 'dist/c-AX6QEE7X.js', 'dist/c-OLR4KMP4.js', 'dist/c-6QERWLAH.js', 'dist/c-NV67XJBZ.js', 'dist/c-IGQUDMVG.js', 'dist/c-2YHP7OWZ.js', 'dist/c-DP3TMU4F.js', 'dist/c-46RPKE3Z.js', 'dist/c-W2LQ5EEU.js', 'dist/c-KCIYZCLZ.js', 'dist/c-3HAKIQTD.js', 'dist/c-NW4Y7T3D.js', 'dist/c-PJT57JS4.js', 'dist/c-QL2QD7DM.js', 'dist/c-3BYI6FJ4.js', 'dist/c-T5L53EWT.js', 'dist/c-4FHCYRA4.js', 'dist/c-YP7P6FMK.js', 'dist/c-UN4QKHEU.js', 'dist/c-RGSLAURO.js', 'dist/c-ZL7URLJC.js', 'dist/c-R7KTDBSX.js', 'dist/c-EE32IGIR.js', 'dist/c-SMG77SIH.js', 'dist/c-5HCPIF2N.js', 'dist/c-ZPNWNDHE.js', 'dist/c-MR5NO7U2.js', 'dist/c-OQFJMA4R.js', 'dist/a-O5E5SXUR.js', 'dist/c-LECZFND7.js', 'dist/c-XLUWREGL.js', 'dist/c-NN76ZKBZ.js', 'dist/c-HURRCJP2.js', 'dist/c-W7HCMC46.js', 'dist/c-C4SLIJRU.js', 'dist/c-BG5YHUPY.js', 'dist/c-SKCU2KPU.js', 'dist/c-PA5EXTXW.js', 'dist/c-XF5FRTHN.js', 'dist/c-HR3OL3WW.js', 'dist/c-FQ3DTYVO.js', 'dist/c-W6NWH5DA.js', 'dist/c-5UOK6S7G.js', 'dist/c-R5KVQWRM.js', 'dist/c-G2QLPWXO.js', 'dist/c-AON553LT.js', 'dist/c-OEXHYMXT.js', 'dist/c-K47ROQSF.js', 'dist/c-EWVP3RVS.js', 'dist/c-LWNHN6VO.js', 'dist/c-4X6TUCYU.js', 'dist/c-TYVHVWJJ.js', 'dist/c-ZIX3YAA5.js', 'dist/c-DOMZLNCB.js', 'dist/c-YOTKMN6K.js', 'dist/c-GADULUG5.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-NWMNA55P.js', 'dist/c-TMVOIMF7.js', 'dist/c-XCAFZB4G.js', 'dist/c-OQPCJQXE.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-YPMDZ5VT.js', 'dist/c-35YNRSVP.js', 'dist/c-2UCMWGOH.js', 'dist/c-FJWD3IX2.js', 'dist/c-25GRVXQL.js', 'dist/c-6RE5EJOB.js', 'dist/c-TJHINCC5.js', 'dist/c-5IK4ATAS.js', 'dist/c-QR5GAYVQ.js', 'dist/c-A3GJBPKV.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-DXYDBCPZ.js', 'dist/c-YJIMJEI2.js', 'dist/c-T4EPPE74.js', 'dist/c-IEC476XV.js', 'dist/c-R4DU6TTI.js', 'dist/c-FZOJC3QG.js', 'dist/c-B3FAI36Z.js', 'dist/c-KPP6MMJX.js', 'dist/c-XGQ5HYRS.js', 'dist/c-FYBQK7G2.js', 'dist/c-PX7GAL3W.js', 'dist/c-5WKQZK2C.js', 'dist/c-CIEJVWQB.js', 'dist/c-X442VGR4.js', 'dist/c-RICAUSDB.js', 'dist/c-RCQXRD33.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-5EIN7T4B.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
      icon: 'icons/icon-192.png',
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
