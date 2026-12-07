/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-3kclhisp'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-B5J7AYOO.js', 'dist/c-4DM5M6G5.js', 'dist/c-YSXS6TQK.js', 'dist/c-Y3RP7USC.js', 'dist/c-5Q5AC3UO.js', 'dist/c-YS7HTLEZ.js', 'dist/c-IR2AO5FX.js', 'dist/c-GNZVQWHD.js', 'dist/c-7HST7TBV.js', 'dist/c-FQXZVHVK.js', 'dist/c-ZZG4E7JB.js', 'dist/c-GSKYWA3T.js', 'dist/c-IUTU7FSW.js', 'dist/c-V5BW2A5F.js', 'dist/c-QBMQ4XXK.js', 'dist/c-HAOVYYVV.js', 'dist/c-EOQKMS3T.js', 'dist/c-BGPDPNCR.js', 'dist/c-7Q45VLEB.js', 'dist/c-3K7IJ2LD.js', 'dist/c-XUAFSQJF.js', 'dist/c-DKWW4D5N.js', 'dist/c-6FGXVSHG.js', 'dist/c-YZ65SGWP.js', 'dist/c-LFKD5IPE.js', 'dist/c-7GB2ATAY.js', 'dist/c-6R3TJ3PD.js', 'dist/c-G5M2DCR7.js', 'dist/c-VE7WDABC.js', 'dist/c-PQ6X27AA.js', 'dist/c-YF2QDF3S.js', 'dist/c-IIPFEQO4.js', 'dist/c-4RAMOJMD.js', 'dist/c-ZLXE6PQL.js', 'dist/c-7DXRNQIE.js', 'dist/c-B2WGEUS6.js', 'dist/c-AIMLW2YS.js', 'dist/c-VUVOMTWP.js', 'dist/c-ZNFYPD4C.js', 'dist/c-UZ4F2DDZ.js', 'dist/c-JS3R6I4Q.js', 'dist/c-YMYHY75J.js', 'dist/c-4WOEIDZL.js', 'dist/c-OTH4WF3Y.js', 'dist/c-5I4M5RH6.js', 'dist/c-AEBL6BGD.js', 'dist/c-2ZZ7H2TE.js', 'dist/c-3NKQF2GT.js', 'dist/c-Q3W4272F.js', 'dist/c-5YQBYUGI.js', 'dist/c-HO6A2DYJ.js', 'dist/c-RYMR2X7P.js', 'dist/c-4XEYUKF6.js', 'dist/c-FVR65H3P.js', 'dist/c-I75AAJN7.js', 'dist/c-DICTWJAS.js', 'dist/c-4Z63KDG7.js', 'dist/c-U5HGW7XH.js', 'dist/c-P5IYR4FJ.js', 'dist/c-Z7HS2XFJ.js', 'dist/c-LM74LPL5.js', 'dist/c-D3ZR4WKM.js', 'dist/c-BIATTHJ7.js', 'dist/c-QOV7LKKY.js', 'dist/c-URPXMR7Y.js', 'dist/c-LALVVHJ5.js', 'dist/c-WNKQY5N6.js', 'dist/c-I6B4GRRG.js', 'dist/c-B6IWCIM7.js', 'dist/c-IVDPT2TG.js', 'dist/c-LKKSGMUA.js', 'dist/c-MN7PAWEW.js', 'dist/c-GUTBQX4Z.js', 'dist/c-67SYDZQB.js', 'dist/c-UR5MOAZO.js', 'dist/c-HFJ23PTB.js', 'dist/c-N3WSED6X.js', 'dist/c-AG2N5R67.js', 'dist/c-CZLLH3KJ.js', 'dist/c-JILIW6DC.js', 'dist/c-RGSLAURO.js', 'dist/c-5I63HJVQ.js', 'dist/c-6ZQNDCUK.js', 'dist/c-LHQM4PKX.js', 'dist/c-BDGKUQV6.js', 'dist/c-IZH7UG73.js', 'dist/c-5S2ASUIU.js', 'dist/c-YZJ246N2.js', 'dist/c-QGOVQA57.js', 'dist/c-SCDZR3ML.js', 'dist/c-5Y4NLOYY.js', 'dist/c-P4EP6TUY.js', 'dist/c-LR7WR3UW.js', 'dist/c-RTSQK73U.js', 'dist/c-6K4KMSMW.js', 'dist/c-DI6ZOWCN.js', 'dist/c-PVM45FV5.js', 'dist/c-GJYOBGSN.js', 'dist/c-R3LXSIG2.js', 'dist/c-3LIOPLGU.js', 'dist/c-6P4TH55P.js', 'dist/c-BAWF3544.js', 'dist/c-PEHT4IQF.js', 'dist/c-NPRYA4FD.js', 'dist/c-3ICWAQC3.js', 'dist/c-67YUDR7C.js', 'dist/c-NNYSHPXD.js', 'dist/c-AC77XOPG.js', 'dist/a-3KCLHISP.js', 'dist/c-GM2FBOMW.js', 'dist/c-MHPJPOAU.js', 'dist/c-TNB4DJAA.js', 'dist/c-QJMON3RA.js', 'dist/c-JIFPRAJL.js', 'dist/c-QSQDOW5S.js', 'dist/c-2YLIUEMS.js', 'dist/c-3OKEKTJC.js', 'dist/c-SNB462OZ.js', 'dist/c-TEZLTMPK.js', 'dist/c-2ZRVHTYU.js', 'dist/c-7HXPO4TX.js', 'dist/c-RE6N5IFG.js', 'dist/c-GXLEURSU.js', 'dist/c-F5WQ7PXR.js', 'dist/c-YZL62S5M.js', 'dist/c-FQ3DTYVO.js', 'dist/c-Z5FVJEKJ.js', 'dist/c-ZIX3YAA5.js', 'dist/c-ZB6ZKSZ4.js', 'dist/c-YGH4NHJP.js', 'dist/c-ESLXG4H5.js', 'dist/c-G55GALCH.js', 'dist/c-5NXTABKX.js', 'dist/c-MAN63B2U.js', 'dist/c-PABD6XG4.js', 'dist/c-IFNWJNGY.js', 'dist/c-PEPZGULP.js', 'dist/c-HYAC3Z5V.js', 'dist/c-MD223K7U.js', 'dist/c-N2JTNMPC.js', 'dist/c-XLEXKK7T.js', 'dist/c-AVLMCB2V.js', 'dist/c-Q2QD62SO.js', 'dist/c-JUPQV3U6.js', 'dist/c-7I7EXZAF.js', 'dist/c-EWVP3RVS.js', 'dist/c-7ENWSLTZ.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-JOZZMZVO.js', 'dist/c-Q6I7IEDH.js', 'dist/c-ERTQO3UA.js', 'dist/c-4MF42LHB.js', 'dist/c-3UWMKQHL.js', 'dist/c-2MFAX77C.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-UDKOBIY2.js', 'dist/c-5K565AFG.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-JNEWCC4D.js', 'dist/c-AVNF6QYI.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-D5SJWGH2.js', 'dist/c-4M3VU566.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-KYTO3BZJ.js', 'dist/c-DOBIIHIM.js', 'dist/c-GYCRF7VJ.js', 'dist/c-IEC476XV.js', 'dist/c-KCEBX7VI.js', 'dist/c-QOPK3GN7.js', 'dist/c-KOGHTFIT.js', 'dist/c-NVYYFC27.js', 'dist/c-CK3CNGNE.js', 'dist/c-4CASYJQD.js', 'dist/c-3YR3BBEZ.js', 'dist/c-QMMMMUSC.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-HT7XM425.js', 'dist/c-TIOICNZZ.js', 'dist/c-OORQFLPA.js', 'dist/c-7YE3TRB3.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
