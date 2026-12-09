/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-h6ppcav3'/*CACHE*/;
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
  /*FILES*/ 'dist/c-H3IFQQFZ.js', 'dist/c-74XG6C7U.js', 'dist/c-KM2O53RW.js', 'dist/c-KWXJLHR2.js', 'dist/c-BU6IOQMB.js', 'dist/c-U4CBJSIS.js', 'dist/c-2J6YRROA.js', 'dist/c-VQMI2C4U.js', 'dist/c-OYUSMLVL.js', 'dist/c-I46LOW3R.js', 'dist/c-JR5U536Q.js', 'dist/c-C5M5EVPJ.js', 'dist/c-7FSM2UVX.js', 'dist/c-TEHCETX3.js', 'dist/c-ZJPUMGWA.js', 'dist/c-PMWVO6ON.js', 'dist/c-HOI2TC5U.js', 'dist/c-TC36Y4MF.js', 'dist/c-HLWS37PU.js', 'dist/c-XTQJA3PZ.js', 'dist/c-DQLT3BZQ.js', 'dist/c-AVQFOLGJ.js', 'dist/c-6AZ4K7DP.js', 'dist/c-2DJHHXCQ.js', 'dist/c-N3DP62NO.js', 'dist/c-O35BXDEJ.js', 'dist/c-M5K66CPN.js', 'dist/c-6NNIY7UW.js', 'dist/c-XECVHETB.js', 'dist/c-XJZR3YOR.js', 'dist/c-5A2VUPYV.js', 'dist/c-BKDWB5GO.js', 'dist/c-3N4FP4FC.js', 'dist/c-FX2SHWTY.js', 'dist/c-LBGSCV32.js', 'dist/c-3GD4VTRT.js', 'dist/c-GHOD2CJJ.js', 'dist/c-7GAZEO4A.js', 'dist/c-5H6VSYDR.js', 'dist/c-5VJTJQT6.js', 'dist/c-STM3YJYH.js', 'dist/c-K4W6URUP.js', 'dist/c-6NQ4KIGS.js', 'dist/c-2WD2OZ6X.js', 'dist/c-ETZ7KEZ4.js', 'dist/c-6VW2JOKK.js', 'dist/c-YKOU3EQ5.js', 'dist/c-GSTILMZC.js', 'dist/c-AUGXEO66.js', 'dist/c-WOZXQL5V.js', 'dist/c-FDMQAECH.js', 'dist/c-KNAFVQHV.js', 'dist/c-VYXEKDTI.js', 'dist/c-U6GQSNK2.js', 'dist/c-HRK6CJLR.js', 'dist/c-FNVV5DNN.js', 'dist/c-5BDSLDOW.js', 'dist/c-ZY45YYQ7.js', 'dist/c-LKKSGMUA.js', 'dist/c-AS2LACYG.js', 'dist/c-I75AAJN7.js', 'dist/c-L6ARO5H2.js', 'dist/c-4VG2IPJC.js', 'dist/c-RGY42DVU.js', 'dist/c-LM74LPL5.js', 'dist/c-RQX4R4DX.js', 'dist/c-545L6KQJ.js', 'dist/c-PD563TTY.js', 'dist/c-AE2FR72F.js', 'dist/c-PGWYZYXC.js', 'dist/c-URPXMR7Y.js', 'dist/c-6FMWROSM.js', 'dist/c-BLRSCHAB.js', 'dist/c-6LVW5IKH.js', 'dist/c-FHYV3GAH.js', 'dist/c-AUDUKCVZ.js', 'dist/c-PS4DSLBI.js', 'dist/c-ZIWTUGMR.js', 'dist/c-BEN3DAQI.js', 'dist/c-5SP3VN7F.js', 'dist/c-43I4WXOK.js', 'dist/c-BQHFMN7Y.js', 'dist/c-HMWBFCUT.js', 'dist/c-GWYKEXEE.js', 'dist/c-RGSLAURO.js', 'dist/c-S4NUR4GZ.js', 'dist/c-MDDGJ2CB.js', 'dist/c-3JJHUHPK.js', 'dist/c-OJO2AMFV.js', 'dist/c-YLOHTP4N.js', 'dist/c-XIO7P7Q6.js', 'dist/c-T2T7UNVC.js', 'dist/c-KE2TS7HG.js', 'dist/c-IWIWFKZ3.js', 'dist/c-W3NPCQB7.js', 'dist/c-BTLPZQAW.js', 'dist/c-NGZO6CHP.js', 'dist/c-E7D2KAKM.js', 'dist/c-SDI65I46.js', 'dist/c-LGUNQTA7.js', 'dist/c-SHR7RJIK.js', 'dist/c-GJYOBGSN.js', 'dist/c-CYTMWPSR.js', 'dist/c-35XU3TYA.js', 'dist/c-TNG5KKV6.js', 'dist/c-YYYVTPSY.js', 'dist/c-NVAVZB72.js', 'dist/c-SLVOW6IZ.js', 'dist/c-CCP2LNTN.js', 'dist/c-IAOQAHUL.js', 'dist/c-5J5TTOYB.js', 'dist/a-H6PPCAV3.js', 'dist/c-YWXQWUQL.js', 'dist/c-CHPEDVHR.js', 'dist/c-QJMON3RA.js', 'dist/c-IPQJLDIA.js', 'dist/c-FMWFTNHL.js', 'dist/c-UTTWEMMY.js', 'dist/c-4XOHCJDS.js', 'dist/c-FQ3DTYVO.js', 'dist/c-J5QYC36N.js', 'dist/c-GVVTRB4P.js', 'dist/c-MIHWRJD4.js', 'dist/c-KDHBVXA4.js', 'dist/c-IWSM5NPC.js', 'dist/c-5AUZGZ34.js', 'dist/c-5O43BHSJ.js', 'dist/c-VZX2FMLP.js', 'dist/c-GXLEURSU.js', 'dist/c-ZIX3YAA5.js', 'dist/c-KLCD4WCR.js', 'dist/c-XR44JYEV.js', 'dist/c-5SK7OPDQ.js', 'dist/c-QYJFRW55.js', 'dist/c-ELWL2OSC.js', 'dist/c-VXY3PI6P.js', 'dist/c-AWCYJQ7R.js', 'dist/c-64DHB6V6.js', 'dist/c-D7H65QTG.js', 'dist/c-5F4AWUZ3.js', 'dist/c-G55GALCH.js', 'dist/c-IFNWJNGY.js', 'dist/c-NTLKO53V.js', 'dist/c-RZHJXDUZ.js', 'dist/c-75Q5RMQX.js', 'dist/c-L5ZIWVLE.js', 'dist/c-MD223K7U.js', 'dist/c-6SZ6DER4.js', 'dist/c-XLEXKK7T.js', 'dist/c-WKGMAPGD.js', 'dist/c-Z6VQTIDP.js', 'dist/c-53OLKO2F.js', 'dist/c-JKSCRSKR.js', 'dist/c-EWVP3RVS.js', 'dist/c-4CHJJMPE.js', 'dist/c-IX7D7P2S.js', 'dist/c-Q6I7IEDH.js', 'dist/c-YYVONFS6.js', 'dist/c-3PJ7UKAK.js', 'dist/c-UHACSRHT.js', 'dist/c-CBREU6IP.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-UEAZCWLX.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-VTPBKMTO.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-46PDJPDJ.js', 'dist/c-J2MGBRTB.js', 'dist/c-PNEJQBQN.js', 'dist/c-6UK76GUM.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-3YR3BBEZ.js', 'dist/c-6NLECEDP.js', 'dist/c-QAD5E5T6.js', 'dist/c-55IGIA54.js', 'dist/c-IEC476XV.js', 'dist/c-ROIDHRTZ.js', 'dist/c-UBQRKXU7.js', 'dist/c-WHCY6MXR.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-B3U35LS3.js', 'dist/c-OZH4HXHL.js', 'dist/c-R7C6UCC2.js', 'dist/c-DZMLC3NU.js', 'dist/c-TIOICNZZ.js', 'dist/c-4GFNWEFQ.js', 'dist/c-PXVKEU35.js', 'dist/c-VD3VUOVY.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
