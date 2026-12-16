/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-eaiwonnn'/*CACHE*/;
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
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-VTIGU6A2.js', 'dist/c-SZGHURX4.js', 'dist/c-3OVOI7G7.js', 'dist/c-L5M5DU7R.js', 'dist/c-UWIWOPGE.js', 'dist/c-G6DEAGH5.js', 'dist/c-5WFB3VY7.js', 'dist/c-M4MWG56S.js', 'dist/c-TJSEIUSK.js', 'dist/c-ZD4AHPUP.js', 'dist/c-SAEERFQK.js', 'dist/c-V7BYVIIQ.js', 'dist/c-W2WZTHE2.js', 'dist/c-VYLVBCMQ.js', 'dist/c-DNSVY5HG.js', 'dist/c-JMDG4ZEJ.js', 'dist/c-TENVGXQ4.js', 'dist/c-VBJDOQ3B.js', 'dist/c-ES4LG4XX.js', 'dist/c-WU43V7JV.js', 'dist/c-3WTNMIYS.js', 'dist/c-HHD33D6S.js', 'dist/c-43JJLX57.js', 'dist/c-VW7RF7OO.js', 'dist/c-PU4NEEAU.js', 'dist/c-KUALAN3E.js', 'dist/c-C2ZNNQME.js', 'dist/c-Y6OTC2MW.js', 'dist/c-ZY3XZFQP.js', 'dist/c-2SJUOYCO.js', 'dist/c-BZ32GKU6.js', 'dist/c-RBQM4UC4.js', 'dist/c-KLDGXK5B.js', 'dist/c-7QU4K4SC.js', 'dist/c-GL6AKVB4.js', 'dist/c-HNGAHUHQ.js', 'dist/c-RHFP4EM6.js', 'dist/c-T5ZNLVPE.js', 'dist/c-I3UPAZAQ.js', 'dist/c-HPGYFHZG.js', 'dist/c-ZIM5DBIK.js', 'dist/c-ANZXWWP2.js', 'dist/c-MQOWC2KZ.js', 'dist/c-UZF7OXPY.js', 'dist/c-ZIH2BECU.js', 'dist/c-WPKEKG4J.js', 'dist/c-LSRQHOU4.js', 'dist/c-W3OMJQW3.js', 'dist/c-XDCZZYBG.js', 'dist/c-TQAYJNZ2.js', 'dist/c-XP6KHFM7.js', 'dist/c-N7UOBZGL.js', 'dist/c-OEDXDKIC.js', 'dist/c-NUN5KWWE.js', 'dist/c-GHHCOIPI.js', 'dist/c-R5ML6EZ6.js', 'dist/c-H543FR6K.js', 'dist/c-NSY653L5.js', 'dist/c-TA4ZODCI.js', 'dist/c-7KDZEYDI.js', 'dist/c-B36VD5PL.js', 'dist/c-T6JXP2S5.js', 'dist/c-SX57XT7A.js', 'dist/c-ZLUBQMCT.js', 'dist/c-QW5W7XK2.js', 'dist/c-KMEIHKGW.js', 'dist/c-KL7VNZXU.js', 'dist/c-E6ZQ57RF.js', 'dist/c-VCCPSS5T.js', 'dist/c-PSBAYAEY.js', 'dist/c-AVPAS2KQ.js', 'dist/c-67HH4RPH.js', 'dist/c-6K57ZIEZ.js', 'dist/c-E7FM34IE.js', 'dist/c-UTN5OAFB.js', 'dist/c-DLQLXDX2.js', 'dist/c-RHRQTQNG.js', 'dist/c-DNUDS3GJ.js', 'dist/c-KAMH6QNS.js', 'dist/c-4QGQSONG.js', 'dist/c-5ETSKADW.js', 'dist/c-DSDRNVNU.js', 'dist/c-HZVZUY3F.js', 'dist/c-6NBQDCDT.js', 'dist/c-S5CX4PZR.js', 'dist/c-KUWRK3OT.js', 'dist/c-J7REJOB5.js', 'dist/c-5CC3NTZE.js', 'dist/c-BBBH773S.js', 'dist/c-DXA52KJW.js', 'dist/c-DF6BB5FI.js', 'dist/c-34RMFQQT.js', 'dist/c-WEZLXCJG.js', 'dist/c-3JDVKO6R.js', 'dist/c-RIA2M25G.js', 'dist/c-4DQHUKW3.js', 'dist/c-4H7XCFEA.js', 'dist/c-7ATMZRRY.js', 'dist/c-AAPHPPED.js', 'dist/c-T2IDXC3I.js', 'dist/c-ZSLA7NCM.js', 'dist/c-UVYVMAHQ.js', 'dist/c-MN5UVKGK.js', 'dist/c-WDNAOXBJ.js', 'dist/c-PX4DACMF.js', 'dist/c-N3JC7PNO.js', 'dist/c-JOBBCJ2A.js', 'dist/c-ZPKEAIAH.js', 'dist/c-NLLD6V73.js', 'dist/c-SDJWWUVJ.js', 'dist/c-6EIBV7MU.js', 'dist/c-2UER5WQ2.js', 'dist/c-GQ6S475E.js', 'dist/c-EBJP4QXF.js', 'dist/c-NKSX3EO2.js', 'dist/c-U2MTMWLD.js', 'dist/c-ADLTQVAU.js', 'dist/c-JMPTZC3M.js', 'dist/c-HX44E6CG.js', 'dist/c-NP7RYJJH.js', 'dist/c-AHQBAIJK.js', 'dist/c-PODH5ZRA.js', 'dist/c-J4P6W3NG.js', 'dist/c-LJGZW2D5.js', 'dist/c-4HUXU2IN.js', 'dist/c-PGCFRJK6.js', 'dist/c-ZVKOGHVL.js', 'dist/c-OYWJI74L.js', 'dist/c-CNBAMJG3.js', 'dist/c-HUUUXQDA.js', 'dist/c-PQF6ZJJR.js', 'dist/c-4JW3AIO7.js', 'dist/c-6JAZTPTF.js', 'dist/c-66U2YY3H.js', 'dist/c-XO27JEDW.js', 'dist/c-UJ52EZOV.js', 'dist/c-MXANWMSG.js', 'dist/c-J2TIV6MG.js', 'dist/c-AVGNUYW2.js', 'dist/c-KYKSUTYT.js', 'dist/c-QJSVC6D5.js', 'dist/c-O2X6SG5Q.js', 'dist/c-53JMTUZ5.js', 'dist/c-FSCFIXEN.js', 'dist/c-4HN366FF.js', 'dist/c-ZQTSJ4NN.js', 'dist/c-PUHOR5P6.js', 'dist/c-UZFR6PLE.js', 'dist/c-RCTU7IYW.js', 'dist/c-7NXQB5D5.js', 'dist/c-AH2UC55F.js', 'dist/c-BUTYNUDN.js', 'dist/c-QORUHV6B.js', 'dist/c-SYYCIUWW.js', 'dist/c-BEZKWCN5.js', 'dist/c-PRPACJHA.js', 'dist/c-KTAHVF2I.js', 'dist/c-72TODDV2.js', 'dist/c-I3XLL74R.js', 'dist/c-ML3RMD43.js', 'dist/c-TEP6AN2A.js', 'dist/c-WMRL55CS.js', 'dist/a-EAIWONNN.js', 'dist/c-IB24RQLX.js', 'dist/c-EZ6K3OAI.js', 'dist/c-CHPDGJFA.js', 'dist/c-TM4A4V4P.js', 'dist/c-H2YL5J3J.js', 'dist/c-GWQVFPFG.js', 'dist/c-5JETN57V.js', 'dist/c-VRGPB3EQ.js', 'dist/c-VYLLF7E6.js', 'dist/c-HV4V3HNV.js', 'dist/c-56NP6IR6.js', 'dist/c-F7F2IWNP.js', 'dist/c-R2N7ASQG.js', 'dist/c-4TWY3YAP.js', 'dist/c-4X3WK4QH.js', 'dist/c-44HSRHKG.js', 'dist/c-LVDZCN3R.js', 'dist/c-VCOIRF5X.js', 'dist/c-PLRNZYOB.js', 'dist/c-TO54BQED.js', 'dist/c-24ITUCBS.js', 'dist/c-J6VA4VC3.js', 'dist/c-4NVYRTTN.js', 'dist/c-PQWX35FF.js', 'dist/c-TH3Q5NIU.js', 'dist/c-INL6PDYU.js', 'dist/c-QXBP76UX.js', 'dist/c-O4VXUWCX.js', 'dist/c-G666YBJ6.js', 'dist/c-ZHMZQFXO.js', 'dist/c-HPRMNKYW.js', 'dist/c-43PHRP3D.js', 'dist/c-RMPAGIYD.js', 'dist/c-XNL6BWWK.js', 'dist/c-7L6H2337.js', 'dist/c-4AWNURIE.js', 'dist/c-DM6MV46J.js', 'dist/c-JNH22NRQ.js', 'dist/c-WT4J6FFA.js', 'dist/c-3GIH5JBC.js', 'dist/c-JGDKL2DF.js', 'dist/c-J46Q7BJ3.js', 'dist/c-EOYVJV6J.js', 'dist/c-GFWM3M6R.js', 'dist/c-IC4LI5GP.js', 'dist/c-YYOEJI4B.js', 'dist/c-ISZKZZBX.js', 'dist/c-PIVFW3JR.js', 'dist/c-4DIWF6BF.js', 'dist/c-RNZMNUSN.js', 'dist/c-CV6QBKZ6.js', 'dist/c-F2LRDXHZ.js', 'dist/c-X6OAA2HN.js', 'dist/c-ZU4IA2S7.js', 'dist/c-WIHL24CZ.js', 'dist/c-RAKEVOZX.js', 'dist/c-EIQRV6X2.js', 'dist/c-O66RKO2S.js', 'dist/c-PF76JLEW.js', 'dist/c-RMKKHDLA.js', 'dist/c-CE3XMFL6.js', 'dist/c-LAXISGVQ.js', 'dist/c-OIT2ZPIZ.js', 'dist/c-KO7RAZYE.js', 'dist/c-X25HTHQY.js', 'dist/c-DLQWTXFW.js', 'dist/c-4GBQC5SH.js', 'dist/c-5IONGMQI.js', 'dist/c-RO36A466.js', 'dist/c-CB24CLJA.js', 'dist/c-6J3YNA3O.js', 'dist/c-Q4U5324V.js', 'dist/c-GIN7MO3I.js', 'dist/c-PDTCTFWL.js', 'dist/c-FDRIHPRB.js', 'dist/c-6JSE4HKP.js', 'dist/c-V7PJNMIF.js', 'dist/c-SEZGMC2X.js', 'dist/c-Q7DIJL7P.js', 'dist/c-FJTRMH4P.js', 'dist/c-VSLJYHZK.js', 'dist/c-7EK7LLZN.js', 'dist/c-AL4AKQST.js', 'dist/c-QDOBWERA.js', 'dist/c-UFTHAIXR.js', 'dist/c-5DIPX6OT.js', 'dist/c-RDYQ34CG.js', 'dist/c-GQAQQQGP.js', 'dist/c-U6N2YBGJ.js', 'dist/c-HETHYDBN.js', 'dist/c-5GPM2WXU.js', 'dist/c-3SJD5ZWT.js', 'dist/c-CHP76I66.js', 'dist/c-OGN7MNE2.js', 'dist/c-ECDG4LVV.js', 'dist/c-W2O5T62Y.js', 'dist/c-IGI6X255.js', 'dist/c-OFZ42VXP.js', 'dist/c-HKSN3PNN.js', 'dist/c-HS2QEECB.js', 'dist/c-TD6A2ZNB.js', 'dist/c-OPKMRMWS.js', 'dist/c-56OSFGTP.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
