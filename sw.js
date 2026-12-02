/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-mfjcthc7'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'assets/mascot/3d/acena.webp', 'assets/mascot/3d/voa.webp', 'assets/mascot/3d/joia.webp', 'assets/mascot/3d/aponta.webp', 'assets/mascot/3d/pensa.webp', 'assets/mascot/3d/amor.webp', 'assets/mascot/3d/festa.webp', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-HQNZUDUL.js', 'dist/c-UYAMLGRS.js', 'dist/c-VIYUGUQ7.js', 'dist/c-JA7JTFHL.js', 'dist/c-B4IZKHHQ.js', 'dist/c-5AOFKMHI.js', 'dist/c-AXLIFNJP.js', 'dist/c-VX74WGGU.js', 'dist/c-ULAMHOIE.js', 'dist/c-5SBR7GKU.js', 'dist/c-NZ6FECX4.js', 'dist/c-O3G4MEJO.js', 'dist/c-BYN6PQZ3.js', 'dist/c-4QU62YTW.js', 'dist/c-AS5Z2UHQ.js', 'dist/c-46AHN7YM.js', 'dist/c-3QRFMJP7.js', 'dist/c-33ZHECFO.js', 'dist/c-3WJJDZLU.js', 'dist/c-RRBOXLT6.js', 'dist/c-Z25R4NR7.js', 'dist/c-MK3VNRDC.js', 'dist/c-D6STCLDY.js', 'dist/c-VXFXR3O3.js', 'dist/c-LAJ2UYXQ.js', 'dist/c-LLQKQHGW.js', 'dist/c-XGI2T4M2.js', 'dist/c-4WYLTNUD.js', 'dist/c-CKTACKSX.js', 'dist/c-NFWOAYVF.js', 'dist/c-M4KL3GEE.js', 'dist/c-LNEHU7Y6.js', 'dist/c-RWPUMMUW.js', 'dist/c-5464MQGB.js', 'dist/c-L5PD5X6B.js', 'dist/c-RXTGNJRL.js', 'dist/c-TUA7A46Q.js', 'dist/c-EULV2CAA.js', 'dist/c-P7KTJZ3G.js', 'dist/c-YEG6OEZV.js', 'dist/c-PLS3GQR6.js', 'dist/c-GB2UFOF5.js', 'dist/c-QAMMQAOG.js', 'dist/c-2BX4LNND.js', 'dist/c-3S664RSV.js', 'dist/c-33NYAIEK.js', 'dist/c-I75AAJN7.js', 'dist/c-WFO4C5CY.js', 'dist/c-WQB5N3VW.js', 'dist/c-5COWSPZF.js', 'dist/c-V5CFABYD.js', 'dist/c-YTSIH2G3.js', 'dist/c-SC3SYHKN.js', 'dist/c-KNSPTVU5.js', 'dist/c-53A5MACZ.js', 'dist/c-XTMUPN6V.js', 'dist/c-IE4AC4JY.js', 'dist/c-ZIMLYIJA.js', 'dist/c-IHJQ6DNW.js', 'dist/c-HXAP4F3Y.js', 'dist/c-CXOJZ2VP.js', 'dist/c-BFZ4IW4B.js', 'dist/c-LLCLTYTU.js', 'dist/c-SYNLVINR.js', 'dist/c-ST3UARDK.js', 'dist/c-BBTXMY4H.js', 'dist/c-QK26Z4EW.js', 'dist/c-OAZQ3XJK.js', 'dist/c-AXNWAWTJ.js', 'dist/c-SOGXYKBI.js', 'dist/c-T5L53EWT.js', 'dist/c-PZCOGWQ2.js', 'dist/c-R2JVX5XJ.js', 'dist/c-HLQ6FWHX.js', 'dist/c-RGSLAURO.js', 'dist/c-U3NHU22E.js', 'dist/c-XKQOY5VR.js', 'dist/c-GSLWQKQK.js', 'dist/c-7ESBSAW6.js', 'dist/c-RSB6IBPV.js', 'dist/c-YXF2IFM5.js', 'dist/c-ETW2TGYC.js', 'dist/c-4MO5H3FQ.js', 'dist/a-MFJCTHC7.js', 'dist/c-AORACWML.js', 'dist/c-GOMB3OEX.js', 'dist/c-K244UDDL.js', 'dist/c-5HIUU557.js', 'dist/c-DUKB22ST.js', 'dist/c-O5YMYK7B.js', 'dist/c-XRMJMZDE.js', 'dist/c-URBDVZE4.js', 'dist/c-FQ3DTYVO.js', 'dist/c-L2FGFDFP.js', 'dist/c-NPU5K5YI.js', 'dist/c-OYT3AXEA.js', 'dist/c-2ZN67AQU.js', 'dist/c-PBYNQD3C.js', 'dist/c-V3URJP7A.js', 'dist/c-3OASPHKA.js', 'dist/c-ZB2LZK2F.js', 'dist/c-7NNKGDZT.js', 'dist/c-SMBRMDZG.js', 'dist/c-4ZGRKNGK.js', 'dist/c-JAF7ZXUC.js', 'dist/c-7DPLC4SW.js', 'dist/c-NYRX5MRW.js', 'dist/c-MAF3FWWS.js', 'dist/c-P4RPSJ5Q.js', 'dist/c-OW27VBJQ.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-BMBKKZ54.js', 'dist/c-U3VDVEOX.js', 'dist/c-OPNI7YQU.js', 'dist/c-HXJF52E6.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-GZX2MMYS.js', 'dist/c-OS255LSL.js', 'dist/c-MUNSCMLF.js', 'dist/c-FJWD3IX2.js', 'dist/c-IDIPAZHQ.js', 'dist/c-SGX4Q3AR.js', 'dist/c-VPWULZS4.js', 'dist/c-5IK4ATAS.js', 'dist/c-TCVALS3M.js', 'dist/c-S7FNM23T.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-UE7YI3Z2.js', 'dist/c-YZJSV5VY.js', 'dist/c-BFTVNUZM.js', 'dist/c-IEC476XV.js', 'dist/c-P6B6TYU3.js', 'dist/c-VJGIGGMG.js', 'dist/c-HW64PKQO.js', 'dist/c-FHH47KM7.js', 'dist/c-SCKWIUPY.js', 'dist/c-U7XAJUPG.js', 'dist/c-PX7GAL3W.js', 'dist/c-TMW5D5ZV.js', 'dist/c-CIEJVWQB.js', 'dist/c-AQ2ADUWO.js', 'dist/c-RICAUSDB.js', 'dist/c-YMGZVUQR.js', 'dist/c-HZYZIWRI.js', 'dist/c-S22CTDX7.js', 'dist/c-CXNY7VRY.js', 'dist/c-MPTN5RTT.js', 'dist/c-S3CUES7U.js', 'dist/c-LNED7OY2.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2',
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
