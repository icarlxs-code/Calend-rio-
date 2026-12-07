/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-y6mnkdgw'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-SYANLEB3.js', 'dist/c-T4YO2UP5.js', 'dist/c-P4ILLCCX.js', 'dist/c-NHU7EIHF.js', 'dist/c-MYUGEFJK.js', 'dist/c-2XRWKIQI.js', 'dist/c-QFQEBHGU.js', 'dist/c-3RYVS5XT.js', 'dist/c-GYJAVPQ4.js', 'dist/c-G254PFTD.js', 'dist/c-YF4NQFEJ.js', 'dist/c-HPROPJXS.js', 'dist/c-4T3JOSYW.js', 'dist/c-EGBC4QQM.js', 'dist/c-FMSJCW2G.js', 'dist/c-ZS3JOEKN.js', 'dist/c-BMUPFNCW.js', 'dist/c-3AAM2IDO.js', 'dist/c-S456YB6V.js', 'dist/c-IHKFG3QU.js', 'dist/c-EQ3OBA4G.js', 'dist/c-2S6UUBI3.js', 'dist/c-XS5JBI5S.js', 'dist/c-V36LN6GX.js', 'dist/c-DWFPDHKX.js', 'dist/c-JE5XLROV.js', 'dist/c-TI3COSWK.js', 'dist/c-TBERUVKC.js', 'dist/c-WF4RGBXR.js', 'dist/c-YI3CRMEF.js', 'dist/c-3255L2NB.js', 'dist/c-2PQ6G6HL.js', 'dist/c-ZWDKWWUV.js', 'dist/c-LSFKV6L6.js', 'dist/c-AG3QRUO4.js', 'dist/c-OPL3JPYV.js', 'dist/c-FCA5KSZI.js', 'dist/c-65B3HQ6L.js', 'dist/c-NANDO2WQ.js', 'dist/c-BCOCLC2G.js', 'dist/c-VPATP6GT.js', 'dist/c-LDDW6MGM.js', 'dist/c-NRJTUAX3.js', 'dist/c-H6O2CTNQ.js', 'dist/c-VWV25VY5.js', 'dist/c-W4KPBRSN.js', 'dist/c-MHBCGDY2.js', 'dist/c-YAMKRISV.js', 'dist/c-TSAPGBOL.js', 'dist/c-RECRPBPN.js', 'dist/c-P3UIQLMX.js', 'dist/c-C5FYE7MN.js', 'dist/c-OTTOQUII.js', 'dist/c-RFNJ45O5.js', 'dist/c-I75AAJN7.js', 'dist/c-YJ7WMG5V.js', 'dist/c-DALMC6GL.js', 'dist/c-M3HMXTDM.js', 'dist/c-JGDCCEM4.js', 'dist/c-2LMDXUV5.js', 'dist/c-LM74LPL5.js', 'dist/c-MDABQ4TS.js', 'dist/c-MARH5EXP.js', 'dist/c-L65JOAB6.js', 'dist/c-URPXMR7Y.js', 'dist/c-QCAVRLBZ.js', 'dist/c-HZ6LXPZU.js', 'dist/c-WP5GED53.js', 'dist/c-PE6PENFI.js', 'dist/c-IQY7LZF3.js', 'dist/c-LKKSGMUA.js', 'dist/c-I7WFZSL2.js', 'dist/c-IJMTQFCM.js', 'dist/c-6K6R3L3W.js', 'dist/c-2QNV233P.js', 'dist/c-QS7EPJ2R.js', 'dist/c-PTBETGGV.js', 'dist/c-MYCY2B2M.js', 'dist/c-K7RHWECL.js', 'dist/c-KCLF4KFA.js', 'dist/c-RGSLAURO.js', 'dist/c-NSJUZEMU.js', 'dist/c-7WFKTGUU.js', 'dist/c-GT4RQS5B.js', 'dist/c-LHTO6GY2.js', 'dist/c-EH26Q4AB.js', 'dist/c-4K3QWVJT.js', 'dist/c-TLQIXB4K.js', 'dist/c-HN4HMZRH.js', 'dist/c-ND35MA34.js', 'dist/c-3JJK35BA.js', 'dist/c-HNXIIRD5.js', 'dist/c-T2IQN2VX.js', 'dist/c-HB46YCML.js', 'dist/c-HRBIG4W7.js', 'dist/c-UUEV3EV6.js', 'dist/c-L7J4XI5R.js', 'dist/c-GJYOBGSN.js', 'dist/c-MOF2PXO7.js', 'dist/c-JSV6AIK6.js', 'dist/c-J55JDGLF.js', 'dist/c-2UGIC2VF.js', 'dist/c-OIWEXMTD.js', 'dist/c-ZKJUOA5J.js', 'dist/c-WTDEOWGK.js', 'dist/c-3OVHP7JG.js', 'dist/c-IEVBLRO5.js', 'dist/c-6MJE3U7H.js', 'dist/a-Y6MNKDGW.js', 'dist/c-K5X2TLYD.js', 'dist/c-YO2QKAZQ.js', 'dist/c-QZWS5K4P.js', 'dist/c-QJMON3RA.js', 'dist/c-KDYPM6F5.js', 'dist/c-BZRC33XI.js', 'dist/c-KG76RHUT.js', 'dist/c-3YHNWQX6.js', 'dist/c-ARUE2KHM.js', 'dist/c-5OHSDGJC.js', 'dist/c-CLRSEQSW.js', 'dist/c-BYR6HAYV.js', 'dist/c-6CSEGZCP.js', 'dist/c-GXLEURSU.js', 'dist/c-265N3LXE.js', 'dist/c-F5HW54IN.js', 'dist/c-FQ3DTYVO.js', 'dist/c-E43UUZGX.js', 'dist/c-ZIX3YAA5.js', 'dist/c-BN6AOSQR.js', 'dist/c-MQH57VYG.js', 'dist/c-HGFUD2T5.js', 'dist/c-G55GALCH.js', 'dist/c-V3C5IXB3.js', 'dist/c-QCMM3IZS.js', 'dist/c-XXSVB6UO.js', 'dist/c-IFNWJNGY.js', 'dist/c-673OLBCB.js', 'dist/c-7Z4VSGSR.js', 'dist/c-MD223K7U.js', 'dist/c-CAOYN53K.js', 'dist/c-XLEXKK7T.js', 'dist/c-4MSTTJXR.js', 'dist/c-5TXQK7YJ.js', 'dist/c-SL5ZBKPC.js', 'dist/c-OFK2LWLH.js', 'dist/c-EWVP3RVS.js', 'dist/c-EAQCMNMS.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-MZSEC634.js', 'dist/c-Q6I7IEDH.js', 'dist/c-LUBXE67N.js', 'dist/c-NHALDHYY.js', 'dist/c-GSBQ7A7S.js', 'dist/c-4MR7GMGB.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-IUMNGTJX.js', 'dist/c-X7MDWEHG.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-TIRIVVX4.js', 'dist/c-YBSE4PFP.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-UWN7YEPZ.js', 'dist/c-3ZM7FJPO.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-HR7RAOWY.js', 'dist/c-XW3NUQRH.js', 'dist/c-EB5X3X74.js', 'dist/c-IEC476XV.js', 'dist/c-N7UJQAQR.js', 'dist/c-HXHOQF34.js', 'dist/c-JVKVJ4TZ.js', 'dist/c-GHWOECYK.js', 'dist/c-76U2YGGF.js', 'dist/c-FO2AJU6Q.js', 'dist/c-3YR3BBEZ.js', 'dist/c-5WRLWLKI.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-WO2KIRUV.js', 'dist/c-TIOICNZZ.js', 'dist/c-OORQFLPA.js', 'dist/c-DSEWYD5T.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
