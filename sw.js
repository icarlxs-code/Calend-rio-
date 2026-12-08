/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-p5cfq4vf'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...['arte-aprovada.png','olhos.png','expressoes.png','placa.webp','repouso.webp','mao-solta.webp','repouso-com-rosto.webp'].map((p) => 'assets/mascot/original/' + p), 'assets/mascot/rig/layout.json',
  ...['corpo','olho-l','olho-r','pupila-l','pupila-r','sob-l','sob-r','pe-l','pe-r',
    ...['fechada','aberta','riso','a','e','o','oo','beijo','tristinha','choro','grito','lingua','dentes','cerrado','canto'].map((m) => 'boca-' + m),
    ...['baixo','cima','aberto'].flatMap((p) => ['l','r'].map((l) => 'braco-' + p + '-' + l)),
  ].map((p) => `assets/mascot/rig/${p}.webp`),
  ...['corpo', 'olho', 'pupila', 'sob-l', 'sob-r'].map((p) => `assets/mascot/refinado/${p}.webp`),
  ...['base', 'olho-l', 'olho-r', 'pupila-l', 'pupila-r', 'sob-l', 'sob-r', 'boca'].map((p) => `assets/mascot/icone/${p}.png`),
  'assets/mascot/icone/layout.json',
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-ZDTWISHP.js', 'dist/c-YHGXHWV5.js', 'dist/c-TSFDDOFC.js', 'dist/c-37YSFYAK.js', 'dist/c-VJHBVNN6.js', 'dist/c-5C4MHM3F.js', 'dist/c-C3PSUZWH.js', 'dist/c-K3SWDYYY.js', 'dist/c-7SFCJL75.js', 'dist/c-M7GTIRTP.js', 'dist/c-MG46WF5P.js', 'dist/c-NLURFODD.js', 'dist/c-JVGHRXT5.js', 'dist/c-F5SNZNBB.js', 'dist/c-ESXQTJEL.js', 'dist/c-JDXYM6U6.js', 'dist/c-QYNB6HWR.js', 'dist/c-PTHCNLA7.js', 'dist/c-Y3I2MDM6.js', 'dist/c-LD5RQBLY.js', 'dist/c-Q7PSWLOB.js', 'dist/c-XJY36QHA.js', 'dist/c-JDGZKUGS.js', 'dist/c-OTHP6B3P.js', 'dist/c-SRKUP2WL.js', 'dist/c-JN2Q66DE.js', 'dist/c-OY2SCEBF.js', 'dist/c-DAVQIOHR.js', 'dist/c-3FENA4BC.js', 'dist/c-DMNKZDAH.js', 'dist/c-GBPRYVL5.js', 'dist/c-3OFCH4OI.js', 'dist/c-TPLA4K6F.js', 'dist/c-PMEIYX6X.js', 'dist/c-2UIEZ5BN.js', 'dist/c-Z7HFU7C6.js', 'dist/c-JVQP6XMX.js', 'dist/c-ELCS77NE.js', 'dist/c-HM752GIN.js', 'dist/c-BKDTCIAP.js', 'dist/c-N6PHE7U2.js', 'dist/c-JJOUUEDY.js', 'dist/c-LLLKYH22.js', 'dist/c-ROJO3D4L.js', 'dist/c-EYNBMLHZ.js', 'dist/c-BPPO5B3G.js', 'dist/c-7IK5DM35.js', 'dist/c-XIU2EDJV.js', 'dist/c-VKZYZVNM.js', 'dist/c-JD7BPNE6.js', 'dist/c-F7EOTQ4R.js', 'dist/c-DAA3Z6IS.js', 'dist/c-S3Y63NJH.js', 'dist/c-YXP4VYIZ.js', 'dist/c-I75AAJN7.js', 'dist/c-MWO2V4CR.js', 'dist/c-DG43267R.js', 'dist/c-KO6FKYOT.js', 'dist/c-EUGL5OVU.js', 'dist/c-Z5LDTEF6.js', 'dist/c-LM74LPL5.js', 'dist/c-2OESMC5A.js', 'dist/c-MISH7GVE.js', 'dist/c-6YZR2RPP.js', 'dist/c-URPXMR7Y.js', 'dist/c-TKTX73NQ.js', 'dist/c-Y6HYR3YW.js', 'dist/c-HLTSPIZX.js', 'dist/c-CRQTOU7R.js', 'dist/c-7HCILDZZ.js', 'dist/c-LKKSGMUA.js', 'dist/c-LPUKIY3M.js', 'dist/c-RMHIXVMI.js', 'dist/c-HZ6MRUG5.js', 'dist/c-A6XKVBV6.js', 'dist/c-ON3KBJ3I.js', 'dist/c-LQIZ43FZ.js', 'dist/c-BTXHECVT.js', 'dist/c-TJV7AWJQ.js', 'dist/c-CN6RVYSY.js', 'dist/c-RGSLAURO.js', 'dist/c-NTMKZK56.js', 'dist/c-W67EGFAP.js', 'dist/c-CO3RND7N.js', 'dist/c-2BYRCM6X.js', 'dist/c-CNKR4Y6X.js', 'dist/c-H7M3A7AG.js', 'dist/c-4JX6EXOZ.js', 'dist/c-EQJGHPJH.js', 'dist/c-HGW7ZRWZ.js', 'dist/c-7LGUPE3Z.js', 'dist/c-UH4MPDOZ.js', 'dist/c-D6KDT73A.js', 'dist/c-5MSDVLWM.js', 'dist/c-FC2XUJ4L.js', 'dist/c-RTXT3RMG.js', 'dist/c-GV4TX2S4.js', 'dist/c-GJYOBGSN.js', 'dist/c-A77ENWAP.js', 'dist/c-BEEKME4S.js', 'dist/c-4QOMXJ6Y.js', 'dist/c-JKQY2XWC.js', 'dist/c-AFUOBPNP.js', 'dist/c-OKR6V77D.js', 'dist/c-DIZ74JJ7.js', 'dist/c-AS5X7GLU.js', 'dist/c-BFHCPO52.js', 'dist/c-6TIRYCP3.js', 'dist/a-P5CFQ4VF.js', 'dist/c-6QMFKCNC.js', 'dist/c-GYJEZQTS.js', 'dist/c-SLM3EGRE.js', 'dist/c-QJMON3RA.js', 'dist/c-TQD64P46.js', 'dist/c-QBL3DP35.js', 'dist/c-SGXP6S2T.js', 'dist/c-A6GM6R6T.js', 'dist/c-AAGHZVLJ.js', 'dist/c-UDCGAIBW.js', 'dist/c-U3YFVMZ4.js', 'dist/c-4ZUXEEFB.js', 'dist/c-5E2A7KBW.js', 'dist/c-GXLEURSU.js', 'dist/c-L45IEPMI.js', 'dist/c-BKSCY57T.js', 'dist/c-FQ3DTYVO.js', 'dist/c-JO7PUWYH.js', 'dist/c-ZIX3YAA5.js', 'dist/c-K5MDMK5E.js', 'dist/c-PT7NSFIL.js', 'dist/c-JZJE6DVA.js', 'dist/c-G55GALCH.js', 'dist/c-67YXH274.js', 'dist/c-ZEZOJ3XQ.js', 'dist/c-32WJKJXF.js', 'dist/c-IFNWJNGY.js', 'dist/c-6H5CH7OC.js', 'dist/c-XWAMN52C.js', 'dist/c-MD223K7U.js', 'dist/c-73RQR5IL.js', 'dist/c-XLEXKK7T.js', 'dist/c-4EEF6ERG.js', 'dist/c-KCRLUDS3.js', 'dist/c-LIYX3V3P.js', 'dist/c-DTONQ3B2.js', 'dist/c-EWVP3RVS.js', 'dist/c-ZAZ2UMKM.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-TN42FI5M.js', 'dist/c-Q6I7IEDH.js', 'dist/c-LNS5DU6H.js', 'dist/c-F7UQVRU2.js', 'dist/c-NETRQMIL.js', 'dist/c-VCY5LN6S.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-SWAPZ4DZ.js', 'dist/c-QDD4VL4A.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-NTFMR5DL.js', 'dist/c-2UJHP66X.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-UQUVIWXE.js', 'dist/c-UK7YTIKA.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-RRAVXFKC.js', 'dist/c-QO4ADMZZ.js', 'dist/c-YF452VVS.js', 'dist/c-IEC476XV.js', 'dist/c-MRK3WYDF.js', 'dist/c-F7PARH7M.js', 'dist/c-BVJGYBZQ.js', 'dist/c-IFRMKWOQ.js', 'dist/c-ORBHCYT5.js', 'dist/c-J3UDUMOO.js', 'dist/c-3YR3BBEZ.js', 'dist/c-SWY4EPKK.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-EISSCW5O.js', 'dist/c-TIOICNZZ.js', 'dist/c-OORQFLPA.js', 'dist/c-LLINUOA6.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/lembra/maos.js', 'js/lembra/vivo.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
