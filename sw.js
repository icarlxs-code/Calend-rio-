/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-x5avb3la'/*CACHE*/;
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
  /*FILES*/ 'dist/c-LAEBE6K5.js', 'dist/c-FC7ZPPMT.js', 'dist/c-FKLQG2PU.js', 'dist/c-7D2QAKBA.js', 'dist/c-KQRY3PWB.js', 'dist/c-R6A27U47.js', 'dist/c-BN2KXW4R.js', 'dist/c-WA3BDPVU.js', 'dist/c-ZX3F7HJO.js', 'dist/c-UY57O2CU.js', 'dist/c-PUOAA6DS.js', 'dist/c-C2RKVY5B.js', 'dist/c-TP6KBQGJ.js', 'dist/c-YGBKLXPS.js', 'dist/c-U6LYOQNR.js', 'dist/c-DPVGJCKP.js', 'dist/c-WTML37SR.js', 'dist/c-TBWTTGLR.js', 'dist/c-UPAJGYN2.js', 'dist/c-XBFHUU4K.js', 'dist/c-35HMWRM2.js', 'dist/c-JSEWU7US.js', 'dist/c-EE3JIQGB.js', 'dist/c-2HQWBWIP.js', 'dist/c-WWHOVMZ2.js', 'dist/c-YBCCYZFD.js', 'dist/c-I73UOLPW.js', 'dist/c-RPCKTAWR.js', 'dist/c-YBUSY2YY.js', 'dist/c-BH5YCXCV.js', 'dist/c-VGTACPLG.js', 'dist/c-D2ZISUF6.js', 'dist/c-H6WHJWD7.js', 'dist/c-JFAMR3JD.js', 'dist/c-LZTEOBPN.js', 'dist/c-PU7IMTYA.js', 'dist/c-7J3A3TCP.js', 'dist/c-6PO4U3XW.js', 'dist/c-GFMUVKCZ.js', 'dist/c-RAOKRTCL.js', 'dist/c-J72BTN3I.js', 'dist/c-AYDFOFUO.js', 'dist/c-SZ4X3DPD.js', 'dist/c-U7Y6BKDL.js', 'dist/c-5J6P5Q6L.js', 'dist/c-EF7NC3FE.js', 'dist/c-YOKN5SOA.js', 'dist/c-WLALOPMX.js', 'dist/c-7OZQBHOK.js', 'dist/c-EVEO5LA4.js', 'dist/c-2ZQ5XVUV.js', 'dist/c-ZZATDVN7.js', 'dist/c-GDDDPUBQ.js', 'dist/c-JMQDGYS2.js', 'dist/c-LISHOIWB.js', 'dist/c-OXJBLETZ.js', 'dist/c-NHF7TUN2.js', 'dist/c-ZKKJJ4F2.js', 'dist/c-LKKSGMUA.js', 'dist/c-DZIFQAKO.js', 'dist/c-I75AAJN7.js', 'dist/c-CD3ZIYGP.js', 'dist/c-ZMTB5I5T.js', 'dist/c-BIXO4VHT.js', 'dist/c-LM74LPL5.js', 'dist/c-HISMY7JZ.js', 'dist/c-WRK3NDX2.js', 'dist/c-NQYXQZY4.js', 'dist/c-DFN2EP3Z.js', 'dist/c-F2AUZR3E.js', 'dist/c-URPXMR7Y.js', 'dist/c-ZRLL4WPR.js', 'dist/c-USIXXDJC.js', 'dist/c-CCGTDNFA.js', 'dist/c-7DISXDZX.js', 'dist/c-MIAQIS2P.js', 'dist/c-6OOSKQQY.js', 'dist/c-7PT5JWWH.js', 'dist/c-NEI65XY3.js', 'dist/c-XDQPPB7G.js', 'dist/c-5SVNO3KA.js', 'dist/c-MHVKRY5D.js', 'dist/c-4VLULMEN.js', 'dist/c-G2E63H6L.js', 'dist/c-RGSLAURO.js', 'dist/c-XI2SAJLV.js', 'dist/c-LQ56WDN3.js', 'dist/c-HZRISLEN.js', 'dist/c-L7DMBQOU.js', 'dist/c-OFP2MNHE.js', 'dist/c-PFNHWFEO.js', 'dist/c-VCOUAJ6Z.js', 'dist/c-TXXNDRR2.js', 'dist/c-H5ICPIXR.js', 'dist/c-SGXQTYTX.js', 'dist/c-4YEY7VXX.js', 'dist/c-K5FIZLMP.js', 'dist/c-LLYDZBYE.js', 'dist/c-CJUX2XM7.js', 'dist/c-LSEZSQ6I.js', 'dist/c-R6KFCYAQ.js', 'dist/c-GJYOBGSN.js', 'dist/c-KOOAIJGY.js', 'dist/c-3TWFOMLN.js', 'dist/c-7OMKCDFX.js', 'dist/c-NKISQ2AX.js', 'dist/c-7CGVQNN7.js', 'dist/c-PWVBVFSB.js', 'dist/c-5JCPOML5.js', 'dist/c-HVRAMAOT.js', 'dist/c-CEDFW6IA.js', 'dist/a-X5AVB3LA.js', 'dist/c-WPSYKOCO.js', 'dist/c-NR4J3PQR.js', 'dist/c-QJMON3RA.js', 'dist/c-YZZESN5W.js', 'dist/c-V6XMKIXH.js', 'dist/c-TARPPIAO.js', 'dist/c-NG3CSY5H.js', 'dist/c-FQ3DTYVO.js', 'dist/c-AQKBRLGZ.js', 'dist/c-MBIBUKZF.js', 'dist/c-5NWWWDJQ.js', 'dist/c-Q2VZQK62.js', 'dist/c-DU2GOG6C.js', 'dist/c-ZM2X3LHA.js', 'dist/c-5VZ2GKHU.js', 'dist/c-U7IFSBL5.js', 'dist/c-GXLEURSU.js', 'dist/c-ZIX3YAA5.js', 'dist/c-TCTJDSUP.js', 'dist/c-FYMWAYMR.js', 'dist/c-2OJ24XRR.js', 'dist/c-QYJFRW55.js', 'dist/c-5RKQLYX3.js', 'dist/c-OD44I7R3.js', 'dist/c-4O4DTRNG.js', 'dist/c-K5FBPRGI.js', 'dist/c-A6CBF4IV.js', 'dist/c-IUR5V2SW.js', 'dist/c-G55GALCH.js', 'dist/c-IFNWJNGY.js', 'dist/c-L5LNDVRD.js', 'dist/c-DDIAVBBD.js', 'dist/c-P7H7TKQO.js', 'dist/c-QWKEQRLX.js', 'dist/c-MD223K7U.js', 'dist/c-KEGSJGQV.js', 'dist/c-XLEXKK7T.js', 'dist/c-Y5WGDNFI.js', 'dist/c-TH5ZACQM.js', 'dist/c-S35I77EF.js', 'dist/c-JKSCRSKR.js', 'dist/c-EWVP3RVS.js', 'dist/c-4CHJJMPE.js', 'dist/c-3UZ3ER4G.js', 'dist/c-Q6I7IEDH.js', 'dist/c-LVMMMPDD.js', 'dist/c-I4AXL5AD.js', 'dist/c-LV3SXDF6.js', 'dist/c-4RUZ67PP.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-6RXEW2NT.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-BVO3TPZC.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-OLPKKHPX.js', 'dist/c-JOCCEB46.js', 'dist/c-U6DNRNU3.js', 'dist/c-SVV6QOIG.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-3YR3BBEZ.js', 'dist/c-KUDDVXHF.js', 'dist/c-GU3UR57E.js', 'dist/c-DDVGXPWZ.js', 'dist/c-IEC476XV.js', 'dist/c-BQK5D6WY.js', 'dist/c-DNW6ZK24.js', 'dist/c-QNNS5L4D.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-534I6VAI.js', 'dist/c-XTCTJQK6.js', 'dist/c-5JWRE7O4.js', 'dist/c-254BQYHH.js', 'dist/c-TIOICNZZ.js', 'dist/c-4GFNWEFQ.js', 'dist/c-W4KF34VJ.js', 'dist/c-5WLB6CS7.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
