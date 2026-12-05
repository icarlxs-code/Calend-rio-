/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-zon5htj7'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-BVHS7CBZ.js', 'dist/c-LGSDU46X.js', 'dist/c-IZHAM6EJ.js', 'dist/c-CSJ36ATC.js', 'dist/c-DAQESYJK.js', 'dist/c-FPO42HD4.js', 'dist/c-O45GI3TC.js', 'dist/c-UGXLOPIL.js', 'dist/c-I5ITKJ56.js', 'dist/c-L2PGSNLN.js', 'dist/c-B7I5N257.js', 'dist/c-6PR4SQPB.js', 'dist/c-JCFJ4ZAH.js', 'dist/c-53GYSPBK.js', 'dist/c-QWKUSANF.js', 'dist/c-COVXUW27.js', 'dist/c-OCWCQXWK.js', 'dist/c-JKACTNSH.js', 'dist/c-QGJ76XSO.js', 'dist/c-ZBUAQPSY.js', 'dist/c-XCVQRSF5.js', 'dist/c-AFSGOBYQ.js', 'dist/c-MRBEKD3V.js', 'dist/c-VCQWBG5Z.js', 'dist/c-LE3BQMZX.js', 'dist/c-LDF2PVBG.js', 'dist/c-J3IJZXYX.js', 'dist/c-3QJSPAII.js', 'dist/c-YTIFZSXC.js', 'dist/c-YR5AHYJN.js', 'dist/c-UT7L3YJG.js', 'dist/c-M7P3BWZB.js', 'dist/c-CNYBCIZ4.js', 'dist/c-PAH257CR.js', 'dist/c-IGRR4J3N.js', 'dist/c-AIOVON6A.js', 'dist/c-NH7M46M4.js', 'dist/c-5H5RJUOR.js', 'dist/c-6AB5DHTV.js', 'dist/c-N6CN4BMF.js', 'dist/c-S6ECVX4I.js', 'dist/c-GD3ZUL6G.js', 'dist/c-UFDVUGEG.js', 'dist/c-WNAWIYF7.js', 'dist/c-U6HTCCKN.js', 'dist/c-G25VNZTX.js', 'dist/c-F67Y74DM.js', 'dist/c-I75AAJN7.js', 'dist/c-AHFDB7BA.js', 'dist/c-SMRCQJAQ.js', 'dist/c-WNABZ7CL.js', 'dist/c-KXN35HK3.js', 'dist/c-VFHQFU5D.js', 'dist/c-LEBTMEHO.js', 'dist/c-JMXED6VX.js', 'dist/c-34BDAS6K.js', 'dist/c-2S2VBDVZ.js', 'dist/c-7M2TXKDN.js', 'dist/c-Z37VPT7H.js', 'dist/c-CWRZTKNH.js', 'dist/c-7RO6L2I5.js', 'dist/c-3AE6OXIM.js', 'dist/c-UVBWBMH5.js', 'dist/c-NS7LKXBG.js', 'dist/c-O6YMK3HD.js', 'dist/c-6P6IEXZR.js', 'dist/c-NFKS25DB.js', 'dist/c-UUVZNSJO.js', 'dist/c-DMFMJWLE.js', 'dist/c-TJIMLXSY.js', 'dist/c-6FH4XMTX.js', 'dist/c-T5L53EWT.js', 'dist/c-2I62DHSW.js', 'dist/c-FF2IVHOQ.js', 'dist/c-TPZGCMJ4.js', 'dist/c-RGSLAURO.js', 'dist/c-DNUJEZ2H.js', 'dist/c-C35YNRAP.js', 'dist/c-NLYIYKQ2.js', 'dist/c-FIOWQFDK.js', 'dist/c-XQDI7PIY.js', 'dist/c-3LXFB722.js', 'dist/c-GWNNZNYF.js', 'dist/c-7EVU3GQS.js', 'dist/a-ZON5HTJ7.js', 'dist/c-BYUTVKOP.js', 'dist/c-26YPOUUG.js', 'dist/c-NZJO6MFF.js', 'dist/c-W765LDTT.js', 'dist/c-5RLU2T7Q.js', 'dist/c-A54M4XJB.js', 'dist/c-LDBPZ7C6.js', 'dist/c-6AANEISF.js', 'dist/c-4N4YPXPT.js', 'dist/c-2DWQXCRO.js', 'dist/c-2TVA33OA.js', 'dist/c-YVXHQRJ7.js', 'dist/c-7TEBTCS4.js', 'dist/c-Y2YX3ZLS.js', 'dist/c-G2NAIQX2.js', 'dist/c-QVY26W7T.js', 'dist/c-AF4TJYC4.js', 'dist/c-FQ3DTYVO.js', 'dist/c-ROK26VDO.js', 'dist/c-WSAVOIIQ.js', 'dist/c-P2IGPJF3.js', 'dist/c-7F4LMETU.js', 'dist/c-GLOBFTH2.js', 'dist/c-DH27OC4V.js', 'dist/c-ZIX3YAA5.js', 'dist/c-TDXVWR4B.js', 'dist/c-3PSKVLNE.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-JVPTTQUT.js', 'dist/c-QKXBMUYI.js', 'dist/c-H3HUTV34.js', 'dist/c-G2QFX2UE.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-DODEDJCZ.js', 'dist/c-EF3GPHA2.js', 'dist/c-2UCMWGOH.js', 'dist/c-FJWD3IX2.js', 'dist/c-Q6Z2V7BR.js', 'dist/c-5TIKF2AS.js', 'dist/c-QYYQVBQN.js', 'dist/c-5IK4ATAS.js', 'dist/c-4LTLT4B3.js', 'dist/c-SIKXRIAF.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQVNC7VN.js', 'dist/c-MG4UNFQ2.js', 'dist/c-Q6EY2AML.js', 'dist/c-IEC476XV.js', 'dist/c-4F7XD5UW.js', 'dist/c-F55ZADU6.js', 'dist/c-QUSBDVEG.js', 'dist/c-TQ2QKGT6.js', 'dist/c-DJDDEF5K.js', 'dist/c-5GDS6HV2.js', 'dist/c-PX7GAL3W.js', 'dist/c-IC243O4L.js', 'dist/c-CIEJVWQB.js', 'dist/c-AQ2ADUWO.js', 'dist/c-RICAUSDB.js', 'dist/c-RCQXRD33.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-6XGJJT7S.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
