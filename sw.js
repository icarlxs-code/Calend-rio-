/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-3uv7cj6c'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-2IGLLXW2.js', 'dist/c-DUS542H3.js', 'dist/c-WA4FEY7R.js', 'dist/c-BRZ4M7X3.js', 'dist/c-APLERAZE.js', 'dist/c-WFENJIKD.js', 'dist/c-4HE7OIIO.js', 'dist/c-FPO42HD4.js', 'dist/c-GBBWTBRH.js', 'dist/c-X5PJISF2.js', 'dist/c-GTZTA4ZV.js', 'dist/c-4HTIIEYP.js', 'dist/c-NPWGLZ7F.js', 'dist/c-L53JIWIG.js', 'dist/c-WPHFIL57.js', 'dist/c-JWP5ZVQY.js', 'dist/c-OMYZ2U6G.js', 'dist/c-74XAFOYN.js', 'dist/c-EQ3JHPTY.js', 'dist/c-MWD3AANH.js', 'dist/c-C4APZWQI.js', 'dist/c-57TVJCAK.js', 'dist/c-ZLQ7BEP6.js', 'dist/c-5467XKDK.js', 'dist/c-ST7CCZ2G.js', 'dist/c-7EWKZOVC.js', 'dist/c-ZIF7FRBC.js', 'dist/c-MZZDDL74.js', 'dist/c-S3SOG44B.js', 'dist/c-BSGFXOT2.js', 'dist/c-Y5UCMC5N.js', 'dist/c-MOLMGXQM.js', 'dist/c-XUHESIVA.js', 'dist/c-QESP2EIL.js', 'dist/c-2H5BAOY5.js', 'dist/c-GAJNNNDU.js', 'dist/c-EPGTEUQQ.js', 'dist/c-7HB7P4EM.js', 'dist/c-I62TR6SH.js', 'dist/c-SNEMSO65.js', 'dist/c-2XX7CTLX.js', 'dist/c-BDZHCL5B.js', 'dist/c-GVQ3VQ4W.js', 'dist/c-66CXJUCQ.js', 'dist/c-KRZL4AAC.js', 'dist/c-BOE5RIWH.js', 'dist/c-XT33P64X.js', 'dist/c-W3CV6JX5.js', 'dist/c-I75AAJN7.js', 'dist/c-AHFDB7BA.js', 'dist/c-JCF7X6G7.js', 'dist/c-X67SJF4K.js', 'dist/c-XOWJ6T47.js', 'dist/c-JOSNS46A.js', 'dist/c-O23SR6XI.js', 'dist/c-PUOBWI3G.js', 'dist/c-UPXE5I5W.js', 'dist/c-HTST2GKN.js', 'dist/c-KVOUJBY3.js', 'dist/c-3CSOCOMX.js', 'dist/c-7TS7CGK7.js', 'dist/c-LJ6UHITP.js', 'dist/c-YQMVPFS2.js', 'dist/c-7QDBLDOF.js', 'dist/c-VUCCYYLT.js', 'dist/c-UQZULGG5.js', 'dist/c-NTHLNKFB.js', 'dist/c-B5F7URZ2.js', 'dist/c-I7P3CE6Z.js', 'dist/c-42MJD2KQ.js', 'dist/c-PNX7A64O.js', 'dist/c-5KR44PBC.js', 'dist/c-T5L53EWT.js', 'dist/c-E2TJ7L5C.js', 'dist/c-JGFB5B4E.js', 'dist/c-EKV6R2WG.js', 'dist/c-RGSLAURO.js', 'dist/c-YMVUAU6T.js', 'dist/c-E35EV4CQ.js', 'dist/c-4YIL6NPZ.js', 'dist/c-EM3STRMF.js', 'dist/c-OTYMXUDG.js', 'dist/c-ASIFD2PS.js', 'dist/c-CE7MQVMU.js', 'dist/c-GOVAWOYS.js', 'dist/a-3UV7CJ6C.js', 'dist/c-WOKL7CON.js', 'dist/c-R24TOHVK.js', 'dist/c-BQQT7KKP.js', 'dist/c-23UYZLON.js', 'dist/c-5RLU2T7Q.js', 'dist/c-GBINGVEX.js', 'dist/c-JTJU5C6J.js', 'dist/c-KXWVI2HT.js', 'dist/c-W2ULQIAS.js', 'dist/c-TUHWU5NP.js', 'dist/c-3CTQKRFF.js', 'dist/c-72R7IND3.js', 'dist/c-J7BQUGD2.js', 'dist/c-Y2YX3ZLS.js', 'dist/c-NOH2WUMM.js', 'dist/c-624VGSFM.js', 'dist/c-RRD5QRB6.js', 'dist/c-FQ3DTYVO.js', 'dist/c-35C36RWN.js', 'dist/c-YJOTUPFV.js', 'dist/c-PZO2KWRI.js', 'dist/c-VFCUJYTY.js', 'dist/c-C7BH22ZM.js', 'dist/c-GFKKAAMV.js', 'dist/c-ZIX3YAA5.js', 'dist/c-NVSFN54X.js', 'dist/c-RFAI6XIS.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-TPXTOAK2.js', 'dist/c-FVMIHMPQ.js', 'dist/c-RUHGHIY3.js', 'dist/c-XEUURFQC.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-ZGFJNMNS.js', 'dist/c-WVZIJ33B.js', 'dist/c-2UCMWGOH.js', 'dist/c-FJWD3IX2.js', 'dist/c-NB42XBJ4.js', 'dist/c-V4FJLVUA.js', 'dist/c-MXNYVME6.js', 'dist/c-5IK4ATAS.js', 'dist/c-J4RSZQCO.js', 'dist/c-UOI6RBZG.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-ESLJWPPZ.js', 'dist/c-DF6MEDVI.js', 'dist/c-E2XN2MCT.js', 'dist/c-IEC476XV.js', 'dist/c-X5SBGTZ6.js', 'dist/c-56GAV3AZ.js', 'dist/c-F4JXYMXK.js', 'dist/c-VZIR7B7Y.js', 'dist/c-DIY42AVD.js', 'dist/c-XUEAJ5DD.js', 'dist/c-PX7GAL3W.js', 'dist/c-LIKHYSSP.js', 'dist/c-CIEJVWQB.js', 'dist/c-AQ2ADUWO.js', 'dist/c-RICAUSDB.js', 'dist/c-RCQXRD33.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-UYV35OJC.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
