/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-v22hfeou'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.css', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-JSGIVRMZ.js', 'dist/c-5P77RHHD.js', 'dist/c-ZVRBYM73.js', 'dist/c-LDL2A7B7.js', 'dist/c-HFUZVXVQ.js', 'dist/c-XTSVZUSG.js', 'dist/c-M3QB3QN3.js', 'dist/c-QML7WEXJ.js', 'dist/c-GBXEUTHB.js', 'dist/c-3QPZCA3H.js', 'dist/c-Y3USDBFG.js', 'dist/c-LVUIKVPB.js', 'dist/c-B6Y4XVDQ.js', 'dist/c-NIVQKZ6U.js', 'dist/c-HNZEQGSE.js', 'dist/c-GNALRW2E.js', 'dist/c-CNF5AO4C.js', 'dist/c-FRGDQPK4.js', 'dist/c-A6ZSL3RO.js', 'dist/c-QCBC7YW5.js', 'dist/c-WO7X2UUD.js', 'dist/c-BPOYETB2.js', 'dist/c-5UXV4VVF.js', 'dist/c-VF7R3HGA.js', 'dist/c-AE43GQZS.js', 'dist/c-4HYQ64VY.js', 'dist/c-66XZN5VB.js', 'dist/c-6IKHVR2I.js', 'dist/c-I75AAJN7.js', 'dist/c-BYD5544Z.js', 'dist/c-DCCOWG4R.js', 'dist/c-4SOQD72I.js', 'dist/c-IGVNONMC.js', 'dist/c-5PMYSVIL.js', 'dist/c-SZF7GFDX.js', 'dist/c-YB4UA4SV.js', 'dist/c-N6LNGO3P.js', 'dist/c-UMWMCNIQ.js', 'dist/c-BYVQNCR2.js', 'dist/c-6VIC27XE.js', 'dist/c-DEDC4KMZ.js', 'dist/a-V22HFEOU.js', 'dist/c-AS3BBO4B.js', 'dist/c-6H57SENI.js', 'dist/c-FYTDI6QU.js', 'dist/c-R3F2QASR.js', 'dist/c-66DQKHK5.js', 'dist/c-DR4TMVAN.js', 'dist/c-TLD72R7U.js', 'dist/c-3KNQWQIH.js', 'dist/c-KCAOLV5U.js', 'dist/c-OQWWYCI2.js', 'dist/c-MUVX27UP.js', 'dist/c-VS7QJSQH.js', 'dist/c-UKQP5HJJ.js', 'dist/c-ASXLUUUG.js', 'dist/c-XMSXT6HR.js', 'dist/c-KEHU3WRX.js', 'dist/c-AJREMKZP.js', 'dist/c-6PVVLET6.js', 'dist/c-SBTOIQF7.js', 'dist/c-F44V4A5Q.js', 'dist/c-YGJFEJIQ.js', 'dist/c-EOJ3XBMT.js', 'dist/c-OOQWQLDS.js', 'dist/c-VNAUTJUU.js', 'dist/c-NIBF4V7Q.js', 'dist/c-KC2IU2G6.js', 'dist/c-HFXRKRLG.js', 'dist/c-OXZDLWNZ.js', 'dist/c-FBUY2L2H.js', 'dist/c-5YOXE52N.js', 'dist/c-L5OKPZAN.js', 'dist/c-W52PKQVY.js', 'dist/c-W2VYGNPP.js', 'dist/c-DWBEWQEH.js', 'dist/c-YTIXH5ST.js', 'dist/c-GS6T3JNA.js', 'dist/c-CO4XWRYD.js', 'dist/c-2CWQ4MOM.js', 'dist/c-XQMLTXRG.js', 'dist/c-FQJ5CCBF.js', 'dist/c-6CTJ6CCV.js', 'dist/c-3VF3KZPI.js', 'dist/c-MPTN5RTT.js', 'dist/c-5PVYAXQB.js', 'dist/c-JRZKGWYQ.js', 'dist/c-S22CTDX7.js', 'dist/c-HOGYJA7E.js',
];

self.addEventListener('install', (e) => {
  // guarda o app no celular (cada arquivo já "limpo": nunca uma resposta redirecionada)
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((u) => fetch(u, { cache: 'no-cache' }).then(async (res) => {
    if (!res.ok) return;
    await c.put(u, res.redirected ? await unredirect(res) : res);
  }).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== MEDIA && k !== 'lembra-stories-v1' && k !== 'lembra-notif').map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // vídeo: o iPhone pede em pedaços (Range); deixa o navegador cuidar direto
  if (url.pathname.endsWith('.mp4')) return;
  // emblemas, brasões, peças do mascote e fundos: ficam guardados no celular (abrem na hora, mesmo sem internet)
  // e são conferidos em segundo plano; o cache deles não é apagado a cada versão
  if (/\/(media\/emblemas|assets\/mascot|assets\/fundos|media\/marca)\//.test(url.pathname)) {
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
  // demais arquivos: rede primeiro (para receber atualizações); cache se estiver offline
  // "no-cache": sempre confere com o servidor se há versão nova (evita ficar preso numa versão antiga)
  const nav = e.request.mode === 'navigate';
  // ABRIR A PÁGINA: com internet, o próprio Safari cuida (o service worker não se mete).
  // Assim nunca aparece "Response served by service worker has redirections".
  // Sem internet: entrega a cópia guardada no celular (limpa de redirecionamento).
  if (nav) {
    if (self.navigator.onLine !== false) return;
    e.respondWith(caches.match('index.html').then((x) => x || caches.match('./')).then((r) => (r ? unredirect(r) : Response.error())));
    return;
  }
  // demais arquivos: rede primeiro (para receber atualizações); cache se estiver offline
  // "no-cache": sempre confere com o servidor se há versão nova (evita ficar preso numa versão antiga)
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        if (res.redirected && new URL(res.url).origin !== location.origin) return res; // arquivo vindo do endereço novo: usa, mas não guarda
        if (res.ok && res.status === 200 && !res.redirected) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => (r ? unredirect(r) : Response.error()))),
  );
});
/* resposta guardada que veio de um redirecionamento: vira uma resposta "nova", que o Safari aceita */
async function unredirect(r) {
  if (!r.redirected) return r;
  return new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: r.headers });
}

/* ---------- notificações ---------- */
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
      data: { url: d.url || './', title: d.title || '', body: d.body || '', kind: d.kind || '', tag: d.tag || '' },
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
  const notif = { title: String(dd.title || e.notification.title || '').slice(0, 200), body: String(dd.body || e.notification.body || '').slice(0, 1000), kind: String(dd.kind || '').slice(0, 20), tag: String(dd.tag || '').slice(0, 40), at: Date.now() };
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
