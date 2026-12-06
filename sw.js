/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-u3jke672'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-MUADOMZC.js', 'dist/c-Z5AM5Y4S.js', 'dist/c-BAHGUGFS.js', 'dist/c-DUS2SBD2.js', 'dist/c-XEYYDF3V.js', 'dist/c-I3HDKST7.js', 'dist/c-GYTKTFAA.js', 'dist/c-FPO42HD4.js', 'dist/c-4U3XI3RY.js', 'dist/c-YON5OIC7.js', 'dist/c-R6UOE2TT.js', 'dist/c-PJHM3KFP.js', 'dist/c-5LSJ7WXL.js', 'dist/c-KMJWJL3I.js', 'dist/c-ZLOI2WF3.js', 'dist/c-O3ASYW7L.js', 'dist/c-TIVEU764.js', 'dist/c-LJCTQ5FJ.js', 'dist/c-XKCC7DWZ.js', 'dist/c-DRB34YRA.js', 'dist/c-IUH55XG6.js', 'dist/c-DRZADMR4.js', 'dist/c-KY3DFYSW.js', 'dist/c-DCRCDPDN.js', 'dist/c-OV2SWFUS.js', 'dist/c-E7HNM3JI.js', 'dist/c-GG4GFBXL.js', 'dist/c-5RCO4TIU.js', 'dist/c-MDGDIEFW.js', 'dist/c-3UIIGWIZ.js', 'dist/c-UWLRUZ4J.js', 'dist/c-YS67I6S7.js', 'dist/c-JV5ZH4QR.js', 'dist/c-Z5Q6GNWV.js', 'dist/c-IQPSQKOW.js', 'dist/c-KXSSVOXU.js', 'dist/c-3PCFVARG.js', 'dist/c-6PHPA57K.js', 'dist/c-QI7HCIU7.js', 'dist/c-EN2FHAID.js', 'dist/c-Y2KZPG57.js', 'dist/c-CP6TC7WP.js', 'dist/c-H47WACUC.js', 'dist/c-G34YJJK7.js', 'dist/c-THF6ZT7Y.js', 'dist/c-N7TSECDE.js', 'dist/c-UP6MDETU.js', 'dist/c-2PNK2GAH.js', 'dist/c-GOPA7ETP.js', 'dist/c-RBVVM3YK.js', 'dist/c-DT3S4UNV.js', 'dist/c-GCEDHDMD.js', 'dist/c-W6DB57L3.js', 'dist/c-37AIS7P5.js', 'dist/c-OD7NUJAO.js', 'dist/c-O3MW3SJ4.js', 'dist/c-I75AAJN7.js', 'dist/c-G5XS4S6O.js', 'dist/c-XLQ4BSNR.js', 'dist/c-J6JKE7CS.js', 'dist/c-HZSEYS5P.js', 'dist/c-3KLCTIG7.js', 'dist/c-KYDD6IZO.js', 'dist/c-OX7KYRLK.js', 'dist/c-B2IDJG5A.js', 'dist/c-ZJ44QL5X.js', 'dist/c-23YB2WN4.js', 'dist/c-B23ML5FX.js', 'dist/c-BXRFI2XV.js', 'dist/c-S4TLBWZH.js', 'dist/c-EMI3XFL3.js', 'dist/c-Y5W63GZ3.js', 'dist/c-MPUVINOJ.js', 'dist/c-YLFMGICF.js', 'dist/c-RWPKV74H.js', 'dist/c-RV2UEHVD.js', 'dist/c-GOQ356G7.js', 'dist/c-G3XFDQN7.js', 'dist/c-VGMMMBVK.js', 'dist/c-ZCWFX54E.js', 'dist/c-GJYOBGSN.js', 'dist/c-Y6NMX5UU.js', 'dist/c-ND46PSDE.js', 'dist/c-FFG2LAM2.js', 'dist/c-RGSLAURO.js', 'dist/c-KJ5FE2EC.js', 'dist/c-X2Q75C5O.js', 'dist/c-DU76HLUJ.js', 'dist/c-QKZ7FOH4.js', 'dist/c-CTGVLTK4.js', 'dist/c-GFYZYERL.js', 'dist/c-HEGSJJ2W.js', 'dist/c-SN6CII6B.js', 'dist/a-U3JKE672.js', 'dist/c-MR5KPYCT.js', 'dist/c-7YXTZ25B.js', 'dist/c-CIJ5CEZC.js', 'dist/c-QATMW6MC.js', 'dist/c-M5AWVHJL.js', 'dist/c-7AL5K2RT.js', 'dist/c-67XAUOMQ.js', 'dist/c-FQ3DTYVO.js', 'dist/c-5OXN7S4J.js', 'dist/c-7B7MK6MV.js', 'dist/c-42EY3KSB.js', 'dist/c-NBTNKE2F.js', 'dist/c-ISYG33TI.js', 'dist/c-ILFWG7Y7.js', 'dist/c-TKJOO6UN.js', 'dist/c-RMH5LG2L.js', 'dist/c-ZKC7PT6Y.js', 'dist/c-7MZQFDCV.js', 'dist/c-YIVNL6VU.js', 'dist/c-DLVMRTO5.js', 'dist/c-TCCZO5GL.js', 'dist/c-CWQ56WUZ.js', 'dist/c-EWVP3RVS.js', 'dist/c-DU5OZZOI.js', 'dist/c-YVNSGGV2.js', 'dist/c-3PZEY5U6.js', 'dist/c-NOJMT5V6.js', 'dist/c-G55GALCH.js', 'dist/c-ZIX3YAA5.js', 'dist/c-RGRVFY3E.js', 'dist/c-76IA3GFV.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-NCENAXOS.js', 'dist/c-WJHTKVSF.js', 'dist/c-6ZAY7WF5.js', 'dist/c-B4422G2T.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-DXHAGIWE.js', 'dist/c-L5FHJLOX.js', 'dist/c-GAL4NDUC.js', 'dist/c-FJWD3IX2.js', 'dist/c-XUH7YC7Y.js', 'dist/c-WTOULBAC.js', 'dist/c-HMGFJQZC.js', 'dist/c-7WAGUPNU.js', 'dist/c-X4JYASI2.js', 'dist/c-G63ZGZLH.js', 'dist/c-MWV7EXUO.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-GKMYRFVK.js', 'dist/c-FZ2UOIX5.js', 'dist/c-765FTKNR.js', 'dist/c-IEC476XV.js', 'dist/c-PY3PNSIW.js', 'dist/c-JSFXS7CR.js', 'dist/c-HFV7D2MK.js', 'dist/c-EYB5LJFU.js', 'dist/c-OXCHBNWF.js', 'dist/c-HCMHTSVS.js', 'dist/c-SRPIC3B7.js', 'dist/c-ESN6QZN3.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-I7OYHWJ3.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
