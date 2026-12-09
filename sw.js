/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-jhnkhkjf'/*CACHE*/;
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
  /*FILES*/ 'dist/c-BGHISFBF.js', 'dist/c-4FG7SUHY.js', 'dist/c-EJTDNM3H.js', 'dist/c-MULAD4BH.js', 'dist/c-VV6D4IQ6.js', 'dist/c-CY7MKUXD.js', 'dist/c-OBOWHHBV.js', 'dist/c-X6JIZJBA.js', 'dist/c-JRJOPU7M.js', 'dist/c-PLDILENS.js', 'dist/c-JECHTH23.js', 'dist/c-TYR4B55O.js', 'dist/c-U3LBEB2M.js', 'dist/c-YEJNEOFZ.js', 'dist/c-ANWUP4KW.js', 'dist/c-AEMCCEHS.js', 'dist/c-OHQZ4ERQ.js', 'dist/c-YEFYA3GK.js', 'dist/c-TWWTSOLW.js', 'dist/c-CV7WX7T7.js', 'dist/c-EA4Y7BC5.js', 'dist/c-6PGYL72C.js', 'dist/c-OJQQSGLW.js', 'dist/c-VLLT5XCG.js', 'dist/c-4BQ6VLSB.js', 'dist/c-DQXQO7ZL.js', 'dist/c-6C575TMV.js', 'dist/c-VM7Q336K.js', 'dist/c-6E6ZDK7G.js', 'dist/c-YZU7ANKV.js', 'dist/c-W5ID76BS.js', 'dist/c-EBHVUPPW.js', 'dist/c-J7DJWV32.js', 'dist/c-H5EWQUMG.js', 'dist/c-UQ7IPT4K.js', 'dist/c-Y5EDZEU6.js', 'dist/c-F53STICL.js', 'dist/c-KVJWH7W2.js', 'dist/c-2G6GBSUC.js', 'dist/c-4NJVEXG2.js', 'dist/c-EEYFD4FW.js', 'dist/c-DDOLMUUC.js', 'dist/c-M6IYZOMK.js', 'dist/c-MPN5CB3G.js', 'dist/c-XPLNZ237.js', 'dist/c-SY52BIFS.js', 'dist/c-LM74LPL5.js', 'dist/c-HDNEIMCM.js', 'dist/c-2ZHY2GLN.js', 'dist/c-VVOMN6LX.js', 'dist/c-QSJFPCII.js', 'dist/c-7ZRT2NVG.js', 'dist/c-XWV3N2UV.js', 'dist/c-GUEGS7BN.js', 'dist/c-3ELHT5RY.js', 'dist/c-57Q7CWWK.js', 'dist/c-5CU6FY3Y.js', 'dist/c-YYCKFWYN.js', 'dist/c-SG2OLMUK.js', 'dist/c-PJ725NRS.js', 'dist/c-S3DS5ZBW.js', 'dist/c-LKKSGMUA.js', 'dist/c-5VJJ2MMR.js', 'dist/c-I75AAJN7.js', 'dist/c-4CD5KPAH.js', 'dist/c-P2IJCUF6.js', 'dist/c-JZOIFDDX.js', 'dist/c-3OGYVIUN.js', 'dist/c-UC77XOVM.js', 'dist/c-OZN5M7V3.js', 'dist/c-QXFIZLMD.js', 'dist/c-URPXMR7Y.js', 'dist/c-FZSPGXJM.js', 'dist/c-O5M73OA5.js', 'dist/c-SSVPORV2.js', 'dist/c-I5GS2AS2.js', 'dist/c-5KIY3XN6.js', 'dist/c-Y42PFCYP.js', 'dist/c-KNKXQCBT.js', 'dist/c-KETGFOQ3.js', 'dist/c-M4Z6CI5O.js', 'dist/c-I47U4NKP.js', 'dist/c-BDWTPVYB.js', 'dist/c-CHN3J5SX.js', 'dist/c-QDL6UMHI.js', 'dist/c-RGSLAURO.js', 'dist/c-RGBLXX5O.js', 'dist/c-4D5RZNZE.js', 'dist/c-3ZYXA4DX.js', 'dist/c-ABP6NJV7.js', 'dist/c-CQ67OBCH.js', 'dist/c-XXQCNLVY.js', 'dist/c-KDEXLPSW.js', 'dist/c-MKIDOJTR.js', 'dist/c-4ZSQ5RTH.js', 'dist/c-BYUZFBGZ.js', 'dist/c-Y5IUY6YR.js', 'dist/c-PETMK4WL.js', 'dist/c-TZYKCJDD.js', 'dist/c-5MZBOZV3.js', 'dist/c-RFIM5ZJH.js', 'dist/c-OZJEYG2U.js', 'dist/c-GJYOBGSN.js', 'dist/c-2IFWJTMK.js', 'dist/c-VTEMSLIW.js', 'dist/c-FDQQBYSF.js', 'dist/c-NSORSPXP.js', 'dist/c-RUBJDCCS.js', 'dist/c-WGXZTZIU.js', 'dist/c-3TR37RKU.js', 'dist/c-WAV2RFTJ.js', 'dist/c-UVIAF6T2.js', 'dist/a-JHNKHKJF.js', 'dist/c-5QPVOQFE.js', 'dist/c-S3H2RMBX.js', 'dist/c-QJMON3RA.js', 'dist/c-4NNASJCK.js', 'dist/c-KZN7QL5M.js', 'dist/c-PYATKRWV.js', 'dist/c-6PC5KXOA.js', 'dist/c-OZSMIZ36.js', 'dist/c-R7CDDG4M.js', 'dist/c-KAXG6JR4.js', 'dist/c-FQ3DTYVO.js', 'dist/c-XU3YZJAZ.js', 'dist/c-GFUZIGT2.js', 'dist/c-PK36UCXK.js', 'dist/c-O27S5YFW.js', 'dist/c-GXLEURSU.js', 'dist/c-ZIX3YAA5.js', 'dist/c-WBX76RU5.js', 'dist/c-WQM3MFOH.js', 'dist/c-HAM477JF.js', 'dist/c-5N5QSR4N.js', 'dist/c-MFFQPC65.js', 'dist/c-BZZABRK6.js', 'dist/c-NRNK4DJ4.js', 'dist/c-Y36QPYX2.js', 'dist/c-KAWAPKN5.js', 'dist/c-JKRASFZX.js', 'dist/c-NKFUS7UA.js', 'dist/c-G55GALCH.js', 'dist/c-IFNWJNGY.js', 'dist/c-BMPR33UM.js', 'dist/c-VJXMWT7V.js', 'dist/c-EO33ARWJ.js', 'dist/c-5ZMXI37T.js', 'dist/c-MD223K7U.js', 'dist/c-4LEHGDTQ.js', 'dist/c-XLEXKK7T.js', 'dist/c-6N27N5FL.js', 'dist/c-UT5TB6IF.js', 'dist/c-FKKUVO5U.js', 'dist/c-JKSCRSKR.js', 'dist/c-EWVP3RVS.js', 'dist/c-4CHJJMPE.js', 'dist/c-3BHRZU7W.js', 'dist/c-Q6I7IEDH.js', 'dist/c-VHGGIMH7.js', 'dist/c-GXWGJPL6.js', 'dist/c-AKVIBPIM.js', 'dist/c-DSA5W5MZ.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-M2GQIMDA.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-G7CQO6GE.js', 'dist/c-WWZ2OSE7.js', 'dist/c-S4IM2FHC.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-JR7XQRVX.js', 'dist/c-5H52DXY4.js', 'dist/c-PUJBUNDJ.js', 'dist/c-SO7GUXUO.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-3YR3BBEZ.js', 'dist/c-PGSXEB5R.js', 'dist/c-TDJGY4TP.js', 'dist/c-MQOAIAUR.js', 'dist/c-IEC476XV.js', 'dist/c-VZWYVWRQ.js', 'dist/c-WYOR735O.js', 'dist/c-EIAEAXVC.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-YC5EOLYX.js', 'dist/c-34QSEDAM.js', 'dist/c-CRW4SJH4.js', 'dist/c-6V3VRNMR.js', 'dist/c-TIOICNZZ.js', 'dist/c-QJMWDMRG.js', 'dist/c-6J532REX.js', 'dist/c-F6XMI4OI.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
