/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-dmylglu3'/*CACHE*/;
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
  /*FILES*/ 'dist/c-WWR7QBJV.js', 'dist/c-ECBLJRHN.js', 'dist/c-LVXTC42W.js', 'dist/c-65P6DVFC.js', 'dist/c-IO5TVFJC.js', 'dist/c-DFNL6CFW.js', 'dist/c-FPOWPD5Z.js', 'dist/c-4MHQA6QV.js', 'dist/c-HU5FSZL7.js', 'dist/c-WKOUI6ZT.js', 'dist/c-ZHTVI3ON.js', 'dist/c-6ZQWNLN7.js', 'dist/c-SN4SSBUJ.js', 'dist/c-Z4LLBL3B.js', 'dist/c-YKODOGJV.js', 'dist/c-WJQWU7XL.js', 'dist/c-M6E5NITR.js', 'dist/c-ATCL6CRA.js', 'dist/c-5QFKQE6G.js', 'dist/c-YVAMX7AH.js', 'dist/c-TGKBVP57.js', 'dist/c-PM3WLFAC.js', 'dist/c-YRUX3OZR.js', 'dist/c-RBN6HDO3.js', 'dist/c-B7SS7SFC.js', 'dist/c-EO5VCDV5.js', 'dist/c-2ZIUPNIT.js', 'dist/c-YLLO3IU2.js', 'dist/c-PUORI7IH.js', 'dist/c-DOCFGSVV.js', 'dist/c-AIVHJ35I.js', 'dist/c-E5T5AXUU.js', 'dist/c-BNRDUWX3.js', 'dist/c-B72BGLFV.js', 'dist/c-6JRVNPA3.js', 'dist/c-MINBSBRP.js', 'dist/c-EVMM4GS7.js', 'dist/c-DWAJNDF7.js', 'dist/c-L3ER5B4N.js', 'dist/c-WFZEYKHA.js', 'dist/c-J3J4DPV3.js', 'dist/c-V6EFW5CV.js', 'dist/c-2AQDRW5C.js', 'dist/c-RWQQM43P.js', 'dist/c-TKBIJOAI.js', 'dist/c-USN6ZLDG.js', 'dist/c-6IJS3APE.js', 'dist/c-AW2GXCGX.js', 'dist/c-S7QYK3IY.js', 'dist/c-WVY4C3UQ.js', 'dist/c-JWP23KUZ.js', 'dist/c-LM74LPL5.js', 'dist/c-2JEM63FK.js', 'dist/c-VKOG5PCX.js', 'dist/c-S6R6ODQP.js', 'dist/c-M3TK6LBN.js', 'dist/c-NPDDS6K4.js', 'dist/c-XTRXKZTY.js', 'dist/c-5YQE7DOL.js', 'dist/c-MUNEKCPT.js', 'dist/c-6YKIJTQD.js', 'dist/c-RNGHACQR.js', 'dist/c-6UHXSQM3.js', 'dist/c-GWKVBSLG.js', 'dist/c-VZPELNNM.js', 'dist/c-LKKSGMUA.js', 'dist/c-LRQYR47Z.js', 'dist/c-I75AAJN7.js', 'dist/c-WDA4JRCY.js', 'dist/c-ZEKAWJTG.js', 'dist/c-NV7EJGC5.js', 'dist/c-MHWVXXOA.js', 'dist/c-W7FQHTRZ.js', 'dist/c-KNSCS6B4.js', 'dist/c-ZMJV2XEH.js', 'dist/c-URPXMR7Y.js', 'dist/c-L577WGQH.js', 'dist/c-AJFMLA27.js', 'dist/c-2YJGIDUQ.js', 'dist/c-AFADDE2W.js', 'dist/c-T4JMA7WW.js', 'dist/c-ZFPZIQBO.js', 'dist/c-CMJJYCLP.js', 'dist/c-LWFZKPM4.js', 'dist/c-76NMCXGO.js', 'dist/c-A7CB34B2.js', 'dist/c-I6RY6EZW.js', 'dist/c-GJYOBGSN.js', 'dist/c-FR6MGY4H.js', 'dist/c-3QIVA5TX.js', 'dist/c-T2WUZCEA.js', 'dist/c-RGSLAURO.js', 'dist/c-5HF7SXLY.js', 'dist/c-GELCY5NE.js', 'dist/c-P3F6WZ2N.js', 'dist/c-SZYN4TUD.js', 'dist/c-LXILY5MS.js', 'dist/c-4KRVTJWR.js', 'dist/c-7YKORB56.js', 'dist/c-DRDBXFZ7.js', 'dist/c-K4WXUSQB.js', 'dist/c-SZR6CSVV.js', 'dist/c-WSO3P6EO.js', 'dist/c-VHBFR34V.js', 'dist/c-UMUQZ5TX.js', 'dist/c-XWC4X72E.js', 'dist/c-5JMV3BWC.js', 'dist/c-Z7EXCMXX.js', 'dist/c-MRYJP2EO.js', 'dist/c-VDMP2NKX.js', 'dist/c-DPOE4HSF.js', 'dist/c-DTP3YKIK.js', 'dist/c-4KRD4SET.js', 'dist/c-5WDAHJK5.js', 'dist/a-DMYLGLU3.js', 'dist/c-WHPK7BSI.js', 'dist/c-OPRNKM53.js', 'dist/c-QJMON3RA.js', 'dist/c-IKLKWAMF.js', 'dist/c-2NWKWHZK.js', 'dist/c-KB2MMQHQ.js', 'dist/c-J7PGQS7H.js', 'dist/c-T5O6MDVE.js', 'dist/c-MAPA6IND.js', 'dist/c-NZVY5RJC.js', 'dist/c-FQ3DTYVO.js', 'dist/c-6CJLIRV4.js', 'dist/c-DSAJFHZU.js', 'dist/c-GXLEURSU.js', 'dist/c-TR2DVCIZ.js', 'dist/c-JGODF4DS.js', 'dist/c-ZIX3YAA5.js', 'dist/c-V427PUA5.js', 'dist/c-XLEXKK7T.js', 'dist/c-UOSUP5PU.js', 'dist/c-NEH2UB3T.js', 'dist/c-OFTMMC7Z.js', 'dist/c-I4PZ2MJ4.js', 'dist/c-25KJJXKO.js', 'dist/c-OIJCUYFZ.js', 'dist/c-6OZNRU3E.js', 'dist/c-HGVCQYNO.js', 'dist/c-MTTDSEKM.js', 'dist/c-O27Q23WA.js', 'dist/c-JVQZLDNZ.js', 'dist/c-25V6IDFV.js', 'dist/c-G55GALCH.js', 'dist/c-IFNWJNGY.js', 'dist/c-OTSWKLFC.js', 'dist/c-WVGLOE4Q.js', 'dist/c-5J2YX4CI.js', 'dist/c-JKSCRSKR.js', 'dist/c-NPQEM6CO.js', 'dist/c-MD223K7U.js', 'dist/c-SZUP677M.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-WY6MRG6H.js', 'dist/c-D56CFC6N.js', 'dist/c-B6COERPT.js', 'dist/c-EWVP3RVS.js', 'dist/c-4CHJJMPE.js', 'dist/c-RUFAU5WE.js', 'dist/c-XNZT3H3M.js', 'dist/c-Q6I7IEDH.js', 'dist/c-QN4IUIU6.js', 'dist/c-KEP3K47U.js', 'dist/c-F5JYC55J.js', 'dist/c-ZBKU4UYT.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-G7CQO6GE.js', 'dist/c-WWZ2OSE7.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-MZ6ARVFA.js', 'dist/c-6PQ4JYSV.js', 'dist/c-MZYSVXQO.js', 'dist/c-BUQWEFBS.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-3YR3BBEZ.js', 'dist/c-KUIQOBWE.js', 'dist/c-SO7IMEDK.js', 'dist/c-SESWBH3E.js', 'dist/c-IEC476XV.js', 'dist/c-LV7BAEG5.js', 'dist/c-R2BXX3LE.js', 'dist/c-2CSJTURG.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-OY74QLJG.js', 'dist/c-KAJQ6X5I.js', 'dist/c-WWKENFGN.js', 'dist/c-3DT567EZ.js', 'dist/c-2WBA5YRS.js', 'dist/c-TIOICNZZ.js', 'dist/c-MTYC5WVO.js', 'dist/c-Q5TBVVJR.js', 'dist/c-7FPLNG2D.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
