/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-2yg5cny2'/*CACHE*/;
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
  /*FILES*/ 'dist/c-RME6S337.js', 'dist/c-DSLKHVZZ.js', 'dist/c-VG4VSNZ7.js', 'dist/c-NGWERUJ6.js', 'dist/c-IEX6SWT3.js', 'dist/c-6N7WAVFD.js', 'dist/c-H4ZC3WZN.js', 'dist/c-LC74HGAG.js', 'dist/c-CP2CBEU4.js', 'dist/c-6OFLGDJ7.js', 'dist/c-XBZSMXTC.js', 'dist/c-B7IEDPSI.js', 'dist/c-2QW5D3MF.js', 'dist/c-Q4QNW6FZ.js', 'dist/c-EX43ULVL.js', 'dist/c-3CGW2H3N.js', 'dist/c-WPKQSDZM.js', 'dist/c-ILLPPQCN.js', 'dist/c-USY3OJX2.js', 'dist/c-BC5VCICZ.js', 'dist/c-SZCJ4IQW.js', 'dist/c-6INSYO5Z.js', 'dist/c-HNIVEYEX.js', 'dist/c-F4BRFWVB.js', 'dist/c-WV4MPK7Q.js', 'dist/c-DAYPOFJT.js', 'dist/c-QA6EDQ6Q.js', 'dist/c-36RVZR6Q.js', 'dist/c-GMCWOREG.js', 'dist/c-7ES5XR7T.js', 'dist/c-Z6U3CQBG.js', 'dist/c-5LQZEDV3.js', 'dist/c-CD7OAA5G.js', 'dist/c-K75XWEZZ.js', 'dist/c-5QHWNAEZ.js', 'dist/c-V56W3Q64.js', 'dist/c-AVY5Y7PF.js', 'dist/c-Z32YXL37.js', 'dist/c-3ZXPY6DZ.js', 'dist/c-UIFQE3QW.js', 'dist/c-ZLIXXIVV.js', 'dist/c-6MF5TTGF.js', 'dist/c-NSGECFGS.js', 'dist/c-NBUXOSMX.js', 'dist/c-VGIOMKNX.js', 'dist/c-KDC73XBG.js', 'dist/c-LM74LPL5.js', 'dist/c-DR3O6JFW.js', 'dist/c-GMP5DI26.js', 'dist/c-QNE5CULI.js', 'dist/c-XC3LORFJ.js', 'dist/c-YEP74WGF.js', 'dist/c-A5MURWQQ.js', 'dist/c-KWYB3LQJ.js', 'dist/c-UBDAZPQK.js', 'dist/c-MN6EYWLT.js', 'dist/c-A5UBKQ6V.js', 'dist/c-QTPZNS75.js', 'dist/c-O3GGQPAI.js', 'dist/c-GMOXACCJ.js', 'dist/c-MQVFQYQK.js', 'dist/c-LKKSGMUA.js', 'dist/c-GSZ6Q3WY.js', 'dist/c-I75AAJN7.js', 'dist/c-ZXYXYAGG.js', 'dist/c-5UVPA5NM.js', 'dist/c-YR72SJRN.js', 'dist/c-7FZ47B7W.js', 'dist/c-QA2HWQBP.js', 'dist/c-47OBFCKN.js', 'dist/c-67YTMJYF.js', 'dist/c-URPXMR7Y.js', 'dist/c-6EEEOVJZ.js', 'dist/c-WMWQEMD3.js', 'dist/c-Y3F6474L.js', 'dist/c-3LYM7EVC.js', 'dist/c-LCYJ35PF.js', 'dist/c-6B245S5K.js', 'dist/c-JFF3HDAV.js', 'dist/c-ARCT3O4A.js', 'dist/c-OIJBRWZ2.js', 'dist/c-2U7SN2ES.js', 'dist/c-K7VEZM5D.js', 'dist/c-SC7RKNKY.js', 'dist/c-7RF3KJVY.js', 'dist/c-RGSLAURO.js', 'dist/c-UZGXDHKH.js', 'dist/c-FD3RLEFD.js', 'dist/c-IKXEK6Y4.js', 'dist/c-A3ESS7WT.js', 'dist/c-34WFB6MR.js', 'dist/c-5HFRSZ6Y.js', 'dist/c-XD7ZM45U.js', 'dist/c-K5WZTUXB.js', 'dist/c-PLDM65WN.js', 'dist/c-4SCIHBU3.js', 'dist/c-4LRGFCFS.js', 'dist/c-45L6XXIB.js', 'dist/c-BNYCXA7M.js', 'dist/c-ORT33IVW.js', 'dist/c-WNNH76AP.js', 'dist/c-H244IF5Y.js', 'dist/c-GJYOBGSN.js', 'dist/c-O33JVUNU.js', 'dist/c-KY6PW3PB.js', 'dist/c-JLWZ2O4M.js', 'dist/c-FMHMZSTC.js', 'dist/c-W2O2JVQ6.js', 'dist/c-E7ZHWCLP.js', 'dist/c-EJCXZH5G.js', 'dist/c-MAWZ62RT.js', 'dist/c-GM3PWR2H.js', 'dist/a-2YG5CNY2.js', 'dist/c-UNO6L26Y.js', 'dist/c-LRARTJMB.js', 'dist/c-QJMON3RA.js', 'dist/c-WAQZ7DUK.js', 'dist/c-MKCIYOF3.js', 'dist/c-TSWLTCAJ.js', 'dist/c-BDMMD5BL.js', 'dist/c-LDH2BFBL.js', 'dist/c-SXUQUFVQ.js', 'dist/c-CQFDDNXH.js', 'dist/c-FQ3DTYVO.js', 'dist/c-QA4FBELE.js', 'dist/c-DWGYV3VR.js', 'dist/c-G4SPLUUA.js', 'dist/c-CSE3FLY6.js', 'dist/c-GXLEURSU.js', 'dist/c-ZIX3YAA5.js', 'dist/c-CMCBLJR6.js', 'dist/c-EXWLD357.js', 'dist/c-NOTLT6JL.js', 'dist/c-ZBOAHEQ2.js', 'dist/c-QYJFRW55.js', 'dist/c-25KJJXKO.js', 'dist/c-MM377KM4.js', 'dist/c-HV67OJZ2.js', 'dist/c-EFPROILT.js', 'dist/c-XMB3B4EO.js', 'dist/c-ES3KNOWX.js', 'dist/c-LB2OZ37W.js', 'dist/c-G55GALCH.js', 'dist/c-IFNWJNGY.js', 'dist/c-JJ4X7OES.js', 'dist/c-TTOHQSZB.js', 'dist/c-KLMHNNSI.js', 'dist/c-FJ3RJ6Q7.js', 'dist/c-MD223K7U.js', 'dist/c-WUQSZ4JU.js', 'dist/c-XLEXKK7T.js', 'dist/c-S6ZMLBQK.js', 'dist/c-LZXJJVLH.js', 'dist/c-KXZLHSPT.js', 'dist/c-JKSCRSKR.js', 'dist/c-EWVP3RVS.js', 'dist/c-4CHJJMPE.js', 'dist/c-DFNX4JP3.js', 'dist/c-Q6I7IEDH.js', 'dist/c-5C4R5DAS.js', 'dist/c-ZUBSOZ2U.js', 'dist/c-WV5RB75S.js', 'dist/c-6TV4WJFR.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-7V74L3PE.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-G7CQO6GE.js', 'dist/c-WWZ2OSE7.js', 'dist/c-CTNV2UNM.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-YAX7BIK2.js', 'dist/c-TBLH5MEA.js', 'dist/c-YL57TRU4.js', 'dist/c-LT3UDPIE.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-3YR3BBEZ.js', 'dist/c-6QEJST6C.js', 'dist/c-V44E5UQL.js', 'dist/c-XJPQAZXE.js', 'dist/c-IEC476XV.js', 'dist/c-PQXKJXGO.js', 'dist/c-GOVZCITL.js', 'dist/c-B4BLEEVD.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-754LDHYT.js', 'dist/c-5BVUDNFJ.js', 'dist/c-OYCZMUH5.js', 'dist/c-XV6RLQOS.js', 'dist/c-TIOICNZZ.js', 'dist/c-MONNW7PS.js', 'dist/c-3VQSEVN3.js', 'dist/c-KHENFOKN.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
