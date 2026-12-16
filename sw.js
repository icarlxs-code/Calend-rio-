/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-g5m6q7nq'/*CACHE*/;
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
  /*FILES*/ 'dist/c-E5TK5T2U.js', 'dist/c-NBXMTCRY.js', 'dist/c-6WNZ6TA2.js', 'dist/c-VSQKIK5D.js', 'dist/c-NG2WZETQ.js', 'dist/c-URIG232P.js', 'dist/c-ES4MACEA.js', 'dist/c-3QKIGS4T.js', 'dist/c-K7UYCNGW.js', 'dist/c-6Z5SEMDW.js', 'dist/c-EEZGTHK3.js', 'dist/c-JUVKCHSD.js', 'dist/c-KY4QTT6P.js', 'dist/c-57UOFGBG.js', 'dist/c-NI2JV6JO.js', 'dist/c-IFQ33AY2.js', 'dist/c-34ZJDX4W.js', 'dist/c-D37YQLCP.js', 'dist/c-JYHEYWUB.js', 'dist/c-QH3IP3WV.js', 'dist/c-OBVCTB7Z.js', 'dist/c-ZBMM4S6R.js', 'dist/c-BKTX7D3S.js', 'dist/c-RXNTN3UJ.js', 'dist/c-OTZXIKHM.js', 'dist/c-QBLY44M4.js', 'dist/c-FK7OII3Q.js', 'dist/c-3U3BQLE6.js', 'dist/c-S2JLDBZH.js', 'dist/c-O4UOGYL5.js', 'dist/c-BUGUKMLL.js', 'dist/c-GO4OKLNH.js', 'dist/c-TCWYFQ2Y.js', 'dist/c-DNE2IFNH.js', 'dist/c-UFNBBMJR.js', 'dist/c-4HHNZQJG.js', 'dist/c-BWDPX7F4.js', 'dist/c-Y5T62L47.js', 'dist/c-XUPJLA2U.js', 'dist/c-IGQO4XYK.js', 'dist/c-W2VKCIRO.js', 'dist/c-XACV6E7H.js', 'dist/c-TTN6XPCM.js', 'dist/c-PCTUGJI7.js', 'dist/c-T7NSXANY.js', 'dist/c-MEZGO3SS.js', 'dist/c-3AK4XJ55.js', 'dist/c-JWTEFCO3.js', 'dist/c-VUZVORVH.js', 'dist/c-6C4DAG3E.js', 'dist/c-5JHIMZ6B.js', 'dist/c-CXD4FDVK.js', 'dist/c-WI4INYIV.js', 'dist/c-JQSR26VX.js', 'dist/c-YOJ7ZIFN.js', 'dist/c-Y3AF27KP.js', 'dist/c-EOT6CHNC.js', 'dist/c-4FYBNAZU.js', 'dist/c-QYO3RWPS.js', 'dist/c-QX2G6IJ6.js', 'dist/c-35OS4IQ2.js', 'dist/c-OGDM7R5Z.js', 'dist/c-SUDGJY2Z.js', 'dist/c-DSH3ZILE.js', 'dist/c-AZVX3RYQ.js', 'dist/c-KOV5GTMY.js', 'dist/c-4CKCK5RC.js', 'dist/c-4RSMZHKH.js', 'dist/c-T5QIPCOR.js', 'dist/c-FLJLYHKJ.js', 'dist/c-MIIKYB5E.js', 'dist/c-JBBDSTIM.js', 'dist/c-ZDYB5VI2.js', 'dist/c-EV6URW7D.js', 'dist/c-KNNVGUC5.js', 'dist/c-UEM7YQCQ.js', 'dist/c-VM76PDYR.js', 'dist/c-4GAMAICF.js', 'dist/c-H7C5UCEY.js', 'dist/c-JRQHVWYC.js', 'dist/c-OOQBWMTR.js', 'dist/c-VPBIIO3A.js', 'dist/c-N6IMJJYU.js', 'dist/c-AGRSXT6U.js', 'dist/c-3MZVVC5A.js', 'dist/c-VJ7TGSTH.js', 'dist/c-VPHRHNBY.js', 'dist/c-KLAATVRG.js', 'dist/c-PQCOLKEA.js', 'dist/c-GVA5K2WF.js', 'dist/c-ZSDG5KZV.js', 'dist/c-KJVHCZAF.js', 'dist/c-3PBLWH5V.js', 'dist/c-WQ2G7V7U.js', 'dist/c-TZ7QJ6N4.js', 'dist/c-LX3ITVXS.js', 'dist/c-Q7OFOCVC.js', 'dist/c-CMZAZCQG.js', 'dist/c-JG2DKOSO.js', 'dist/c-5NXFWBZQ.js', 'dist/c-AUDRWIY3.js', 'dist/c-3ORU6NML.js', 'dist/c-B6HT6BWY.js', 'dist/c-3YQWEB6O.js', 'dist/c-R7ZWH6LG.js', 'dist/c-GY67HOYT.js', 'dist/c-3UHHUGLJ.js', 'dist/c-W3JLYHUB.js', 'dist/c-BH6NQFG4.js', 'dist/c-N64TFM6I.js', 'dist/c-NDMH66IK.js', 'dist/c-ILWT5CWW.js', 'dist/c-WBXIVU7L.js', 'dist/c-TKL7KWGR.js', 'dist/c-2WFQFLL6.js', 'dist/c-TEUSTUHE.js', 'dist/c-EZNGXOAK.js', 'dist/c-C243YNJR.js', 'dist/c-ZJKVXVWU.js', 'dist/c-AVD5AJSO.js', 'dist/c-LHFDVXVX.js', 'dist/c-CSKT3GNT.js', 'dist/c-KL5J2CQL.js', 'dist/c-QQEIEC2I.js', 'dist/c-EKXDKRDO.js', 'dist/c-YY5STCEN.js', 'dist/c-Z6SW62FH.js', 'dist/c-VRUTBX2E.js', 'dist/c-R6UOJ5GX.js', 'dist/c-X256HC5R.js', 'dist/c-KM4ILMBI.js', 'dist/c-3WFLRNSH.js', 'dist/c-NWPCHLZ7.js', 'dist/c-4I7QYYFF.js', 'dist/c-XIVGK6NO.js', 'dist/c-5D5O6DJV.js', 'dist/c-37JCPGW4.js', 'dist/c-4TNGUCR6.js', 'dist/c-VVK7OJEO.js', 'dist/c-EZ3TYGEF.js', 'dist/c-EZAK6D5R.js', 'dist/c-5CUJG2BM.js', 'dist/c-7SQLNERA.js', 'dist/c-Y7IIYWLV.js', 'dist/c-JLUN33HA.js', 'dist/c-3CQX2LV2.js', 'dist/c-Z3SCT4XE.js', 'dist/c-2ZT4WYAN.js', 'dist/c-KPZMMZKC.js', 'dist/c-FDR3BISL.js', 'dist/c-UKBKVJDV.js', 'dist/c-ROBA3J3D.js', 'dist/c-Q56KCR4U.js', 'dist/c-34PN4YX2.js', 'dist/c-EQMDLZMB.js', 'dist/c-ESCJDBGM.js', 'dist/c-JK7K55AR.js', 'dist/c-YR7DPNQQ.js', 'dist/c-5VHTOWBY.js', 'dist/c-M7LNIGXQ.js', 'dist/c-HKA5UU7F.js', 'dist/c-AMSMVFHW.js', 'dist/c-MYAX4ESG.js', 'dist/c-EXDB3JNB.js', 'dist/c-H73RDCH4.js', 'dist/c-JNAX2A32.js', 'dist/c-VLNEPZTU.js', 'dist/c-WNXQINL6.js', 'dist/c-HNMO4PEM.js', 'dist/a-G5M6Q7NQ.js', 'dist/c-QJSOMBKL.js', 'dist/c-RMVDJORS.js', 'dist/c-UGF7J4G6.js', 'dist/c-RYZPHGCL.js', 'dist/c-XEP3DNVR.js', 'dist/c-YL72UAYA.js', 'dist/c-JVEUKG5K.js', 'dist/c-Y6LTJULO.js', 'dist/c-MKNNJ76K.js', 'dist/c-ZJ7XPOSJ.js', 'dist/c-OOQBSVSA.js', 'dist/c-OQJPAKBS.js', 'dist/c-CGYBDN3Z.js', 'dist/c-RM7FAXVZ.js', 'dist/c-CQZM5ZS4.js', 'dist/c-4PYR4B3R.js', 'dist/c-HWHL3UA4.js', 'dist/c-FL5C6OPA.js', 'dist/c-KNLZZHOW.js', 'dist/c-LAFRZ7C6.js', 'dist/c-6QG72M2I.js', 'dist/c-Y4HWFX5H.js', 'dist/c-LMWSCUMT.js', 'dist/c-ILLMVB5D.js', 'dist/c-SKYRAO5Y.js', 'dist/c-TRSVLYZ3.js', 'dist/c-A46UCNIP.js', 'dist/c-ZAEEI7WU.js', 'dist/c-72AV3TQL.js', 'dist/c-5UWKV33N.js', 'dist/c-Q7LGIQZB.js', 'dist/c-5HSXFJRU.js', 'dist/c-B4UGBRVV.js', 'dist/c-2J4NCMVQ.js', 'dist/c-2T57YI4E.js', 'dist/c-SQVLE4AM.js', 'dist/c-MG6F7O7Q.js', 'dist/c-WB64E6VZ.js', 'dist/c-XAX7P4NI.js', 'dist/c-X7QQULJV.js', 'dist/c-7WIJFLSD.js', 'dist/c-WBCQXH46.js', 'dist/c-QFOUUGDD.js', 'dist/c-QWHVWTL4.js', 'dist/c-6PVH76SV.js', 'dist/c-PAMKPM2N.js', 'dist/c-YVDFPVOT.js', 'dist/c-TBZMKI67.js', 'dist/c-YTUNAYZE.js', 'dist/c-CGY4K3PR.js', 'dist/c-XD534IGP.js', 'dist/c-YAXCCVZF.js', 'dist/c-QRGC3OYY.js', 'dist/c-AI4C3RHG.js', 'dist/c-S7A7DKV7.js', 'dist/c-CLLDJF5Y.js', 'dist/c-SQYTPTGD.js', 'dist/c-Y4FGWBIX.js', 'dist/c-TDXEGMF3.js', 'dist/c-5GXEMDA6.js', 'dist/c-WN4F4LES.js', 'dist/c-LMLFKH66.js', 'dist/c-EID25ICP.js', 'dist/c-GZ3CC47P.js', 'dist/c-QDMGUURZ.js', 'dist/c-C33QR4H4.js', 'dist/c-E5HVYSU4.js', 'dist/c-WS62R32U.js', 'dist/c-4P2FNAQM.js', 'dist/c-ACKN5TO4.js', 'dist/c-O3EMLQIA.js', 'dist/c-ZJQHFUFP.js', 'dist/c-WVMB5RBU.js', 'dist/c-ZQNVRPII.js', 'dist/c-OSOOA3PW.js', 'dist/c-VQEUQJ4U.js', 'dist/c-VUMD2H55.js', 'dist/c-3CJ3HZKF.js', 'dist/c-5RLQA74O.js', 'dist/c-IIFTC5OX.js', 'dist/c-UMVJHSTM.js', 'dist/c-WOKOZDRX.js', 'dist/c-WTHLQ5JX.js', 'dist/c-WKFZOMGX.js', 'dist/c-2ISCGTPF.js', 'dist/c-6V4L6XF7.js', 'dist/c-F6FHR3LO.js', 'dist/c-JE6BEYES.js', 'dist/c-TXIYE73S.js', 'dist/c-SMU26KKG.js', 'dist/c-FRY6GXWB.js', 'dist/c-P2YOROVA.js', 'dist/c-5JQPYJTY.js', 'dist/c-GJDADZ3Y.js', 'dist/c-LDYIOS7Q.js', 'dist/c-KUMLXLEQ.js', 'dist/c-O5FTSYE5.js', 'dist/c-2CURER55.js', 'dist/c-ORQHFY26.js', 'dist/c-PLKOYKRP.js', 'dist/c-3DSSTAL7.js', 'dist/c-2EANSNFU.js', 'dist/c-ARMVZ74O.js', 'dist/c-LCLW4YUZ.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
