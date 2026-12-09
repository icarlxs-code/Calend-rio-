/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-pzu45h23'/*CACHE*/;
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
  /*FILES*/ 'dist/c-5LCH4ZK7.js', 'dist/c-D5GERPCF.js', 'dist/c-7VSAUSUZ.js', 'dist/c-2U63GC62.js', 'dist/c-TTS5ICUD.js', 'dist/c-G5XZCG4F.js', 'dist/c-C23S3UET.js', 'dist/c-WPDLZZW3.js', 'dist/c-6FUWZISU.js', 'dist/c-OWBQLGDF.js', 'dist/c-7EXR7PDD.js', 'dist/c-6HBCVD2O.js', 'dist/c-2XV5ALTV.js', 'dist/c-KGXVR525.js', 'dist/c-MWWDO6FM.js', 'dist/c-MXHGJ5IH.js', 'dist/c-WM4VH7KN.js', 'dist/c-MSJU3HNR.js', 'dist/c-GEICEL74.js', 'dist/c-4TFB4RGX.js', 'dist/c-RTDJQHW5.js', 'dist/c-XKWXQAY7.js', 'dist/c-PXBRUOUC.js', 'dist/c-65LRGXBB.js', 'dist/c-NYCU3LCH.js', 'dist/c-ZEHFU6XT.js', 'dist/c-25CITJYY.js', 'dist/c-CBRKLJCN.js', 'dist/c-K2DUI5RG.js', 'dist/c-U3N7PD4G.js', 'dist/c-LOYAXJ4F.js', 'dist/c-B5PGQNAJ.js', 'dist/c-TSG2OBTI.js', 'dist/c-HEXDL3GU.js', 'dist/c-FHR53BWW.js', 'dist/c-UYVNXOZF.js', 'dist/c-LJTWUML4.js', 'dist/c-LQYZCU5L.js', 'dist/c-K264TPLO.js', 'dist/c-FRWTFVQA.js', 'dist/c-WYRLTZ6A.js', 'dist/c-3XKSCJAP.js', 'dist/c-WADS4YEK.js', 'dist/c-2XH47TZG.js', 'dist/c-327HOOMQ.js', 'dist/c-R7QBDK6R.js', 'dist/c-KQKAN32A.js', 'dist/c-MMIUITBU.js', 'dist/c-LJZXZAXL.js', 'dist/c-MYUHLKSJ.js', 'dist/c-T6CTM4VC.js', 'dist/c-MXVK7IAN.js', 'dist/c-7IJURKLE.js', 'dist/c-ZECZLC35.js', 'dist/c-F6P5O7EF.js', 'dist/c-5KGQL7SS.js', 'dist/c-6TAWV73R.js', 'dist/c-FXVOUK4G.js', 'dist/c-BIECXX5D.js', 'dist/c-LGA3KU4G.js', 'dist/c-GUFKBE7U.js', 'dist/c-GJYOBGSN.js', 'dist/c-UUB2IOF3.js', 'dist/c-3FJF76QI.js', 'dist/c-JCJ7GP4W.js', 'dist/c-C5FV4PEN.js', 'dist/c-RWNNTMIK.js', 'dist/c-2BBUGZIJ.js', 'dist/c-IC3DVUI5.js', 'dist/c-HKLRI4CK.js', 'dist/c-IIY5AMOT.js', 'dist/c-DUILVRUU.js', 'dist/c-HUERZLOM.js', 'dist/c-T4IC5PUT.js', 'dist/c-FB4IXS3M.js', 'dist/c-6OOWFAQS.js', 'dist/c-Z27QOWUC.js', 'dist/c-PKPVII7E.js', 'dist/c-TKWKGCAQ.js', 'dist/c-EFBX6F2R.js', 'dist/c-6HYAZGKG.js', 'dist/c-I75AAJN7.js', 'dist/c-KUTL23WM.js', 'dist/c-DJEN2QHH.js', 'dist/c-FKMDL2CM.js', 'dist/c-6UGWLVKP.js', 'dist/c-ORNCADPR.js', 'dist/c-XUZLIZ4Q.js', 'dist/c-WIUYWGKG.js', 'dist/c-RTGBBMYI.js', 'dist/c-URPXMR7Y.js', 'dist/c-LW5KLL53.js', 'dist/c-GEQOS2Y2.js', 'dist/c-EXGNMSVQ.js', 'dist/c-2PFIRNB2.js', 'dist/c-RL6FXLVS.js', 'dist/c-CG2PCR2P.js', 'dist/c-MJOQN3F5.js', 'dist/c-IBKTYDG6.js', 'dist/c-EMPGV2HF.js', 'dist/c-ISHTAWNQ.js', 'dist/c-4H425X3N.js', 'dist/c-XSYZXKC6.js', 'dist/c-FQCSDL3L.js', 'dist/c-A5MVZTLB.js', 'dist/c-4HKU7QEE.js', 'dist/c-I32FU6JN.js', 'dist/c-QLHKE7ZW.js', 'dist/c-QLGR6GNZ.js', 'dist/c-MJEXOOEI.js', 'dist/c-ROG4SM7X.js', 'dist/c-B6MV6UOT.js', 'dist/c-4T7QY4CT.js', 'dist/c-AKALFSRZ.js', 'dist/c-NQ6OYOW6.js', 'dist/c-S72FD5EF.js', 'dist/c-3ZBHB4YY.js', 'dist/c-4OUDDVYZ.js', 'dist/c-IB7LJESN.js', 'dist/c-TJPSDP2D.js', 'dist/c-6VYQYL34.js', 'dist/c-CNRTQAZL.js', 'dist/c-5XXG6LD7.js', 'dist/c-GDSF333A.js', 'dist/c-T4BEWJGO.js', 'dist/c-JNOBYBGV.js', 'dist/c-5DTHPHBB.js', 'dist/c-44WUSG3E.js', 'dist/c-RND6MXJ2.js', 'dist/c-FBK5K2KU.js', 'dist/c-N5C3334G.js', 'dist/c-2JXU7IF6.js', 'dist/c-5TOB4JVY.js', 'dist/a-PZU45H23.js', 'dist/c-YMTPSSM7.js', 'dist/c-NGWMKH4C.js', 'dist/c-VZBUGG6A.js', 'dist/c-SMDSWK2K.js', 'dist/c-2MUP3KYO.js', 'dist/c-T3GP2E37.js', 'dist/c-57FGXF6P.js', 'dist/c-F6CNKPEV.js', 'dist/c-FQ3DTYVO.js', 'dist/c-V37XWWSQ.js', 'dist/c-BTFLEIIA.js', 'dist/c-TRA2ZWSR.js', 'dist/c-OXDSUQVH.js', 'dist/c-5K33X3YH.js', 'dist/c-LLDM6IXQ.js', 'dist/c-RMOG4VVK.js', 'dist/c-I6WM2OTU.js', 'dist/c-CHZEEKVF.js', 'dist/c-DXMFN2EV.js', 'dist/c-KGFNH5ID.js', 'dist/c-3EUOSYTU.js', 'dist/c-XBLM536D.js', 'dist/c-IFNWJNGY.js', 'dist/c-KYLKTEZY.js', 'dist/c-L7674BKS.js', 'dist/c-VUYCOMY3.js', 'dist/c-FME67MZE.js', 'dist/c-PKVREFPS.js', 'dist/c-3G2KVWVJ.js', 'dist/c-EWVP3RVS.js', 'dist/c-3SBY723P.js', 'dist/c-E6J5IH3G.js', 'dist/c-JKSCRSKR.js', 'dist/c-EPEQKN57.js', 'dist/c-MD223K7U.js', 'dist/c-UZIJEDG4.js', 'dist/c-JGBCNB5G.js', 'dist/c-GVAFMPLH.js', 'dist/c-6DMYTCNT.js', 'dist/c-M5QBBJ4S.js', 'dist/c-VHS2JEDX.js', 'dist/c-G55GALCH.js', 'dist/c-D6WQ3ZCC.js', 'dist/c-GXLEURSU.js', 'dist/c-WISB5QIY.js', 'dist/c-LHOPVS6K.js', 'dist/c-PPBDSIVS.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-XLEXKK7T.js', 'dist/c-6DRFEBI7.js', 'dist/c-Q6JR3AKN.js', 'dist/c-DRQJG5SI.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-G7CQO6GE.js', 'dist/c-WWZ2OSE7.js', 'dist/c-TJ5YY4O7.js', 'dist/c-JQZ7QF66.js', 'dist/c-O6STZHMY.js', 'dist/c-JPCUGSOF.js', 'dist/c-22CXU6JB.js', 'dist/c-C4ASTMSR.js', 'dist/c-YIHK43HO.js', 'dist/c-T65TAB7E.js', 'dist/c-Q6I7IEDH.js', 'dist/c-KMPLQD4A.js', 'dist/c-CHDNLTHE.js', 'dist/c-3YR3BBEZ.js', 'dist/c-HI3LI6EK.js', 'dist/c-2WBA5YRS.js', 'dist/c-MTYC5WVO.js', 'dist/c-PZ3ZOCBZ.js', 'dist/c-FJWD3IX2.js', 'dist/c-W2EIGUDV.js', 'dist/c-YG5MT2OG.js', 'dist/c-CIEJVWQB.js', 'dist/c-RICAUSDB.js', 'dist/c-GRVRJIUM.js', 'dist/c-BR5BDOS2.js', 'dist/c-SRIPHI3I.js', 'dist/c-RXH3ZEKT.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-3WAWFBQJ.js', 'dist/c-WIR4YWFP.js', 'dist/c-GVQJ5BOD.js', 'dist/c-RAAUNOLW.js', 'dist/c-IBSR3HC7.js', 'dist/c-J6JIL7LU.js', 'dist/c-MJJCAPSW.js', 'dist/c-QM7IXKRJ.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
