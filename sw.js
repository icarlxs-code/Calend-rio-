/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-hcpcol6i'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-QCHJTWFK.js', 'dist/c-35DS7YS7.js', 'dist/c-NCE6MWUM.js', 'dist/c-O3L5RVDI.js', 'dist/c-S64MQB3Z.js', 'dist/c-GDEUMPT4.js', 'dist/c-66WXBAC7.js', 'dist/c-CSJJ3WHR.js', 'dist/c-WDLGI3FF.js', 'dist/c-6CGTRP45.js', 'dist/c-GWV4U747.js', 'dist/c-I7VJ4SHR.js', 'dist/c-EZP57OEL.js', 'dist/c-CLC3X6AT.js', 'dist/c-HYGF6RKN.js', 'dist/c-WMEKSQ5Q.js', 'dist/c-ROHWYXLO.js', 'dist/c-CS4E24AO.js', 'dist/c-BUOZ737A.js', 'dist/c-KEFOLF7F.js', 'dist/c-KGIWK546.js', 'dist/c-JXODLHSW.js', 'dist/c-5AQADKIR.js', 'dist/c-FBLQVNJV.js', 'dist/c-7EWFNGFT.js', 'dist/c-O4BI3AYL.js', 'dist/c-26BOGQ5C.js', 'dist/c-IG745NRZ.js', 'dist/c-62W6SUV3.js', 'dist/c-GE235TGS.js', 'dist/c-6GFF6JYP.js', 'dist/c-LLLXPV2O.js', 'dist/c-IFS3IOQ6.js', 'dist/c-XLXSF6ZQ.js', 'dist/c-SXI3S7TW.js', 'dist/c-F3KRIMU4.js', 'dist/c-MEFKYGYV.js', 'dist/c-X7XW6OZY.js', 'dist/c-OBQL7SIL.js', 'dist/c-NBQSKX3H.js', 'dist/c-M5WP6NON.js', 'dist/c-6IHTUO7H.js', 'dist/c-NPZHIE2F.js', 'dist/c-TP4CCGPB.js', 'dist/c-RKYQTMC3.js', 'dist/c-KS3TECOH.js', 'dist/c-6FXLAQOU.js', 'dist/c-76BF5G6Q.js', 'dist/c-BJTEO577.js', 'dist/c-4TGXAGAV.js', 'dist/c-HE23FFXA.js', 'dist/c-4GLQYH5Q.js', 'dist/c-BO6WFK4W.js', 'dist/c-EEFMVMPF.js', 'dist/c-I75AAJN7.js', 'dist/c-ZEEQXTS4.js', 'dist/c-TTN27Y5N.js', 'dist/c-QUCRMTXH.js', 'dist/c-ZGYFYDBH.js', 'dist/c-3ZAGUAPE.js', 'dist/c-LM74LPL5.js', 'dist/c-JJFLCPKC.js', 'dist/c-DWNNTTI4.js', 'dist/c-2HPP4XXW.js', 'dist/c-URPXMR7Y.js', 'dist/c-6EURJDOR.js', 'dist/c-PM6U4CW5.js', 'dist/c-RQUGO653.js', 'dist/c-VMOXAHAS.js', 'dist/c-FSZLBWUM.js', 'dist/c-LKKSGMUA.js', 'dist/c-WE3NAVAR.js', 'dist/c-OCALB362.js', 'dist/c-XE62HKU4.js', 'dist/c-V6QXK2UA.js', 'dist/c-XTNZFEJZ.js', 'dist/c-FGKLPOFR.js', 'dist/c-TVLERAIF.js', 'dist/c-FCDNX62B.js', 'dist/c-3V6UM3GW.js', 'dist/c-RGSLAURO.js', 'dist/c-UC5HANNH.js', 'dist/c-2BK24BXM.js', 'dist/c-YV2E27FQ.js', 'dist/c-KORC4QIP.js', 'dist/c-LOQ6CFIT.js', 'dist/c-5K6AUAVZ.js', 'dist/c-3QXSF32F.js', 'dist/c-JWT7LLZB.js', 'dist/c-BRYR6LJL.js', 'dist/c-XFOMNFF2.js', 'dist/c-QM3HM3S2.js', 'dist/c-H26I26YI.js', 'dist/c-ZWXA257M.js', 'dist/c-FMU5FXRE.js', 'dist/c-I65ADNQQ.js', 'dist/c-EAQQANFD.js', 'dist/c-GJYOBGSN.js', 'dist/c-VE74K2ME.js', 'dist/c-HODQNPG5.js', 'dist/c-6QBBTPH7.js', 'dist/c-46JBGFQG.js', 'dist/c-PLCHVF6S.js', 'dist/c-B4NJQ5O6.js', 'dist/c-SJM2AI6E.js', 'dist/c-LI6ZIZLZ.js', 'dist/c-KWQ4TTI2.js', 'dist/c-ZAM4IAAD.js', 'dist/a-HCPCOL6I.js', 'dist/c-AYSANVBH.js', 'dist/c-7LW47C3I.js', 'dist/c-VY37GSR4.js', 'dist/c-QJMON3RA.js', 'dist/c-PYYNN55I.js', 'dist/c-XJ7U2NXB.js', 'dist/c-SBXD3ZOY.js', 'dist/c-XP2JZFQI.js', 'dist/c-2ZZGMIVQ.js', 'dist/c-F2RRSK3J.js', 'dist/c-J3DAOPHM.js', 'dist/c-YURUMWHI.js', 'dist/c-BDS6GQY7.js', 'dist/c-GXLEURSU.js', 'dist/c-RUNHA465.js', 'dist/c-HCVI3FKK.js', 'dist/c-FQ3DTYVO.js', 'dist/c-SGAOZCT3.js', 'dist/c-ZIX3YAA5.js', 'dist/c-7VTNFIIU.js', 'dist/c-ZTNUEMYR.js', 'dist/c-YEWYTNQF.js', 'dist/c-G55GALCH.js', 'dist/c-DUUTCA5Q.js', 'dist/c-QFRSCYPH.js', 'dist/c-USBHHO44.js', 'dist/c-IFNWJNGY.js', 'dist/c-3FETMUSK.js', 'dist/c-GZWPA6CE.js', 'dist/c-MD223K7U.js', 'dist/c-UCUCQEPX.js', 'dist/c-XLEXKK7T.js', 'dist/c-5MXQY2QC.js', 'dist/c-5G7GSNAI.js', 'dist/c-G5HTOIMX.js', 'dist/c-EBZ32YNW.js', 'dist/c-EWVP3RVS.js', 'dist/c-WRSIS3EK.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-B5SALQ75.js', 'dist/c-Q6I7IEDH.js', 'dist/c-QBLQ3JLB.js', 'dist/c-B46ILVRO.js', 'dist/c-YEYSQ6UE.js', 'dist/c-TFQBN7PP.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-QINH3RIJ.js', 'dist/c-2W4YE6AX.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-KR62ROQY.js', 'dist/c-BSC2RVFY.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-YCOEKZ32.js', 'dist/c-2SI2YNYJ.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-ASYOLI3C.js', 'dist/c-QZILEUON.js', 'dist/c-G32WNQLK.js', 'dist/c-IEC476XV.js', 'dist/c-3WOYQDE3.js', 'dist/c-NUCI4UHC.js', 'dist/c-3EUBI2IK.js', 'dist/c-JNPB3HTG.js', 'dist/c-BR7DDGYA.js', 'dist/c-GF6AHLEG.js', 'dist/c-3YR3BBEZ.js', 'dist/c-KSDJP34C.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-26O7DPBL.js', 'dist/c-TIOICNZZ.js', 'dist/c-OORQFLPA.js', 'dist/c-QK4T75EJ.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
