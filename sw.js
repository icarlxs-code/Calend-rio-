/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-kjbcnydo'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-3SXRAVIP.js', 'dist/c-JJCPN7UA.js', 'dist/c-5DB3ZKFP.js', 'dist/c-C7P3DDXJ.js', 'dist/c-SJ7UVXRD.js', 'dist/c-PMKABBXA.js', 'dist/c-OWKAUDNN.js', 'dist/c-HCPRJEOD.js', 'dist/c-B6RT6XTQ.js', 'dist/c-QUFQIUZC.js', 'dist/c-4N7ZR4RQ.js', 'dist/c-A3I4NWRC.js', 'dist/c-LXGPSCBV.js', 'dist/c-2PZYUQ44.js', 'dist/c-VSZU27GG.js', 'dist/c-LM2LJ7B6.js', 'dist/c-AYQ2HRZ2.js', 'dist/c-WWZ4CKFM.js', 'dist/c-WRQETDIL.js', 'dist/c-Q7DVEATW.js', 'dist/c-VZVTYHI6.js', 'dist/c-SVJMM5UQ.js', 'dist/c-C3SZKMNW.js', 'dist/c-KTN2FT3K.js', 'dist/c-6DLUS346.js', 'dist/c-53JTKA27.js', 'dist/c-S5QYDLVL.js', 'dist/c-MLJRI4PA.js', 'dist/c-YQVECMMR.js', 'dist/c-5CSROIH3.js', 'dist/c-DYQAVBXY.js', 'dist/c-R3HCIZJ4.js', 'dist/c-GSINJLHH.js', 'dist/c-SN6ZPYJY.js', 'dist/c-IYCW2FE7.js', 'dist/c-PI63QFHP.js', 'dist/c-ZRYWG5NI.js', 'dist/c-5QXKTW55.js', 'dist/c-BRZBKEXT.js', 'dist/c-JMD6RXD3.js', 'dist/c-YWU6VKUA.js', 'dist/c-OOIB3FA2.js', 'dist/c-RKDD242W.js', 'dist/c-UG6MC2GO.js', 'dist/c-Y3A2VHCL.js', 'dist/c-WGUOWYR4.js', 'dist/c-FYTHU7PA.js', 'dist/c-C46H7HHO.js', 'dist/c-3PDOMCDN.js', 'dist/c-OVTCSQIR.js', 'dist/c-XFP7HVKL.js', 'dist/c-WKSCJ23F.js', 'dist/c-Q5WMT7EC.js', 'dist/c-2HSLL3AH.js', 'dist/c-PZSA3E4Y.js', 'dist/c-LM74LPL5.js', 'dist/c-AOBU5TQL.js', 'dist/c-IBCELWWW.js', 'dist/c-34WYSLOH.js', 'dist/c-URPXMR7Y.js', 'dist/c-PG2G2OVP.js', 'dist/c-ORIUQOMA.js', 'dist/c-7U62LUM4.js', 'dist/c-MWAGUGGJ.js', 'dist/c-6J2WLGRW.js', 'dist/c-LKKSGMUA.js', 'dist/c-4PXRZHGE.js', 'dist/c-I75AAJN7.js', 'dist/c-MZYNJCB3.js', 'dist/c-OSEIL2DP.js', 'dist/c-4YC5EBKL.js', 'dist/c-AZKYTALR.js', 'dist/c-HLAKY7IN.js', 'dist/c-ZPBAYOE4.js', 'dist/c-5ZCHTOKH.js', 'dist/c-K5DXQS5V.js', 'dist/c-VNXYBG6R.js', 'dist/c-RGSLAURO.js', 'dist/c-AFLJRS4Q.js', 'dist/c-BQAEGGWL.js', 'dist/c-XOPF76EZ.js', 'dist/c-XDEK5OQF.js', 'dist/c-IEW6RWC5.js', 'dist/c-R6RKETCF.js', 'dist/c-PFNOS727.js', 'dist/c-WFR3EHBF.js', 'dist/c-LXIBDA4N.js', 'dist/c-G6S2UBSO.js', 'dist/c-BD2FLT7G.js', 'dist/c-K4RZQJGI.js', 'dist/c-PE7HPYQ2.js', 'dist/c-JD2TGRZE.js', 'dist/c-HNFONCLI.js', 'dist/c-VG7KA7XK.js', 'dist/c-GJYOBGSN.js', 'dist/c-2NWPBDJH.js', 'dist/c-HEVZSH4B.js', 'dist/c-MFFXLPW6.js', 'dist/c-4GJJQD7H.js', 'dist/c-2YDILD32.js', 'dist/c-NHO2G72G.js', 'dist/c-5O6TJME4.js', 'dist/c-YQHAJOYP.js', 'dist/c-KPZXEZEV.js', 'dist/c-D5326AV5.js', 'dist/a-KJBCNYDO.js', 'dist/c-AWFUANDW.js', 'dist/c-3PSUCXHD.js', 'dist/c-QJMON3RA.js', 'dist/c-WXWUOE4D.js', 'dist/c-WJZQ3KF5.js', 'dist/c-SOCCFWLR.js', 'dist/c-6VSIB2QI.js', 'dist/c-CHACKONZ.js', 'dist/c-KGF7NGW3.js', 'dist/c-YTUQIYID.js', 'dist/c-2GJGCH5M.js', 'dist/c-26F6MMIR.js', 'dist/c-GXLEURSU.js', 'dist/c-Q4RVXVUK.js', 'dist/c-MOQBCKZQ.js', 'dist/c-FQ3DTYVO.js', 'dist/c-I6VZTHRG.js', 'dist/c-ZIX3YAA5.js', 'dist/c-HLH4MUGG.js', 'dist/c-WDBIYYX2.js', 'dist/c-LQJGC3AN.js', 'dist/c-G55GALCH.js', 'dist/c-E7M7SLEW.js', 'dist/c-6SWMJI43.js', 'dist/c-B52QDNSC.js', 'dist/c-IFNWJNGY.js', 'dist/c-FMV6MUS3.js', 'dist/c-4DO2F5PK.js', 'dist/c-MD223K7U.js', 'dist/c-REU4T34K.js', 'dist/c-XLEXKK7T.js', 'dist/c-4NQXCYZ5.js', 'dist/c-7T6F45PT.js', 'dist/c-I7KB3KLH.js', 'dist/c-XDAGN3FU.js', 'dist/c-EWVP3RVS.js', 'dist/c-N4SFZ4YT.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-DKFG2BKT.js', 'dist/c-Q6I7IEDH.js', 'dist/c-XFGHFQQI.js', 'dist/c-3RFMQPNY.js', 'dist/c-GGQVH6W6.js', 'dist/c-YXXKEHSI.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-JCVGUDAG.js', 'dist/c-NIC4VP6G.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-V3SDDOXK.js', 'dist/c-ETPMTORD.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-HW4DAM53.js', 'dist/c-FUELWUHE.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-6RLBXCUK.js', 'dist/c-FZVGKGC2.js', 'dist/c-7TFZNJLV.js', 'dist/c-IEC476XV.js', 'dist/c-ATGNW5OO.js', 'dist/c-AOL7MYNR.js', 'dist/c-3YCIZIKE.js', 'dist/c-PBAGZFCR.js', 'dist/c-KLCHGEA2.js', 'dist/c-URWD6KJH.js', 'dist/c-3YR3BBEZ.js', 'dist/c-77UBE4OW.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-O3SF5LCM.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
