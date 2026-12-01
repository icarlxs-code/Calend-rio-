/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-5pmrarnx'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'assets/mascot/3d/acena.webp', 'assets/mascot/3d/voa.webp', 'assets/mascot/3d/joia.webp', 'assets/mascot/3d/aponta.webp', 'assets/mascot/3d/pensa.webp', 'assets/mascot/3d/amor.webp', 'assets/mascot/3d/festa.webp', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-SDYS5RZT.js', 'dist/c-KRZXQFBZ.js', 'dist/c-WQ7GJQ6U.js', 'dist/c-JA7JTFHL.js', 'dist/c-YASAHSUV.js', 'dist/c-6QYKHFOF.js', 'dist/c-FUIXR635.js', 'dist/c-GYNAZUQP.js', 'dist/c-2XDSDC56.js', 'dist/c-ZLD4KGVU.js', 'dist/c-R3LAPOA5.js', 'dist/c-CWRS2QFQ.js', 'dist/c-DKZ6GOYK.js', 'dist/c-5ZIQ3F2M.js', 'dist/c-UBRVJPZE.js', 'dist/c-MB72JPBW.js', 'dist/c-FQU3ZIDG.js', 'dist/c-GRWBN6EW.js', 'dist/c-2KQWLD24.js', 'dist/c-CYEF6KAG.js', 'dist/c-XJYG3QFB.js', 'dist/c-PNSHVO7S.js', 'dist/c-5V4HM6NH.js', 'dist/c-N4UVS7HX.js', 'dist/c-3JGJHE6N.js', 'dist/c-7AI3FJ5M.js', 'dist/c-EWJFSSAP.js', 'dist/c-5XZIA74O.js', 'dist/c-ND5CSG33.js', 'dist/c-GPLB46EQ.js', 'dist/c-BESIY2RT.js', 'dist/c-7I5LCUST.js', 'dist/c-GQQZKYAN.js', 'dist/c-U52HGYHL.js', 'dist/c-E4SNM6ID.js', 'dist/c-6OSWPHCZ.js', 'dist/c-6MDMZ5DB.js', 'dist/c-HGBXHDL2.js', 'dist/c-KRLEC4NW.js', 'dist/c-I2W6DAX2.js', 'dist/c-3KAMIPBO.js', 'dist/c-RFXBD3VG.js', 'dist/c-QZYPCUXF.js', 'dist/c-UQP5MPXA.js', 'dist/c-RUD2QW5J.js', 'dist/c-AMM3OVRX.js', 'dist/c-I75AAJN7.js', 'dist/c-WFO4C5CY.js', 'dist/c-EZI7ACJN.js', 'dist/c-ZHRIYMDR.js', 'dist/c-Y6RQHRG3.js', 'dist/c-SAPPTLLZ.js', 'dist/c-TSMRBWUK.js', 'dist/c-3ZKWVMGV.js', 'dist/c-ML5YKJXS.js', 'dist/c-M6EXNA77.js', 'dist/c-5I7RWNLS.js', 'dist/c-L4N5PUHY.js', 'dist/c-QAXQNBAO.js', 'dist/c-FTK4JP7N.js', 'dist/c-JKY3G6UR.js', 'dist/c-D7PMRQ2M.js', 'dist/c-B44CX4CX.js', 'dist/c-YOY7EZ6A.js', 'dist/c-DTUOMMKO.js', 'dist/c-EUPS2KDG.js', 'dist/c-TWZFMTZ7.js', 'dist/c-TYYCHM5Q.js', 'dist/c-HEIMBGUE.js', 'dist/c-HPCHNC6D.js', 'dist/c-T5L53EWT.js', 'dist/c-UTWP3SMT.js', 'dist/c-SHNH5VOS.js', 'dist/c-IXDCDKXR.js', 'dist/c-RGSLAURO.js', 'dist/c-YS6KF7RO.js', 'dist/c-SU252NEU.js', 'dist/c-7ZLNHYSG.js', 'dist/c-GJNBAMKK.js', 'dist/c-UFFMO3VQ.js', 'dist/c-OAANO3NN.js', 'dist/c-72TMPDXP.js', 'dist/c-7JV62WBB.js', 'dist/a-5PMRARNX.js', 'dist/c-LWZF35OQ.js', 'dist/c-FAGUQLII.js', 'dist/c-54O3DPVZ.js', 'dist/c-KK37FOBB.js', 'dist/c-GAOHLE6B.js', 'dist/c-W4EOYZRT.js', 'dist/c-LBSO2RDP.js', 'dist/c-6OTZXRGO.js', 'dist/c-FQ3DTYVO.js', 'dist/c-AUZ7L26M.js', 'dist/c-NWKWCDYS.js', 'dist/c-AOSHSXVS.js', 'dist/c-FMNTECOR.js', 'dist/c-45DWLCT3.js', 'dist/c-ODBIAZN6.js', 'dist/c-3OASPHKA.js', 'dist/c-GLU6IUUR.js', 'dist/c-GFWFGZ34.js', 'dist/c-SMBRMDZG.js', 'dist/c-RCDIJ2OL.js', 'dist/c-XSFY7OGA.js', 'dist/c-XC4OMVKS.js', 'dist/c-SZ5XNKAH.js', 'dist/c-6CGJAOGP.js', 'dist/c-XCX2NXDY.js', 'dist/c-62J3GQYW.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-STNIIKCT.js', 'dist/c-SY54VD6G.js', 'dist/c-HJBJOQNQ.js', 'dist/c-CE2VEKOV.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-BXZTWDI5.js', 'dist/c-4YG2C66X.js', 'dist/c-MUNSCMLF.js', 'dist/c-FJWD3IX2.js', 'dist/c-JX6DNIO2.js', 'dist/c-LSWBIWW4.js', 'dist/c-ODDGYN66.js', 'dist/c-5IK4ATAS.js', 'dist/c-DXJKFMR3.js', 'dist/c-LSHTMBYW.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-6VMMHNN2.js', 'dist/c-L64RKWEU.js', 'dist/c-UYFJKMSH.js', 'dist/c-IEC476XV.js', 'dist/c-5UDTN3MY.js', 'dist/c-TJFSEW7S.js', 'dist/c-DC3KF5MQ.js', 'dist/c-TTQTV2CN.js', 'dist/c-ZKKVZEAN.js', 'dist/c-RL3IAOOV.js', 'dist/c-PX7GAL3W.js', 'dist/c-6FJEHM2A.js', 'dist/c-CIEJVWQB.js', 'dist/c-AQ2ADUWO.js', 'dist/c-RICAUSDB.js', 'dist/c-YMGZVUQR.js', 'dist/c-HZYZIWRI.js', 'dist/c-S22CTDX7.js', 'dist/c-CXNY7VRY.js', 'dist/c-MPTN5RTT.js', 'dist/c-S3CUES7U.js', 'dist/c-HI7YOIS2.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2',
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
