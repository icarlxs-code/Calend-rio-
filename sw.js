/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-s2wy26tl'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
  'assets/mascot/vivo/corpo-refinado-sdf.bin',
  ...['arte-aprovada.png','olhos.png','expressoes.png','placa.webp','repouso.webp','mao-solta.webp','repouso-com-rosto.webp','rig.json',...Array.from({length:6},(_,n)=>'mao-v1-'+n+'.mesh')].map((p) => 'assets/mascot/original/' + p), 'assets/mascot/rig/layout.json',
  ...['corpo','olho-l','olho-r','pupila-l','pupila-r','sob-l','sob-r','pe-l','pe-r',
    ...['fechada','aberta','riso','a','e','o','oo','beijo','tristinha','choro','grito','lingua','dentes','cerrado','canto'].map((m) => 'boca-' + m),
    ...['baixo','cima','aberto'].flatMap((p) => ['l','r'].map((l) => 'braco-' + p + '-' + l)),
  ].map((p) => `assets/mascot/rig/${p}.webp`),
  ...['corpo', 'olho', 'pupila', 'sob-l', 'sob-r'].map((p) => `assets/mascot/refinado/${p}.webp`),
  ...['base', 'olho-l', 'olho-r', 'pupila-l', 'pupila-r', 'sob-l', 'sob-r', 'boca'].map((p) => `assets/mascot/icone/${p}.png`),
  'assets/mascot/icone/layout.json',
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-QNDXTIYN.js', 'dist/c-YCTTEF6Q.js', 'dist/c-QZCBNGJM.js', 'dist/c-KHZXPUZL.js', 'dist/c-KYNCZR2P.js', 'dist/c-G72ZNFWV.js', 'dist/c-DCTOCXUF.js', 'dist/c-YX46QLGY.js', 'dist/c-XGTWGEVI.js', 'dist/c-I7BB4YFJ.js', 'dist/c-ZFIZTM3L.js', 'dist/c-DI37YAEH.js', 'dist/c-752HFNOU.js', 'dist/c-P7WSV3LD.js', 'dist/c-QZP2LVDQ.js', 'dist/c-N7DCKVY6.js', 'dist/c-U56XRTIQ.js', 'dist/c-RTI5AWV5.js', 'dist/c-S2Q5L75J.js', 'dist/c-3BUFWJZK.js', 'dist/c-JX7DIVYB.js', 'dist/c-DU45QL4L.js', 'dist/c-PVYZIVP4.js', 'dist/c-L5OKIG3D.js', 'dist/c-3KMQTPMH.js', 'dist/c-IPPAGYER.js', 'dist/c-VQEXC55A.js', 'dist/c-XOXKJ444.js', 'dist/c-M2TH7XEQ.js', 'dist/c-DLEGWOF2.js', 'dist/c-XZKJ6JQ2.js', 'dist/c-EQWOHEGM.js', 'dist/c-GWB4YPGZ.js', 'dist/c-FIKHONVY.js', 'dist/c-NJDTLNZW.js', 'dist/c-6KFCLWRE.js', 'dist/c-HZOEJ7Q5.js', 'dist/c-OQD3ICEE.js', 'dist/c-EBJNZLL5.js', 'dist/c-VMTYLMJ4.js', 'dist/c-UDOMZLNY.js', 'dist/c-Q6KN27AS.js', 'dist/c-AQMTACBJ.js', 'dist/c-U3HPS37S.js', 'dist/c-6ZHWHYRK.js', 'dist/c-RKA6IHI4.js', 'dist/c-L3A2N52K.js', 'dist/c-CJO7ZFDG.js', 'dist/c-ZAJEB6IG.js', 'dist/c-DSHOKS6C.js', 'dist/c-3BD3TDMT.js', 'dist/c-AR5LJZF7.js', 'dist/c-VSDASXUO.js', 'dist/c-DYLKKOD7.js', 'dist/c-3MIAUNF5.js', 'dist/c-ZLGX5GB3.js', 'dist/c-5HYVAGF7.js', 'dist/c-F4AWJTK5.js', 'dist/c-WVSD3O4H.js', 'dist/c-73CC6XKU.js', 'dist/c-AYXVSVGF.js', 'dist/c-637YIAJ2.js', 'dist/c-WRDBG3LQ.js', 'dist/c-TXRL7YEH.js', 'dist/c-VAQU4J7O.js', 'dist/c-E2DP2DCR.js', 'dist/c-CGMBJAZS.js', 'dist/c-7NED2OTV.js', 'dist/c-WQMGD3NK.js', 'dist/c-UGZB6C5V.js', 'dist/c-MHI7R3J3.js', 'dist/c-I5QURJ3F.js', 'dist/c-TXYTF4PE.js', 'dist/c-H63SZMRI.js', 'dist/c-UBJHKT3U.js', 'dist/c-QYCPM3KI.js', 'dist/c-ZZYDQTKM.js', 'dist/c-HLLYUDQR.js', 'dist/c-DR6SDXOU.js', 'dist/c-LAGK245R.js', 'dist/c-ZKEMGG27.js', 'dist/c-Z35Y2LE3.js', 'dist/c-DWN4NJYT.js', 'dist/c-WL2UXVYW.js', 'dist/c-4VTISHUF.js', 'dist/c-37T7JAFH.js', 'dist/c-VL6P237R.js', 'dist/c-XU3J4UMB.js', 'dist/c-CQYO3F3K.js', 'dist/c-VIK5W4X5.js', 'dist/c-ALECA4Q3.js', 'dist/c-OGC65JTI.js', 'dist/c-V4GXBDSY.js', 'dist/c-JR6FTWQ7.js', 'dist/c-2TDW6RZM.js', 'dist/c-4IGUCKWH.js', 'dist/c-NULN6U7E.js', 'dist/c-2Q223KJW.js', 'dist/c-OW5UFZCM.js', 'dist/c-BWJPVOUK.js', 'dist/c-VECODTFK.js', 'dist/c-2NDKFL4W.js', 'dist/c-EX4AKKRN.js', 'dist/c-CUBQ52WV.js', 'dist/c-PCKJZ2ZI.js', 'dist/c-UBEEAB6R.js', 'dist/c-O5DPZY6E.js', 'dist/c-VZI4F6RQ.js', 'dist/c-D43N2NDS.js', 'dist/c-TPSTZ7DH.js', 'dist/c-AJ7FTO6X.js', 'dist/c-UPVD3QFV.js', 'dist/c-VWRCLRAM.js', 'dist/c-UOSMGAKE.js', 'dist/c-A5JWCTAI.js', 'dist/c-LYWSGBV6.js', 'dist/c-DAG2QFAY.js', 'dist/c-YDI7C46C.js', 'dist/c-D7SMW5HU.js', 'dist/c-EEP2AFXZ.js', 'dist/c-4CXXEMYL.js', 'dist/c-NJTZZLUJ.js', 'dist/c-32D63G7K.js', 'dist/c-KKFO6MLR.js', 'dist/c-PF4DKJCF.js', 'dist/c-R2BMCHMD.js', 'dist/c-EJRVPTK7.js', 'dist/c-FMA766QV.js', 'dist/c-JQ4MSRCL.js', 'dist/c-OFKNZKTD.js', 'dist/c-CG236UOA.js', 'dist/c-JGXUOUT4.js', 'dist/c-5NGGWIJQ.js', 'dist/c-5VDBSUAD.js', 'dist/c-43RAQCOQ.js', 'dist/c-6UINRKHF.js', 'dist/c-T53MXMFX.js', 'dist/c-X3FFR2ZG.js', 'dist/c-NA4CRWHL.js', 'dist/c-45RK75CV.js', 'dist/c-COQQF5TV.js', 'dist/c-F3QZINPK.js', 'dist/c-5GEWIWD2.js', 'dist/c-DHYN7POE.js', 'dist/c-223XA3UB.js', 'dist/c-U6NJZBCJ.js', 'dist/c-WDS3HVZB.js', 'dist/c-WCMJ6A5F.js', 'dist/c-6VPRCVOR.js', 'dist/c-MWYZCRSZ.js', 'dist/c-YPMAUUHP.js', 'dist/c-YAVEBTX3.js', 'dist/c-7X6U5RYL.js', 'dist/c-YBKY3GDP.js', 'dist/c-XLD6LZVK.js', 'dist/a-S2WY26TL.js', 'dist/c-6KSCLMV5.js', 'dist/c-YUWY74YY.js', 'dist/c-Q6DCMXEV.js', 'dist/c-5I6S3WH7.js', 'dist/c-NYQ7KLGI.js', 'dist/c-QHCIT5O3.js', 'dist/c-5SXV7KPM.js', 'dist/c-YPWAXAN7.js', 'dist/c-3ZITALAG.js', 'dist/c-ZPIRG74K.js', 'dist/c-TBVVHA34.js', 'dist/c-HT2HUUNW.js', 'dist/c-QRESINZG.js', 'dist/c-JZHQNXQD.js', 'dist/c-QBFQQ4O5.js', 'dist/c-SBZQUZ5A.js', 'dist/c-IWCYTQ6K.js', 'dist/c-ARRIIUJC.js', 'dist/c-LYIQCXJN.js', 'dist/c-EZBUAT6S.js', 'dist/c-GAR2R232.js', 'dist/c-GUMDKVHE.js', 'dist/c-TDBJ6GBV.js', 'dist/c-JEY4JOYB.js', 'dist/c-SUGUR55Z.js', 'dist/c-MIWSLLKF.js', 'dist/c-GP7MRTJQ.js', 'dist/c-AXHZGT2Z.js', 'dist/c-FWEMSBMA.js', 'dist/c-JTBE3ZUB.js', 'dist/c-INWWHYA2.js', 'dist/c-4D6ZGTHE.js', 'dist/c-FIYX2HA6.js', 'dist/c-DDLMBJBF.js', 'dist/c-FFRK65MT.js', 'dist/c-QIV7BKUY.js', 'dist/c-DEM6POYK.js', 'dist/c-76WVVMIS.js', 'dist/c-QNT4OGKH.js', 'dist/c-PSLSW2MD.js', 'dist/c-HTV3ILFV.js', 'dist/c-ARPAV25Q.js', 'dist/c-FASKW4UZ.js', 'dist/c-W5OCOKCO.js', 'dist/c-43MELSMU.js', 'dist/c-TVASDJUM.js', 'dist/c-OHIZNCAD.js', 'dist/c-AGX34WWX.js', 'dist/c-VLSKAZVZ.js', 'dist/c-HLIKL776.js', 'dist/c-QML7HT7T.js', 'dist/c-WIYLLTRA.js', 'dist/c-MN7QBMAB.js', 'dist/c-MAY7RTAS.js', 'dist/c-AX4YRHXW.js', 'dist/c-EJE6W2O5.js', 'dist/c-FOI7RW6F.js', 'dist/c-OI5ZEJPD.js', 'dist/c-KFYNNOCK.js', 'dist/c-PQI5G22N.js', 'dist/c-CCV5VHPO.js', 'dist/c-V4X43ZRK.js', 'dist/c-S3V32SPM.js', 'dist/c-I4PGFYTN.js', 'dist/c-TNLJWWIR.js', 'dist/c-NLYNKRXA.js', 'dist/c-PKMFFYUF.js', 'dist/c-TC47ZXTT.js', 'dist/c-4LA4OKWS.js', 'dist/c-OMBHB36R.js', 'dist/c-AGCPH3PB.js', 'dist/c-KVDZSNFY.js', 'dist/c-7ZPFC53K.js', 'dist/c-45E373UX.js', 'dist/c-ZFLHKY6D.js', 'dist/c-LAULZFB3.js', 'dist/c-6N4EPCU6.js', 'dist/c-2ICNWDYR.js', 'dist/c-NDIM7EXN.js', 'dist/c-2WZBPUT2.js', 'dist/c-A62ARXTN.js', 'dist/c-VPTKDD6H.js', 'dist/c-QEYRPK7O.js', 'dist/c-KOIUXWNV.js', 'dist/c-NWO7LFNJ.js', 'dist/c-T5FVAJQT.js', 'dist/c-Z4VFRDQI.js', 'dist/c-HSUQ7UR7.js', 'dist/c-4WNXO2DM.js', 'dist/c-IVYI5CHC.js', 'dist/c-MOUPUL7A.js', 'dist/c-WWI2R7I7.js', 'dist/c-WNJD6PZQ.js', 'dist/c-KNNHJHTC.js', 'dist/c-GJL5FXHL.js', 'dist/c-J2IUG7OA.js', 'dist/c-MEUFXIDD.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
