/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-p2xljszp'/*CACHE*/;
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
  /*FILES*/ 'dist/c-252XHIHL.js', 'dist/c-FMA6YYIK.js', 'dist/c-Y5DXC5X6.js', 'dist/c-OTILGLA7.js', 'dist/c-GDHAVMK7.js', 'dist/c-4Q2MRUPH.js', 'dist/c-U36QKVDK.js', 'dist/c-LBV6P3WE.js', 'dist/c-M25KRWKL.js', 'dist/c-6OGU5DOY.js', 'dist/c-I73OZAXZ.js', 'dist/c-MYJEA3GP.js', 'dist/c-3B3YE2L6.js', 'dist/c-FYJB3AEG.js', 'dist/c-XIZMEL4T.js', 'dist/c-4LZEHPPO.js', 'dist/c-YDFTZRXU.js', 'dist/c-RLWOZYE4.js', 'dist/c-AACZCV6R.js', 'dist/c-W2KKGM27.js', 'dist/c-LK2RICVX.js', 'dist/c-OSRQWSIG.js', 'dist/c-6HLUVOKC.js', 'dist/c-7WQ3Z45W.js', 'dist/c-XPXKSMZD.js', 'dist/c-WLWOYAT4.js', 'dist/c-WLYAEM57.js', 'dist/c-T6WI4MZK.js', 'dist/c-HZ57MRDT.js', 'dist/c-A36A4JTO.js', 'dist/c-MGBWMXXE.js', 'dist/c-4TNFWJCP.js', 'dist/c-2QHQZMAN.js', 'dist/c-RW7V5GPP.js', 'dist/c-SF4EA54N.js', 'dist/c-P3LBTELL.js', 'dist/c-UDRH4KK3.js', 'dist/c-DJOK4NJK.js', 'dist/c-VKTYXX76.js', 'dist/c-ZXHJALAD.js', 'dist/c-VKME4FJL.js', 'dist/c-WA3I2J2Q.js', 'dist/c-NO3TSQUH.js', 'dist/c-DU6A46GX.js', 'dist/c-V4WSRIFH.js', 'dist/c-VUAY7KBP.js', 'dist/c-MKLKBY2V.js', 'dist/c-KNXZPVVN.js', 'dist/c-46HRT2PQ.js', 'dist/c-3QG2WWXO.js', 'dist/c-L2R3VBLF.js', 'dist/c-GQZXY3M3.js', 'dist/c-TX3ND7ZY.js', 'dist/c-D2Q5ZFJJ.js', 'dist/c-J7QY4PVM.js', 'dist/c-IQSYYCY3.js', 'dist/c-KIDVKZKT.js', 'dist/c-5AEKUG5E.js', 'dist/c-2CII6T2S.js', 'dist/c-FTXCUGN2.js', 'dist/c-Q2DSBEW3.js', 'dist/c-Q2IYVJXA.js', 'dist/c-NOUZRO23.js', 'dist/c-3DNN7XET.js', 'dist/c-6VVMHYG7.js', 'dist/c-FL6V7TAT.js', 'dist/c-GLST4O7U.js', 'dist/c-W7QIQVP4.js', 'dist/c-ALUKHRC4.js', 'dist/c-N4EZ7L75.js', 'dist/c-SVF6HWRW.js', 'dist/c-YTMSOZJ2.js', 'dist/c-TNJBIJCF.js', 'dist/c-QGZWQUYD.js', 'dist/c-ILEEDYN2.js', 'dist/c-UFGOZI7E.js', 'dist/c-YUUF53IK.js', 'dist/c-OHUGTYVA.js', 'dist/c-BCCY5AGM.js', 'dist/c-OQXXFNRD.js', 'dist/c-NIBIRLJQ.js', 'dist/c-3FJFNMHL.js', 'dist/c-67K4XNDN.js', 'dist/c-3WSVZXSR.js', 'dist/c-LWIVQMXD.js', 'dist/c-T6GNEWKR.js', 'dist/c-JDOOBOJU.js', 'dist/c-6B4THJR5.js', 'dist/c-V5IPXFOE.js', 'dist/c-HF2YVAK7.js', 'dist/c-M3EOUJ2B.js', 'dist/c-WEIOWRDV.js', 'dist/c-ZO3OKGH6.js', 'dist/c-IHDC5AKM.js', 'dist/c-5NLSGDC5.js', 'dist/c-XWTRMLQT.js', 'dist/c-TM2Q3DYQ.js', 'dist/c-CQEYGKOC.js', 'dist/c-PR6IX6C4.js', 'dist/c-EFYUXOTT.js', 'dist/c-RXACOL5E.js', 'dist/c-SHQ2H3IW.js', 'dist/c-HJYSTUNE.js', 'dist/c-X6ZJ3C2I.js', 'dist/c-RRKDNNZP.js', 'dist/c-NOMV62YZ.js', 'dist/c-RWRI36BB.js', 'dist/c-K7A7EU6S.js', 'dist/c-CC32EZJG.js', 'dist/c-7RULOQVP.js', 'dist/c-GCG6VTL6.js', 'dist/c-KQN4ZALQ.js', 'dist/c-IBDA7ANX.js', 'dist/c-VYWTXCVZ.js', 'dist/c-MRKEZM7R.js', 'dist/c-35HUC5CO.js', 'dist/c-YKYRMPDG.js', 'dist/c-IBDH7IS3.js', 'dist/c-6X6LPE2W.js', 'dist/c-PEE5OYNG.js', 'dist/c-U3CA3TLS.js', 'dist/c-R3FH4RWC.js', 'dist/c-EPNW3GTI.js', 'dist/c-DFCPFTYQ.js', 'dist/c-6CD2DQVR.js', 'dist/c-YHEWJK7W.js', 'dist/c-XWF7IK5A.js', 'dist/c-ECDK7TM5.js', 'dist/c-TGZFDFPY.js', 'dist/c-XC5WDVMJ.js', 'dist/c-ZO2RXJJR.js', 'dist/c-UJXTGBBP.js', 'dist/c-REP6VILK.js', 'dist/c-TCDOKOR5.js', 'dist/c-XMLR72TK.js', 'dist/c-YMHRYCP5.js', 'dist/c-YOLTNHKM.js', 'dist/c-4UACNDQK.js', 'dist/c-OS5NMAG5.js', 'dist/c-WSKQBEHT.js', 'dist/c-CZ44Q3BO.js', 'dist/c-UMKVMTIY.js', 'dist/c-XKOEOOA6.js', 'dist/c-THCJV5DF.js', 'dist/c-S37Q6QAV.js', 'dist/c-O2WNWNZ5.js', 'dist/c-P42IZG6K.js', 'dist/c-CD2IDV2D.js', 'dist/c-ZHQCKHL5.js', 'dist/c-SOMIQIEU.js', 'dist/c-FCUBBTBR.js', 'dist/c-3VHMXKAU.js', 'dist/c-Z3TC3VK3.js', 'dist/c-UMWYAHGL.js', 'dist/c-RZUTHGGE.js', 'dist/c-Z6JVV7JP.js', 'dist/c-MHFVRFKA.js', 'dist/c-6CXBEGTT.js', 'dist/c-SOKDXKUB.js', 'dist/c-AVMX55W7.js', 'dist/a-P2XLJSZP.js', 'dist/c-DHY7GRUV.js', 'dist/c-QX75P2CC.js', 'dist/c-HH3T43KS.js', 'dist/c-ZPGJAX42.js', 'dist/c-MJGXPALX.js', 'dist/c-DWFBASF5.js', 'dist/c-325GCWJI.js', 'dist/c-UDL5QB6X.js', 'dist/c-DC5DTIMV.js', 'dist/c-IM4HX7SF.js', 'dist/c-VWCS24D5.js', 'dist/c-HNOGOJ6Y.js', 'dist/c-Y23YEYFB.js', 'dist/c-AU5ISYG6.js', 'dist/c-UB6QNQKI.js', 'dist/c-2AVW2CV2.js', 'dist/c-UMSJPFC2.js', 'dist/c-DPOI5JYC.js', 'dist/c-JWG2RRAO.js', 'dist/c-5WL6HYLD.js', 'dist/c-F4SLL2XW.js', 'dist/c-FUNHMMWB.js', 'dist/c-BGJIBVGM.js', 'dist/c-33FBQKBZ.js', 'dist/c-LYN5WBOE.js', 'dist/c-5SOVQNFK.js', 'dist/c-WJXXKOIX.js', 'dist/c-LT6CYEOX.js', 'dist/c-BB2G7HLK.js', 'dist/c-TFSPI4PS.js', 'dist/c-HHQ2JDAR.js', 'dist/c-7QM74AUV.js', 'dist/c-PMYUJUPS.js', 'dist/c-R46TYMC2.js', 'dist/c-AGG5GOZ7.js', 'dist/c-GOHHQTNZ.js', 'dist/c-URG74BWQ.js', 'dist/c-SZUFEBMT.js', 'dist/c-LLMFL3DG.js', 'dist/c-74PPYZVM.js', 'dist/c-BF6ZVMKQ.js', 'dist/c-PDE7BZFZ.js', 'dist/c-KJ2Y4OAK.js', 'dist/c-IKUGCOLW.js', 'dist/c-UI7W64LF.js', 'dist/c-4XBDRCT2.js', 'dist/c-7ZMYM7YE.js', 'dist/c-LSUR2RSY.js', 'dist/c-OFEJUSJJ.js', 'dist/c-HX2I2YNI.js', 'dist/c-UEQQEI6J.js', 'dist/c-E3OMG5EO.js', 'dist/c-7BZ554MT.js', 'dist/c-3OUWK6FI.js', 'dist/c-ZDKHRPMR.js', 'dist/c-HL4MJTEG.js', 'dist/c-BSOCECMT.js', 'dist/c-MDM4UOYB.js', 'dist/c-VAQ3U7K3.js', 'dist/c-6IE3SABS.js', 'dist/c-GDYGZZ5V.js', 'dist/c-LJAAIZKL.js', 'dist/c-LRA63OYU.js', 'dist/c-S3T2VTLN.js', 'dist/c-VDDYRDTM.js', 'dist/c-LSAHDJZ2.js', 'dist/c-X6XMMIBJ.js', 'dist/c-NCKSYDJK.js', 'dist/c-CDIQDR63.js', 'dist/c-O5RTTEAA.js', 'dist/c-NJQY6IJX.js', 'dist/c-PVA2SKJA.js', 'dist/c-HPJLY4SA.js', 'dist/c-BXA4KTZJ.js', 'dist/c-GIJ77F3A.js', 'dist/c-J4L7THCP.js', 'dist/c-FXWMMLLT.js', 'dist/c-HSOGTIWH.js', 'dist/c-UPT3F3VL.js', 'dist/c-VBCGGXB7.js', 'dist/c-663DM2YK.js', 'dist/c-2EJMJBKB.js', 'dist/c-DITZFNZZ.js', 'dist/c-ASAIGFO2.js', 'dist/c-XD6P2B4Y.js', 'dist/c-OUMNMUV6.js', 'dist/c-EMHOR2K4.js', 'dist/c-SWQ5FPI5.js', 'dist/c-WKLNN6VO.js', 'dist/c-DQYMH7FQ.js', 'dist/c-IUWDSVV7.js', 'dist/c-TVCMFL6S.js', 'dist/c-6AJLOWSP.js', 'dist/c-OE46GCSL.js', 'dist/c-T6P7WN5E.js', 'dist/c-HUUTK4JC.js', 'dist/c-7DMOXCGB.js', 'dist/c-L2A6BM4W.js', 'dist/c-E2LAHBLJ.js', 'dist/c-X4JEPOGI.js', 'dist/c-CJQVI63K.js', 'dist/c-ZLYZ7DTK.js', 'dist/c-AICMJ6GC.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
