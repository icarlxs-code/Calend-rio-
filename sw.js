/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-w32axihk'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/sobrio.min.css', 'media/lp/snh-acena.webp', 'media/lp/snh-surpreso.webp', 'media/lp/snh-comemora.webp', 'media/lp/snh-danca.webp', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
  'assets/mascot/vivo/corpo-refinado-sdf.bin',
  ...['arte-aprovada.png','olhos.png','expressoes.png','placa.webp','repouso.webp','mao-solta.webp','repouso-com-rosto.webp','rig.json',...Array.from({length:6},(_,n)=>'mao-v1-'+n+'.mesh')].map((p) => 'assets/mascot/original/' + p), 'assets/mascot/rig/layout.json',
  ...['corpo','olho-l','olho-r','pupila-l','pupila-r','sob-l','sob-r','pe-l','pe-r',
    ...['fechada','aberta','riso','a','e','o','oo','beijo','tristinha','choro','grito','lingua','dentes','cerrado','canto'].map((m) => 'boca-' + m),
    ...['baixo','cima','aberto'].flatMap((p) => ['l','r'].map((l) => 'braco-' + p + '-' + l)),
  ].map((p) => `assets/mascot/rig/${p}.webp`),
  ...['corpo', 'olho', 'pupila', 'sob-l', 'sob-r'].map((p) => `assets/mascot/refinado/${p}.webp`),
  ...['base', 'olho-l', 'olho-r', 'pupila-l', 'pupila-r', 'sob-l', 'sob-r', 'boca'].map((p) => `assets/mascot/icone/${p}.png`),
  'assets/mascot/icone/layout.json',
  'assets/intel/modelo.json', // Lembra Intelligence: classificador local (opcional; sem ele as regras seguem)
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-LFO6A2E6.js', 'dist/c-HCBGJ3EV.js', 'dist/c-RIXHI73G.js', 'dist/c-XBLCVFDE.js', 'dist/c-O576RGF5.js', 'dist/c-RUTZS4NX.js', 'dist/c-EEJ7BSEM.js', 'dist/c-ORDP4OS5.js', 'dist/c-ZFDFRJYT.js', 'dist/c-RQMD4QLD.js', 'dist/c-VIACJL7N.js', 'dist/c-L3OB3CIB.js', 'dist/c-UXA6PFOZ.js', 'dist/c-PJMBRNWI.js', 'dist/c-GMAFTURG.js', 'dist/c-LVILIO76.js', 'dist/c-HQP3ZPHT.js', 'dist/c-KUT3Y67M.js', 'dist/c-VKGXTTZH.js', 'dist/c-IPWK2USL.js', 'dist/c-36XDEOSH.js', 'dist/c-A6IU3SDF.js', 'dist/c-DPUGCQEU.js', 'dist/c-OWN3K66D.js', 'dist/c-SMX7AKFC.js', 'dist/c-ZUPREWBC.js', 'dist/c-W72JXBHP.js', 'dist/c-RKZJ4NEJ.js', 'dist/c-I3CQJWZ3.js', 'dist/c-6ZSUXCGF.js', 'dist/c-HRE2Q6H6.js', 'dist/c-4WOWBGNQ.js', 'dist/c-WGXBSAZN.js', 'dist/c-RHIOKZJO.js', 'dist/c-GQEMIXNP.js', 'dist/c-T3GA3ZSJ.js', 'dist/c-Q2CREM62.js', 'dist/c-NZOVYJAD.js', 'dist/c-X2XWGMPE.js', 'dist/c-7C7XPMDW.js', 'dist/c-OZENSOIJ.js', 'dist/c-A2V3FRFI.js', 'dist/c-JCBP6Y6R.js', 'dist/c-2UKHGUL5.js', 'dist/c-P76GQBMZ.js', 'dist/c-GMM46OEK.js', 'dist/c-ZGOPOCO3.js', 'dist/c-KZ2NOANM.js', 'dist/c-V5WXDMRL.js', 'dist/c-UR4R4CZG.js', 'dist/c-6KEZYUCX.js', 'dist/c-OGEZJWGX.js', 'dist/c-NUXTZAIC.js', 'dist/c-B6WMVDWN.js', 'dist/c-2OHBW2RJ.js', 'dist/c-IERSU4ZK.js', 'dist/c-HQA525SZ.js', 'dist/c-MBOX4QTY.js', 'dist/c-PSZOZ4G7.js', 'dist/c-MYIJYAFV.js', 'dist/c-HUORCXJC.js', 'dist/c-AJE5SXWQ.js', 'dist/c-D7YTHFN3.js', 'dist/c-QQ35GXXI.js', 'dist/c-2ABE3ICT.js', 'dist/c-FKHPFPSZ.js', 'dist/c-3NRIMMKT.js', 'dist/c-3VZGEW5I.js', 'dist/c-TEZMDUTY.js', 'dist/c-BA2L6C54.js', 'dist/c-QFCYST6K.js', 'dist/c-5PYUHK4I.js', 'dist/c-DMX2H5VA.js', 'dist/c-P2G4SU7O.js', 'dist/c-BK4O5LVV.js', 'dist/c-R5CKP6N2.js', 'dist/c-AJWOQNEH.js', 'dist/c-ZXW2PH34.js', 'dist/c-CKXUNCZO.js', 'dist/c-5N43ZFZO.js', 'dist/c-MXW4LFF2.js', 'dist/c-WO3VI3F4.js', 'dist/c-SCOGIFK5.js', 'dist/c-HMX4EC5Q.js', 'dist/c-ZTYCPS3F.js', 'dist/c-4NLGYIR3.js', 'dist/c-4FUL34IM.js', 'dist/c-GNNYKMGW.js', 'dist/c-WPQ3PJ7Y.js', 'dist/c-MIQMPCXG.js', 'dist/c-MW3UZMOR.js', 'dist/c-BHDS7Q3Y.js', 'dist/c-BKVIR7EX.js', 'dist/c-EEEEVD3P.js', 'dist/c-5GIYE3S4.js', 'dist/c-S32XWQKC.js', 'dist/c-QK6D3ND6.js', 'dist/c-7EMB6QAH.js', 'dist/c-YRTQ5TDM.js', 'dist/c-T6SNAOLJ.js', 'dist/c-6UQSKN5I.js', 'dist/c-TYNKN3SL.js', 'dist/c-WCJWACMC.js', 'dist/c-LJQCR54B.js', 'dist/c-HMBYOVVH.js', 'dist/c-QCQHHKEP.js', 'dist/c-VVGJO4DB.js', 'dist/c-JTEWA4IH.js', 'dist/c-7AWXC26J.js', 'dist/c-WHBHVHV5.js', 'dist/c-IE7PD7S6.js', 'dist/c-3QZ5URY2.js', 'dist/c-U7QDLRIL.js', 'dist/c-KG2U3YTC.js', 'dist/c-MKYRJEKE.js', 'dist/c-KV6IIQN6.js', 'dist/c-O2C2V54H.js', 'dist/c-SHKZ2FFZ.js', 'dist/c-BYL6Z54S.js', 'dist/c-DDHJ5EOH.js', 'dist/c-UQ7WS5T5.js', 'dist/c-CS33P22B.js', 'dist/c-RABIA7E7.js', 'dist/c-G3EMDK6D.js', 'dist/c-BTVS2NLT.js', 'dist/c-D5PXCSKR.js', 'dist/c-KOISMSHI.js', 'dist/c-WTZIY67D.js', 'dist/c-PS3ECIM7.js', 'dist/c-CJ6QGIPR.js', 'dist/c-BUMBU5CB.js', 'dist/c-L4CPCXIX.js', 'dist/c-G5STKDVH.js', 'dist/c-GNO2RWT6.js', 'dist/c-PCG24RYT.js', 'dist/c-YISNBWEC.js', 'dist/c-WFF3BZWO.js', 'dist/c-MDGKXIOZ.js', 'dist/c-H4JRNFGC.js', 'dist/c-WD3UBMFR.js', 'dist/c-5VTWU5UD.js', 'dist/c-IDPMGSWX.js', 'dist/c-LGFU6TG5.js', 'dist/c-U4FJUFRC.js', 'dist/c-BDBPQ7IV.js', 'dist/c-SNT3ZADR.js', 'dist/c-QG2WX3DC.js', 'dist/c-JYGQMUTB.js', 'dist/c-JEW4KJ6M.js', 'dist/c-INLLGECD.js', 'dist/c-62COWANS.js', 'dist/c-YGLSBQOI.js', 'dist/c-5MJD76ZB.js', 'dist/c-JH2LQXH3.js', 'dist/c-2VWXOCW7.js', 'dist/c-AZDUFMXV.js', 'dist/c-4MY3DPDJ.js', 'dist/c-EHP72PRE.js', 'dist/c-AEQ46WQO.js', 'dist/c-SAY7BA6S.js', 'dist/c-FIYGANYK.js', 'dist/c-VPYFZ7ON.js', 'dist/c-YN4V2SX5.js', 'dist/c-3ZD32NXA.js', 'dist/c-3M35GFTD.js', 'dist/c-5KDY634J.js', 'dist/a-W32AXIHK.js', 'dist/c-X6RN6WXY.js', 'dist/c-2LS6UGIF.js', 'dist/c-VBRSGXNU.js', 'dist/c-2JNCMR5R.js', 'dist/c-PKAK2I3Z.js', 'dist/c-L5DEL3UU.js', 'dist/c-THVUQZ5G.js', 'dist/c-TBPY6HYW.js', 'dist/c-TG6IQE2O.js', 'dist/c-ULX4FWEY.js', 'dist/c-X3MKFL5Q.js', 'dist/c-2HLBTBCN.js', 'dist/c-WNKZ67SS.js', 'dist/c-YBH6PV6Q.js', 'dist/c-5NYSCI2L.js', 'dist/c-ZTNKWSLL.js', 'dist/c-H7HMWYIS.js', 'dist/c-WASFXOVT.js', 'dist/c-72LVFXXW.js', 'dist/c-ZU5RBJ3T.js', 'dist/c-NMO6U7G5.js', 'dist/c-J7TCGYZQ.js', 'dist/c-WS3CJB6B.js', 'dist/c-KT6QQVHX.js', 'dist/c-RTTUCNOP.js', 'dist/c-F3GTAPHK.js', 'dist/c-ZP2TZMD6.js', 'dist/c-JXZGTCLH.js', 'dist/c-SAZIVL3A.js', 'dist/c-VZ2USVY3.js', 'dist/c-CLW7NKPC.js', 'dist/c-V5KXIPYO.js', 'dist/c-WBGTC7F6.js', 'dist/c-PICQ4XLB.js', 'dist/c-NVCTDFJF.js', 'dist/c-BFRMX234.js', 'dist/c-ZLW46YOG.js', 'dist/c-GZCTQZQX.js', 'dist/c-UXKELGB4.js', 'dist/c-DPLUVM5M.js', 'dist/c-SRFQFE3L.js', 'dist/c-RCF4VMH5.js', 'dist/c-JZL3M2O3.js', 'dist/c-QFAVPX7H.js', 'dist/c-API4GOZS.js', 'dist/c-HBPRNOWG.js', 'dist/c-L3TL4FHN.js', 'dist/c-LREIF4RD.js', 'dist/c-F2X5S55O.js', 'dist/c-3IKKMCET.js', 'dist/c-R45TDBWN.js', 'dist/c-EXDOLAQH.js', 'dist/c-YRSUOYW4.js', 'dist/c-6OJJA6JU.js', 'dist/c-N37MISSW.js', 'dist/c-QYMSLKOA.js', 'dist/c-AJDCQBJB.js', 'dist/c-SFNU46YR.js', 'dist/c-3FFEZWRC.js', 'dist/c-VHYQNA5T.js', 'dist/c-E4ESIIKK.js', 'dist/c-L4V3LAUM.js', 'dist/c-V4XTB62O.js', 'dist/c-GFD7KE3U.js', 'dist/c-2S2IEA5A.js', 'dist/c-36CPQ6KG.js', 'dist/c-MTRWT65L.js', 'dist/c-E7TH5XG5.js', 'dist/c-MFMTGAOF.js', 'dist/c-FPLQF4JO.js', 'dist/c-S42FA4MO.js', 'dist/c-DKXBXDVU.js', 'dist/c-CMTXLMH5.js', 'dist/c-YNONTVHR.js', 'dist/c-SVNANYAL.js', 'dist/c-DFARYZGP.js', 'dist/c-3YPAX6NM.js', 'dist/c-PIFOP2AC.js', 'dist/c-H3ROBBRN.js', 'dist/c-KM7TTO64.js', 'dist/c-FZZPUNNQ.js', 'dist/c-OA5NFY2D.js', 'dist/c-QJVRQX3H.js', 'dist/c-QI5XCOPG.js', 'dist/c-QIFHSUQ5.js', 'dist/c-257455ZZ.js', 'dist/c-UTJCUDU5.js', 'dist/c-CD4VYHOJ.js', 'dist/c-7TYIZN6O.js', 'dist/c-NLQIZNYY.js', 'dist/c-M6MAKP7D.js', 'dist/c-2CY4JXRK.js', 'dist/c-WLXPREMA.js', 'dist/c-3T6363P2.js', 'dist/c-WZS7AOFG.js', 'dist/c-GAHXUVEX.js', 'dist/c-UJEVF3RD.js', 'dist/c-5LADDKJS.js', 'dist/c-MT7TDUJK.js', 'dist/c-GD7QAT5G.js', 'dist/c-EMZ5BHJI.js', 'dist/c-BZAAYZ7A.js', 'dist/c-I5STPXSF.js', 'dist/c-B6DVCY6D.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
  // cartaz de filme (TMDB / Ingresso.com): guardado no celular na primeira vez e servido daqui para sempre,
  // com ou sem internet (a capa do ingresso não some mais). Resposta opaca serve para <img>.
  if (e.request.method === 'GET' && /^(image\.tmdb\.org|ingresso-a\.akamaihd\.net)$/.test(url.hostname)) {
    e.respondWith(caches.open(MEDIA).then((c) => c.match(e.request.url).then((memo) => memo || fetch(e.request.url, { mode: 'no-cors' }).then((res) => { if (res.type === 'opaque' || res.ok) c.put(e.request.url, res.clone()); return res; }).catch(() => Response.error()))));
    return;
  }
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
