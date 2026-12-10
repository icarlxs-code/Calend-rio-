/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-ajuiervp'/*CACHE*/;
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
  /*FILES*/ 'dist/c-2MLGBGAW.js', 'dist/c-5LZWAZEO.js', 'dist/c-IRJQ2G6T.js', 'dist/c-SDSYIO4D.js', 'dist/c-GAGDZGEQ.js', 'dist/c-2C6XMD3E.js', 'dist/c-YMJAY7DL.js', 'dist/c-3SLOXFW3.js', 'dist/c-UDIYXFVV.js', 'dist/c-5A5F3AGG.js', 'dist/c-3HOA4HFJ.js', 'dist/c-A5FAMZAI.js', 'dist/c-PHRMTNBS.js', 'dist/c-SHWWKEJG.js', 'dist/c-LFFNDU7G.js', 'dist/c-QMUTSGMQ.js', 'dist/c-LXIKFPHR.js', 'dist/c-LSDY6KPS.js', 'dist/c-C4URL7QF.js', 'dist/c-UL2V35GY.js', 'dist/c-6OLSSMUQ.js', 'dist/c-K2XXKBUV.js', 'dist/c-N4367PNQ.js', 'dist/c-DLOIWWRL.js', 'dist/c-W6Z3NZNC.js', 'dist/c-W6ZB5EDF.js', 'dist/c-ZCR5QZR3.js', 'dist/c-CCPH24X3.js', 'dist/c-DDCP3XRJ.js', 'dist/c-NL5W6BTN.js', 'dist/c-7PVJFJN3.js', 'dist/c-5AMBMJVZ.js', 'dist/c-TM6TRYDT.js', 'dist/c-IWBHINHO.js', 'dist/c-VF7WVGGV.js', 'dist/c-6FC7OMYB.js', 'dist/c-IJA334X7.js', 'dist/c-4TVS2HU3.js', 'dist/c-5WAKC4NP.js', 'dist/c-VZT7D7EO.js', 'dist/c-OES37XU3.js', 'dist/c-EYTE5MTC.js', 'dist/c-Z4CR27W2.js', 'dist/c-JTHVZN5H.js', 'dist/c-ZPTUTGGV.js', 'dist/c-XMCHNCPY.js', 'dist/c-T4NBM7T6.js', 'dist/c-N54FHEMI.js', 'dist/c-LBYREWCY.js', 'dist/c-PL6IJP6I.js', 'dist/c-LZXSMXUR.js', 'dist/c-L5FYVYCZ.js', 'dist/c-W7HVD4D3.js', 'dist/c-CVQL3HYY.js', 'dist/c-ZH6ISRUN.js', 'dist/c-TRCKEPBL.js', 'dist/c-ETFNVG36.js', 'dist/c-N5U6WYIB.js', 'dist/c-U2B5NSSJ.js', 'dist/c-AZGBQVEH.js', 'dist/c-FMFFFKSE.js', 'dist/c-JZTCQYOI.js', 'dist/c-3ITS6NE4.js', 'dist/c-24L5K2IJ.js', 'dist/c-UXFSJRAP.js', 'dist/c-5ROV2O3N.js', 'dist/c-ODVSOJMB.js', 'dist/c-S5SJVTBZ.js', 'dist/c-BIWTM6UM.js', 'dist/c-VTKQRAWA.js', 'dist/c-QHNSTG53.js', 'dist/c-6BNENHPH.js', 'dist/c-L4ZA5WQ7.js', 'dist/c-NTVQM2CH.js', 'dist/c-5ZXNCK7L.js', 'dist/c-V3YA2IEO.js', 'dist/c-L6VZNSXP.js', 'dist/c-EIUW72WU.js', 'dist/c-ADHBLRV3.js', 'dist/c-OAQ2H3OP.js', 'dist/c-QVQL6SN2.js', 'dist/c-DA5PLNIX.js', 'dist/c-A5GVKKFB.js', 'dist/c-MKZTDYIP.js', 'dist/c-KGFIUCEH.js', 'dist/c-6PN7KQ66.js', 'dist/c-MI4CTBAC.js', 'dist/c-ICG6QSP2.js', 'dist/c-G42PXRB3.js', 'dist/c-VPJ6MSR5.js', 'dist/c-EVBJ5YX5.js', 'dist/c-AWTXKDWQ.js', 'dist/c-ZYOQWDP6.js', 'dist/c-WUJYEYTP.js', 'dist/c-WP32LTWM.js', 'dist/c-OP54LY3V.js', 'dist/c-3MUNDAQX.js', 'dist/c-JAQF5WMH.js', 'dist/c-GXIXHLO2.js', 'dist/c-AZCFXBY5.js', 'dist/c-JZMFTKLF.js', 'dist/c-2TMF6ALN.js', 'dist/c-EAIFGDRN.js', 'dist/c-732J4R7N.js', 'dist/c-7CGYD37I.js', 'dist/c-5UJCWOBW.js', 'dist/c-RUK2IUFF.js', 'dist/c-H66M3CUX.js', 'dist/c-3L76W4VP.js', 'dist/c-72ZDT3JN.js', 'dist/c-LJYEJGCE.js', 'dist/c-KJOE4RB7.js', 'dist/c-ENDQ3MQS.js', 'dist/c-A5FBQP7I.js', 'dist/c-MBLUTWL3.js', 'dist/c-J5TXE7NW.js', 'dist/c-6YR6MOZI.js', 'dist/c-F2N3LCYK.js', 'dist/c-2WLTXXMK.js', 'dist/c-WPH5MWKS.js', 'dist/c-OPHCVPHK.js', 'dist/c-5NLXILTP.js', 'dist/c-VGEQXXZS.js', 'dist/c-4DPMQZL4.js', 'dist/c-3E7TBHXJ.js', 'dist/c-7YI6NYYK.js', 'dist/c-NHKBSFZ6.js', 'dist/c-BCTPQEWG.js', 'dist/c-XNQSGHX5.js', 'dist/c-X327THLE.js', 'dist/c-PJLQSUNV.js', 'dist/c-JEHHQHJP.js', 'dist/c-PHZUNCG6.js', 'dist/c-NNBYYOYP.js', 'dist/c-ZAEAWSSH.js', 'dist/c-HZO2FFJF.js', 'dist/c-IZSJ7EL3.js', 'dist/c-GKRWEQMP.js', 'dist/c-FWCWQWNO.js', 'dist/c-7KVS3KQJ.js', 'dist/c-3I2MJU6P.js', 'dist/c-4QG5SC52.js', 'dist/c-MFHXRJQF.js', 'dist/c-SWRZ6JRT.js', 'dist/c-5OKXJBE3.js', 'dist/c-NHWXKJEH.js', 'dist/c-7GJLA7I4.js', 'dist/c-R7KTFBCW.js', 'dist/c-WFZE3PC5.js', 'dist/c-ELKEZGIK.js', 'dist/c-22G3VIXC.js', 'dist/c-ITAHHFAR.js', 'dist/c-NOSKLXKG.js', 'dist/c-THT5LABX.js', 'dist/a-AJUIERVP.js', 'dist/c-MVGDU4WV.js', 'dist/c-TURIYLIH.js', 'dist/c-HGF6R6BT.js', 'dist/c-Y25LBDJJ.js', 'dist/c-HTO4KAMM.js', 'dist/c-RXM3AFOU.js', 'dist/c-RV7ZAZSN.js', 'dist/c-UY2DNRV6.js', 'dist/c-WLK7EONX.js', 'dist/c-LJVP5SEU.js', 'dist/c-G2MTRRHP.js', 'dist/c-OIP6KRCF.js', 'dist/c-THLKM6GB.js', 'dist/c-AQOTITXP.js', 'dist/c-VSN7D4HS.js', 'dist/c-BGKBSGSW.js', 'dist/c-RUJEWEBU.js', 'dist/c-FVD5YU7O.js', 'dist/c-6HWT7YCZ.js', 'dist/c-ACKSKNJA.js', 'dist/c-IPYKEY34.js', 'dist/c-NWEQMCWW.js', 'dist/c-DKXXOJKR.js', 'dist/c-RQ7J6H5J.js', 'dist/c-I3RDI3QJ.js', 'dist/c-2YA7CL4F.js', 'dist/c-ZDTARWS4.js', 'dist/c-UHX45BX7.js', 'dist/c-QVKXX3RX.js', 'dist/c-JQ6TQHAO.js', 'dist/c-AHZDAGMG.js', 'dist/c-RZUOXN4X.js', 'dist/c-EOBMJYCL.js', 'dist/c-FPNTELSD.js', 'dist/c-4C2GKKBF.js', 'dist/c-2UI5QZS3.js', 'dist/c-E6TEILHE.js', 'dist/c-BJLOQJWP.js', 'dist/c-OGBKG4PC.js', 'dist/c-SWZC4XSC.js', 'dist/c-AWFYWBQE.js', 'dist/c-HU242NCP.js', 'dist/c-34YPXXCB.js', 'dist/c-RVKYYUTD.js', 'dist/c-XJXCZW7Z.js', 'dist/c-PPL3KKIV.js', 'dist/c-BMG3N5GY.js', 'dist/c-BXUCEBD6.js', 'dist/c-F6V6TVBB.js', 'dist/c-LR6ML4K6.js', 'dist/c-CE56XVJT.js', 'dist/c-OLGNXK3X.js', 'dist/c-4IA33RGT.js', 'dist/c-6TKRXXW3.js', 'dist/c-KG47XOCH.js', 'dist/c-N4PTQ7YL.js', 'dist/c-WPXCVZ6I.js', 'dist/c-F2CTATCZ.js', 'dist/c-5SLMCUID.js', 'dist/c-A4NO2DZC.js', 'dist/c-ELZWMNQY.js', 'dist/c-RA3ACHQZ.js', 'dist/c-OKBLOGCB.js', 'dist/c-D6WRSU56.js', 'dist/c-KPQS2HGI.js', 'dist/c-34UKNKEM.js', 'dist/c-L7M6CEXQ.js', 'dist/c-AVYBQZAQ.js', 'dist/c-MXYHBSWN.js', 'dist/c-PRGVSFG6.js', 'dist/c-ET67JKZX.js', 'dist/c-O7J6KBYE.js', 'dist/c-XLDBL6HP.js', 'dist/c-LOHUSE6C.js', 'dist/c-JP77V7K7.js', 'dist/c-I62PEGTH.js', 'dist/c-UR5BZRSD.js', 'dist/c-FPEOM6VX.js', 'dist/c-Q76JENOB.js', 'dist/c-DKWSF663.js', 'dist/c-KE3LKSPH.js', 'dist/c-2M6TEK73.js', 'dist/c-RC7MZEEY.js', 'dist/c-G2KEU5FR.js', 'dist/c-ET2FVAJH.js', 'dist/c-WZ46NPPB.js', 'dist/c-4J3YPHST.js', 'dist/c-DTA4N2PX.js', 'dist/c-2URCLDQS.js', 'dist/c-FCF5YTS5.js', 'dist/c-CC7RTPOA.js', 'dist/c-ZRX2XFJT.js', 'dist/c-IWXEP2M2.js', 'dist/c-H5Y6CKSF.js', 'dist/c-CB3J6IQI.js', 'dist/c-UC6Z5PB5.js', 'dist/c-KMVB7YM3.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
