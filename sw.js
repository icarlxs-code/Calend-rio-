/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-xxudprrh'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-O5PMJCBD.js', 'dist/c-MEDF2IOF.js', 'dist/c-FPO42HD4.js', 'dist/c-C776UCOI.js', 'dist/c-O2WPJ3XJ.js', 'dist/c-MAQN3Z24.js', 'dist/c-CVNCS2WS.js', 'dist/c-ETAW3KU3.js', 'dist/c-FXWJWWNQ.js', 'dist/c-VYP2ZCE2.js', 'dist/c-OXHHF3PU.js', 'dist/c-TH35VU77.js', 'dist/c-7VSNLWRT.js', 'dist/c-JKA3OBLF.js', 'dist/c-THZYQ6SQ.js', 'dist/c-DQJQ27DO.js', 'dist/c-XUGQ3JRH.js', 'dist/c-CMVQRCYJ.js', 'dist/c-LDPCTINZ.js', 'dist/c-DVBYBU6Y.js', 'dist/c-IYINUYWN.js', 'dist/c-7BB5OYXJ.js', 'dist/c-FMKKJCTU.js', 'dist/c-KWLNVOGK.js', 'dist/c-FPO3O6MM.js', 'dist/c-AOCKQYY6.js', 'dist/c-REPOQVNK.js', 'dist/c-I6N7LKFL.js', 'dist/c-G5E632FA.js', 'dist/c-M4ZLULHY.js', 'dist/c-YXIBGCWS.js', 'dist/c-3EGB7PTO.js', 'dist/c-XTZO3TWB.js', 'dist/c-4IJQ2T66.js', 'dist/c-CSUAAFIO.js', 'dist/c-OQYJYMAI.js', 'dist/c-MLRTV7QL.js', 'dist/c-QV3RSTUW.js', 'dist/c-2ZMUKSBT.js', 'dist/c-LBVS4UIQ.js', 'dist/c-DULGOXSF.js', 'dist/c-XV35STSB.js', 'dist/c-27OITE5H.js', 'dist/c-4TZ3TLIR.js', 'dist/c-QNA3NI7C.js', 'dist/c-WTK7JU3Z.js', 'dist/c-SSDEXLTY.js', 'dist/c-MSDLJNN3.js', 'dist/c-PR3WB4F3.js', 'dist/c-2PZTZGDC.js', 'dist/c-ORHVXSQV.js', 'dist/c-DWIJJEOX.js', 'dist/c-ESLYNFEO.js', 'dist/c-B53EMLZP.js', 'dist/c-TBWYEZ4J.js', 'dist/c-LKKSGMUA.js', 'dist/c-QZBC4N2U.js', 'dist/c-I75AAJN7.js', 'dist/c-VFEO5V6V.js', 'dist/c-WSQTXGBS.js', 'dist/c-3QB5IGZE.js', 'dist/c-LM74LPL5.js', 'dist/c-WIAJXY37.js', 'dist/c-KPHOB7CB.js', 'dist/c-BE3RBAK3.js', 'dist/c-GA7JPQ46.js', 'dist/c-D2AUVXB3.js', 'dist/c-XFJ6TNMI.js', 'dist/c-HWWQQOH6.js', 'dist/c-DKV2NTUY.js', 'dist/c-746HH35P.js', 'dist/c-BWDOBD44.js', 'dist/c-ZQ2O554N.js', 'dist/c-5WAOZBPF.js', 'dist/c-HSOW7XTP.js', 'dist/c-X4ODY6O3.js', 'dist/c-NR7HKFW6.js', 'dist/c-74G77ULK.js', 'dist/c-XITKOJBG.js', 'dist/c-HWX7BKSG.js', 'dist/c-XPEVXIYN.js', 'dist/c-XPIO3DCI.js', 'dist/c-QCDLHELE.js', 'dist/c-WTDN6S6D.js', 'dist/c-HABBKFHB.js', 'dist/c-N7WTBC6B.js', 'dist/c-GJYOBGSN.js', 'dist/c-NFAHN3R5.js', 'dist/c-FB3XRZG7.js', 'dist/c-H2RACAG4.js', 'dist/c-RGSLAURO.js', 'dist/c-NTA3SPCN.js', 'dist/c-HVRMNEH2.js', 'dist/c-XBC57IJ3.js', 'dist/c-ULSEUBCH.js', 'dist/c-7DFRK2R5.js', 'dist/c-IU4FJCN4.js', 'dist/c-X7LDWVDN.js', 'dist/c-RTH6DJSK.js', 'dist/a-XXUDPRRH.js', 'dist/c-V7NYGL3Y.js', 'dist/c-ZBUU26EO.js', 'dist/c-FATUOY4H.js', 'dist/c-EUWSOXGK.js', 'dist/c-QJMON3RA.js', 'dist/c-56FLJKLS.js', 'dist/c-CKXDU7JS.js', 'dist/c-QMTWJSEP.js', 'dist/c-4CQGBS5R.js', 'dist/c-ZQ64ITGP.js', 'dist/c-VGSN7ENS.js', 'dist/c-4AHAXBOD.js', 'dist/c-S4KPPV2Z.js', 'dist/c-GXLEURSU.js', 'dist/c-LVFNNIFQ.js', 'dist/c-DOFZKJQA.js', 'dist/c-OHCLYGFZ.js', 'dist/c-G55GALCH.js', 'dist/c-D4ZV4URE.js', 'dist/c-YLFOYWVI.js', 'dist/c-XLEXKK7T.js', 'dist/c-WWUXRMD2.js', 'dist/c-OJNDGRUJ.js', 'dist/c-FQ3DTYVO.js', 'dist/c-ZIX3YAA5.js', 'dist/c-DOH6ZSBF.js', 'dist/c-KYARO6R3.js', 'dist/c-WHX45JTU.js', 'dist/c-URRVQK23.js', 'dist/c-QJWMUAHO.js', 'dist/c-2LXZ6DIC.js', 'dist/c-EWVP3RVS.js', 'dist/c-MJNC2OLB.js', 'dist/c-VCMGFG5C.js', 'dist/c-ZZRXCL7G.js', 'dist/c-Q6I7IEDH.js', 'dist/c-JKCENLRH.js', 'dist/c-H4W7BSTQ.js', 'dist/c-E2TE2A7G.js', 'dist/c-47MYIOY4.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-BBY7EPFS.js', 'dist/c-C6ELTZ66.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-GBWWPAJC.js', 'dist/c-Y7PLM7LB.js', 'dist/c-7N6XNO6C.js', 'dist/c-7WAGUPNU.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-S6M2O4LW.js', 'dist/c-6HSIPCZZ.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-3XCXDMXA.js', 'dist/c-6PECJDWT.js', 'dist/c-WEVMRMBK.js', 'dist/c-IEC476XV.js', 'dist/c-B76HPC32.js', 'dist/c-CK7VJTMY.js', 'dist/c-MH7DGTM6.js', 'dist/c-C73R2FQI.js', 'dist/c-PXJPOX7K.js', 'dist/c-ODZSO2IK.js', 'dist/c-3YR3BBEZ.js', 'dist/c-PHMKRYZV.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-HCBQGM5C.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
