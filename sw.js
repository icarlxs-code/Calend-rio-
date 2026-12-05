/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-k7jz2dhe'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-PJB56ZAI.js', 'dist/c-LLFNQFKP.js', 'dist/c-CCMI4EBW.js', 'dist/c-IAC7RGXU.js', 'dist/c-HOUJCEXQ.js', 'dist/c-LIK5MTEZ.js', 'dist/c-5TKG7I45.js', 'dist/c-IIXZMDIE.js', 'dist/c-LXXUG76I.js', 'dist/c-ZGNHCWB3.js', 'dist/c-TMUJ2MD2.js', 'dist/c-DJHQ4SAP.js', 'dist/c-6ACOEFGJ.js', 'dist/c-FPO42HD4.js', 'dist/c-NIMTK5US.js', 'dist/c-LM7UTG2B.js', 'dist/c-HQQZFVHF.js', 'dist/c-PQ5VPZDJ.js', 'dist/c-Y7KXLIMD.js', 'dist/c-WDCD2KER.js', 'dist/c-L55EVTA4.js', 'dist/c-K5LXEKQ2.js', 'dist/c-47FIEL2I.js', 'dist/c-E3IWMWIH.js', 'dist/c-RF6UGVSM.js', 'dist/c-EPE7GHHZ.js', 'dist/c-FH32YTVE.js', 'dist/c-VLVNB53X.js', 'dist/c-ILK22TXJ.js', 'dist/c-KDSVLVUP.js', 'dist/c-J4G7UJOM.js', 'dist/c-MT4SUVI2.js', 'dist/c-VWSI3NXX.js', 'dist/c-WRNZMBJZ.js', 'dist/c-PY473YWT.js', 'dist/c-HRN53ZFA.js', 'dist/c-BETFN53Q.js', 'dist/c-42YSN2JH.js', 'dist/c-ZAIALEBM.js', 'dist/c-GIOGZNZW.js', 'dist/c-SU5XMH35.js', 'dist/c-CNLO4I7P.js', 'dist/c-D2SFAWGI.js', 'dist/c-ZE5I7TK7.js', 'dist/c-Y25VOCVE.js', 'dist/c-3WDFU6RA.js', 'dist/c-O76LRZ3B.js', 'dist/c-QXH3CKOP.js', 'dist/c-FYN5C5FY.js', 'dist/c-DKYDBHTB.js', 'dist/c-N2XI2JLD.js', 'dist/c-I75AAJN7.js', 'dist/c-AHFDB7BA.js', 'dist/c-TIL3TBKQ.js', 'dist/c-4SMCBB4E.js', 'dist/c-K4R63KNQ.js', 'dist/c-HLSZ7QS4.js', 'dist/c-5YHTBIHD.js', 'dist/c-C4KJSK5F.js', 'dist/c-NUC5BBMF.js', 'dist/c-XWZKPPMU.js', 'dist/c-7VKGGSBH.js', 'dist/c-OYIXBI3D.js', 'dist/c-G3T5SLWD.js', 'dist/c-GLCBXEJY.js', 'dist/c-NKZI45TY.js', 'dist/c-MHSAPTBB.js', 'dist/c-TVYTR2OT.js', 'dist/c-REPQYODV.js', 'dist/c-FGIY37V6.js', 'dist/c-6XPRV25S.js', 'dist/c-V3ZTHHOZ.js', 'dist/c-SVDDRA67.js', 'dist/c-222HWD5U.js', 'dist/c-MR5S5KEU.js', 'dist/c-T5L53EWT.js', 'dist/c-7EAWCHKN.js', 'dist/c-6XAJRR6U.js', 'dist/c-CMIRCM6C.js', 'dist/c-RGSLAURO.js', 'dist/c-45JKQQIY.js', 'dist/c-HVTMNJRD.js', 'dist/c-ZXGOJK3E.js', 'dist/c-C4NHSB4I.js', 'dist/c-NFQAUUNS.js', 'dist/c-3CP7A6F2.js', 'dist/c-T33O4AVK.js', 'dist/c-ZHJBN2WK.js', 'dist/a-K7JZ2DHE.js', 'dist/c-VFCTSRGM.js', 'dist/c-ZIJQEROU.js', 'dist/c-CWAEOX7X.js', 'dist/c-HO6H6Q5B.js', 'dist/c-VGSF4BZY.js', 'dist/c-C4SLIJRU.js', 'dist/c-NSBN2TNW.js', 'dist/c-KL2NPV56.js', 'dist/c-FZCNDC44.js', 'dist/c-JCOAKYSI.js', 'dist/c-SYJKSOYS.js', 'dist/c-FQ3DTYVO.js', 'dist/c-IGYD5HXP.js', 'dist/c-BHKJT6CJ.js', 'dist/c-GSKBUTQE.js', 'dist/c-Q2TZXR6M.js', 'dist/c-BMTU2XCL.js', 'dist/c-34J6LBNN.js', 'dist/c-4FINOBDF.js', 'dist/c-W4N4HZIJ.js', 'dist/c-EWVP3RVS.js', 'dist/c-APGSKX5C.js', 'dist/c-LCQOTGIC.js', 'dist/c-PAIGQKHQ.js', 'dist/c-ZIX3YAA5.js', 'dist/c-PRLO5DLO.js', 'dist/c-SZJZSWBW.js', 'dist/c-ATN5NHC4.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-4PUYMKJ3.js', 'dist/c-X5AAMGK4.js', 'dist/c-K2AEMCYO.js', 'dist/c-NAVGYKSG.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-RF4DGY35.js', 'dist/c-67FN3RJX.js', 'dist/c-2UCMWGOH.js', 'dist/c-FJWD3IX2.js', 'dist/c-KIVRETRO.js', 'dist/c-GNX7UGDE.js', 'dist/c-XU6FMFMJ.js', 'dist/c-5IK4ATAS.js', 'dist/c-QRS3WPT4.js', 'dist/c-MJC7U2AZ.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-K77BHVZI.js', 'dist/c-QGHWHGKT.js', 'dist/c-WUEQXY5S.js', 'dist/c-IEC476XV.js', 'dist/c-3QFILK6B.js', 'dist/c-SQMJEVZG.js', 'dist/c-BEMY4KEB.js', 'dist/c-453N3PGC.js', 'dist/c-X3VR42N5.js', 'dist/c-4KEAOS45.js', 'dist/c-PX7GAL3W.js', 'dist/c-ICX4AI5Q.js', 'dist/c-CIEJVWQB.js', 'dist/c-X442VGR4.js', 'dist/c-RICAUSDB.js', 'dist/c-RCQXRD33.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-7QQIZ3N5.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
