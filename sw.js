/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-ropw3phv'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...['arte-aprovada.png','olhos.png','expressoes.png','placa.webp','repouso.webp','mao-solta.webp','repouso-com-rosto.webp','rig.json',...Array.from({length:6},(_,n)=>'mao-v1-'+n+'.mesh')].map((p) => 'assets/mascot/original/' + p), 'assets/mascot/rig/layout.json',
  ...['corpo','olho-l','olho-r','pupila-l','pupila-r','sob-l','sob-r','pe-l','pe-r',
    ...['fechada','aberta','riso','a','e','o','oo','beijo','tristinha','choro','grito','lingua','dentes','cerrado','canto'].map((m) => 'boca-' + m),
    ...['baixo','cima','aberto'].flatMap((p) => ['l','r'].map((l) => 'braco-' + p + '-' + l)),
  ].map((p) => `assets/mascot/rig/${p}.webp`),
  ...['corpo', 'olho', 'pupila', 'sob-l', 'sob-r'].map((p) => `assets/mascot/refinado/${p}.webp`),
  ...['base', 'olho-l', 'olho-r', 'pupila-l', 'pupila-r', 'sob-l', 'sob-r', 'boca'].map((p) => `assets/mascot/icone/${p}.png`),
  'assets/mascot/icone/layout.json',
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-VVJNQHFH.js', 'dist/c-HTAVGG6F.js', 'dist/c-HSIFQURC.js', 'dist/c-LPB4QTE5.js', 'dist/c-OIB6XMLA.js', 'dist/c-7XSUOAZS.js', 'dist/c-ZAFU3C4A.js', 'dist/c-7K24BTYK.js', 'dist/c-6N6FAB2R.js', 'dist/c-Z6MKAYRI.js', 'dist/c-GAXEKDBS.js', 'dist/c-R5WZYYUB.js', 'dist/c-4RIT37W6.js', 'dist/c-JZ5QCAZD.js', 'dist/c-YR2PIMJK.js', 'dist/c-PKUUBJHH.js', 'dist/c-BNCCOWIT.js', 'dist/c-YMPQJAQT.js', 'dist/c-LSLOV45J.js', 'dist/c-Z4ANJ3NN.js', 'dist/c-AVB2VN3V.js', 'dist/c-URA526ML.js', 'dist/c-2QXC533G.js', 'dist/c-HWA3OQ6G.js', 'dist/c-N7XCTRT2.js', 'dist/c-KFP4LV3E.js', 'dist/c-BUJMAPU7.js', 'dist/c-UEDUQBM5.js', 'dist/c-XE4UFE5Y.js', 'dist/c-6DSF62PQ.js', 'dist/c-JAUHDODM.js', 'dist/c-AQMH7OPC.js', 'dist/c-O42NHMQF.js', 'dist/c-4KMG3JMZ.js', 'dist/c-4MHMVDEJ.js', 'dist/c-2QTUYY4I.js', 'dist/c-M6XZYSRW.js', 'dist/c-XPLQIVF4.js', 'dist/c-E4YET6ER.js', 'dist/c-LO2YRGDG.js', 'dist/c-2H6U6AL6.js', 'dist/c-YK77ZEC4.js', 'dist/c-IZRSCSJQ.js', 'dist/c-E7WOSLAM.js', 'dist/c-A6OQSZA3.js', 'dist/c-HBOYMTIP.js', 'dist/c-F2YX6THK.js', 'dist/c-RMUETZUZ.js', 'dist/c-Z56ZGVJH.js', 'dist/c-4LDCH7AE.js', 'dist/c-VWK7TO4W.js', 'dist/c-Y2YM7MT6.js', 'dist/c-7C6JX2AT.js', 'dist/c-EXACJNTU.js', 'dist/c-I75AAJN7.js', 'dist/c-KNOINORG.js', 'dist/c-ZERIGJ2X.js', 'dist/c-LC567PL2.js', 'dist/c-OJ44V34Y.js', 'dist/c-LCXAUMAG.js', 'dist/c-LM74LPL5.js', 'dist/c-PY7JOGUT.js', 'dist/c-JC22HWVP.js', 'dist/c-AKXEJDLS.js', 'dist/c-URPXMR7Y.js', 'dist/c-ATJHV6AR.js', 'dist/c-73PM3XZ3.js', 'dist/c-MFHNU5O7.js', 'dist/c-7UWVZZNI.js', 'dist/c-SGW3T4NC.js', 'dist/c-LKKSGMUA.js', 'dist/c-27MN7HIC.js', 'dist/c-FRJ735TS.js', 'dist/c-53CK6BBY.js', 'dist/c-TTUT2RWJ.js', 'dist/c-QSFQA6H6.js', 'dist/c-BPNCOQXH.js', 'dist/c-GQDEHXRR.js', 'dist/c-3WSCM4PM.js', 'dist/c-LAQDK6WR.js', 'dist/c-RGSLAURO.js', 'dist/c-KWETPY7R.js', 'dist/c-WEHRGVBX.js', 'dist/c-43KS2ITW.js', 'dist/c-GOESTCU2.js', 'dist/c-QVEFU3RI.js', 'dist/c-SRTQDFKK.js', 'dist/c-XFWVSNUF.js', 'dist/c-S2LRP6DZ.js', 'dist/c-OBAWBPSP.js', 'dist/c-DLVFQV5I.js', 'dist/c-RO7ITWTX.js', 'dist/c-H66YGPD2.js', 'dist/c-BN7VAFDC.js', 'dist/c-QLV4FXOM.js', 'dist/c-BOVWWLAI.js', 'dist/c-GZQBDGIS.js', 'dist/c-GJYOBGSN.js', 'dist/c-RQYPG37F.js', 'dist/c-S2HSSY6B.js', 'dist/c-RHKGKSKI.js', 'dist/c-FCQXK4QP.js', 'dist/c-263KRC23.js', 'dist/c-7QDZPFMO.js', 'dist/c-LKD5HHYF.js', 'dist/c-TRVSTD6N.js', 'dist/c-SZKAZMMS.js', 'dist/c-2D5TRTAG.js', 'dist/a-ROPW3PHV.js', 'dist/c-SE4FBHV3.js', 'dist/c-AUFOSBCK.js', 'dist/c-ASGYJEGH.js', 'dist/c-QJMON3RA.js', 'dist/c-H7HZXEMH.js', 'dist/c-NHUI6ZAP.js', 'dist/c-M5LKH5MZ.js', 'dist/c-XFEYYKLW.js', 'dist/c-UJ7JQVB4.js', 'dist/c-Y5OWEF6X.js', 'dist/c-CC5QJYYT.js', 'dist/c-I7JUKZKO.js', 'dist/c-K4AJO2GQ.js', 'dist/c-GXLEURSU.js', 'dist/c-C7UVM3WQ.js', 'dist/c-H3RW4FJR.js', 'dist/c-FQ3DTYVO.js', 'dist/c-7NDICRE5.js', 'dist/c-ZIX3YAA5.js', 'dist/c-HRSIFKA7.js', 'dist/c-TR2MTCPP.js', 'dist/c-IOFG44NI.js', 'dist/c-G55GALCH.js', 'dist/c-BSY4NGVF.js', 'dist/c-FQ2VYC5P.js', 'dist/c-4GVD75CM.js', 'dist/c-IFNWJNGY.js', 'dist/c-UKUBJOVL.js', 'dist/c-FBSUEPEK.js', 'dist/c-MD223K7U.js', 'dist/c-ULLDDVJJ.js', 'dist/c-XLEXKK7T.js', 'dist/c-XHFX5WFE.js', 'dist/c-6DFGED5J.js', 'dist/c-572RSS56.js', 'dist/c-GMBM4VNJ.js', 'dist/c-EWVP3RVS.js', 'dist/c-Z6W52FG7.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-QO4RULBU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-Q6JGH7AU.js', 'dist/c-JQ4F5XRN.js', 'dist/c-KICOL7SX.js', 'dist/c-OTAO5KRX.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-DS27P26R.js', 'dist/c-6LHGN7GR.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-OMICFSAJ.js', 'dist/c-K2UPM6S2.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-4VI4UQPI.js', 'dist/c-CZI5TSVM.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-B5NTD27I.js', 'dist/c-ERXIHRUF.js', 'dist/c-DJBFKS44.js', 'dist/c-IEC476XV.js', 'dist/c-2XZGBCC5.js', 'dist/c-7LPRY2PQ.js', 'dist/c-YICJUL7A.js', 'dist/c-W7Y442DG.js', 'dist/c-4VB6V6FJ.js', 'dist/c-JOYHDT5R.js', 'dist/c-3YR3BBEZ.js', 'dist/c-BETHITPR.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-DUKZZMA5.js', 'dist/c-TIOICNZZ.js', 'dist/c-LWLGXJCY.js', 'dist/c-3YPV66EU.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/lembra/maos.js', 'js/lembra/vivo.js', 'js/lembra/atuacao.js', 'js/lembra/face-natural.js', 'js/lembra/pele-volumetrica.js', 'js/lembra/bracos-pose.js', 'js/lembra/bracos-gpu.js', 'js/lembra/original.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
