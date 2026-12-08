/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-3ksckz7k'/*CACHE*/;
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
  /*FILES*/ 'dist/c-NVIGYUKW.js', 'dist/c-7FZQ32UX.js', 'dist/c-K4XYVDAX.js', 'dist/c-VZHU4HZ7.js', 'dist/c-NCYDK656.js', 'dist/c-RFJKTPPX.js', 'dist/c-ARNMA724.js', 'dist/c-7MUICVRU.js', 'dist/c-HD7YUNSH.js', 'dist/c-ABSJQFBQ.js', 'dist/c-4TWC3UAB.js', 'dist/c-UND66SXP.js', 'dist/c-UE4K5USC.js', 'dist/c-QAICCSLO.js', 'dist/c-XQEEMJUG.js', 'dist/c-CU6RWM4Q.js', 'dist/c-B5MN3XDX.js', 'dist/c-RFWFYL7Y.js', 'dist/c-57VN7GHU.js', 'dist/c-3FNRJEET.js', 'dist/c-522VGD2T.js', 'dist/c-VUF3RXMQ.js', 'dist/c-LGXMUCPT.js', 'dist/c-4SIVRXVF.js', 'dist/c-LK3JTLBZ.js', 'dist/c-4ZQZHZRA.js', 'dist/c-2PPIE7A7.js', 'dist/c-AJBMAKPA.js', 'dist/c-IPHTH6O4.js', 'dist/c-GIYABMMT.js', 'dist/c-ULIHVPKP.js', 'dist/c-MPOFZ6YO.js', 'dist/c-R6MVW3PX.js', 'dist/c-KSP3VYE5.js', 'dist/c-POCRQIUP.js', 'dist/c-W7ZI3QYK.js', 'dist/c-GZVJLSFR.js', 'dist/c-C5TJ3BU4.js', 'dist/c-VWUZMOYE.js', 'dist/c-4ZKQ662I.js', 'dist/c-HQTHZECC.js', 'dist/c-DHKQCRUJ.js', 'dist/c-P2RHDVBO.js', 'dist/c-LR7ZGJ45.js', 'dist/c-AFQ6YXZH.js', 'dist/c-ZGW6OGWD.js', 'dist/c-JV5H6U5A.js', 'dist/c-MJVMM4RN.js', 'dist/c-67VYQ2RR.js', 'dist/c-BXTFSZFJ.js', 'dist/c-3SJFN5NS.js', 'dist/c-S6XNSNRV.js', 'dist/c-C4QXGWQD.js', 'dist/c-MHKFKNSV.js', 'dist/c-VOI6LANX.js', 'dist/c-4OS2VMB2.js', 'dist/c-LKKSGMUA.js', 'dist/c-HCPVGX6U.js', 'dist/c-I75AAJN7.js', 'dist/c-O4MCH6QL.js', 'dist/c-X4K2DW2V.js', 'dist/c-PC2B4JAF.js', 'dist/c-LM74LPL5.js', 'dist/c-M3PVJCOZ.js', 'dist/c-FRYF5ARR.js', 'dist/c-Q62PKTDS.js', 'dist/c-PQRWULCA.js', 'dist/c-COKK4W7Y.js', 'dist/c-URPXMR7Y.js', 'dist/c-TVAARLOE.js', 'dist/c-D53DZK7I.js', 'dist/c-3NSPEMKH.js', 'dist/c-PRHOWBXJ.js', 'dist/c-LA5EHDID.js', 'dist/c-2HIKEIVC.js', 'dist/c-ZBMPNG5P.js', 'dist/c-TF6LYMGU.js', 'dist/c-KWVJGHQZ.js', 'dist/c-Z2TZFW7S.js', 'dist/c-ZJAJVQYX.js', 'dist/c-JBXGDYXA.js', 'dist/c-5KHF7H62.js', 'dist/c-RGSLAURO.js', 'dist/c-I23RA2X3.js', 'dist/c-PT7E3HRZ.js', 'dist/c-KIMQZC57.js', 'dist/c-PLXUFO32.js', 'dist/c-BYFO4ZQB.js', 'dist/c-ZFVZOBZ4.js', 'dist/c-KXT4BTIN.js', 'dist/c-SJVNJZKZ.js', 'dist/c-BKBQOUHZ.js', 'dist/c-5XHXUEND.js', 'dist/c-F3VXBGVN.js', 'dist/c-KDR3Z3XO.js', 'dist/c-2ZLDOCI2.js', 'dist/c-IE5KZ5KQ.js', 'dist/c-LOZWUODA.js', 'dist/c-SEGTX4XC.js', 'dist/c-GJYOBGSN.js', 'dist/c-QIXGRKZQ.js', 'dist/c-A7PSY4OE.js', 'dist/c-P3XJ6AMQ.js', 'dist/c-43HABY73.js', 'dist/c-TZDJVLUV.js', 'dist/c-XURDXAVE.js', 'dist/c-ME24DHC3.js', 'dist/c-WRQ2GZOC.js', 'dist/c-JBRBCU6C.js', 'dist/c-GCLBHV77.js', 'dist/a-3KSCKZ7K.js', 'dist/c-6GJJVEM5.js', 'dist/c-SKFCAKZX.js', 'dist/c-52NA4QAL.js', 'dist/c-MWIXVWPR.js', 'dist/c-JL5BFVF7.js', 'dist/c-QJMON3RA.js', 'dist/c-VVNETS76.js', 'dist/c-3QXHQEJJ.js', 'dist/c-K6MQPVUQ.js', 'dist/c-F3UM5UR4.js', 'dist/c-J5Y24LTT.js', 'dist/c-NA6RBCJC.js', 'dist/c-QARAE4V7.js', 'dist/c-GXLEURSU.js', 'dist/c-PQ7HVW34.js', 'dist/c-JBDIKZP5.js', 'dist/c-6ACMGQNE.js', 'dist/c-FQ3DTYVO.js', 'dist/c-W2W43FU6.js', 'dist/c-ZIX3YAA5.js', 'dist/c-TTR2TH6A.js', 'dist/c-KRAIURFM.js', 'dist/c-WNKTANOX.js', 'dist/c-G55GALCH.js', 'dist/c-KVCLY2UM.js', 'dist/c-DTKCHRPA.js', 'dist/c-EI5YNY72.js', 'dist/c-IFNWJNGY.js', 'dist/c-RTFVQTBV.js', 'dist/c-J2EFIP2A.js', 'dist/c-MD223K7U.js', 'dist/c-XPRZSG65.js', 'dist/c-XLEXKK7T.js', 'dist/c-SIQHCLBN.js', 'dist/c-CBNKVYCE.js', 'dist/c-YBU4GZUG.js', 'dist/c-OMXDWKPU.js', 'dist/c-EWVP3RVS.js', 'dist/c-GALUSZXZ.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-H2H4PVVP.js', 'dist/c-Q6I7IEDH.js', 'dist/c-YQCTMQ7O.js', 'dist/c-QOGRT7KB.js', 'dist/c-54CC6JHZ.js', 'dist/c-5YAMCKKY.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-Q4J5RSLU.js', 'dist/c-RHERAXAA.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-D7472BTY.js', 'dist/c-O6NOWGLG.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-SPQF37CV.js', 'dist/c-A4LNQGDN.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-MYUZQ73M.js', 'dist/c-4MI6QEG4.js', 'dist/c-AO57HNDG.js', 'dist/c-IEC476XV.js', 'dist/c-PNU7KXMM.js', 'dist/c-JUP66F5P.js', 'dist/c-KTGC6KF4.js', 'dist/c-Z4ECB6CQ.js', 'dist/c-3LDLIDHL.js', 'dist/c-FQHWQ63D.js', 'dist/c-3YR3BBEZ.js', 'dist/c-IYEXTDCD.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-UGVNEV72.js', 'dist/c-TIOICNZZ.js', 'dist/c-LWLGXJCY.js', 'dist/c-COUNK53W.js', 'media/abertura/a2.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
