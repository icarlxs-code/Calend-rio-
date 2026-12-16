/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-shcmhmal'/*CACHE*/;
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
  /*FILES*/ 'dist/c-BO7PRL42.js', 'dist/c-E2GXXG4Y.js', 'dist/c-MV2MPW6C.js', 'dist/c-2NQG5C5L.js', 'dist/c-ULHNE75R.js', 'dist/c-B6QVF23L.js', 'dist/c-RFQFXAEY.js', 'dist/c-DPNBMDWC.js', 'dist/c-LRC324FE.js', 'dist/c-NLPLUASS.js', 'dist/c-6HJKFFUN.js', 'dist/c-DS42R6QM.js', 'dist/c-2QHRM4QJ.js', 'dist/c-XOFWUH2B.js', 'dist/c-F2NFNJE5.js', 'dist/c-7LWXD772.js', 'dist/c-ER7J6REL.js', 'dist/c-WLZWILAL.js', 'dist/c-REBVM6WS.js', 'dist/c-REEVKJL2.js', 'dist/c-AXAEFXY2.js', 'dist/c-VLTXUWKF.js', 'dist/c-DEOK5CRR.js', 'dist/c-OSY5KP5C.js', 'dist/c-OG7U2EUZ.js', 'dist/c-U277BVH4.js', 'dist/c-NG3KQVZK.js', 'dist/c-MUIZBFBC.js', 'dist/c-UGJ257BM.js', 'dist/c-QXA6C33C.js', 'dist/c-V37ZWV3Y.js', 'dist/c-DHMOYUKF.js', 'dist/c-MNHRHKDM.js', 'dist/c-MUXTTRAI.js', 'dist/c-JB2H53AP.js', 'dist/c-M6MKEK5E.js', 'dist/c-C3NP5GUO.js', 'dist/c-ZXFNSI7J.js', 'dist/c-25M5G4GH.js', 'dist/c-OIH3VJXT.js', 'dist/c-7CU76TWO.js', 'dist/c-VGDGJTNE.js', 'dist/c-OBWWELZK.js', 'dist/c-QQQ5UEAF.js', 'dist/c-3R4XL77Q.js', 'dist/c-MOOLPWNN.js', 'dist/c-3VS35ORZ.js', 'dist/c-4JVTKSPB.js', 'dist/c-54U3GIY6.js', 'dist/c-BEDNA57N.js', 'dist/c-NYYZRZXJ.js', 'dist/c-JQR6SH63.js', 'dist/c-SJOQR5R4.js', 'dist/c-PSNCBKXH.js', 'dist/c-TSIBO4IX.js', 'dist/c-45IZ72UX.js', 'dist/c-UJU5OE5T.js', 'dist/c-W4SI3DGH.js', 'dist/c-PTO52IT4.js', 'dist/c-COCOVYZ3.js', 'dist/c-7HADQP3S.js', 'dist/c-PCGAQC2E.js', 'dist/c-UX3SAJLE.js', 'dist/c-BGYPUIY5.js', 'dist/c-CCHO35XL.js', 'dist/c-RLT4PSZN.js', 'dist/c-HXSGRQTZ.js', 'dist/c-3KASLAID.js', 'dist/c-XO4NGNHD.js', 'dist/c-RICMXJBO.js', 'dist/c-6GHF56EO.js', 'dist/c-PSBDCHP2.js', 'dist/c-J3E3ECZZ.js', 'dist/c-5BCQDSB2.js', 'dist/c-EFCQSWAC.js', 'dist/c-PFDGPKK4.js', 'dist/c-LPPPAO4N.js', 'dist/c-2JHMFW5Z.js', 'dist/c-B3YM7WEQ.js', 'dist/c-Z4IQDVOI.js', 'dist/c-BKDC5UES.js', 'dist/c-HNK3Q4SG.js', 'dist/c-SBHWU4RS.js', 'dist/c-MYUSGEPQ.js', 'dist/c-7Z22I3FH.js', 'dist/c-G7Z6KLM3.js', 'dist/c-PWY6SC3N.js', 'dist/c-7DSO5GXO.js', 'dist/c-HXBWMMNB.js', 'dist/c-3T3OMPVU.js', 'dist/c-FWQYMBAE.js', 'dist/c-I7WQBJ25.js', 'dist/c-KQ7LZWYO.js', 'dist/c-JEP4Y7ZL.js', 'dist/c-GPR5IQZR.js', 'dist/c-273AUCZN.js', 'dist/c-3YEYB6DE.js', 'dist/c-DEBRAS54.js', 'dist/c-EBY4EB3R.js', 'dist/c-AUBCNSHO.js', 'dist/c-HRCCYFW6.js', 'dist/c-CBGCACNK.js', 'dist/c-T4MFYWWH.js', 'dist/c-57DJWABK.js', 'dist/c-RIYNTTLY.js', 'dist/c-D7WQ5JZF.js', 'dist/c-PJFSI37Y.js', 'dist/c-W5PXNCVV.js', 'dist/c-7SKIFWLE.js', 'dist/c-5JEYS665.js', 'dist/c-ASL4DTZJ.js', 'dist/c-UD46CZGT.js', 'dist/c-OAPT5THU.js', 'dist/c-A4ZELDUT.js', 'dist/c-LFLYLWTO.js', 'dist/c-O5D6K4SN.js', 'dist/c-QMOWMARB.js', 'dist/c-ISPLSNVO.js', 'dist/c-ZS5DZ4VK.js', 'dist/c-QEE336VX.js', 'dist/c-7FDDT7I2.js', 'dist/c-O4C4HOS2.js', 'dist/c-HOFZTZQS.js', 'dist/c-DEWXUDPO.js', 'dist/c-MRI2RIIO.js', 'dist/c-5JLGIY2G.js', 'dist/c-NFYCDIRA.js', 'dist/c-OJTQ67ZW.js', 'dist/c-7UE65D3B.js', 'dist/c-JHJCZSSY.js', 'dist/c-QUPQBPDA.js', 'dist/c-PNGIMYZ4.js', 'dist/c-PUQM7LI7.js', 'dist/c-EDUME4OQ.js', 'dist/c-RASBVEYR.js', 'dist/c-V5PQ6254.js', 'dist/c-LC6BQPGU.js', 'dist/c-KXE6R6S3.js', 'dist/c-NOA2OB46.js', 'dist/c-BUSIKBHS.js', 'dist/c-XPUZS232.js', 'dist/c-JF7JC3UO.js', 'dist/c-NWBBUHUY.js', 'dist/c-54OGX666.js', 'dist/c-FFNEANGI.js', 'dist/c-JIGPJ2Q7.js', 'dist/c-DS4OPM2N.js', 'dist/c-TQILNTC3.js', 'dist/c-KMQCRGY3.js', 'dist/c-6JU6XNZX.js', 'dist/c-QM5EVWK6.js', 'dist/c-BCC3H4A5.js', 'dist/c-UV2LMMXR.js', 'dist/c-RJDCC3LF.js', 'dist/c-E4WFWTS7.js', 'dist/c-KG4UTDDY.js', 'dist/c-RSJCBU7C.js', 'dist/c-U673UFQN.js', 'dist/c-5PRRKLNT.js', 'dist/c-QY2OFXHR.js', 'dist/c-5RTBERO4.js', 'dist/c-VUOGAXR4.js', 'dist/c-EH5WQ4FF.js', 'dist/c-JHBJYATG.js', 'dist/c-AXSCK6IW.js', 'dist/c-7RKB6QIV.js', 'dist/c-UQMDA62Q.js', 'dist/c-K6LJWMX7.js', 'dist/c-U3RY2QBK.js', 'dist/c-NY7SSHHU.js', 'dist/a-SHCMHMAL.js', 'dist/c-E2MYI22P.js', 'dist/c-WP4EO5UB.js', 'dist/c-TDREPPI6.js', 'dist/c-7CHL35WA.js', 'dist/c-W55KJFHX.js', 'dist/c-WCSM4LPM.js', 'dist/c-SFPDIBDR.js', 'dist/c-4BUZVUKC.js', 'dist/c-QXVHZWYD.js', 'dist/c-4VVCPFUV.js', 'dist/c-YYUZLWE2.js', 'dist/c-EJG2NKPE.js', 'dist/c-GA4WDYFV.js', 'dist/c-GHYIX44P.js', 'dist/c-QTVYUNUB.js', 'dist/c-4WO2H4WK.js', 'dist/c-C25KIRD5.js', 'dist/c-R4WOAE5I.js', 'dist/c-AFNZE53F.js', 'dist/c-NMLBVWHE.js', 'dist/c-JECYVPVQ.js', 'dist/c-6XDDSMA5.js', 'dist/c-CKOC5HZR.js', 'dist/c-G2C3BY4G.js', 'dist/c-WNSPHROG.js', 'dist/c-W7DGOQAR.js', 'dist/c-DITWBJ7L.js', 'dist/c-XEURXXAR.js', 'dist/c-JW37FD3D.js', 'dist/c-Q3YLDNDB.js', 'dist/c-QFMQQGGO.js', 'dist/c-Q4PBP3AF.js', 'dist/c-MX3DLBJM.js', 'dist/c-I5N573T3.js', 'dist/c-4OFTEIMW.js', 'dist/c-OCQ3JYF2.js', 'dist/c-7YRZSRD6.js', 'dist/c-NPLROBY6.js', 'dist/c-EIMKF4QR.js', 'dist/c-PHPOM3RV.js', 'dist/c-U6NMQHOA.js', 'dist/c-DG46ZSDY.js', 'dist/c-5CFYNAPK.js', 'dist/c-AP5ZHQ3D.js', 'dist/c-44X7JIRG.js', 'dist/c-QB55BT24.js', 'dist/c-UB2GD6L2.js', 'dist/c-XSF6FMG4.js', 'dist/c-2BYR4OSP.js', 'dist/c-HBUL7MC4.js', 'dist/c-U4PAASNE.js', 'dist/c-72LOYS6Q.js', 'dist/c-SKMOWLRT.js', 'dist/c-35EFMA7N.js', 'dist/c-3P5TEU4K.js', 'dist/c-ZNHMSSWF.js', 'dist/c-OK4C5M3J.js', 'dist/c-Z5M64GN3.js', 'dist/c-VIC5N36Z.js', 'dist/c-2IZ7QYY7.js', 'dist/c-IYUWYAOF.js', 'dist/c-WSLIUEHI.js', 'dist/c-WNRZ3ZAB.js', 'dist/c-66JXLZGR.js', 'dist/c-6OLSC4ZN.js', 'dist/c-V2LPDOC6.js', 'dist/c-5KL7DTX7.js', 'dist/c-7STMTJ4T.js', 'dist/c-GFEKUZMN.js', 'dist/c-RYVQEO3Y.js', 'dist/c-J26JFR57.js', 'dist/c-YZSLF44H.js', 'dist/c-GE7YOTGD.js', 'dist/c-EZ2PNG3R.js', 'dist/c-H5AWD363.js', 'dist/c-4V3VHWMX.js', 'dist/c-42BS7CPC.js', 'dist/c-3B3FJWWY.js', 'dist/c-JCORAHBT.js', 'dist/c-IZJCQ2FE.js', 'dist/c-2K5GLYXY.js', 'dist/c-XX7D7JL2.js', 'dist/c-CMMOKURZ.js', 'dist/c-VXQ4DKHX.js', 'dist/c-BARYY7K6.js', 'dist/c-CRYASUIN.js', 'dist/c-MPTBDUCV.js', 'dist/c-L7LHFTSA.js', 'dist/c-QCOZANW4.js', 'dist/c-FDEYS2KZ.js', 'dist/c-UDFT3WQF.js', 'dist/c-O7HGR3UO.js', 'dist/c-2AP2MS4J.js', 'dist/c-6YURDDHX.js', 'dist/c-BDLBVTJI.js', 'dist/c-CIMVYPZ5.js', 'dist/c-WD3LHFEE.js', 'dist/c-OQI5IBJW.js', 'dist/c-6DYVCT76.js', 'dist/c-AUCU72JQ.js', 'dist/c-QVBYFZAE.js', 'dist/c-G7GR4LTK.js', 'dist/c-6THNGLVU.js', 'dist/c-G3TAAZAT.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
