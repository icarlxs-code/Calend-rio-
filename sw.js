/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-h54b4zts'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-GAPV7KMU.js', 'dist/c-IJUE6Y5N.js', 'dist/c-IV6BI46U.js', 'dist/c-GWI2NDVM.js', 'dist/c-S7IMV3PK.js', 'dist/c-4X77BGJP.js', 'dist/c-WZBJGEB6.js', 'dist/c-E54Z5B3W.js', 'dist/c-2IJFBEFZ.js', 'dist/c-422ZDVIX.js', 'dist/c-DVXIBDNT.js', 'dist/c-ARJHJKRD.js', 'dist/c-GE753HMW.js', 'dist/c-FPO42HD4.js', 'dist/c-4IQ4SNQ6.js', 'dist/c-Z2ETTTRA.js', 'dist/c-5GX5ZXUL.js', 'dist/c-SVJFCNAO.js', 'dist/c-7J5E3S7V.js', 'dist/c-LJRWX3IK.js', 'dist/c-CV2APZZW.js', 'dist/c-CW3WVD5U.js', 'dist/c-YCWOPJJ6.js', 'dist/c-C6KVORO7.js', 'dist/c-4MHMD6JL.js', 'dist/c-D5O2SMQB.js', 'dist/c-D3NTPYPX.js', 'dist/c-HO7JZKCR.js', 'dist/c-2XE2PBNL.js', 'dist/c-KA4WT3X5.js', 'dist/c-RLYXJELP.js', 'dist/c-EIBVDQ7I.js', 'dist/c-DAODLBXJ.js', 'dist/c-KRWAXRE5.js', 'dist/c-HPVDENFT.js', 'dist/c-UATBDMB2.js', 'dist/c-RB2PK466.js', 'dist/c-5WNNKMVH.js', 'dist/c-BXN4TRME.js', 'dist/c-GR3VQ3CS.js', 'dist/c-J2IVEF2E.js', 'dist/c-JTW3RGMX.js', 'dist/c-KRJMDI5M.js', 'dist/c-GWHI4QFU.js', 'dist/c-ERKLCOO4.js', 'dist/c-5CYRCEYV.js', 'dist/c-JKMMBLJC.js', 'dist/c-YRG6O57R.js', 'dist/c-SOV54LTJ.js', 'dist/c-FMQBYNTO.js', 'dist/c-IQSMVDGT.js', 'dist/c-I75AAJN7.js', 'dist/c-AHFDB7BA.js', 'dist/c-A4F35DBN.js', 'dist/c-U2WLJ3AO.js', 'dist/c-YL4L2A2D.js', 'dist/c-MUU23ETR.js', 'dist/c-3LZIL7ML.js', 'dist/c-JHMNPA74.js', 'dist/c-UYIJGORN.js', 'dist/c-KTW4CXU5.js', 'dist/c-IMY23WZL.js', 'dist/c-A4GOTWHA.js', 'dist/c-BQ4HAHTA.js', 'dist/c-D7CZAO7J.js', 'dist/c-AGP27YZJ.js', 'dist/c-AJIR6JQU.js', 'dist/c-2CCOIPYY.js', 'dist/c-LJXOSGU2.js', 'dist/c-UIUS2462.js', 'dist/c-SEKFYLWN.js', 'dist/c-2SMCD6SP.js', 'dist/c-46ISCFZ7.js', 'dist/c-RV3LLGQO.js', 'dist/c-7BIYJ66V.js', 'dist/c-GJYOBGSN.js', 'dist/c-N7QCQEM7.js', 'dist/c-FI5QZQGV.js', 'dist/c-EY3SKZDD.js', 'dist/c-RGSLAURO.js', 'dist/c-C2JTENNP.js', 'dist/c-IUZPSDHX.js', 'dist/c-RD435NL6.js', 'dist/c-WNUQUPSW.js', 'dist/c-M4XE3PQS.js', 'dist/c-ITSMJ6U4.js', 'dist/c-7GZ3XWGK.js', 'dist/c-NA2Q7XPR.js', 'dist/a-H54B4ZTS.js', 'dist/c-AUKZCT26.js', 'dist/c-QEJNZ22P.js', 'dist/c-CNLZD5XE.js', 'dist/c-OZP5W3RY.js', 'dist/c-KTSZWKLF.js', 'dist/c-C4SLIJRU.js', 'dist/c-HP7ZIPP6.js', 'dist/c-46PCFZI2.js', 'dist/c-DVYHD3AJ.js', 'dist/c-UE7ZFK55.js', 'dist/c-LZWAE2FP.js', 'dist/c-FQ3DTYVO.js', 'dist/c-MCMRSWQC.js', 'dist/c-Q3T65G7I.js', 'dist/c-WNQUZP3T.js', 'dist/c-LWS5IXIA.js', 'dist/c-GD72AANQ.js', 'dist/c-QLNZYDDX.js', 'dist/c-3O3A7BVR.js', 'dist/c-EWVP3RVS.js', 'dist/c-QOFHXB6A.js', 'dist/c-SWQHXWFO.js', 'dist/c-C6LGA6QE.js', 'dist/c-ZIX3YAA5.js', 'dist/c-DR7D4GWI.js', 'dist/c-6I5GX4E2.js', 'dist/c-74YC4F2O.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-R3FP4QXH.js', 'dist/c-SMXMOC7K.js', 'dist/c-GOUPIH2A.js', 'dist/c-H7FHRX3P.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-Y4TBV2IZ.js', 'dist/c-U7FK7KHM.js', 'dist/c-WAOXXUQD.js', 'dist/c-FJWD3IX2.js', 'dist/c-6ZWK5XR5.js', 'dist/c-VCVCSRG6.js', 'dist/c-PGB5ZRDY.js', 'dist/c-5IK4ATAS.js', 'dist/c-PCHWHCPI.js', 'dist/c-BSJNN3CR.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-XXDD7QZB.js', 'dist/c-I27T6VDK.js', 'dist/c-HWOCJK7I.js', 'dist/c-IEC476XV.js', 'dist/c-XTOPMFMT.js', 'dist/c-EXXKNROU.js', 'dist/c-3TWQQ2XU.js', 'dist/c-EUKN2BUT.js', 'dist/c-BOXHMTM7.js', 'dist/c-RLC6XT73.js', 'dist/c-PX7GAL3W.js', 'dist/c-74F3PJTS.js', 'dist/c-CIEJVWQB.js', 'dist/c-X442VGR4.js', 'dist/c-RICAUSDB.js', 'dist/c-RCQXRD33.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-XCGA2FIP.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
