/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-wfictn42'/*CACHE*/;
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
  /*FILES*/ 'dist/c-GQGJNOGH.js', 'dist/c-NS5A42CZ.js', 'dist/c-JP7YWSZL.js', 'dist/c-QUJIPK7Z.js', 'dist/c-FMB64UHO.js', 'dist/c-5IAXKQKW.js', 'dist/c-TAXAZ36P.js', 'dist/c-HDNZLK2P.js', 'dist/c-FRY66EI2.js', 'dist/c-IMMIAGSV.js', 'dist/c-TZY453XJ.js', 'dist/c-RJDEM26P.js', 'dist/c-JTRKOB4S.js', 'dist/c-SH3TYO5O.js', 'dist/c-6ZGMOONQ.js', 'dist/c-ZVGK4TME.js', 'dist/c-TXXCWW22.js', 'dist/c-OWFZ6HUE.js', 'dist/c-OBW3QYSX.js', 'dist/c-LITML6SE.js', 'dist/c-KGRR2OLS.js', 'dist/c-GBCQ6TIH.js', 'dist/c-44WGVP5X.js', 'dist/c-SAW4XUL5.js', 'dist/c-P7AILF2O.js', 'dist/c-BUWGYXEU.js', 'dist/c-YUNS3XVV.js', 'dist/c-SVUCORH3.js', 'dist/c-WWL2QGVF.js', 'dist/c-7KYGZU4E.js', 'dist/c-ROJILRJ5.js', 'dist/c-FPXMTJH4.js', 'dist/c-GX4FYEF7.js', 'dist/c-R4MONFQA.js', 'dist/c-S34YOYTZ.js', 'dist/c-GPFPDM7D.js', 'dist/c-YO5U2P26.js', 'dist/c-C4HYGG5D.js', 'dist/c-32AFXJAJ.js', 'dist/c-ZILAVNVG.js', 'dist/c-AQUDKBKO.js', 'dist/c-WCIYAEWU.js', 'dist/c-JUCFURE3.js', 'dist/c-SNR44GM7.js', 'dist/c-JWMH3EXR.js', 'dist/c-YW7BJIKR.js', 'dist/c-FKBARKVD.js', 'dist/c-NA4SAOYA.js', 'dist/c-333DA4Y2.js', 'dist/c-SVO6YHHZ.js', 'dist/c-VCFXGY3S.js', 'dist/c-ANVTQWIO.js', 'dist/c-B25ORYJ3.js', 'dist/c-AE7IVRXZ.js', 'dist/c-WODGJA64.js', 'dist/c-22T7EBCV.js', 'dist/c-BT4IIIFH.js', 'dist/c-Y4Z4UAH5.js', 'dist/c-VQS2YW53.js', 'dist/c-LCAAA6XR.js', 'dist/c-WQEE7KQM.js', 'dist/c-MUHSK63E.js', 'dist/c-NSYS3MQC.js', 'dist/c-VI4QSTLY.js', 'dist/c-G6N4OBEC.js', 'dist/c-Y3DLSK7O.js', 'dist/c-HXL62JTD.js', 'dist/c-Y6DTPAW6.js', 'dist/c-XFMJTLM2.js', 'dist/c-5ZNCXTSE.js', 'dist/c-FQ2YF3AC.js', 'dist/c-LVVYPMYG.js', 'dist/c-TR7D3YPY.js', 'dist/c-MTILZDCM.js', 'dist/c-AZNL7CPG.js', 'dist/c-3VFNJUNM.js', 'dist/c-SYSUMER4.js', 'dist/c-LTGNPGLC.js', 'dist/c-UDIIYVUK.js', 'dist/c-OIB7UTGS.js', 'dist/c-T4TLZFQQ.js', 'dist/c-ODJXDD3D.js', 'dist/c-DNV4J7L3.js', 'dist/c-HXORELXY.js', 'dist/c-M64JNMOC.js', 'dist/c-WFNTMNLB.js', 'dist/c-5G2COUFA.js', 'dist/c-CSELL7HL.js', 'dist/c-6T75RFEM.js', 'dist/c-GMV73ESW.js', 'dist/c-Q2G2BSCS.js', 'dist/c-LMGG6XSM.js', 'dist/c-ORSRHSDG.js', 'dist/c-IYIK4OXW.js', 'dist/c-TPJQIPJE.js', 'dist/c-KZ2IBU5T.js', 'dist/c-EYF6ERTM.js', 'dist/c-SBXK4TLK.js', 'dist/c-27NC767V.js', 'dist/c-VWKKYXS7.js', 'dist/c-ST3WCPLK.js', 'dist/c-ILOWH5TD.js', 'dist/c-FZAC4VPM.js', 'dist/c-IBRQG536.js', 'dist/c-D35LMRCJ.js', 'dist/c-IYW3P6MD.js', 'dist/c-TX3F7COG.js', 'dist/c-CSHE2PXO.js', 'dist/c-S2B6E6W7.js', 'dist/c-UN3GDCH7.js', 'dist/c-DVQB7VK3.js', 'dist/c-XNHTZ2H3.js', 'dist/c-KZ63MR3S.js', 'dist/c-4OBIQYKL.js', 'dist/c-CHNDIEZJ.js', 'dist/c-CWLSOCZK.js', 'dist/c-ENBYPQYG.js', 'dist/c-CQQWSWXN.js', 'dist/c-64ACRUL2.js', 'dist/c-XN3FCVYL.js', 'dist/c-U36NNU6O.js', 'dist/c-2FKHL62J.js', 'dist/c-LDIEW5JZ.js', 'dist/c-VFMW2LES.js', 'dist/c-OHMTWPTX.js', 'dist/c-JFOTBTBW.js', 'dist/c-SNQJ7Q6X.js', 'dist/c-BQMTRQUY.js', 'dist/c-4SZCTDN5.js', 'dist/c-Q2OG7RZH.js', 'dist/c-CEMBEMG5.js', 'dist/c-PTFRBAFS.js', 'dist/c-GAH4PIMP.js', 'dist/c-KYICE5LI.js', 'dist/c-7FRIYCHA.js', 'dist/c-WXABRQUK.js', 'dist/c-WXJMUEFF.js', 'dist/c-EP4TNSZ4.js', 'dist/c-5KMQ37TQ.js', 'dist/c-JH47F4G2.js', 'dist/c-Z4ONLBDZ.js', 'dist/c-6GPNZHQ6.js', 'dist/c-PZ2RJRWM.js', 'dist/c-GVCQYL7S.js', 'dist/c-2B35EVMQ.js', 'dist/c-FMHFIXA5.js', 'dist/c-YDDRXRFU.js', 'dist/c-CERW6TTB.js', 'dist/c-VJO5LQHR.js', 'dist/c-HCYJOFCL.js', 'dist/c-ARQSMX7U.js', 'dist/c-C4732IZX.js', 'dist/c-VNQHLY2F.js', 'dist/c-43FUCIGK.js', 'dist/a-WFICTN42.js', 'dist/c-6KW2KMHU.js', 'dist/c-I3O7EZR6.js', 'dist/c-MJES2TUC.js', 'dist/c-W4FAPULW.js', 'dist/c-XWIDOEXU.js', 'dist/c-SKRRCCYA.js', 'dist/c-E25UXNSW.js', 'dist/c-FD3ZHIJJ.js', 'dist/c-T2HHMDBC.js', 'dist/c-LY2U3S2X.js', 'dist/c-ICAKEEDO.js', 'dist/c-SLL7WOKU.js', 'dist/c-X2DMJCZC.js', 'dist/c-QHMYL3EM.js', 'dist/c-BM6OR2MT.js', 'dist/c-YP2RXFF2.js', 'dist/c-PO6OSHK5.js', 'dist/c-P7PG4L57.js', 'dist/c-HBUBUBLM.js', 'dist/c-4MWDKHG6.js', 'dist/c-2ZO62T6R.js', 'dist/c-B2UDV6PL.js', 'dist/c-EH2ZZAST.js', 'dist/c-TQFG32Q6.js', 'dist/c-CDBL6FXH.js', 'dist/c-PHFYVPWV.js', 'dist/c-TY5SKG7D.js', 'dist/c-S6PKEP5Y.js', 'dist/c-S6ATKC5X.js', 'dist/c-NKCNB7HX.js', 'dist/c-O4FMNKO4.js', 'dist/c-C3PFKLLT.js', 'dist/c-RQNDLJ7H.js', 'dist/c-HQFLWTBS.js', 'dist/c-ZUZUEZ7A.js', 'dist/c-YMAC4Q5W.js', 'dist/c-5XRUN5YK.js', 'dist/c-NYXDHWCW.js', 'dist/c-SZI3W7BV.js', 'dist/c-EDS533LX.js', 'dist/c-YIN43O44.js', 'dist/c-24EDKBJM.js', 'dist/c-DBFCH3RA.js', 'dist/c-IZYMPWD3.js', 'dist/c-VKHKGZL4.js', 'dist/c-IN7UX2WK.js', 'dist/c-APCF6E37.js', 'dist/c-D26XG4L4.js', 'dist/c-MN5SS24V.js', 'dist/c-UEWEMWS7.js', 'dist/c-432TLIC3.js', 'dist/c-VFZYREWN.js', 'dist/c-FWR522UI.js', 'dist/c-7VK7TATD.js', 'dist/c-NZTR6WFG.js', 'dist/c-YJ5TT5HE.js', 'dist/c-37SF4DT2.js', 'dist/c-HL4KWDR5.js', 'dist/c-JLR5T3KU.js', 'dist/c-5KW2GXDC.js', 'dist/c-FWR4XRGF.js', 'dist/c-JDH3F7RX.js', 'dist/c-BGWQ5G5P.js', 'dist/c-VFTWUZ7C.js', 'dist/c-Y37DDXZL.js', 'dist/c-JCO6UHQD.js', 'dist/c-YTQ7PIST.js', 'dist/c-5TJZGES3.js', 'dist/c-MLIZOZE4.js', 'dist/c-MV2ROPPY.js', 'dist/c-ZG4DEJQN.js', 'dist/c-SHMTLML7.js', 'dist/c-W36AIAVB.js', 'dist/c-426CTJGL.js', 'dist/c-UFVKGLIL.js', 'dist/c-TIQOWKCA.js', 'dist/c-7H5I4CAB.js', 'dist/c-GR4JA2PP.js', 'dist/c-EMQ6TSQT.js', 'dist/c-YEEOBX6F.js', 'dist/c-F3637DUO.js', 'dist/c-33XRJYWG.js', 'dist/c-EMXGJBEW.js', 'dist/c-2ETC6YB5.js', 'dist/c-3IO5LFVD.js', 'dist/c-FMI7L2PH.js', 'dist/c-REXIWGFM.js', 'dist/c-Y3WGSAAM.js', 'dist/c-Z2FE5FAI.js', 'dist/c-4VPVT66H.js', 'dist/c-MELUPJC4.js', 'dist/c-3V6XZA63.js', 'dist/c-BOMUHIMH.js', 'dist/c-LSXMXDNZ.js', 'dist/c-2ACGSXRG.js', 'dist/c-7A5PNLHD.js', 'dist/c-D6NYPVAE.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
