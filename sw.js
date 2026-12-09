/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-fy7vi2ya'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
  ...['arte-aprovada.png','olhos.png','expressoes.png','placa.webp','repouso.webp','mao-solta.webp','repouso-com-rosto.webp','rig.json',...Array.from({length:6},(_,n)=>'mao-v1-'+n+'.mesh')].map((p) => 'assets/mascot/original/' + p), 'assets/mascot/rig/layout.json',
  ...['corpo','olho-l','olho-r','pupila-l','pupila-r','sob-l','sob-r','pe-l','pe-r',
    ...['fechada','aberta','riso','a','e','o','oo','beijo','tristinha','choro','grito','lingua','dentes','cerrado','canto'].map((m) => 'boca-' + m),
    ...['baixo','cima','aberto'].flatMap((p) => ['l','r'].map((l) => 'braco-' + p + '-' + l)),
  ].map((p) => `assets/mascot/rig/${p}.webp`),
  ...['corpo', 'olho', 'pupila', 'sob-l', 'sob-r'].map((p) => `assets/mascot/refinado/${p}.webp`),
  ...['base', 'olho-l', 'olho-r', 'pupila-l', 'pupila-r', 'sob-l', 'sob-r', 'boca'].map((p) => `assets/mascot/icone/${p}.png`),
  'assets/mascot/icone/layout.json',
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-IYMHFVSF.js', 'dist/c-EFSWHUJP.js', 'dist/c-HNCYRH5G.js', 'dist/c-Z5EBNRN4.js', 'dist/c-R3ABDD2Y.js', 'dist/c-XK52CUUM.js', 'dist/c-USJ2PI2J.js', 'dist/c-SOKY5Q22.js', 'dist/c-LOV2OOEI.js', 'dist/c-SKH7RGPE.js', 'dist/c-EA5KYFRU.js', 'dist/c-BI4WPVHI.js', 'dist/c-K3XXKY2G.js', 'dist/c-6YF543OI.js', 'dist/c-YOKP5FRE.js', 'dist/c-CG7GFV4I.js', 'dist/c-F54I75TW.js', 'dist/c-IHAF6Y3A.js', 'dist/c-PNBAW4KF.js', 'dist/c-KHJUG6PP.js', 'dist/c-PEZO6PIN.js', 'dist/c-C5POJRNZ.js', 'dist/c-I72PDRBL.js', 'dist/c-2DPLL6G6.js', 'dist/c-5K77T4WF.js', 'dist/c-CMNPUQLJ.js', 'dist/c-ONPPTX27.js', 'dist/c-PBH4KUOP.js', 'dist/c-GWMMPDRK.js', 'dist/c-GIGL3RM2.js', 'dist/c-YHKG65WA.js', 'dist/c-XCBQSAR7.js', 'dist/c-JK6GNXNW.js', 'dist/c-YQEUXOY3.js', 'dist/c-57P4FJFD.js', 'dist/c-2YLXUHRO.js', 'dist/c-II6UZCZD.js', 'dist/c-3BF5JD5U.js', 'dist/c-KCCFX7W2.js', 'dist/c-S5PK4SX5.js', 'dist/c-DKYHIOPK.js', 'dist/c-ODYJARA2.js', 'dist/c-VTRAWHPO.js', 'dist/c-EUVK4UAC.js', 'dist/c-D5K7FIFY.js', 'dist/c-MG3EF5AG.js', 'dist/c-N7NBMK33.js', 'dist/c-3VP7CYMB.js', 'dist/c-LM74LPL5.js', 'dist/c-7Q55IL5N.js', 'dist/c-6QC4ZHHB.js', 'dist/c-AIFMVSLD.js', 'dist/c-Z4OLL3YC.js', 'dist/c-YE3YD43C.js', 'dist/c-SFF2E3YB.js', 'dist/c-ROGUIQXQ.js', 'dist/c-26WJIXJU.js', 'dist/c-GCNTY5JY.js', 'dist/c-77V4VM3V.js', 'dist/c-Z2FHYEBE.js', 'dist/c-NOXVNWCM.js', 'dist/c-753OWAOI.js', 'dist/c-JZHYXFAB.js', 'dist/c-LKKSGMUA.js', 'dist/c-W3RUVWJS.js', 'dist/c-I75AAJN7.js', 'dist/c-BAVYD2OU.js', 'dist/c-ST24T3SP.js', 'dist/c-KJHETGLA.js', 'dist/c-RB347DKS.js', 'dist/c-HMBM5M2Y.js', 'dist/c-MNRG6QBL.js', 'dist/c-JV5TJL5B.js', 'dist/c-URPXMR7Y.js', 'dist/c-MDUBFBA4.js', 'dist/c-M7XH6TII.js', 'dist/c-ZEF726OB.js', 'dist/c-FZTYXCTB.js', 'dist/c-4VLV2LEF.js', 'dist/c-GYG7Y2OO.js', 'dist/c-GUYVRYSH.js', 'dist/c-56GWUSZ6.js', 'dist/c-M7CIWLOE.js', 'dist/c-C4AERL2C.js', 'dist/c-PESU2KJU.js', 'dist/c-3XLTCDTM.js', 'dist/c-RKTVS4DV.js', 'dist/c-RGSLAURO.js', 'dist/c-J5UZQEOW.js', 'dist/c-KXTMSPT7.js', 'dist/c-7FY6SXX7.js', 'dist/c-FLHAYRUW.js', 'dist/c-B4CAMWQ2.js', 'dist/c-DVA6WVUG.js', 'dist/c-KJ3A7TUO.js', 'dist/c-IXV5EX3U.js', 'dist/c-7AOJTSY5.js', 'dist/c-Z3FOOL3W.js', 'dist/c-MGYBD5BK.js', 'dist/c-A2NIQNGC.js', 'dist/c-X33ESXOB.js', 'dist/c-QSYD3FSE.js', 'dist/c-G7GM4SYF.js', 'dist/c-HPFVZDJX.js', 'dist/c-GJYOBGSN.js', 'dist/c-4YFA5IDV.js', 'dist/c-K52JWI76.js', 'dist/c-B4ON4B6Z.js', 'dist/c-M4LTT34F.js', 'dist/c-NDIEUPVX.js', 'dist/c-GRMATR56.js', 'dist/c-Z5D3GF23.js', 'dist/c-GMQF6FVL.js', 'dist/a-FY7VI2YA.js', 'dist/c-QMKML36J.js', 'dist/c-6KZAFTDQ.js', 'dist/c-QJMON3RA.js', 'dist/c-NUJOVVZK.js', 'dist/c-A3OX3I5E.js', 'dist/c-DQA5CQFE.js', 'dist/c-6ASNI6ZS.js', 'dist/c-2Y7JNOXS.js', 'dist/c-ZNI2L3ZQ.js', 'dist/c-BLHUMRMJ.js', 'dist/c-FQ3DTYVO.js', 'dist/c-NOJLR3JK.js', 'dist/c-VGT4REQO.js', 'dist/c-GXLEURSU.js', 'dist/c-7EJQEONS.js', 'dist/c-L5UN6U7E.js', 'dist/c-ZIX3YAA5.js', 'dist/c-XLEXKK7T.js', 'dist/c-EC5X7N6N.js', 'dist/c-42JBOUEA.js', 'dist/c-GLSVHA4P.js', 'dist/c-WA77N3QQ.js', 'dist/c-25KJJXKO.js', 'dist/c-GJHXMCGM.js', 'dist/c-HZIA4BP4.js', 'dist/c-BKE5S7IG.js', 'dist/c-SXVO7CRC.js', 'dist/c-FFXXG3LH.js', 'dist/c-XYJ4V6RG.js', 'dist/c-G55GALCH.js', 'dist/c-IFNWJNGY.js', 'dist/c-V2ABOK67.js', 'dist/c-WNVQFDVS.js', 'dist/c-6VGQAL7D.js', 'dist/c-G4P7CNG3.js', 'dist/c-MD223K7U.js', 'dist/c-VDR56SNT.js', 'dist/c-IR6ND4P7.js', 'dist/c-4GRIQPHT.js', 'dist/c-7QZS2GTK.js', 'dist/c-JEF5QLXA.js', 'dist/c-JKSCRSKR.js', 'dist/c-EWVP3RVS.js', 'dist/c-4CHJJMPE.js', 'dist/c-3WGMI7YH.js', 'dist/c-Q6I7IEDH.js', 'dist/c-KBRX6J55.js', 'dist/c-HEWCOYO6.js', 'dist/c-IIGOZFRT.js', 'dist/c-3HJIZDCQ.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-2UFD4H77.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-G7CQO6GE.js', 'dist/c-WWZ2OSE7.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-RMVS67QO.js', 'dist/c-LOJLI3SW.js', 'dist/c-MO3GCQKZ.js', 'dist/c-DI4YXWYV.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-3YR3BBEZ.js', 'dist/c-RKISWPRY.js', 'dist/c-VKHZVTIE.js', 'dist/c-DQB3C4XU.js', 'dist/c-IEC476XV.js', 'dist/c-O42QSVNE.js', 'dist/c-D25JEH73.js', 'dist/c-CAIOIZJQ.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-X3HLJWBU.js', 'dist/c-QIDXFYNE.js', 'dist/c-EEULFWMU.js', 'dist/c-YYT2EBC2.js', 'dist/c-2WBA5YRS.js', 'dist/c-TIOICNZZ.js', 'dist/c-MTYC5WVO.js', 'dist/c-XOQ357L6.js', 'dist/c-KBRIPFWQ.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
  if (/\/(media\/emblemas|media\/triunfos|media\/mes|assets\/mascot|assets\/fundos|assets\/stories|media\/marca|media\/org)\//.test(url.pathname)) {
    e.respondWith(caches.open(MEDIA).then((c) => c.match(e.request, { ignoreSearch: true }).then(async (memo) => {
      const hit = memo || await caches.match(e.request, { cacheName: CACHE, ignoreSearch: true });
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
