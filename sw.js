/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-tezk2gfr'/*CACHE*/;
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
  /*FILES*/ 'dist/c-NXWGM5GU.js', 'dist/c-OLQEMEZQ.js', 'dist/c-D4MWJHU3.js', 'dist/c-DIK2DW3S.js', 'dist/c-OOAYN5E2.js', 'dist/c-CSU5DIP5.js', 'dist/c-5OB4E2EV.js', 'dist/c-3ITKKHYX.js', 'dist/c-LSQZKENO.js', 'dist/c-H4ZCHMCH.js', 'dist/c-VDXHBMHP.js', 'dist/c-3HQBOX6J.js', 'dist/c-EQVXIVKD.js', 'dist/c-MDFF7CCJ.js', 'dist/c-XCBXPUHN.js', 'dist/c-2MNM72JM.js', 'dist/c-7G7HR7X3.js', 'dist/c-MPT5UOLI.js', 'dist/c-4QY7UCGY.js', 'dist/c-4BQMD7VD.js', 'dist/c-L43M3OER.js', 'dist/c-2BHAWQEW.js', 'dist/c-ZEWWLABP.js', 'dist/c-YABLSZEJ.js', 'dist/c-LTP4FRPZ.js', 'dist/c-4R5K6XN5.js', 'dist/c-CILD47F5.js', 'dist/c-DDAARPXD.js', 'dist/c-3ZGBY3T3.js', 'dist/c-3JO6USXP.js', 'dist/c-ETZP372O.js', 'dist/c-FEXW3YKD.js', 'dist/c-BLCAENRA.js', 'dist/c-EUJFTDBK.js', 'dist/c-5ELJLZAI.js', 'dist/c-4K667RMZ.js', 'dist/c-7QCANGTC.js', 'dist/c-QFRQ5LZM.js', 'dist/c-FH6FYC4L.js', 'dist/c-FTZBQ4H7.js', 'dist/c-T3YI7KBI.js', 'dist/c-2RHMFRJO.js', 'dist/c-A7KB3T3I.js', 'dist/c-JJIHU43B.js', 'dist/c-5WUZCQS6.js', 'dist/c-MCXYJIFV.js', 'dist/c-PF64YR4M.js', 'dist/c-OMSLZFBM.js', 'dist/c-WP5SMGRM.js', 'dist/c-GDN2OQ3V.js', 'dist/c-3S2RYW2K.js', 'dist/c-6N4OUMHZ.js', 'dist/c-DABDBD3X.js', 'dist/c-63T5IQKR.js', 'dist/c-SY6BOV73.js', 'dist/c-QYI3BWEU.js', 'dist/c-C2AKL62D.js', 'dist/c-K2F6SRAA.js', 'dist/c-LKKSGMUA.js', 'dist/c-4LT3P2LU.js', 'dist/c-I75AAJN7.js', 'dist/c-5FK4TQX5.js', 'dist/c-E7YFWZAL.js', 'dist/c-HS2FL6SY.js', 'dist/c-LM74LPL5.js', 'dist/c-5PF3BZFZ.js', 'dist/c-ISM3HVMI.js', 'dist/c-4CMR3FF6.js', 'dist/c-RMIH4JAP.js', 'dist/c-V66FEQAO.js', 'dist/c-URPXMR7Y.js', 'dist/c-IBUIA6TO.js', 'dist/c-35SDULQN.js', 'dist/c-TJ66R6JD.js', 'dist/c-WI6FW7TS.js', 'dist/c-FYZZNSRQ.js', 'dist/c-UESSJOBU.js', 'dist/c-SKB66A4K.js', 'dist/c-JILK27RT.js', 'dist/c-A3TJ3TSI.js', 'dist/c-S54I77YV.js', 'dist/c-LAEFD3XT.js', 'dist/c-GLEMMHL3.js', 'dist/c-DCXZL3AR.js', 'dist/c-RGSLAURO.js', 'dist/c-SHV27CKG.js', 'dist/c-AHQQE7DN.js', 'dist/c-Q2F77AMP.js', 'dist/c-Y45VNPYY.js', 'dist/c-OMMHXMOB.js', 'dist/c-4UKK56R4.js', 'dist/c-Z7Q36OA6.js', 'dist/c-JQWDBHOW.js', 'dist/c-4XBTNMSJ.js', 'dist/c-3LAQIGDX.js', 'dist/c-WQIWKSA7.js', 'dist/c-Z375MXDC.js', 'dist/c-RCHOGL2H.js', 'dist/c-HSSOQL6L.js', 'dist/c-L7BJLPIO.js', 'dist/c-6F4W2QC7.js', 'dist/c-GJYOBGSN.js', 'dist/c-QEIVVZ5D.js', 'dist/c-PMUDFILY.js', 'dist/c-TL7MVD2Q.js', 'dist/c-PYYTGZJ5.js', 'dist/c-L3SL3US4.js', 'dist/c-H2KFXWVN.js', 'dist/c-6VOFMMDM.js', 'dist/c-Y4MRIAQB.js', 'dist/c-2ZQPSTTM.js', 'dist/a-TEZK2GFR.js', 'dist/c-FSMTG556.js', 'dist/c-4D5NCCPL.js', 'dist/c-QJMON3RA.js', 'dist/c-2DFUUBHU.js', 'dist/c-6VLAHGEQ.js', 'dist/c-33JSBW2W.js', 'dist/c-HDO7NRW4.js', 'dist/c-FQ3DTYVO.js', 'dist/c-FOKFJVYB.js', 'dist/c-RBRS5DYN.js', 'dist/c-RLODYAGF.js', 'dist/c-CSGMYENC.js', 'dist/c-V5QF5TZ2.js', 'dist/c-2Y7ARER7.js', 'dist/c-W5T7C6MW.js', 'dist/c-VGOX5NK4.js', 'dist/c-GXLEURSU.js', 'dist/c-ZIX3YAA5.js', 'dist/c-GQMJTV5E.js', 'dist/c-PBNC7IFJ.js', 'dist/c-2LLNQCZI.js', 'dist/c-QYJFRW55.js', 'dist/c-AQJINVJC.js', 'dist/c-QETFXKXY.js', 'dist/c-I2KXQPBL.js', 'dist/c-SLXC3JNF.js', 'dist/c-R2PX6GVT.js', 'dist/c-ECZRNKVG.js', 'dist/c-G55GALCH.js', 'dist/c-IFNWJNGY.js', 'dist/c-CG4IA7ZU.js', 'dist/c-ZSURQLN5.js', 'dist/c-PLTTR56F.js', 'dist/c-P45MT6ME.js', 'dist/c-MD223K7U.js', 'dist/c-3HHGR5CO.js', 'dist/c-XLEXKK7T.js', 'dist/c-PJ3R2QV5.js', 'dist/c-LSDYGLUU.js', 'dist/c-HQ5U6VKW.js', 'dist/c-JKSCRSKR.js', 'dist/c-EWVP3RVS.js', 'dist/c-4CHJJMPE.js', 'dist/c-E7ZSCJ24.js', 'dist/c-Q6I7IEDH.js', 'dist/c-YRHT5UQH.js', 'dist/c-TFYVJ6P3.js', 'dist/c-SJXG535L.js', 'dist/c-6R5GY7WW.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-ZGA7WXFV.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-B4MZIIVA.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-A7OEOB4A.js', 'dist/c-ODY7JNRO.js', 'dist/c-LUV5W2PA.js', 'dist/c-K6BWCSXS.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-3YR3BBEZ.js', 'dist/c-KOMCLS3F.js', 'dist/c-KECKZN3M.js', 'dist/c-4WHMZU5S.js', 'dist/c-IEC476XV.js', 'dist/c-OLPTHQHC.js', 'dist/c-S77YP37C.js', 'dist/c-VQRUG6NE.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-PXTXKBBD.js', 'dist/c-PJ2NHPJN.js', 'dist/c-6JAKYIJ2.js', 'dist/c-PC47HVOA.js', 'dist/c-TIOICNZZ.js', 'dist/c-4GFNWEFQ.js', 'dist/c-PWSLLSPH.js', 'dist/c-MROKGZUL.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
