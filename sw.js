/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-nk3lss7a'/*CACHE*/;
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
  /*FILES*/ 'dist/c-KYCOLVWS.js', 'dist/c-FZJ6XSBU.js', 'dist/c-QEDHAITI.js', 'dist/c-46ZUKKVC.js', 'dist/c-OZFNN2EA.js', 'dist/c-N64KNSQU.js', 'dist/c-OHPR7AGT.js', 'dist/c-2ANHVTN5.js', 'dist/c-WIOWA3VY.js', 'dist/c-WTQWT5WL.js', 'dist/c-4CSZWANL.js', 'dist/c-72NZYZAE.js', 'dist/c-KJBWD7GZ.js', 'dist/c-LAA3VRJK.js', 'dist/c-7RSZIM4L.js', 'dist/c-32NLXXYW.js', 'dist/c-54VVPFYC.js', 'dist/c-GY2A7OSI.js', 'dist/c-CXIZQMFH.js', 'dist/c-3X42PKTS.js', 'dist/c-I4H6KTUG.js', 'dist/c-JRAU5IX5.js', 'dist/c-7SP6ZHLC.js', 'dist/c-Z7U6I6VR.js', 'dist/c-KWVSP2PV.js', 'dist/c-OGQUWXQD.js', 'dist/c-DIVM2ZNW.js', 'dist/c-54Y6G6M3.js', 'dist/c-WD5CK2UE.js', 'dist/c-CLDUR373.js', 'dist/c-FUCFWULL.js', 'dist/c-ZAZYONMD.js', 'dist/c-QOU7GCUM.js', 'dist/c-KHFK3FQ7.js', 'dist/c-XKFRBYC7.js', 'dist/c-VYCQPRKI.js', 'dist/c-I32W25FT.js', 'dist/c-I7VTBY53.js', 'dist/c-2RI4ZV7O.js', 'dist/c-MSTGK2RP.js', 'dist/c-TK4UJHBZ.js', 'dist/c-EZBCHHCS.js', 'dist/c-D3MFJSX2.js', 'dist/c-M4PB74WK.js', 'dist/c-N23WZBXL.js', 'dist/c-WH6OODKW.js', 'dist/c-WKBYSV7V.js', 'dist/c-K6NVKZVI.js', 'dist/c-26F56M2J.js', 'dist/c-VNM3VBVE.js', 'dist/c-IDR27WC3.js', 'dist/c-J3Z2IPN7.js', 'dist/c-HWODLFGS.js', 'dist/c-4DARIFLZ.js', 'dist/c-VCJV5QWS.js', 'dist/c-T74IZOVP.js', 'dist/c-BUPKSQQC.js', 'dist/c-5CU7B45V.js', 'dist/c-IUBLSBXK.js', 'dist/c-U26TSUPN.js', 'dist/c-CRLBG4UM.js', 'dist/c-CDC4EYKT.js', 'dist/c-QDO6CUWL.js', 'dist/c-SDTMTRYD.js', 'dist/c-L4M2OT3M.js', 'dist/c-GHRHGH7D.js', 'dist/c-RJN24Q3Q.js', 'dist/c-CRXHZXP2.js', 'dist/c-F6GK44QF.js', 'dist/c-3ZNOHV5Z.js', 'dist/c-SCPMNG5P.js', 'dist/c-3FQD3L4X.js', 'dist/c-RE4VFYD5.js', 'dist/c-2DOO6DZT.js', 'dist/c-DJSP7VZA.js', 'dist/c-HVM6E24S.js', 'dist/c-J7YIBBUN.js', 'dist/c-GIEUVDZ2.js', 'dist/c-UGTDLK3D.js', 'dist/c-UWG2NDCE.js', 'dist/c-S56DFX5O.js', 'dist/c-3DPEKYXR.js', 'dist/c-E42TQZFA.js', 'dist/c-UYDV74PY.js', 'dist/c-RAXOWOAS.js', 'dist/c-F2UG2K2G.js', 'dist/c-4Y4MBEQ5.js', 'dist/c-WJTUJIOR.js', 'dist/c-VUTWKB74.js', 'dist/c-RK72IVVS.js', 'dist/c-4GZPSCZZ.js', 'dist/c-QVDOEOCB.js', 'dist/c-LVGT4NNG.js', 'dist/c-OKBOP2GD.js', 'dist/c-ECVDKFQW.js', 'dist/c-PMHXEWQ3.js', 'dist/c-B56YHNTN.js', 'dist/c-PRF5I6W5.js', 'dist/c-PZ6CLYZC.js', 'dist/c-HJSCOSON.js', 'dist/c-QSCQQLD4.js', 'dist/c-ZWQXEYXD.js', 'dist/c-C4D3RF75.js', 'dist/c-TT7NNCNK.js', 'dist/c-BHG27PH4.js', 'dist/c-SIEIKIOL.js', 'dist/c-PFXCBWOP.js', 'dist/c-KYLDCAOH.js', 'dist/c-TC6FBPXH.js', 'dist/c-YTEAB5JU.js', 'dist/c-BZPX6UNU.js', 'dist/c-OOQQ4EM2.js', 'dist/c-7EYGXEBP.js', 'dist/c-C4RZFMIA.js', 'dist/c-VZEAINJI.js', 'dist/c-56WU7AEQ.js', 'dist/c-PDX2IZVH.js', 'dist/c-LC4OEYE5.js', 'dist/c-SKYNPAWM.js', 'dist/c-3JZ4FQNG.js', 'dist/c-BCXY7KVT.js', 'dist/c-XYN27KPL.js', 'dist/c-YOTKUVTB.js', 'dist/c-CMZIX2BG.js', 'dist/c-6WQKUA3N.js', 'dist/c-V3XKRX3R.js', 'dist/c-7UHEK7IS.js', 'dist/c-RNFHM5P2.js', 'dist/c-AOC3FR6K.js', 'dist/c-KQGWRK72.js', 'dist/c-LVYVDPGM.js', 'dist/c-EQ3WXZEP.js', 'dist/c-IVEGRRQ7.js', 'dist/c-SKFS76RM.js', 'dist/c-663KW5MS.js', 'dist/c-Q2MPBGD4.js', 'dist/c-GFRWOWSJ.js', 'dist/c-CERDDLH4.js', 'dist/c-7ATS64NP.js', 'dist/c-DDO3RXYH.js', 'dist/c-PH74OFDH.js', 'dist/c-UMO7AVKY.js', 'dist/c-4OTYLNPF.js', 'dist/c-VVJU67Y7.js', 'dist/c-5UPAMB76.js', 'dist/c-6PP4PL24.js', 'dist/c-ZCC4BSWB.js', 'dist/c-IO3QGUHC.js', 'dist/c-SQRJ3WBT.js', 'dist/c-24YFE3RQ.js', 'dist/c-LAXOXDVX.js', 'dist/c-TK56ZXD4.js', 'dist/c-H3PNTO2H.js', 'dist/c-JKHX2534.js', 'dist/c-566SRA7T.js', 'dist/c-QFKYQART.js', 'dist/a-NK3LSS7A.js', 'dist/c-RBPJPHJ4.js', 'dist/c-PUY25L3J.js', 'dist/c-PLBFQWXU.js', 'dist/c-XS7USFTO.js', 'dist/c-24XBQ2SX.js', 'dist/c-6DBWAZRE.js', 'dist/c-ZQPB36W3.js', 'dist/c-33Q4SPR5.js', 'dist/c-QVWPZAY6.js', 'dist/c-5EPZRPRF.js', 'dist/c-BUMR7PGN.js', 'dist/c-IWVZLPK7.js', 'dist/c-SUUEXZHV.js', 'dist/c-54JQQAT7.js', 'dist/c-CVKRQBNR.js', 'dist/c-6YJZMZBA.js', 'dist/c-37XH32K5.js', 'dist/c-J27D3UTJ.js', 'dist/c-3TCUHH54.js', 'dist/c-JNGM3BKR.js', 'dist/c-WR27QSBY.js', 'dist/c-ZNUXFVM2.js', 'dist/c-YURREJ2P.js', 'dist/c-ZWVHOZ3J.js', 'dist/c-R3EPKEKM.js', 'dist/c-6G56YLB2.js', 'dist/c-QOZ26GMV.js', 'dist/c-PX7JEAVU.js', 'dist/c-NNNEZLN4.js', 'dist/c-ABEZRYDH.js', 'dist/c-J3MINUSG.js', 'dist/c-ZNUR3DHB.js', 'dist/c-QVF6URUY.js', 'dist/c-N5DBYOIZ.js', 'dist/c-MHOAGEQA.js', 'dist/c-T2ULTOJZ.js', 'dist/c-PQ3GKTWZ.js', 'dist/c-PCTP64BS.js', 'dist/c-2WMTIYBQ.js', 'dist/c-Z4ZNE4CG.js', 'dist/c-EQ6NLLKK.js', 'dist/c-RHH4L3OY.js', 'dist/c-W76ULRP6.js', 'dist/c-MYMGXINF.js', 'dist/c-ZRVRLT2J.js', 'dist/c-XBQTY42N.js', 'dist/c-RLAVV7GQ.js', 'dist/c-LHBPUU2Q.js', 'dist/c-ENOOPNRL.js', 'dist/c-7A3IGGMG.js', 'dist/c-BTB5O4SV.js', 'dist/c-ILUXRWMB.js', 'dist/c-IXSLQBD2.js', 'dist/c-C4EPT75W.js', 'dist/c-CST3RVBI.js', 'dist/c-VTB5EMQB.js', 'dist/c-DXXQOKA2.js', 'dist/c-SRM7TI3H.js', 'dist/c-JII76MZG.js', 'dist/c-DNNTVMAT.js', 'dist/c-4OXYNZO3.js', 'dist/c-7H65G77D.js', 'dist/c-4LV2Q4VV.js', 'dist/c-BN37VLMJ.js', 'dist/c-3PRF7QSY.js', 'dist/c-3FR42QWQ.js', 'dist/c-UB2A4DNU.js', 'dist/c-TDDI6O77.js', 'dist/c-TQF2G42X.js', 'dist/c-3P3OLOFX.js', 'dist/c-DQKEOZJR.js', 'dist/c-T7TS7AY5.js', 'dist/c-BWLJICFB.js', 'dist/c-O6ILIHUO.js', 'dist/c-HIPFZMJW.js', 'dist/c-O2WKX2S4.js', 'dist/c-T4XSSU5Y.js', 'dist/c-ZAPARMM5.js', 'dist/c-IRBVYT7V.js', 'dist/c-KPMQS3MW.js', 'dist/c-6CDEQS53.js', 'dist/c-WKVOA5SV.js', 'dist/c-FMOOALG4.js', 'dist/c-KWZSED5R.js', 'dist/c-2V72XTPT.js', 'dist/c-IUIFDTO7.js', 'dist/c-Q4MERTZZ.js', 'dist/c-KTRUASPR.js', 'dist/c-X47KGQSJ.js', 'dist/c-FNHKGAOM.js', 'dist/c-6EKE6GPN.js', 'dist/c-3OZ6XLF3.js', 'dist/c-ZILDLH3L.js', 'dist/c-I4XYY3NT.js', 'dist/c-4KFGFXWN.js', 'dist/c-SUDQWY6Q.js', 'dist/c-U3QD4WJN.js', 'dist/c-UOVZ5RDO.js', 'dist/c-YHQDTV4C.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
