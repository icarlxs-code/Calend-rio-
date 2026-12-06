/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-4oncaf25'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-LEJTQWTZ.js', 'dist/c-CDICW3FE.js', 'dist/c-LHYOIHAX.js', 'dist/c-C3WURWKN.js', 'dist/c-M7LMH3XJ.js', 'dist/c-3NGQY53T.js', 'dist/c-7U4T4DHB.js', 'dist/c-FPO42HD4.js', 'dist/c-PNIVWCKY.js', 'dist/c-4K3Q7DLZ.js', 'dist/c-OG4JXTBA.js', 'dist/c-ZEBNBENQ.js', 'dist/c-DH4KESEE.js', 'dist/c-VFME4VH5.js', 'dist/c-DWVJKMF6.js', 'dist/c-FS5M7YUI.js', 'dist/c-FDCW4CZ5.js', 'dist/c-JZWQWM4F.js', 'dist/c-JTFSSG65.js', 'dist/c-GTQDCN4R.js', 'dist/c-OU5YQO3M.js', 'dist/c-XITJCBEC.js', 'dist/c-BJRXTD3E.js', 'dist/c-NTL5RS6K.js', 'dist/c-C2JCTH5T.js', 'dist/c-I6RSVUVL.js', 'dist/c-VHUCZ5SY.js', 'dist/c-X4CIB5XP.js', 'dist/c-E6B3NJVN.js', 'dist/c-3MEWKK54.js', 'dist/c-MPJB4XAI.js', 'dist/c-DRSMJGJN.js', 'dist/c-I5YSRWQF.js', 'dist/c-BY4FCXOL.js', 'dist/c-WPRXYDF6.js', 'dist/c-7MXIQ57N.js', 'dist/c-LFLPOLYO.js', 'dist/c-GPTYGTPR.js', 'dist/c-HTVSENCQ.js', 'dist/c-CVEYFH4K.js', 'dist/c-2PYJE3GT.js', 'dist/c-62SBPHI2.js', 'dist/c-6X5L2YTW.js', 'dist/c-H3PTP4GA.js', 'dist/c-LEFLMI73.js', 'dist/c-QQN2OK7Z.js', 'dist/c-3WHJPOO6.js', 'dist/c-AUAQOLWQ.js', 'dist/c-PMYH4I5L.js', 'dist/c-2QTSPSTK.js', 'dist/c-E5T55IAQ.js', 'dist/c-GFS6MWR2.js', 'dist/c-F723ZTNH.js', 'dist/c-LDOYHXGK.js', 'dist/c-7SZK7U2L.js', 'dist/c-CUCGSMGS.js', 'dist/c-I75AAJN7.js', 'dist/c-G5XS4S6O.js', 'dist/c-IEPR4K4E.js', 'dist/c-XYZTUKON.js', 'dist/c-GSZAZOY7.js', 'dist/c-D6OJJAOG.js', 'dist/c-DYP4R7OK.js', 'dist/c-QVBNT4OH.js', 'dist/c-YEZLROOQ.js', 'dist/c-IFS2KWLD.js', 'dist/c-EFGAYE5G.js', 'dist/c-D6SS7SXN.js', 'dist/c-Z776FTCO.js', 'dist/c-QZPKH76O.js', 'dist/c-ODKN4PUZ.js', 'dist/c-HA5TJ3VC.js', 'dist/c-DA3RDAKL.js', 'dist/c-GRJBFC23.js', 'dist/c-ARBDMZGD.js', 'dist/c-YAZYU4FN.js', 'dist/c-YSLWVW7P.js', 'dist/c-A6IJUT2F.js', 'dist/c-STV3ZQFZ.js', 'dist/c-VZ5XRTZE.js', 'dist/c-GJYOBGSN.js', 'dist/c-OEABI77I.js', 'dist/c-SNYQXHHS.js', 'dist/c-6QMGXWYW.js', 'dist/c-RGSLAURO.js', 'dist/c-BWDZ7RWZ.js', 'dist/c-TXNJ5P5M.js', 'dist/c-G7TXIBDN.js', 'dist/c-2WZOYJLL.js', 'dist/c-33P77JMP.js', 'dist/c-T4JATPUN.js', 'dist/c-OI7ZQ45I.js', 'dist/c-3CXH6LLR.js', 'dist/a-4ONCAF25.js', 'dist/c-5TOD7SQ7.js', 'dist/c-6VTCXVZ7.js', 'dist/c-CIJ5CEZC.js', 'dist/c-Q3RTA6PI.js', 'dist/c-JKN34BLL.js', 'dist/c-BVNGADQK.js', 'dist/c-SXTI57W5.js', 'dist/c-FQ3DTYVO.js', 'dist/c-SIZCW3NC.js', 'dist/c-5F44ZEYB.js', 'dist/c-FE27OIRP.js', 'dist/c-TAMYVDVR.js', 'dist/c-346QFNMZ.js', 'dist/c-36KTPWXB.js', 'dist/c-KYZ5673R.js', 'dist/c-5C74ZLA4.js', 'dist/c-UB3SPCDT.js', 'dist/c-2F57DJGD.js', 'dist/c-KU22ENAF.js', 'dist/c-HIAZYLE3.js', 'dist/c-ECSETO3R.js', 'dist/c-CWQ56WUZ.js', 'dist/c-EWVP3RVS.js', 'dist/c-U6YNW6QT.js', 'dist/c-SWHTLCLR.js', 'dist/c-7HXCH4R7.js', 'dist/c-HXLQBUFE.js', 'dist/c-G55GALCH.js', 'dist/c-ZIX3YAA5.js', 'dist/c-CMZRM4D4.js', 'dist/c-UDPYTJ3K.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-UO6Z7GU3.js', 'dist/c-DTVV4I6M.js', 'dist/c-GE6W32FG.js', 'dist/c-YIWWIQTK.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-T2U2PFSL.js', 'dist/c-KAGITRGK.js', 'dist/c-GAL4NDUC.js', 'dist/c-FJWD3IX2.js', 'dist/c-MXYC7LMP.js', 'dist/c-CDUOQT4R.js', 'dist/c-QESVRA6N.js', 'dist/c-7WAGUPNU.js', 'dist/c-X4JYASI2.js', 'dist/c-B6M4JMRZ.js', 'dist/c-VHU2VJMN.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-HGREZTRL.js', 'dist/c-AVJ4O64Q.js', 'dist/c-CY7ZB5FV.js', 'dist/c-IEC476XV.js', 'dist/c-4XNZ4ATM.js', 'dist/c-QPB2YNQZ.js', 'dist/c-34ACSYJY.js', 'dist/c-N7MU6XJT.js', 'dist/c-ATNTCMSH.js', 'dist/c-EJLYOMOA.js', 'dist/c-SRPIC3B7.js', 'dist/c-GSMPBHFC.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-A6N24AQG.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
    e.respondWith(caches.open(MEDIA).then((c) => c.match(e.request, { ignoreSearch: true }).then((hit) => {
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
      icon: 'icons/icon-192.png',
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
