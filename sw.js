/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-thnmka7z'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'assets/mascot/3d/acena.webp', 'assets/mascot/3d/voa.webp', 'assets/mascot/3d/joia.webp', 'assets/mascot/3d/aponta.webp', 'assets/mascot/3d/pensa.webp', 'assets/mascot/3d/amor.webp', 'assets/mascot/3d/festa.webp', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-PTCJQHMF.js', 'dist/c-SSZI54VV.js', 'dist/c-KXCKXHM5.js', 'dist/c-JA7JTFHL.js', 'dist/c-TTR7X5RR.js', 'dist/c-EDNVVCMY.js', 'dist/c-NATDIX4F.js', 'dist/c-XRRJKMVX.js', 'dist/c-MKROEVAA.js', 'dist/c-SSJGAZQU.js', 'dist/c-SUBAHJSE.js', 'dist/c-AYQSS7XT.js', 'dist/c-PRNJKRCS.js', 'dist/c-YCO6HNOW.js', 'dist/c-QA2U4BB6.js', 'dist/c-BTVK2F6Y.js', 'dist/c-WJSCUH4S.js', 'dist/c-ETNUQD7H.js', 'dist/c-UNOHDRJS.js', 'dist/c-RLDMSTA6.js', 'dist/c-U36E6EN3.js', 'dist/c-K5FCGYT5.js', 'dist/c-PGVM3UZV.js', 'dist/c-3B4D3HV2.js', 'dist/c-QHQVXF5H.js', 'dist/c-PWIR6COX.js', 'dist/c-LIRE2IWP.js', 'dist/c-LML34TUV.js', 'dist/c-J3XRIQVA.js', 'dist/c-WJKXZRRH.js', 'dist/c-PFU4FXQJ.js', 'dist/c-UNO5HP7W.js', 'dist/c-Q5BFTPJV.js', 'dist/c-B5N7QENS.js', 'dist/c-OWCNPHV6.js', 'dist/c-NGUAE4V6.js', 'dist/c-Y2JEKDIB.js', 'dist/c-6Y7RZ2U3.js', 'dist/c-Q4WXP73U.js', 'dist/c-YVYNLUKQ.js', 'dist/c-JIGO2KYM.js', 'dist/c-Y4URUO6K.js', 'dist/c-6HNWUJFC.js', 'dist/c-XO2L2RSE.js', 'dist/c-RYMLOAS5.js', 'dist/c-3AIRLQ7I.js', 'dist/c-I75AAJN7.js', 'dist/c-EC5ELB52.js', 'dist/c-S6L3TS3U.js', 'dist/c-UKDJK6CR.js', 'dist/c-VY3KBZLO.js', 'dist/c-FNOQDAUG.js', 'dist/c-O73ICZ6Y.js', 'dist/c-PM4RMQ6U.js', 'dist/c-VAC5SMEB.js', 'dist/c-UZYDRUDB.js', 'dist/c-TBY5ZLYR.js', 'dist/c-6THVU74Z.js', 'dist/c-4YZWVLJ7.js', 'dist/c-LF6GKQZA.js', 'dist/c-VC2XI46Y.js', 'dist/c-JLH3OVIF.js', 'dist/c-RHFLTTP5.js', 'dist/c-3GH6LA5I.js', 'dist/c-RHM26GIS.js', 'dist/c-HUBDTEDU.js', 'dist/c-J3ZO5U2G.js', 'dist/c-AHCGALMH.js', 'dist/c-UBWELWOZ.js', 'dist/c-VJB5YO7T.js', 'dist/c-T5L53EWT.js', 'dist/c-3BXTMLB7.js', 'dist/c-KZHRMWVJ.js', 'dist/c-WQPS6TU3.js', 'dist/c-RGSLAURO.js', 'dist/c-V63ZOCKN.js', 'dist/c-7PFH5FOU.js', 'dist/c-ES6C6NA3.js', 'dist/c-ZIODLFWC.js', 'dist/c-PR2N7TBZ.js', 'dist/c-W5M72UPX.js', 'dist/c-CVRHH7XA.js', 'dist/c-4HRYDHJY.js', 'dist/a-THNMKA7Z.js', 'dist/c-P6IDAQV6.js', 'dist/c-WYR73DGA.js', 'dist/c-VNTM2M3C.js', 'dist/c-G2BGB372.js', 'dist/c-LZJ735GR.js', 'dist/c-HH2YDK33.js', 'dist/c-TEYSIEFN.js', 'dist/c-N4QVF735.js', 'dist/c-QEZEJWLN.js', 'dist/c-IST5DRXA.js', 'dist/c-BTXQSPXM.js', 'dist/c-VOKE4DST.js', 'dist/c-L73AK72W.js', 'dist/c-O6AFMMNU.js', 'dist/c-Q5BNZ3DM.js', 'dist/c-N2UNXLY4.js', 'dist/c-FQ3DTYVO.js', 'dist/c-3OASPHKA.js', 'dist/c-4ITXZX5L.js', 'dist/c-5FDWDQIT.js', 'dist/c-EJJZXT2K.js', 'dist/c-GZU47HV3.js', 'dist/c-JT7LKEK4.js', 'dist/c-7KZKS3WF.js', 'dist/c-IB5IOV5N.js', 'dist/c-ETE3MG6S.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-7GPLL72A.js', 'dist/c-LYXQEWWG.js', 'dist/c-S5VN6FYN.js', 'dist/c-YF5EGI3Q.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-VZMCRMXK.js', 'dist/c-OCGWYMII.js', 'dist/c-CJ3L3QBC.js', 'dist/c-FJWD3IX2.js', 'dist/c-RKSVTQ7P.js', 'dist/c-RAWEJDZO.js', 'dist/c-5E4W3UNJ.js', 'dist/c-5IK4ATAS.js', 'dist/c-MTXYC6RN.js', 'dist/c-PRIJR5BU.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-MF6URWAJ.js', 'dist/c-IEAZQ4AP.js', 'dist/c-6JTXGRBN.js', 'dist/c-IEC476XV.js', 'dist/c-7NXRQOPW.js', 'dist/c-BCWJLDOG.js', 'dist/c-PDSXXPZG.js', 'dist/c-SMIOZ453.js', 'dist/c-7B3BEMOY.js', 'dist/c-DXFJOPCF.js', 'dist/c-6LZWOCXP.js', 'dist/c-X73MOKE5.js', 'dist/c-CIEJVWQB.js', 'dist/c-AQ2ADUWO.js', 'dist/c-RICAUSDB.js', 'dist/c-JK7FVPWI.js', 'dist/c-HZYZIWRI.js', 'dist/c-S22CTDX7.js', 'dist/c-CXNY7VRY.js', 'dist/c-MPTN5RTT.js', 'dist/c-S3CUES7U.js', 'dist/c-BVR3LZ4C.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2',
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
