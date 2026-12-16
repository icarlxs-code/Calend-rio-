/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-a2k4qv4k'/*CACHE*/;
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
  /*FILES*/ 'dist/c-XDLUK2QW.js', 'dist/c-IY7775LU.js', 'dist/c-NMQNU4TX.js', 'dist/c-4U557ZY3.js', 'dist/c-DCITMUCC.js', 'dist/c-IJO3UPGD.js', 'dist/c-AO5CGX6Z.js', 'dist/c-TXUZSVZ6.js', 'dist/c-WLHQQHMR.js', 'dist/c-A3JGVMPL.js', 'dist/c-6TXKNP64.js', 'dist/c-CCBT3K7G.js', 'dist/c-RJGEVT7B.js', 'dist/c-BIKE3EGD.js', 'dist/c-WNEKYYS2.js', 'dist/c-7D3NBTSW.js', 'dist/c-2PZMTHG4.js', 'dist/c-RHRTFM4L.js', 'dist/c-BBRCCXTE.js', 'dist/c-6QI2KGS7.js', 'dist/c-ZCA7ZRIB.js', 'dist/c-ANB2F2WT.js', 'dist/c-I2G7VHCV.js', 'dist/c-Z7NXOBJE.js', 'dist/c-YWY6VVLZ.js', 'dist/c-2IX35VFL.js', 'dist/c-GLV6ZY53.js', 'dist/c-JNZC2Y2D.js', 'dist/c-QR4O6THR.js', 'dist/c-IZLK4QMZ.js', 'dist/c-MQF4W4DX.js', 'dist/c-S7TSN3VR.js', 'dist/c-NTXJK2VM.js', 'dist/c-ZMPJCJSE.js', 'dist/c-5WCAWLCO.js', 'dist/c-6NRXBOQT.js', 'dist/c-FU6LOJ56.js', 'dist/c-JDPDOOLZ.js', 'dist/c-UNB7S33J.js', 'dist/c-W6ONO5EM.js', 'dist/c-KFJWJG46.js', 'dist/c-SEHXYW2T.js', 'dist/c-3GCMNGIS.js', 'dist/c-MFE6DHK2.js', 'dist/c-PNKOLRGN.js', 'dist/c-HDEY2TDE.js', 'dist/c-OMALFJ4U.js', 'dist/c-CDEIGNGD.js', 'dist/c-JKS2IPY4.js', 'dist/c-SYEXJ7PV.js', 'dist/c-SVWVTCUB.js', 'dist/c-OYXYTZYQ.js', 'dist/c-7OALFUSV.js', 'dist/c-LDQPUUJI.js', 'dist/c-MDQBZOQO.js', 'dist/c-C772GAPS.js', 'dist/c-G4T2GCOG.js', 'dist/c-3MI6OHKK.js', 'dist/c-KLGM3ETY.js', 'dist/c-AAVAYPJO.js', 'dist/c-UDJD3J4M.js', 'dist/c-TY7F62DT.js', 'dist/c-BNYCUUKV.js', 'dist/c-UPPUIXEJ.js', 'dist/c-DU5QTLHB.js', 'dist/c-2Q5QZZNP.js', 'dist/c-BN7FCEKH.js', 'dist/c-4Y3ZJGSC.js', 'dist/c-6WR3TPGJ.js', 'dist/c-RB4LO7A7.js', 'dist/c-OSHENLBM.js', 'dist/c-FBNE2OXT.js', 'dist/c-NUIR2QPM.js', 'dist/c-F365B6UR.js', 'dist/c-QDA6PIEW.js', 'dist/c-QR3GG7C6.js', 'dist/c-HXRCJKU7.js', 'dist/c-BWAEZQH7.js', 'dist/c-5WDPKCGX.js', 'dist/c-VY7SFH3K.js', 'dist/c-ENNKQYFE.js', 'dist/c-5PFFEKGC.js', 'dist/c-MJPZUIBD.js', 'dist/c-TSU7ZIIT.js', 'dist/c-B3ET7QEY.js', 'dist/c-YJTOCYB5.js', 'dist/c-FRHZVBZC.js', 'dist/c-ZJ6QO3YR.js', 'dist/c-QM7ZXM4F.js', 'dist/c-2Z3PDHRP.js', 'dist/c-I5LEH55H.js', 'dist/c-ZB2OHIKE.js', 'dist/c-PJIJQW7E.js', 'dist/c-2RYDE5VG.js', 'dist/c-IISU5HWJ.js', 'dist/c-ZRB54GIN.js', 'dist/c-QHUS6C4W.js', 'dist/c-RNTGPZRJ.js', 'dist/c-VPPPHDSU.js', 'dist/c-EEERY7WK.js', 'dist/c-UCBGNPLV.js', 'dist/c-VIFMHFKH.js', 'dist/c-BZ4ZROYS.js', 'dist/c-JLXINY65.js', 'dist/c-CETQOOBL.js', 'dist/c-CW4CHDJC.js', 'dist/c-K55DVRJN.js', 'dist/c-YRWWJSJS.js', 'dist/c-FSF7JEOU.js', 'dist/c-L7C52AKX.js', 'dist/c-33JUL3KX.js', 'dist/c-DISJAXAO.js', 'dist/c-PR2YEW5Y.js', 'dist/c-KOFF42CS.js', 'dist/c-NSPHB7KO.js', 'dist/c-XLZF6RBH.js', 'dist/c-SGLGH2WK.js', 'dist/c-XR6TAIKT.js', 'dist/c-WS6FI7KL.js', 'dist/c-T6W3HFPS.js', 'dist/c-NDY2IMXT.js', 'dist/c-B5LRSQS5.js', 'dist/c-XBZSHB2Q.js', 'dist/c-JJ7UQXVC.js', 'dist/c-BTSA5VWL.js', 'dist/c-6WXH3JPV.js', 'dist/c-J2UGR55Z.js', 'dist/c-7MTPWWPW.js', 'dist/c-B7G2FOID.js', 'dist/c-NRSYVEXB.js', 'dist/c-2IP7AB3X.js', 'dist/c-LNDRRH7B.js', 'dist/c-LPSZLYAG.js', 'dist/c-LOGG3DSX.js', 'dist/c-VWJZPSMS.js', 'dist/c-JNG4EXTV.js', 'dist/c-3PITHBOQ.js', 'dist/c-2AUZIBCB.js', 'dist/c-356VVSYA.js', 'dist/c-I6LSA2TM.js', 'dist/c-DTSKFQJC.js', 'dist/c-2HLCLDHQ.js', 'dist/c-4JFIMU55.js', 'dist/c-RFTLBIMH.js', 'dist/c-BTJDRE6L.js', 'dist/c-VEM2AJ7X.js', 'dist/c-Q4QWRPDK.js', 'dist/c-KJYB2NMV.js', 'dist/c-7L63A4DF.js', 'dist/c-JXNIUW2C.js', 'dist/c-43DVJYSC.js', 'dist/c-CUQX2DPF.js', 'dist/c-LZG6OL6C.js', 'dist/c-YMT6MRFV.js', 'dist/c-HFEC4MPY.js', 'dist/c-DKUWER3W.js', 'dist/c-RO3J6WXQ.js', 'dist/c-F24MDJBH.js', 'dist/c-G76EEFFT.js', 'dist/c-ID2LUQAJ.js', 'dist/c-KXVDURDP.js', 'dist/a-A2K4QV4K.js', 'dist/c-BB4RLCPY.js', 'dist/c-B3VTSZLP.js', 'dist/c-SGKL6I6R.js', 'dist/c-AMMSARNA.js', 'dist/c-4RLURQSL.js', 'dist/c-6HPB3VBH.js', 'dist/c-5O6AMYWW.js', 'dist/c-U5FRJDCE.js', 'dist/c-5CROPEDB.js', 'dist/c-VFH5T75J.js', 'dist/c-II5RY3JI.js', 'dist/c-I5WIC76H.js', 'dist/c-QAAXRD7Y.js', 'dist/c-WQ4HCWYY.js', 'dist/c-YAXER6NZ.js', 'dist/c-CEJPHDYQ.js', 'dist/c-ZH73HDXY.js', 'dist/c-YICJNB6R.js', 'dist/c-IDM2MLBK.js', 'dist/c-IEB5ILRL.js', 'dist/c-2K65CLK5.js', 'dist/c-QXSHCRZ6.js', 'dist/c-OJ7YATFG.js', 'dist/c-53WWOTRF.js', 'dist/c-32UNJN7V.js', 'dist/c-X7V6SWRZ.js', 'dist/c-44GJSXNE.js', 'dist/c-PAHZQLUJ.js', 'dist/c-GHTTL3US.js', 'dist/c-4H6HSU3N.js', 'dist/c-R4RE3MRY.js', 'dist/c-IJTS7GWD.js', 'dist/c-ABPFFREI.js', 'dist/c-HMQUKNDB.js', 'dist/c-S5INEZC3.js', 'dist/c-HBGH5CSO.js', 'dist/c-OE6CJ2ZN.js', 'dist/c-NLUZXXEI.js', 'dist/c-YJ5Q2XA5.js', 'dist/c-QCCCM4JT.js', 'dist/c-QF534KLX.js', 'dist/c-E6ENPFG2.js', 'dist/c-FIOUKY6E.js', 'dist/c-P4KPAT6D.js', 'dist/c-KMJ63IZ2.js', 'dist/c-64W2SRBS.js', 'dist/c-CV23DK5V.js', 'dist/c-3V7YGM3Z.js', 'dist/c-JCNXKJPJ.js', 'dist/c-VT66AQIW.js', 'dist/c-G2Y47NI7.js', 'dist/c-D2YUVLEI.js', 'dist/c-JHSB3SKJ.js', 'dist/c-HECUHRBF.js', 'dist/c-7E5LZCHJ.js', 'dist/c-WWFHVJ74.js', 'dist/c-N56NVUT3.js', 'dist/c-JKB2UQKP.js', 'dist/c-TKKWDR5O.js', 'dist/c-GZ64JMZS.js', 'dist/c-K76JDRJ2.js', 'dist/c-GHVQ6NG6.js', 'dist/c-OAYVVEVG.js', 'dist/c-2JYUSE72.js', 'dist/c-WCT367VN.js', 'dist/c-4ITC6DRO.js', 'dist/c-H6B5BPAC.js', 'dist/c-ZXGOTD4K.js', 'dist/c-R2BMADM2.js', 'dist/c-2OUVGPXW.js', 'dist/c-O3CR26PK.js', 'dist/c-6VKAHIEW.js', 'dist/c-ILHY55ZN.js', 'dist/c-3MIOQFLO.js', 'dist/c-JMTC3BWZ.js', 'dist/c-PG2RDAEN.js', 'dist/c-NSFTDLAD.js', 'dist/c-YEFI4CJL.js', 'dist/c-GVZBAEBH.js', 'dist/c-LDOFWSLZ.js', 'dist/c-XVSAARE7.js', 'dist/c-ING7KOIS.js', 'dist/c-RNXL5SMG.js', 'dist/c-ROMEWDTY.js', 'dist/c-YV44BDBD.js', 'dist/c-E352I2DN.js', 'dist/c-HXCU2L5Z.js', 'dist/c-SUFGI64F.js', 'dist/c-HZPWZEEX.js', 'dist/c-GIO32OKW.js', 'dist/c-INBCTB5F.js', 'dist/c-DYDDUVNO.js', 'dist/c-367YLPKT.js', 'dist/c-YVQTSEJP.js', 'dist/c-B7EOHZL4.js', 'dist/c-GV6EM3K4.js', 'dist/c-NX35ZBVA.js', 'dist/c-WRAPXTGU.js', 'dist/c-6XCDUM3R.js', 'dist/c-MQ7DTUNZ.js', 'dist/c-QDTBTXWD.js', 'dist/c-P5ZSL2U4.js', 'dist/c-P22YRELB.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
