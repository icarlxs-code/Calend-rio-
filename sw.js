/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-zuuzshr6'/*CACHE*/;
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
  /*FILES*/ 'dist/c-TRDR23HJ.js', 'dist/c-X7F2AO4Y.js', 'dist/c-XEWMOUQE.js', 'dist/c-2S3LCILT.js', 'dist/c-A2DVNNGF.js', 'dist/c-BIHGWNOS.js', 'dist/c-5TJQCDDM.js', 'dist/c-NZR7PXPF.js', 'dist/c-77COJEYY.js', 'dist/c-MCJYP2K4.js', 'dist/c-KZZ4KHQT.js', 'dist/c-G3TJM4J2.js', 'dist/c-6CEB5IGK.js', 'dist/c-OMAORDLC.js', 'dist/c-OXUFDYI4.js', 'dist/c-6L6LOEDI.js', 'dist/c-27DTNGNC.js', 'dist/c-BW2HJBXX.js', 'dist/c-JITP25TJ.js', 'dist/c-EYKFYXAE.js', 'dist/c-TNSDXDWR.js', 'dist/c-QQVZLJJJ.js', 'dist/c-VQEGQW5H.js', 'dist/c-UNCHII2K.js', 'dist/c-F5PUIE4G.js', 'dist/c-UT4RCLBA.js', 'dist/c-C5KWRAAR.js', 'dist/c-EZWNJL3E.js', 'dist/c-NTIIC5JO.js', 'dist/c-AYHB3SXS.js', 'dist/c-QLPAAXF6.js', 'dist/c-MZHT2Y45.js', 'dist/c-UYSEPLEI.js', 'dist/c-74IST2U3.js', 'dist/c-B4XVWCGK.js', 'dist/c-EGRKWUNA.js', 'dist/c-5ANDLQU4.js', 'dist/c-FNQ2ENMR.js', 'dist/c-URBGAQNX.js', 'dist/c-6ZAQOQKO.js', 'dist/c-Q2ATQJCP.js', 'dist/c-GTFLNF76.js', 'dist/c-LHPLAZ4G.js', 'dist/c-RYQUOYAK.js', 'dist/c-5TNGE4X6.js', 'dist/c-SITRLVGJ.js', 'dist/c-JJR6X3SY.js', 'dist/c-X4PUH32I.js', 'dist/c-2OXYEGDJ.js', 'dist/c-6GEFZTET.js', 'dist/c-34LR3DU3.js', 'dist/c-CPKQP3UK.js', 'dist/c-JNGU7EIP.js', 'dist/c-SR7ICNQH.js', 'dist/c-SCMHNUAD.js', 'dist/c-LTV5DCTG.js', 'dist/c-LKKSGMUA.js', 'dist/c-4PV4NWQD.js', 'dist/c-I75AAJN7.js', 'dist/c-7AL3EK2A.js', 'dist/c-F26IW55N.js', 'dist/c-O72QXWN5.js', 'dist/c-LM74LPL5.js', 'dist/c-A4V3UMV3.js', 'dist/c-KUKZHQ6V.js', 'dist/c-TW7KWDUM.js', 'dist/c-FGBCDA56.js', 'dist/c-H5G4VB5D.js', 'dist/c-URPXMR7Y.js', 'dist/c-NHLDYBA2.js', 'dist/c-AMWGMYCX.js', 'dist/c-TNEEAE6T.js', 'dist/c-P5XFB44N.js', 'dist/c-ZOVEBZ7S.js', 'dist/c-4RGLZLHO.js', 'dist/c-O74ZODET.js', 'dist/c-OEODVXMW.js', 'dist/c-ZILM2VE7.js', 'dist/c-3RXY7HMA.js', 'dist/c-VHF36OQO.js', 'dist/c-JINX4NNO.js', 'dist/c-JI2ATBZ4.js', 'dist/c-RGSLAURO.js', 'dist/c-7MFICKI7.js', 'dist/c-L4UMQHIW.js', 'dist/c-OADYSG2X.js', 'dist/c-XWMEB3EZ.js', 'dist/c-22HJ2M4Y.js', 'dist/c-6CERDMQB.js', 'dist/c-INHHCXCL.js', 'dist/c-E32AENTW.js', 'dist/c-4B26B7TP.js', 'dist/c-I2QZBIPJ.js', 'dist/c-S5RPTNJW.js', 'dist/c-A5YIMMAG.js', 'dist/c-W3VR53LM.js', 'dist/c-Q5KRFX7E.js', 'dist/c-Q22FNV6K.js', 'dist/c-QAUZAHRB.js', 'dist/c-GJYOBGSN.js', 'dist/c-UL3CYUXH.js', 'dist/c-PXF2GSAY.js', 'dist/c-PTZQKP2L.js', 'dist/c-KBJCJWYR.js', 'dist/c-CDOEWFXS.js', 'dist/c-YBXJG6GF.js', 'dist/c-PHK5GVIV.js', 'dist/c-5XVN7ZQY.js', 'dist/c-E63MSP5Z.js', 'dist/c-Q2MEPO7W.js', 'dist/a-ZUUZSHR6.js', 'dist/c-CO3BYNZQ.js', 'dist/c-O7PGSWSS.js', 'dist/c-DLITBTO7.js', 'dist/c-VGUOLP55.js', 'dist/c-HXDFP4IB.js', 'dist/c-QJMON3RA.js', 'dist/c-JJFC5Y4A.js', 'dist/c-OEEQPRKL.js', 'dist/c-3LUG4XM4.js', 'dist/c-WBLNY65Q.js', 'dist/c-TLRAGIQK.js', 'dist/c-4PWLAIH3.js', 'dist/c-W7TG5ZAF.js', 'dist/c-GXLEURSU.js', 'dist/c-3HBACHB7.js', 'dist/c-6CV36TSO.js', 'dist/c-CGN6O2CB.js', 'dist/c-FQ3DTYVO.js', 'dist/c-K5HPYISW.js', 'dist/c-ZIX3YAA5.js', 'dist/c-QYJFRW55.js', 'dist/c-U5VQXVI7.js', 'dist/c-UFAXEIH6.js', 'dist/c-4TLJWE72.js', 'dist/c-G55GALCH.js', 'dist/c-5ZE6OWC3.js', 'dist/c-J4BTSXUG.js', 'dist/c-X2YADGJP.js', 'dist/c-IFNWJNGY.js', 'dist/c-Z2PZZRLZ.js', 'dist/c-BMCUADHA.js', 'dist/c-MD223K7U.js', 'dist/c-C4NTHJVT.js', 'dist/c-XLEXKK7T.js', 'dist/c-KMVEPCAL.js', 'dist/c-45L2OJB6.js', 'dist/c-BG45UNYA.js', 'dist/c-JHWYHF3Y.js', 'dist/c-EWVP3RVS.js', 'dist/c-GRSJ6HLY.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-L4DYMTPH.js', 'dist/c-Q6I7IEDH.js', 'dist/c-BEOHNI43.js', 'dist/c-4OOMRR5J.js', 'dist/c-GXOZ4SQG.js', 'dist/c-O5TGUGGD.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-AEKELDFH.js', 'dist/c-ZH5FTLWJ.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-GOCSVJYP.js', 'dist/c-6KL4HIFF.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-W4UARJDK.js', 'dist/c-5CZ4CFBG.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-CGMZ5OWO.js', 'dist/c-VTKSGQZ4.js', 'dist/c-N7X4NOOE.js', 'dist/c-IEC476XV.js', 'dist/c-U26NTIBM.js', 'dist/c-SLWK6X5R.js', 'dist/c-JS2WBGPK.js', 'dist/c-74ARE4FO.js', 'dist/c-XGA6KYRO.js', 'dist/c-2FBPVBLR.js', 'dist/c-3YR3BBEZ.js', 'dist/c-6AW3VXGT.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-PGI5LVAB.js', 'dist/c-TIOICNZZ.js', 'dist/c-5BOXLL7I.js', 'dist/c-DJUKRCHS.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
