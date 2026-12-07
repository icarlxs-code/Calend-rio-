/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-qsbyl4yd'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-A36UP5KC.js', 'dist/c-QP7FZKQM.js', 'dist/c-TK7JNEXZ.js', 'dist/c-5IZTZUNQ.js', 'dist/c-52JO7AJH.js', 'dist/c-G3GJOH7R.js', 'dist/c-QFQEBHGU.js', 'dist/c-3RYVS5XT.js', 'dist/c-SGNGTA3E.js', 'dist/c-VSQE2GUU.js', 'dist/c-T3L7ZJRH.js', 'dist/c-7E63HT4Y.js', 'dist/c-7XP662OR.js', 'dist/c-C4VJWPGE.js', 'dist/c-JKJ27WND.js', 'dist/c-PTRMUTJR.js', 'dist/c-FKJRYXDW.js', 'dist/c-EIW76TER.js', 'dist/c-375Z2R3S.js', 'dist/c-UKPVALBA.js', 'dist/c-KZDC4GJD.js', 'dist/c-KHMZK2M5.js', 'dist/c-T7KFGVUK.js', 'dist/c-IJQUBNJT.js', 'dist/c-WMFD6ZEP.js', 'dist/c-GU5QKH4W.js', 'dist/c-AQGQ2TFY.js', 'dist/c-XBKFO672.js', 'dist/c-A4GVMWL3.js', 'dist/c-5LBQXTC4.js', 'dist/c-L5KL47UF.js', 'dist/c-IWFEVELD.js', 'dist/c-3T2QIIRQ.js', 'dist/c-LSFKV6L6.js', 'dist/c-WGSQA7G3.js', 'dist/c-SYFNNYX5.js', 'dist/c-FCA5KSZI.js', 'dist/c-X3HSM52I.js', 'dist/c-ARUTES2S.js', 'dist/c-TGTACJSK.js', 'dist/c-VPATP6GT.js', 'dist/c-ZCTS2DSJ.js', 'dist/c-RHB6LZBX.js', 'dist/c-5ALCXTGQ.js', 'dist/c-CHNIAXBN.js', 'dist/c-X3TDZOMZ.js', 'dist/c-TDLQFCP3.js', 'dist/c-3FXGTIXK.js', 'dist/c-TSAPGBOL.js', 'dist/c-CDGDEI72.js', 'dist/c-IQE5DIJH.js', 'dist/c-SHWY32J3.js', 'dist/c-VXBMEDMH.js', 'dist/c-DX5VKWIW.js', 'dist/c-I75AAJN7.js', 'dist/c-YJ7WMG5V.js', 'dist/c-JTRBWFTH.js', 'dist/c-M3HMXTDM.js', 'dist/c-Q45IROND.js', 'dist/c-JOWO5CXH.js', 'dist/c-LM74LPL5.js', 'dist/c-F2OC6SHQ.js', 'dist/c-W5NNUHE4.js', 'dist/c-L65JOAB6.js', 'dist/c-URPXMR7Y.js', 'dist/c-FTOLJEIU.js', 'dist/c-MPTWLCSW.js', 'dist/c-EMREG6NC.js', 'dist/c-5NTWF2JA.js', 'dist/c-IQY7LZF3.js', 'dist/c-LKKSGMUA.js', 'dist/c-UDGA44EF.js', 'dist/c-NAGLVPDM.js', 'dist/c-5HFNAHMC.js', 'dist/c-2QNV233P.js', 'dist/c-FZNO72WX.js', 'dist/c-INHJE7ZK.js', 'dist/c-M2OGCRGD.js', 'dist/c-BATAX4CA.js', 'dist/c-KCLF4KFA.js', 'dist/c-RGSLAURO.js', 'dist/c-PLIJQYGF.js', 'dist/c-STRDZLF3.js', 'dist/c-5IXMC2ZO.js', 'dist/c-IDM764T2.js', 'dist/c-EH26Q4AB.js', 'dist/c-4K3QWVJT.js', 'dist/c-OL7DZ425.js', 'dist/c-4EREHU5I.js', 'dist/c-T7QOF3WN.js', 'dist/c-4WVK6P4X.js', 'dist/c-HNXIIRD5.js', 'dist/c-FLWO3WCP.js', 'dist/c-T3Y7DCVA.js', 'dist/c-DC6CYQBD.js', 'dist/c-3WPBM3BH.js', 'dist/c-P6KA464X.js', 'dist/c-GJYOBGSN.js', 'dist/c-B5VU226X.js', 'dist/c-3B4ROHGI.js', 'dist/c-J55JDGLF.js', 'dist/c-2UGIC2VF.js', 'dist/c-OIWEXMTD.js', 'dist/c-UNEEEKGA.js', 'dist/c-WVEFAOUZ.js', 'dist/c-KLKONPA7.js', 'dist/c-IEVBLRO5.js', 'dist/c-2SVRY6AW.js', 'dist/a-QSBYL4YD.js', 'dist/c-SZB6FP3D.js', 'dist/c-XGD4TEZP.js', 'dist/c-34JZTTXR.js', 'dist/c-QJMON3RA.js', 'dist/c-MBOXOXYA.js', 'dist/c-T6A7GNHN.js', 'dist/c-RI6OS5KF.js', 'dist/c-BFYJWXJH.js', 'dist/c-SERHSZIX.js', 'dist/c-HFUOJIGW.js', 'dist/c-M36DF47V.js', 'dist/c-JMLVOBOE.js', 'dist/c-LUT7Y3PC.js', 'dist/c-GXLEURSU.js', 'dist/c-PXV4WMVO.js', 'dist/c-C6VZ6AIG.js', 'dist/c-FQ3DTYVO.js', 'dist/c-KIQCENAG.js', 'dist/c-ZIX3YAA5.js', 'dist/c-HXN3CYKV.js', 'dist/c-IFRZJAAF.js', 'dist/c-R6ATLU5X.js', 'dist/c-G55GALCH.js', 'dist/c-PYIZBXC6.js', 'dist/c-QF2NBT2R.js', 'dist/c-MGZXS3DB.js', 'dist/c-IFNWJNGY.js', 'dist/c-5D6QUW27.js', 'dist/c-SEJXQFWH.js', 'dist/c-MD223K7U.js', 'dist/c-VY7BH373.js', 'dist/c-XLEXKK7T.js', 'dist/c-SSMJRKXZ.js', 'dist/c-XN3QPGKE.js', 'dist/c-ZHDILEPD.js', 'dist/c-K2R2G76J.js', 'dist/c-EWVP3RVS.js', 'dist/c-5DUSZB4B.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-SYRKAEX3.js', 'dist/c-Q6I7IEDH.js', 'dist/c-4UY3XZQN.js', 'dist/c-B6OJEGHA.js', 'dist/c-OKGFZM6F.js', 'dist/c-4MR7GMGB.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-KI22LMGI.js', 'dist/c-G3VUMXP4.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-ERC45GUF.js', 'dist/c-PKZILTNQ.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-PFD4STSP.js', 'dist/c-2HSWBLJF.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-HR7RAOWY.js', 'dist/c-XW3NUQRH.js', 'dist/c-EB5X3X74.js', 'dist/c-IEC476XV.js', 'dist/c-7364QYIW.js', 'dist/c-ZAYRY2AF.js', 'dist/c-JVKVJ4TZ.js', 'dist/c-EFO2ZVAP.js', 'dist/c-UGPSEGIH.js', 'dist/c-4CLTL46J.js', 'dist/c-3YR3BBEZ.js', 'dist/c-EQT3PUOK.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-HZ6PKCZ7.js', 'dist/c-TIOICNZZ.js', 'dist/c-OORQFLPA.js', 'dist/c-DSEWYD5T.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
