/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-3ys2lrku'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-ZM25H4QT.js', 'dist/c-HG7KN7VJ.js', 'dist/c-2CZCSMAJ.js', 'dist/c-LLZMEZBC.js', 'dist/c-3C5PABP5.js', 'dist/c-5RWRIDAN.js', 'dist/c-SDWKTPBT.js', 'dist/c-AUJUX2JB.js', 'dist/c-GAMVI3ET.js', 'dist/c-DHGIC3KJ.js', 'dist/c-O2H3ALQZ.js', 'dist/c-A3I4NWRC.js', 'dist/c-C776UCOI.js', 'dist/c-KMME5T2S.js', 'dist/c-RAJ3Q5C6.js', 'dist/c-COI5FA65.js', 'dist/c-VZTCY6IC.js', 'dist/c-XJQRNZEH.js', 'dist/c-RSJ4RAYW.js', 'dist/c-VYP2ZCE2.js', 'dist/c-OXHHF3PU.js', 'dist/c-2366XL6L.js', 'dist/c-KC2U5NEC.js', 'dist/c-SB6PZ6CH.js', 'dist/c-CQLKBPPS.js', 'dist/c-RH3ZXVBI.js', 'dist/c-HCJSTFLH.js', 'dist/c-YKG32EAB.js', 'dist/c-4RTJ3A55.js', 'dist/c-OQYJYMAI.js', 'dist/c-25CA6DN4.js', 'dist/c-CUHRZH3K.js', 'dist/c-2ZMUKSBT.js', 'dist/c-K2LZW4YC.js', 'dist/c-ATGOA2LS.js', 'dist/c-N7ENOB6A.js', 'dist/c-TMRXRAAP.js', 'dist/c-4TZ3TLIR.js', 'dist/c-5YIDIAP7.js', 'dist/c-PX6F3ZHF.js', 'dist/c-L2G4QKRU.js', 'dist/c-KG7M67QY.js', 'dist/c-3C5GOD57.js', 'dist/c-VJAUQ6VI.js', 'dist/c-BMAUFW7Z.js', 'dist/c-C2PIQ47U.js', 'dist/c-LBRKBG7N.js', 'dist/c-N7JORFD6.js', 'dist/c-IBKF5OJW.js', 'dist/c-UA2F2T4G.js', 'dist/c-VFEO5V6V.js', 'dist/c-O43CNEDU.js', 'dist/c-3QB5IGZE.js', 'dist/c-H46R3PSZ.js', 'dist/c-YVWZFZK3.js', 'dist/c-LM74LPL5.js', 'dist/c-4C5V4OD6.js', 'dist/c-XFJ6TNMI.js', 'dist/c-SHI3O2ZT.js', 'dist/c-URPXMR7Y.js', 'dist/c-QIHAJJWU.js', 'dist/c-LGGSOOX2.js', 'dist/c-GQIMNGU4.js', 'dist/c-PTBKT7CS.js', 'dist/c-2PZTZGDC.js', 'dist/c-LKKSGMUA.js', 'dist/c-ORHVXSQV.js', 'dist/c-I75AAJN7.js', 'dist/c-IN34T5TO.js', 'dist/c-QBEACCYL.js', 'dist/c-X7K6ASBS.js', 'dist/c-ZF2PONY5.js', 'dist/c-XGPB5ANV.js', 'dist/c-O52UGBLD.js', 'dist/c-5NUKWWZ3.js', 'dist/c-QORZD4XP.js', 'dist/c-H2RACAG4.js', 'dist/c-RGSLAURO.js', 'dist/c-CWHDPPKA.js', 'dist/c-DD6P2KCX.js', 'dist/c-LRWN4W4Y.js', 'dist/c-3N7RFGXS.js', 'dist/c-HSOW7XTP.js', 'dist/c-XBWEWUGF.js', 'dist/c-NTFAEMSW.js', 'dist/c-QJSDTT6W.js', 'dist/c-AHGMSPED.js', 'dist/c-ORKKR3FD.js', 'dist/c-XPEVXIYN.js', 'dist/c-UMINKTHU.js', 'dist/c-AMKEYX6H.js', 'dist/c-KNIDXURJ.js', 'dist/c-LCOJLFOH.js', 'dist/c-LICC5SYM.js', 'dist/c-GJYOBGSN.js', 'dist/c-NFAHN3R5.js', 'dist/c-3UUB47T6.js', 'dist/c-NTA3SPCN.js', 'dist/c-HVRMNEH2.js', 'dist/c-XBC57IJ3.js', 'dist/c-PU5PE65O.js', 'dist/c-72O742FQ.js', 'dist/c-KYGEQ6PE.js', 'dist/c-JBHN77JV.js', 'dist/c-BOLDF2L3.js', 'dist/a-3YS2LRKU.js', 'dist/c-HS2MYNLD.js', 'dist/c-SZSQIGUQ.js', 'dist/c-QJMON3RA.js', 'dist/c-OUJDDWZJ.js', 'dist/c-FVTEL6ZA.js', 'dist/c-NG4SQTVE.js', 'dist/c-AODEU4IA.js', 'dist/c-G4K4ARJ6.js', 'dist/c-E4NX6CSG.js', 'dist/c-5A24ZS2L.js', 'dist/c-OGQXQS3M.js', 'dist/c-6T2JF5LR.js', 'dist/c-GXLEURSU.js', 'dist/c-HLT357DC.js', 'dist/c-ZH4QH4VU.js', 'dist/c-FQ3DTYVO.js', 'dist/c-LUZV5NE6.js', 'dist/c-ZIX3YAA5.js', 'dist/c-73PGTRGW.js', 'dist/c-VF2B2OUE.js', 'dist/c-DMWAKGM5.js', 'dist/c-G55GALCH.js', 'dist/c-7VR2O3TF.js', 'dist/c-3QZK63C2.js', 'dist/c-7U3FCXVT.js', 'dist/c-IFNWJNGY.js', 'dist/c-7ZAXEJCT.js', 'dist/c-C7MNWAQC.js', 'dist/c-MD223K7U.js', 'dist/c-YDUELSRG.js', 'dist/c-XLEXKK7T.js', 'dist/c-MPIXPEFJ.js', 'dist/c-D5UFWYGV.js', 'dist/c-QJWMUAHO.js', 'dist/c-S7C42YKU.js', 'dist/c-EWVP3RVS.js', 'dist/c-Y6HP3XJ3.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-V3QSRCFJ.js', 'dist/c-Q6I7IEDH.js', 'dist/c-5OEJKJL3.js', 'dist/c-EYVZ22NB.js', 'dist/c-ZB33S2UC.js', 'dist/c-47MYIOY4.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-BBY7EPFS.js', 'dist/c-DC35SURX.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-7HFAQK6B.js', 'dist/c-H46DI2P5.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-I6GWQRCP.js', 'dist/c-4IMSUZJE.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-3XCXDMXA.js', 'dist/c-6PECJDWT.js', 'dist/c-WEVMRMBK.js', 'dist/c-IEC476XV.js', 'dist/c-K4BGVRYJ.js', 'dist/c-2F3FGC3A.js', 'dist/c-MH7DGTM6.js', 'dist/c-C73R2FQI.js', 'dist/c-4NBOCBPS.js', 'dist/c-HEHQYJH7.js', 'dist/c-3YR3BBEZ.js', 'dist/c-IWGBG4SZ.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-HCBQGM5C.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
