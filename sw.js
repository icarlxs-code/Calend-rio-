/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-latlg3hy'/*CACHE*/;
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
  /*FILES*/ 'dist/c-LK5OR4RY.js', 'dist/c-3J6DK33O.js', 'dist/c-H3LM3GYF.js', 'dist/c-PLRTRXZK.js', 'dist/c-3S5UOLET.js', 'dist/c-KUDNAGTQ.js', 'dist/c-DK7O2EXF.js', 'dist/c-76DKOUBD.js', 'dist/c-YW45MSE4.js', 'dist/c-IGUGW27C.js', 'dist/c-QAT3BIQE.js', 'dist/c-WALM5ZHT.js', 'dist/c-47S53LIA.js', 'dist/c-OPNQNA6O.js', 'dist/c-EXT6DCLY.js', 'dist/c-QHSRULKO.js', 'dist/c-HQCUQQCB.js', 'dist/c-D7XKHCEM.js', 'dist/c-NPT4M6ST.js', 'dist/c-UF5RMQCR.js', 'dist/c-MUZUU4Q6.js', 'dist/c-YIICPFUE.js', 'dist/c-EFWBLCEX.js', 'dist/c-IOMFY2NL.js', 'dist/c-MKZZ54VL.js', 'dist/c-ZSWJLBVX.js', 'dist/c-SGYR2GYH.js', 'dist/c-DAPTZSG7.js', 'dist/c-PMSACQWL.js', 'dist/c-Z6KBQEDE.js', 'dist/c-K2JL7HR7.js', 'dist/c-U6BBY24P.js', 'dist/c-P23PKPPM.js', 'dist/c-BSD3LAJP.js', 'dist/c-4OR2AYI6.js', 'dist/c-SSS2BFV3.js', 'dist/c-FDPCIZIA.js', 'dist/c-MO5YHYRB.js', 'dist/c-4PSJ27ZL.js', 'dist/c-UISZXGQ5.js', 'dist/c-OHLT5CJA.js', 'dist/c-2LXXUCAK.js', 'dist/c-4OYDSMYF.js', 'dist/c-POAVDC2H.js', 'dist/c-O6WIXNRS.js', 'dist/c-OBR2ZFPR.js', 'dist/c-IYDMTNJA.js', 'dist/c-Z4HSLI2W.js', 'dist/c-LM74LPL5.js', 'dist/c-3H74Z3PQ.js', 'dist/c-3YRSL273.js', 'dist/c-BQF7UCZV.js', 'dist/c-YPFWRRX7.js', 'dist/c-DE5GZREY.js', 'dist/c-WRME3EYD.js', 'dist/c-2VVLQNHI.js', 'dist/c-2ITXJALJ.js', 'dist/c-BOJ25BKW.js', 'dist/c-VDBFXE3H.js', 'dist/c-QRK5GRTA.js', 'dist/c-474CBIX6.js', 'dist/c-LU5UWL6Z.js', 'dist/c-MUPUP7FX.js', 'dist/c-LKKSGMUA.js', 'dist/c-H7Y5JRF7.js', 'dist/c-I75AAJN7.js', 'dist/c-ZXCUUMKU.js', 'dist/c-HNRRAR6D.js', 'dist/c-RY4TCKIA.js', 'dist/c-FAULRWVJ.js', 'dist/c-AA5INM6Z.js', 'dist/c-LPKUMMNH.js', 'dist/c-BQM4ROPI.js', 'dist/c-URPXMR7Y.js', 'dist/c-ZGPIZ7LX.js', 'dist/c-WPXPHIVH.js', 'dist/c-G5HTP2VK.js', 'dist/c-NKAOWFXI.js', 'dist/c-DJ2UK2P7.js', 'dist/c-I46KCJPA.js', 'dist/c-6WJ4ACM4.js', 'dist/c-SFQMOE7E.js', 'dist/c-DCMLSSJA.js', 'dist/c-6B4MY3PI.js', 'dist/c-AU47CFST.js', 'dist/c-ZCYGB7H3.js', 'dist/c-MFUXFYY6.js', 'dist/c-RGSLAURO.js', 'dist/c-KGIGHPFM.js', 'dist/c-535YMRE3.js', 'dist/c-3OHAAK3B.js', 'dist/c-N25JALD6.js', 'dist/c-A6NDKOSM.js', 'dist/c-NMFJNF2K.js', 'dist/c-OBGEECES.js', 'dist/c-747G6BBH.js', 'dist/c-B6X45Y45.js', 'dist/c-KWE2AD7O.js', 'dist/c-V6NO7U4B.js', 'dist/c-LKL5HKBC.js', 'dist/c-AJKQFUCM.js', 'dist/c-RZMZWZFZ.js', 'dist/c-FSO5IWFZ.js', 'dist/c-HW3Q52ZB.js', 'dist/c-GJYOBGSN.js', 'dist/c-A6HLPJAI.js', 'dist/c-C5W3TIK6.js', 'dist/c-PVE2GY3I.js', 'dist/c-SKFAHTEM.js', 'dist/c-ISBHBBND.js', 'dist/c-KWRLY4B7.js', 'dist/c-ITSTRUWJ.js', 'dist/c-HVVRFEFI.js', 'dist/a-LATLG3HY.js', 'dist/c-2ND3WHF3.js', 'dist/c-HJKSL22H.js', 'dist/c-QJMON3RA.js', 'dist/c-HTYAQ4GT.js', 'dist/c-YGY4XXND.js', 'dist/c-AQ2V6IMZ.js', 'dist/c-GUXPHCVT.js', 'dist/c-JPDPBDZM.js', 'dist/c-S35Y3KOJ.js', 'dist/c-DK3J6RG2.js', 'dist/c-FQ3DTYVO.js', 'dist/c-ELAXK5KG.js', 'dist/c-NWCOUPFT.js', 'dist/c-GXLEURSU.js', 'dist/c-AC7HBD4M.js', 'dist/c-MHNBVDFJ.js', 'dist/c-ZIX3YAA5.js', 'dist/c-XLEXKK7T.js', 'dist/c-TN6C3LEU.js', 'dist/c-TAKK3JDK.js', 'dist/c-NKMPFA6E.js', 'dist/c-KUWVQCL7.js', 'dist/c-25KJJXKO.js', 'dist/c-JBXY2RNZ.js', 'dist/c-LF5SWCWZ.js', 'dist/c-EB4XPXEQ.js', 'dist/c-G3MVT53C.js', 'dist/c-HWGUZ4C6.js', 'dist/c-PJ2AMG3Y.js', 'dist/c-G55GALCH.js', 'dist/c-IFNWJNGY.js', 'dist/c-7YGLP33L.js', 'dist/c-H2CO3XBG.js', 'dist/c-DQ3D7FWG.js', 'dist/c-XFEQ6ZZX.js', 'dist/c-MD223K7U.js', 'dist/c-GAVOQK56.js', 'dist/c-2MVF7EY6.js', 'dist/c-WIUV4OZZ.js', 'dist/c-Q54YYHFK.js', 'dist/c-WGT2HS26.js', 'dist/c-JKSCRSKR.js', 'dist/c-EWVP3RVS.js', 'dist/c-4CHJJMPE.js', 'dist/c-LCPJNFHO.js', 'dist/c-Q6I7IEDH.js', 'dist/c-QKUVKW2N.js', 'dist/c-IZ5M3FCO.js', 'dist/c-WEQD6XOV.js', 'dist/c-LCHZOAI5.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-K2V3I3DS.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-G7CQO6GE.js', 'dist/c-WWZ2OSE7.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-M3EUBJGV.js', 'dist/c-H7RAQK2R.js', 'dist/c-E4LSYVY2.js', 'dist/c-SDYFQQKN.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-3YR3BBEZ.js', 'dist/c-QN4ZQI4K.js', 'dist/c-SZKICFCL.js', 'dist/c-6VMWY5TG.js', 'dist/c-IEC476XV.js', 'dist/c-E7JTAQDV.js', 'dist/c-3RT5TC2K.js', 'dist/c-NGK6IPRY.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-LTYLX72S.js', 'dist/c-X3ARLMTQ.js', 'dist/c-P5NYUZXI.js', 'dist/c-CCUWBOHL.js', 'dist/c-2WBA5YRS.js', 'dist/c-TIOICNZZ.js', 'dist/c-MTYC5WVO.js', 'dist/c-AS3T5MNT.js', 'dist/c-FXB77J2B.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
