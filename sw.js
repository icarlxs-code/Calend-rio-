/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-xrkwgyek'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'assets/mascot/3d/acena.webp', 'assets/mascot/3d/voa.webp', 'assets/mascot/3d/joia.webp', 'assets/mascot/3d/aponta.webp', 'assets/mascot/3d/pensa.webp', 'assets/mascot/3d/amor.webp', 'assets/mascot/3d/festa.webp', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-5Q2UMZS3.js', 'dist/c-GFND6Y6C.js', 'dist/c-C77UZEAZ.js', 'dist/c-JA7JTFHL.js', 'dist/c-SWJAFDZY.js', 'dist/c-GHTLPYOL.js', 'dist/c-IJSZCOTH.js', 'dist/c-54JRDUM3.js', 'dist/c-I5VTUUOZ.js', 'dist/c-TTKU7GV5.js', 'dist/c-63BZ7GRY.js', 'dist/c-O5DBLGFF.js', 'dist/c-DGWAEMTE.js', 'dist/c-P5SCWME6.js', 'dist/c-API4TFBE.js', 'dist/c-ETWHTFTR.js', 'dist/c-ZYYMJM6F.js', 'dist/c-V27ZJTDY.js', 'dist/c-KQHV7EYS.js', 'dist/c-S7WYQEV6.js', 'dist/c-C4DM6RJX.js', 'dist/c-TJSNUHAJ.js', 'dist/c-5SMWUFOG.js', 'dist/c-TJCFZAX4.js', 'dist/c-K4TFO2XI.js', 'dist/c-4V5UXYJH.js', 'dist/c-32VXPTQT.js', 'dist/c-RMK2URIH.js', 'dist/c-UBHAUE3R.js', 'dist/c-LAJKKN33.js', 'dist/c-X2CZ6DUG.js', 'dist/c-5ZUDYJW2.js', 'dist/c-5QD6ONVH.js', 'dist/c-XFYY2WBL.js', 'dist/c-7WXQ2VKB.js', 'dist/c-IPPDL53Z.js', 'dist/c-HOU3CHCA.js', 'dist/c-VP5HFX4W.js', 'dist/c-KRFSATXO.js', 'dist/c-7LTFAPBX.js', 'dist/c-HP2ZY5WA.js', 'dist/c-MF4DOOP4.js', 'dist/c-GPEUG7M3.js', 'dist/c-MEYKTVMR.js', 'dist/c-OZOPCE27.js', 'dist/c-NUU67LJN.js', 'dist/c-I75AAJN7.js', 'dist/c-WFO4C5CY.js', 'dist/c-6Y5GINMX.js', 'dist/c-PDX2RE7E.js', 'dist/c-4NYQAMJI.js', 'dist/c-L7QBAH56.js', 'dist/c-UROSHYOQ.js', 'dist/c-W5ISKWIQ.js', 'dist/c-DAOX2C3D.js', 'dist/c-CX5NOB7M.js', 'dist/c-3BKMDIOL.js', 'dist/c-UO7UYSQX.js', 'dist/c-YQY2AJ3S.js', 'dist/c-Z3XDE2WX.js', 'dist/c-EHASPPXV.js', 'dist/c-W4G7E3RS.js', 'dist/c-LJ6OIBIK.js', 'dist/c-IUKH2JOA.js', 'dist/c-4O3U72SO.js', 'dist/c-VRWP2WK5.js', 'dist/c-YNO5ZXFM.js', 'dist/c-VUV6SCZQ.js', 'dist/c-I5EEGD7O.js', 'dist/c-7MBIP252.js', 'dist/c-T5L53EWT.js', 'dist/c-2E4A7HGZ.js', 'dist/c-Q77JOLGB.js', 'dist/c-52IXJGAP.js', 'dist/c-RGSLAURO.js', 'dist/c-FHMPABJJ.js', 'dist/c-BKZ6VKVJ.js', 'dist/c-XCQ4AYGU.js', 'dist/c-ZVH4JUF2.js', 'dist/c-WMJTQD7V.js', 'dist/c-DGCUTKGI.js', 'dist/c-EPED7WYB.js', 'dist/c-QYO6TGKE.js', 'dist/a-XRKWGYEK.js', 'dist/c-T3ALGBLL.js', 'dist/c-Q477XB5T.js', 'dist/c-T2UPFDYR.js', 'dist/c-JFNR752V.js', 'dist/c-HXT7QBIP.js', 'dist/c-JPHDNJ4Y.js', 'dist/c-2EHXN657.js', 'dist/c-ONTWHECX.js', 'dist/c-FQ3DTYVO.js', 'dist/c-COEZ7BAR.js', 'dist/c-IBQ35Q6P.js', 'dist/c-3NAI45RQ.js', 'dist/c-L5UHZUA4.js', 'dist/c-AJ7OROOG.js', 'dist/c-5DW2YLES.js', 'dist/c-3OASPHKA.js', 'dist/c-HIQEGCBE.js', 'dist/c-FWKCRBA4.js', 'dist/c-SMBRMDZG.js', 'dist/c-PVBL2BYU.js', 'dist/c-ISGOJ3EY.js', 'dist/c-YGP6WR2S.js', 'dist/c-DHMAN7DY.js', 'dist/c-CCGFCGRW.js', 'dist/c-CGFMT4DP.js', 'dist/c-SN7LU4IX.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-PODSPU43.js', 'dist/c-TCHZLPLJ.js', 'dist/c-3V4BDCG7.js', 'dist/c-WR3JMH5H.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-BZKDQPLO.js', 'dist/c-WOJ3XXHF.js', 'dist/c-MUNSCMLF.js', 'dist/c-FJWD3IX2.js', 'dist/c-XEPQP3XY.js', 'dist/c-UZCK7MI2.js', 'dist/c-KV5IOMXJ.js', 'dist/c-5IK4ATAS.js', 'dist/c-OHEIX7YR.js', 'dist/c-TXLHJI3Q.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-QPEFW2DU.js', 'dist/c-XWSNILEP.js', 'dist/c-TJ7QRUD3.js', 'dist/c-IEC476XV.js', 'dist/c-23CUHZEW.js', 'dist/c-WM4NQ56L.js', 'dist/c-BC5UYDES.js', 'dist/c-KUXUZFU5.js', 'dist/c-O7TPMPNQ.js', 'dist/c-QBRF5G3E.js', 'dist/c-PX7GAL3W.js', 'dist/c-4GCFYA2M.js', 'dist/c-CIEJVWQB.js', 'dist/c-AQ2ADUWO.js', 'dist/c-RICAUSDB.js', 'dist/c-YMGZVUQR.js', 'dist/c-HZYZIWRI.js', 'dist/c-S22CTDX7.js', 'dist/c-CXNY7VRY.js', 'dist/c-MPTN5RTT.js', 'dist/c-S3CUES7U.js', 'dist/c-JSTBV45E.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2',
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
