/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-2nd7szbd'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-BUSLFYNP.js', 'dist/c-525SOQWM.js', 'dist/c-NRE3EXKH.js', 'dist/c-FPO42HD4.js', 'dist/c-UVKBPTDE.js', 'dist/c-E67BKTII.js', 'dist/c-D26QG2LU.js', 'dist/c-FW25TDNY.js', 'dist/c-P4HTEDOG.js', 'dist/c-H5Z64A63.js', 'dist/c-MUDANDJW.js', 'dist/c-XXFUSJTP.js', 'dist/c-VRSFZNE4.js', 'dist/c-TUOSFFN7.js', 'dist/c-JMVEWKS7.js', 'dist/c-KJX4BB36.js', 'dist/c-2S7STOO5.js', 'dist/c-4BYZKSAX.js', 'dist/c-V7VFVTTL.js', 'dist/c-OUNJGKZC.js', 'dist/c-6GWFW2UX.js', 'dist/c-J6FBB3H7.js', 'dist/c-65NB7FHH.js', 'dist/c-DYSVNQFF.js', 'dist/c-SJH2SMEI.js', 'dist/c-OAFRIMRW.js', 'dist/c-XSNJERQ7.js', 'dist/c-YEI26W3H.js', 'dist/c-VCY2RSDN.js', 'dist/c-XDIGNVNX.js', 'dist/c-RKOW6S2B.js', 'dist/c-D746PFWT.js', 'dist/c-7ODXSVCW.js', 'dist/c-3XHXJT2I.js', 'dist/c-LJLBBNTV.js', 'dist/c-V3Q7UBWO.js', 'dist/c-3UHHOIE5.js', 'dist/c-RE2MS3XB.js', 'dist/c-UQDP4DPA.js', 'dist/c-464JRSKF.js', 'dist/c-VJO2DAOT.js', 'dist/c-Y7PI7LU6.js', 'dist/c-BWCDDVXA.js', 'dist/c-RYDE5O3N.js', 'dist/c-CF2ZESG7.js', 'dist/c-TVQHBCCA.js', 'dist/c-FUHWWS3V.js', 'dist/c-7MBQKG3C.js', 'dist/c-KIIHY6U7.js', 'dist/c-5CQQQDEX.js', 'dist/c-XYVC3D6J.js', 'dist/c-23K6E6VC.js', 'dist/c-RG2RY62Z.js', 'dist/c-DZZPMQY3.js', 'dist/c-I75AAJN7.js', 'dist/c-AHFDB7BA.js', 'dist/c-XKS6KRW3.js', 'dist/c-DD5NQB7D.js', 'dist/c-LT5VRECR.js', 'dist/c-VV2JIIHV.js', 'dist/c-T2B2KYQO.js', 'dist/c-7IOKA3TI.js', 'dist/c-HJMQZ2NA.js', 'dist/c-7TRQRBRL.js', 'dist/c-C54ASYT7.js', 'dist/c-BN46USAG.js', 'dist/c-EXNSUOHI.js', 'dist/c-IM5BFF72.js', 'dist/c-OWN3LNBJ.js', 'dist/c-5R2VO7NA.js', 'dist/c-UA4XACHA.js', 'dist/c-YD4PBW2R.js', 'dist/c-TSEVWLVH.js', 'dist/c-MVOPBUSV.js', 'dist/c-SQ5IYHQV.js', 'dist/c-7G54EYUE.js', 'dist/c-X3OMA5WA.js', 'dist/c-OTNWL3UT.js', 'dist/c-GJYOBGSN.js', 'dist/c-NAUMHZTH.js', 'dist/c-7WREBG4A.js', 'dist/c-JBZ3N3AU.js', 'dist/c-RGSLAURO.js', 'dist/c-FLCBITMW.js', 'dist/c-5TMMZQIP.js', 'dist/c-XK6XCQ23.js', 'dist/c-IOF7XGD6.js', 'dist/c-5NDP6E27.js', 'dist/c-VBEZT26V.js', 'dist/c-S62I2WNM.js', 'dist/c-LO5ZPSPG.js', 'dist/a-2ND7SZBD.js', 'dist/c-74WCQRDP.js', 'dist/c-LXWVHN26.js', 'dist/c-XOAUEARB.js', 'dist/c-OUT77LXH.js', 'dist/c-5R23QHYQ.js', 'dist/c-PICU674V.js', 'dist/c-YTW373U7.js', 'dist/c-2GDBTT23.js', 'dist/c-M5BUWZXZ.js', 'dist/c-G4FZPUKI.js', 'dist/c-FQ3DTYVO.js', 'dist/c-2K2DTRKH.js', 'dist/c-EFNVBMXI.js', 'dist/c-YWASSDD3.js', 'dist/c-FK2IDODU.js', 'dist/c-2LYEFN7B.js', 'dist/c-MH24XKSV.js', 'dist/c-7FKSPDLJ.js', 'dist/c-SPQH7ZBL.js', 'dist/c-YPDZVK4R.js', 'dist/c-E55MZSBP.js', 'dist/c-7WCF5NVQ.js', 'dist/c-EWVP3RVS.js', 'dist/c-2GGZ5TM3.js', 'dist/c-YSXSZUPC.js', 'dist/c-CVYEFBHS.js', 'dist/c-7HIQYH3Q.js', 'dist/c-G55GALCH.js', 'dist/c-ZIX3YAA5.js', 'dist/c-72F4BWND.js', 'dist/c-AKDSSFCA.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-LPYMLXYX.js', 'dist/c-PU56IJQY.js', 'dist/c-NO4DGHMY.js', 'dist/c-E6KTGALZ.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-3G3VXDPO.js', 'dist/c-IS4KYO27.js', 'dist/c-WAOXXUQD.js', 'dist/c-FJWD3IX2.js', 'dist/c-3KSVPOQF.js', 'dist/c-JLJBHQHD.js', 'dist/c-JOTSSJHW.js', 'dist/c-7WAGUPNU.js', 'dist/c-X4JYASI2.js', 'dist/c-6EWHIZAR.js', 'dist/c-6L2DTKLF.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-YGLXONY2.js', 'dist/c-LYRLS6TE.js', 'dist/c-MR26WQGR.js', 'dist/c-IEC476XV.js', 'dist/c-KOQ6DJJN.js', 'dist/c-J4OH5CAO.js', 'dist/c-YGM36E5N.js', 'dist/c-V6PWBS65.js', 'dist/c-KP536COV.js', 'dist/c-FQB7GW67.js', 'dist/c-PX7GAL3W.js', 'dist/c-T7OLD2XG.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-YI5OE4TB.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
