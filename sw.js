/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-5xvwu7wj'/*CACHE*/;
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
  /*FILES*/ 'dist/c-YHH3S557.js', 'dist/c-5RRW2NB7.js', 'dist/c-VZHU4HZ7.js', 'dist/c-BX2L3X45.js', 'dist/c-XKHIVPN5.js', 'dist/c-6BXN5KPP.js', 'dist/c-JIERUX7W.js', 'dist/c-JXNKZSQV.js', 'dist/c-CQDT6O25.js', 'dist/c-2LYI367Y.js', 'dist/c-ZIZLTVGV.js', 'dist/c-EQDDFZXA.js', 'dist/c-HU5OOGBN.js', 'dist/c-NFD6S6W5.js', 'dist/c-UQGY44DA.js', 'dist/c-HDQ3CY6Q.js', 'dist/c-OBAHU3EK.js', 'dist/c-K4Y2OI6E.js', 'dist/c-AUUEXAWJ.js', 'dist/c-KP4CEZWY.js', 'dist/c-4JCOUTSG.js', 'dist/c-SDAFIE5Y.js', 'dist/c-UGEHJTDM.js', 'dist/c-BQGUEBIE.js', 'dist/c-BKYPLJRI.js', 'dist/c-QAGQWMAG.js', 'dist/c-T4SRD3HL.js', 'dist/c-B27BMEDF.js', 'dist/c-PXQS3HGG.js', 'dist/c-W4LQ6TZN.js', 'dist/c-JZ6L4DQH.js', 'dist/c-RLA4WSRP.js', 'dist/c-PTVJSN7M.js', 'dist/c-MWVSGVE3.js', 'dist/c-ZB35YKGI.js', 'dist/c-P456MIZZ.js', 'dist/c-CDZ7RGZL.js', 'dist/c-KYMYHUBI.js', 'dist/c-5P6KAY6M.js', 'dist/c-DJNADM3M.js', 'dist/c-G3YPWKCG.js', 'dist/c-NZ4EHM7C.js', 'dist/c-YX2JHCC4.js', 'dist/c-T2DUMYM5.js', 'dist/c-VHTPRMOR.js', 'dist/c-C7XSKNNB.js', 'dist/c-POSKNMMO.js', 'dist/c-LP5A5VHW.js', 'dist/c-LCII2RQM.js', 'dist/c-FW7AIZ57.js', 'dist/c-SL6N4MBP.js', 'dist/c-TN254SC7.js', 'dist/c-VAQFGFJJ.js', 'dist/c-QWA65JL3.js', 'dist/c-MPN2V3UI.js', 'dist/c-G7KSS7YB.js', 'dist/c-I75AAJN7.js', 'dist/c-VL23FPN2.js', 'dist/c-YVZGY2O7.js', 'dist/c-UJZENKKQ.js', 'dist/c-DCLSNBDE.js', 'dist/c-S5VBKHIP.js', 'dist/c-LM74LPL5.js', 'dist/c-KSBR7RTS.js', 'dist/c-ACTMUNCJ.js', 'dist/c-FCHFRZMV.js', 'dist/c-URPXMR7Y.js', 'dist/c-N5YA6CDJ.js', 'dist/c-2WEEF6HZ.js', 'dist/c-PAHONC5F.js', 'dist/c-RFFYCDE4.js', 'dist/c-4OU2VGRE.js', 'dist/c-LKKSGMUA.js', 'dist/c-4PVOXQC3.js', 'dist/c-VZBPXKOT.js', 'dist/c-OTV6ST73.js', 'dist/c-NWYW3SHR.js', 'dist/c-AR5KY4OC.js', 'dist/c-47BWPA5Z.js', 'dist/c-QMGKJFZB.js', 'dist/c-IGK55Y7I.js', 'dist/c-FHDE32PR.js', 'dist/c-RGSLAURO.js', 'dist/c-QTVPPI5Y.js', 'dist/c-NZCUXMF4.js', 'dist/c-XBPHVFNP.js', 'dist/c-H4BDAS2S.js', 'dist/c-C37I2EQC.js', 'dist/c-AF4GA4O6.js', 'dist/c-JIL3LVZV.js', 'dist/c-4NFH6LKH.js', 'dist/c-WZD4BZMY.js', 'dist/c-S53CES3Y.js', 'dist/c-LJ7D4I5J.js', 'dist/c-J5375JJN.js', 'dist/c-AKZNWUSY.js', 'dist/c-NFGNFBEL.js', 'dist/c-7FHCZYCE.js', 'dist/c-EJIC2VTS.js', 'dist/c-GJYOBGSN.js', 'dist/c-M2T2J67N.js', 'dist/c-CLXQYO6Z.js', 'dist/c-CGYOGH3Y.js', 'dist/c-X2P6CHCM.js', 'dist/c-PLGBLJHH.js', 'dist/c-URIBY2EQ.js', 'dist/c-XR5Q7ICZ.js', 'dist/c-SH37TUXU.js', 'dist/c-7G6NH4OW.js', 'dist/c-36BFB3WI.js', 'dist/a-5XVWU7WJ.js', 'dist/c-OCXC7AAJ.js', 'dist/c-O2KNKS7P.js', 'dist/c-QU4X4THY.js', 'dist/c-NWEVBUPC.js', 'dist/c-QJMON3RA.js', 'dist/c-CBVC4TCM.js', 'dist/c-CA2XFFCH.js', 'dist/c-SSOB24SH.js', 'dist/c-X2D4MFD7.js', 'dist/c-QJYJWGTP.js', 'dist/c-U5OXLBDD.js', 'dist/c-XIH3KHEW.js', 'dist/c-IHEQOTMR.js', 'dist/c-GXLEURSU.js', 'dist/c-6F5JOCRJ.js', 'dist/c-TEXXGZKH.js', 'dist/c-FQ3DTYVO.js', 'dist/c-A4IOMFG5.js', 'dist/c-ZIX3YAA5.js', 'dist/c-EUFLQXTY.js', 'dist/c-5VG52FCX.js', 'dist/c-U6EFVPEP.js', 'dist/c-G55GALCH.js', 'dist/c-SHLL4RLQ.js', 'dist/c-3GH2QNRV.js', 'dist/c-VFLMM2T5.js', 'dist/c-IFNWJNGY.js', 'dist/c-76PI3JZH.js', 'dist/c-BBBNRQ44.js', 'dist/c-MD223K7U.js', 'dist/c-2Z4S4LYS.js', 'dist/c-XLEXKK7T.js', 'dist/c-6RGOQQO3.js', 'dist/c-7KVQMWW6.js', 'dist/c-VYJYQPSR.js', 'dist/c-C2DGWAMN.js', 'dist/c-EWVP3RVS.js', 'dist/c-LANEZIJZ.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-2YHLGQVD.js', 'dist/c-Q6I7IEDH.js', 'dist/c-VRPUL62J.js', 'dist/c-KYFS5QCH.js', 'dist/c-ZHVLBSNR.js', 'dist/c-COPX7L7F.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-QCMDSIK7.js', 'dist/c-HEIR5XVD.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-DM2PW2Y5.js', 'dist/c-7C7BG5GK.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-2PXYH4NW.js', 'dist/c-634RNA3U.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-HHWNXELS.js', 'dist/c-ZZTEI5PR.js', 'dist/c-UUOZXJJ3.js', 'dist/c-IEC476XV.js', 'dist/c-AXEQLTZR.js', 'dist/c-YIGP2IIJ.js', 'dist/c-OOH64Z33.js', 'dist/c-LOGMBZ6M.js', 'dist/c-TXS7VEWX.js', 'dist/c-JANHCE3V.js', 'dist/c-3YR3BBEZ.js', 'dist/c-DTLPNJWZ.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-UGVNEV72.js', 'dist/c-TIOICNZZ.js', 'dist/c-LWLGXJCY.js', 'dist/c-VSMRWRZQ.js', 'media/abertura/a2.jpg', 'media/abertura/a5.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
