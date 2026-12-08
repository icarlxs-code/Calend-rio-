/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-xefivebj'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-E3KV2FEU.js', 'dist/c-56UIIJVD.js', 'dist/c-VCTGUUF7.js', 'dist/c-LKOBD2ON.js', 'dist/c-3ZE4E4AR.js', 'dist/c-QDG2UFEH.js', 'dist/c-5CXBAO3Y.js', 'dist/c-ZVFTUHD4.js', 'dist/c-TAIMEJG7.js', 'dist/c-UNK3Q5XG.js', 'dist/c-CZYNBEDV.js', 'dist/c-RMD6MPDD.js', 'dist/c-GVXNOYJW.js', 'dist/c-AVLQUOJ7.js', 'dist/c-D3DX2CKQ.js', 'dist/c-SIZCJAAX.js', 'dist/c-2QSP5MZM.js', 'dist/c-2YFPAQLI.js', 'dist/c-TNSSY5VL.js', 'dist/c-XSWMHOES.js', 'dist/c-J73TPWFR.js', 'dist/c-WCGKL5AI.js', 'dist/c-EL5M6N5H.js', 'dist/c-PBVPNWOM.js', 'dist/c-IJIBPILF.js', 'dist/c-4XXGWGCO.js', 'dist/c-WWRSO2EQ.js', 'dist/c-WTQHEV4L.js', 'dist/c-SFD6UCIP.js', 'dist/c-6KKWQ34D.js', 'dist/c-XWSRFWKS.js', 'dist/c-BYNIGTH5.js', 'dist/c-GY2XLLPK.js', 'dist/c-VYMXSX75.js', 'dist/c-RLXVHO77.js', 'dist/c-JIRUVRAL.js', 'dist/c-5FZT3S7Z.js', 'dist/c-6GWJ5AEW.js', 'dist/c-XQGKD7RV.js', 'dist/c-E6MLR66D.js', 'dist/c-RA2OCHLP.js', 'dist/c-DNVRWCAL.js', 'dist/c-C7XJFHIW.js', 'dist/c-LIHGER6X.js', 'dist/c-UZXPP3OM.js', 'dist/c-SZBXZX4K.js', 'dist/c-JT62OBOW.js', 'dist/c-434NNQ7G.js', 'dist/c-MBPYLQ32.js', 'dist/c-IR4JFNLI.js', 'dist/c-DQCLNGZU.js', 'dist/c-P2QBBXUV.js', 'dist/c-TRPINO3H.js', 'dist/c-RSGFO6LK.js', 'dist/c-I75AAJN7.js', 'dist/c-X3NQI4TX.js', 'dist/c-PVBYAZLP.js', 'dist/c-NUJO3APE.js', 'dist/c-NZD4OJN7.js', 'dist/c-TQ5U34TS.js', 'dist/c-LM74LPL5.js', 'dist/c-DVTX2DAH.js', 'dist/c-XRNOEPM3.js', 'dist/c-PDRAX4SG.js', 'dist/c-URPXMR7Y.js', 'dist/c-ZDZN6KYH.js', 'dist/c-TJLNSVFJ.js', 'dist/c-H3P4IF4T.js', 'dist/c-QJKVDZJY.js', 'dist/c-H7GDL3YX.js', 'dist/c-LKKSGMUA.js', 'dist/c-Z6LYH5NP.js', 'dist/c-W2CKHG3E.js', 'dist/c-JLXA77IG.js', 'dist/c-7LVIKW3U.js', 'dist/c-AU7DNGPO.js', 'dist/c-LXFM5WIR.js', 'dist/c-DM2P5BDR.js', 'dist/c-POL35ZTO.js', 'dist/c-BE4XUGIZ.js', 'dist/c-RGSLAURO.js', 'dist/c-OV5LVUEH.js', 'dist/c-MLMFZL32.js', 'dist/c-YBOEKES4.js', 'dist/c-VY5F3HEK.js', 'dist/c-L2WOQD3U.js', 'dist/c-EOMSRBQ7.js', 'dist/c-OAPB5P7B.js', 'dist/c-BLOK4OH4.js', 'dist/c-6UZPPQKY.js', 'dist/c-JL3YX7LA.js', 'dist/c-IGQB645P.js', 'dist/c-RLYQOMYT.js', 'dist/c-MBG5BBVD.js', 'dist/c-2TL43OLZ.js', 'dist/c-CNOCID3O.js', 'dist/c-HW2RFHTO.js', 'dist/c-GJYOBGSN.js', 'dist/c-SRUBECBC.js', 'dist/c-USVZ7Y5K.js', 'dist/c-FKAG4ZYU.js', 'dist/c-2L5DUWFS.js', 'dist/c-YQOVG5P7.js', 'dist/c-G35UZJIB.js', 'dist/c-GKA6A6MS.js', 'dist/c-RKLKK4S6.js', 'dist/c-D7UBGFKO.js', 'dist/c-5VD2S7SQ.js', 'dist/a-XEFIVEBJ.js', 'dist/c-LEZWXWL3.js', 'dist/c-3NHLWSSF.js', 'dist/c-PITNZJYZ.js', 'dist/c-QJMON3RA.js', 'dist/c-BUSKWUL6.js', 'dist/c-57T3VTU2.js', 'dist/c-Z3A5K4SO.js', 'dist/c-ULZE5J6J.js', 'dist/c-PNOQAKUL.js', 'dist/c-VFYH6LKT.js', 'dist/c-KW5WVDZB.js', 'dist/c-5K3TJCHJ.js', 'dist/c-UVIQJQML.js', 'dist/c-GXLEURSU.js', 'dist/c-OVXN4POB.js', 'dist/c-WCCUPI25.js', 'dist/c-FQ3DTYVO.js', 'dist/c-6NN5N2G3.js', 'dist/c-ZIX3YAA5.js', 'dist/c-OU55PJZE.js', 'dist/c-2374D3DR.js', 'dist/c-GCAGAYEU.js', 'dist/c-G55GALCH.js', 'dist/c-YCUOQNRK.js', 'dist/c-LFCYSIVM.js', 'dist/c-SKDDWHD4.js', 'dist/c-IFNWJNGY.js', 'dist/c-NKC6FLWJ.js', 'dist/c-TB3UGLJV.js', 'dist/c-MD223K7U.js', 'dist/c-QQAPVQ6I.js', 'dist/c-XLEXKK7T.js', 'dist/c-4CNJO6LG.js', 'dist/c-PMRXUHAB.js', 'dist/c-H7GTWBHF.js', 'dist/c-AIGXSO4Y.js', 'dist/c-EWVP3RVS.js', 'dist/c-M63MQFG2.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-77ZYAYPG.js', 'dist/c-Q6I7IEDH.js', 'dist/c-OEBBYU53.js', 'dist/c-O2KAZSV7.js', 'dist/c-BQ22LETT.js', 'dist/c-EOTR4TPI.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-YCFUPPTZ.js', 'dist/c-R2OS5MNF.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-KS7GTSGC.js', 'dist/c-FBAXZWYV.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-JRM6N7LN.js', 'dist/c-4PO4H7BH.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-IM3XBSTE.js', 'dist/c-VUABCYXA.js', 'dist/c-LISVKJPT.js', 'dist/c-IEC476XV.js', 'dist/c-EHYJQJWH.js', 'dist/c-I3SZB4IA.js', 'dist/c-EAXX7NKT.js', 'dist/c-RPOLU2X5.js', 'dist/c-RDEBZC7F.js', 'dist/c-HCJ4HJE2.js', 'dist/c-3YR3BBEZ.js', 'dist/c-HGRBNAAK.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-IXF2VTAF.js', 'dist/c-TIOICNZZ.js', 'dist/c-OORQFLPA.js', 'dist/c-X3Q7Z3FU.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/lembra/maos.js', 'js/lembra/vivo.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
