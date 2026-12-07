/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-blaevifu'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-NLZUNM4Z.js', 'dist/c-HTCJIB3J.js', 'dist/c-Q2YMAZFY.js', 'dist/c-GNUREFVP.js', 'dist/c-OTS62Z6T.js', 'dist/c-W4YLXIEB.js', 'dist/c-SCWBJ5KM.js', 'dist/c-JXKOHHDT.js', 'dist/c-MJ5HY7GP.js', 'dist/c-JS6Y3FYA.js', 'dist/c-OD4KWLTY.js', 'dist/c-FPO42HD4.js', 'dist/c-KXAIAA5W.js', 'dist/c-FAM7JW3H.js', 'dist/c-VFGY46E6.js', 'dist/c-HESYNE4U.js', 'dist/c-MASQOZHK.js', 'dist/c-XSKIHITG.js', 'dist/c-ULLYOV6C.js', 'dist/c-PMMBTQ6D.js', 'dist/c-YHD77SBN.js', 'dist/c-BGI3QPUQ.js', 'dist/c-5DEOFTHT.js', 'dist/c-FQETU4UI.js', 'dist/c-BNNM3SUX.js', 'dist/c-SZY3PVCE.js', 'dist/c-6LKLQGZ2.js', 'dist/c-ZMSCYFIO.js', 'dist/c-QMI5NCLV.js', 'dist/c-JL2FUYRP.js', 'dist/c-XOREYYWW.js', 'dist/c-GYCXW2RY.js', 'dist/c-IWDKDCDO.js', 'dist/c-NK5BRJFE.js', 'dist/c-O6BUUYCP.js', 'dist/c-ZKYRWXHX.js', 'dist/c-AX7XZJS7.js', 'dist/c-JQ5OFCUE.js', 'dist/c-O7GMCND5.js', 'dist/c-XEMAIYB7.js', 'dist/c-XSYGZQH3.js', 'dist/c-CH4X535C.js', 'dist/c-XTFBAW5G.js', 'dist/c-R2OFHQYL.js', 'dist/c-XBXRQUIM.js', 'dist/c-DHFGUGHE.js', 'dist/c-7GIABM47.js', 'dist/c-GYHCKQ7U.js', 'dist/c-JEL45Q4H.js', 'dist/c-BP3SXL3C.js', 'dist/c-JENSR7B3.js', 'dist/c-TCNCBNAA.js', 'dist/c-IM5TYUGN.js', 'dist/c-43UEMOHB.js', 'dist/c-LM74LPL5.js', 'dist/c-V3S5LUJN.js', 'dist/c-A3I5KFVR.js', 'dist/c-AZWSAV6S.js', 'dist/c-BUJXSB5A.js', 'dist/c-NGJVQKN3.js', 'dist/c-VX3LOLPR.js', 'dist/c-KUFVXLXJ.js', 'dist/c-IEJ56SH2.js', 'dist/c-RZW5VF3J.js', 'dist/c-LKKSGMUA.js', 'dist/c-ZJAH33NP.js', 'dist/c-I75AAJN7.js', 'dist/c-SVPGEDIN.js', 'dist/c-HFDVHEJE.js', 'dist/c-BAPBG3GY.js', 'dist/c-VL43GAZC.js', 'dist/c-CANJQDO2.js', 'dist/c-6KF4JBLM.js', 'dist/c-MAH6BIXH.js', 'dist/c-3KI2CKQM.js', 'dist/c-DP2OGSM6.js', 'dist/c-76M23SPW.js', 'dist/c-JQ6DWK7G.js', 'dist/c-TCOFGSNE.js', 'dist/c-7DI2JDVE.js', 'dist/c-YHKX453B.js', 'dist/c-AZ55K3UI.js', 'dist/c-HCY7ME4L.js', 'dist/c-GJYOBGSN.js', 'dist/c-BKFWZZ52.js', 'dist/c-6MTOUIOD.js', 'dist/c-JFL53SJ3.js', 'dist/c-RGSLAURO.js', 'dist/c-OSF5YEBI.js', 'dist/c-6NR7U77Z.js', 'dist/c-GBFDDW2F.js', 'dist/c-YGBQG5DS.js', 'dist/c-CN52OMI7.js', 'dist/c-GR3GBEJB.js', 'dist/c-V6WOCVB4.js', 'dist/c-ZH6FXC5W.js', 'dist/a-BLAEVIFU.js', 'dist/c-N3YVWCPB.js', 'dist/c-JWXXW6XU.js', 'dist/c-QJMON3RA.js', 'dist/c-BMINSL47.js', 'dist/c-HQ6ZE2PL.js', 'dist/c-X6WOMGYH.js', 'dist/c-6QA6VVDG.js', 'dist/c-2EPI37WO.js', 'dist/c-OMS7T7RU.js', 'dist/c-TIKM46R7.js', 'dist/c-BWTR3ZH5.js', 'dist/c-XLEXKK7T.js', 'dist/c-5H7IYOD2.js', 'dist/c-GXLEURSU.js', 'dist/c-B6ENET5M.js', 'dist/c-OD7KH3BG.js', 'dist/c-VUJYMOBW.js', 'dist/c-KTAC7S6L.js', 'dist/c-G55GALCH.js', 'dist/c-6B7YB5CF.js', 'dist/c-SGLCSLNY.js', 'dist/c-3XSOO723.js', 'dist/c-FQ3DTYVO.js', 'dist/c-ZIX3YAA5.js', 'dist/c-YMQAFAUT.js', 'dist/c-2UR4LOOU.js', 'dist/c-DAU5LYLH.js', 'dist/c-MYMNFCOP.js', 'dist/c-HILWLGNB.js', 'dist/c-4KRSWINC.js', 'dist/c-EWVP3RVS.js', 'dist/c-OPATU42E.js', 'dist/c-VCMGFG5C.js', 'dist/c-ZJ5HXQYS.js', 'dist/c-Q6I7IEDH.js', 'dist/c-VVYTS6FV.js', 'dist/c-MDWSFDHJ.js', 'dist/c-FY2LPIKN.js', 'dist/c-USEIYPV3.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-KBM5OEDO.js', 'dist/c-XANGMGMC.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-SXCF3EPB.js', 'dist/c-TWVZKVUP.js', 'dist/c-7QVPJOSG.js', 'dist/c-7WAGUPNU.js', 'dist/c-X4JYASI2.js', 'dist/c-IGGBSP4B.js', 'dist/c-2GSGLKDO.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-E3OMVSYH.js', 'dist/c-6MHUJJ2I.js', 'dist/c-OWYKZ3K7.js', 'dist/c-IEC476XV.js', 'dist/c-BYO37245.js', 'dist/c-PFW5OZGS.js', 'dist/c-4ZMWRK62.js', 'dist/c-J3GDWDSX.js', 'dist/c-RU7G6BJD.js', 'dist/c-U2YU2C5U.js', 'dist/c-3YR3BBEZ.js', 'dist/c-UROO5W56.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-EQ2WQXM7.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
