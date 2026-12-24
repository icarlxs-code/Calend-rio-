/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-rovujs6d'/*CACHE*/;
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
  /*FILES*/ 'dist/c-RQWJR66O.js', 'dist/c-3VPQ3WF4.js', 'dist/c-6FXYN2Y5.js', 'dist/c-E6GDHOJM.js', 'dist/c-H6LCK3GT.js', 'dist/c-ST7UBXZH.js', 'dist/c-DXK7ZLD3.js', 'dist/c-2MNHLFKU.js', 'dist/c-GCIHDLY6.js', 'dist/c-XWBWFUPN.js', 'dist/c-JXZ4KDNX.js', 'dist/c-SSX7TG5T.js', 'dist/c-4I6P2PUG.js', 'dist/c-EOKMX3I6.js', 'dist/c-22ZXGUSJ.js', 'dist/c-LRO2EKNW.js', 'dist/c-QTMZ52HA.js', 'dist/c-PRJQGMWU.js', 'dist/c-3OLSO3HB.js', 'dist/c-XENVPFNE.js', 'dist/c-5O6YYC5X.js', 'dist/c-IPSM5EXN.js', 'dist/c-WIVWPGOA.js', 'dist/c-TXQ4CAGH.js', 'dist/c-CTYOFZ3T.js', 'dist/c-GQ5G44OX.js', 'dist/c-YJRAXU22.js', 'dist/c-BR7VWC3H.js', 'dist/c-3IKBHZH5.js', 'dist/c-ZS7NC4PH.js', 'dist/c-KVBW4HY6.js', 'dist/c-G4ETFGWD.js', 'dist/c-VZCZQT7K.js', 'dist/c-IJGA6ONA.js', 'dist/c-U7NHCGVY.js', 'dist/c-EU4F4GJU.js', 'dist/c-S6LER4DA.js', 'dist/c-32EX7FKF.js', 'dist/c-47B2QX4A.js', 'dist/c-R4UFQEH4.js', 'dist/c-AD5TO37T.js', 'dist/c-DLOXQP4P.js', 'dist/c-KUUK4C65.js', 'dist/c-3GB4ZMLR.js', 'dist/c-HUCC35TH.js', 'dist/c-NFZHBEP6.js', 'dist/c-JULV3SUW.js', 'dist/c-VB7BGWTR.js', 'dist/c-IQOWRJMB.js', 'dist/c-457EBQ6J.js', 'dist/c-BYKPBCKJ.js', 'dist/c-DLRWJFR2.js', 'dist/c-YDFDMGED.js', 'dist/c-RS5FLIJF.js', 'dist/c-LN5DQGMJ.js', 'dist/c-UDUWFLUQ.js', 'dist/c-3BZKCPLH.js', 'dist/c-GBDPPN4G.js', 'dist/c-34CQJXHA.js', 'dist/c-IZ26X6OP.js', 'dist/c-JXU7LZTY.js', 'dist/c-232ULZ4Z.js', 'dist/c-PGGG645R.js', 'dist/c-5K26UVL4.js', 'dist/c-W7IAFP5U.js', 'dist/c-QUKPZDSP.js', 'dist/c-3CXFWRFI.js', 'dist/c-CNUMZHU5.js', 'dist/c-PX3Y3TQX.js', 'dist/c-P5Q5AZO4.js', 'dist/c-ORKGELPE.js', 'dist/c-BNQKXGCK.js', 'dist/c-YY5DQAEX.js', 'dist/c-ZGXBRQOB.js', 'dist/c-T56JDBDK.js', 'dist/c-XBVSKLTA.js', 'dist/c-VRVHF2ER.js', 'dist/c-OQI5KWW2.js', 'dist/c-NBJX22QZ.js', 'dist/c-B7PNHJJ5.js', 'dist/c-ZVAM3TYJ.js', 'dist/c-YUPQRAJH.js', 'dist/c-L54BQ3RF.js', 'dist/c-T37KTODG.js', 'dist/c-R3D56WNA.js', 'dist/c-LEJQVMOL.js', 'dist/c-6C7YMLHB.js', 'dist/c-I6RTO3JS.js', 'dist/c-ZBLMNMUW.js', 'dist/c-KHNIQ7FF.js', 'dist/c-GTLDA7WE.js', 'dist/c-ZO4BEHSQ.js', 'dist/c-BGKGVB6Z.js', 'dist/c-S2BW3XYN.js', 'dist/c-527JACG7.js', 'dist/c-L6G75CUQ.js', 'dist/c-KP2U3VET.js', 'dist/c-SBDQS4UJ.js', 'dist/c-NMWRJXYJ.js', 'dist/c-KFKKK54F.js', 'dist/c-2WPJRVAU.js', 'dist/c-6QAEECHK.js', 'dist/c-53XMDR3W.js', 'dist/c-JGQ626AT.js', 'dist/c-CBWXMJ6W.js', 'dist/c-JAFZ4TB3.js', 'dist/c-WLRVGZRM.js', 'dist/c-TVFZQTWZ.js', 'dist/c-ML4A5WHJ.js', 'dist/c-RRGBFMU5.js', 'dist/c-LJAT3F6B.js', 'dist/c-CW4XWUPM.js', 'dist/c-K336WFW5.js', 'dist/c-UJTCSP46.js', 'dist/c-S2TYZLY4.js', 'dist/c-WHPUXZXO.js', 'dist/c-SEFBSZ5W.js', 'dist/c-EL3VFKIU.js', 'dist/c-NSODVFT4.js', 'dist/c-YBNTC3DT.js', 'dist/c-5IBZBFTR.js', 'dist/c-DAZITXVD.js', 'dist/c-MWEM6LY2.js', 'dist/c-3CL4GIDM.js', 'dist/c-ZMF5FEPW.js', 'dist/c-BW5EIGXZ.js', 'dist/c-3USPGV5Y.js', 'dist/c-RSO2SAQD.js', 'dist/c-WLAMA346.js', 'dist/c-KWG3VP24.js', 'dist/c-2FYB27WD.js', 'dist/c-ZDGMJB6Z.js', 'dist/c-UPP5OTB6.js', 'dist/c-NERZFHA6.js', 'dist/c-GIBHGRK5.js', 'dist/c-FWRBB2SS.js', 'dist/c-LBDPGBRH.js', 'dist/c-QT2LN3ER.js', 'dist/c-654TTCU3.js', 'dist/c-O6UIDTM3.js', 'dist/c-JFUB75FA.js', 'dist/c-4K3JBTTW.js', 'dist/c-SH5QA7TW.js', 'dist/c-JED5A76O.js', 'dist/c-ECKKWLAA.js', 'dist/c-S775YFQU.js', 'dist/c-KGR6DBQO.js', 'dist/c-L3DFEBD4.js', 'dist/c-EB3G5QXH.js', 'dist/c-LNMWJUHU.js', 'dist/c-THXG5EGE.js', 'dist/c-A6PC3N42.js', 'dist/c-QUTXT2MU.js', 'dist/c-CHOUYVWZ.js', 'dist/c-DJOVKIO4.js', 'dist/c-KWZFY7ES.js', 'dist/c-QTEOD4OH.js', 'dist/c-FJ7OF35Q.js', 'dist/c-ITH6WC4N.js', 'dist/c-DMMGHEGN.js', 'dist/c-63IM76BX.js', 'dist/c-VHT7UOOU.js', 'dist/c-C5WEN76R.js', 'dist/c-AUS2NND3.js', 'dist/c-NDDAA43K.js', 'dist/c-N6KBQ67I.js', 'dist/c-PTDAWA4B.js', 'dist/c-QGLFAF6E.js', 'dist/c-NJM46NHF.js', 'dist/c-M53D7H42.js', 'dist/c-5VGMJD3X.js', 'dist/a-ROVUJS6D.js', 'dist/c-3HDZFTB5.js', 'dist/c-FW2M4YUV.js', 'dist/c-W257RPDL.js', 'dist/c-HOHCXLMQ.js', 'dist/c-BFGWDWKU.js', 'dist/c-25252JZT.js', 'dist/c-WNEINQUL.js', 'dist/c-76KNJGQY.js', 'dist/c-WIDWDKQL.js', 'dist/c-GKM7J6JT.js', 'dist/c-AZA6OX4X.js', 'dist/c-3QM7HPX3.js', 'dist/c-VOCDN3SW.js', 'dist/c-CLI6YHMM.js', 'dist/c-QSCUTFDT.js', 'dist/c-VHRV672Q.js', 'dist/c-3W4A3KP6.js', 'dist/c-ZM5OQBBL.js', 'dist/c-2DQS5JKT.js', 'dist/c-5LFUD7HL.js', 'dist/c-M2MGZRKH.js', 'dist/c-JYYAFGDB.js', 'dist/c-AFI7N3FB.js', 'dist/c-X2EKHD4W.js', 'dist/c-ZI5UBMFI.js', 'dist/c-6WMQC3QR.js', 'dist/c-LS7KY4M3.js', 'dist/c-Y5UEPOXJ.js', 'dist/c-I7FLD7LQ.js', 'dist/c-UA5DWATM.js', 'dist/c-TMFMC5LC.js', 'dist/c-YFQRJYPW.js', 'dist/c-XVZ3G2FH.js', 'dist/c-PSJWNVC5.js', 'dist/c-FCWDMMQQ.js', 'dist/c-JIU36X3Z.js', 'dist/c-5NOUJ6O7.js', 'dist/c-TXR7AL7E.js', 'dist/c-FHLT55EA.js', 'dist/c-JBRR5KLO.js', 'dist/c-ELVOJ6RK.js', 'dist/c-Q4U74NVA.js', 'dist/c-GPHWY6VK.js', 'dist/c-4WDX5OOX.js', 'dist/c-SVIQXIVG.js', 'dist/c-X3WIJ6KR.js', 'dist/c-ESFPKAS3.js', 'dist/c-MMIHUVHJ.js', 'dist/c-FTDJNYPU.js', 'dist/c-MJ7IYAXS.js', 'dist/c-EGPXASW3.js', 'dist/c-JEPZSKH7.js', 'dist/c-O4PBSGAU.js', 'dist/c-5KT7PDUG.js', 'dist/c-BMTZ3TPN.js', 'dist/c-ZKMB5XTF.js', 'dist/c-E6ZOSOMH.js', 'dist/c-7HNDBESO.js', 'dist/c-RN5HJYKI.js', 'dist/c-Q23XO3IP.js', 'dist/c-EM4AX3GZ.js', 'dist/c-LTSQLVV7.js', 'dist/c-KNZGJJHJ.js', 'dist/c-NSA6S7NQ.js', 'dist/c-TC4ZM6QD.js', 'dist/c-WP62MGGG.js', 'dist/c-VAOAABQ3.js', 'dist/c-Y6VROZPR.js', 'dist/c-V4XHOHL7.js', 'dist/c-YA5MJRVZ.js', 'dist/c-R5C7FITT.js', 'dist/c-CDIKHKOK.js', 'dist/c-ITUHXKTS.js', 'dist/c-3SLSNKN5.js', 'dist/c-KDEPDHOG.js', 'dist/c-IN4ZH534.js', 'dist/c-WES2NCYD.js', 'dist/c-SSX3GE3Y.js', 'dist/c-LFJO3R3S.js', 'dist/c-NFUWWOZE.js', 'dist/c-SJJ5WOSB.js', 'dist/c-6TU6L5MB.js', 'dist/c-EHIXYL4Y.js', 'dist/c-SIZ7EWQV.js', 'dist/c-SAEOIP3R.js', 'dist/c-XGSLNQEG.js', 'dist/c-3PJKL7UK.js', 'dist/c-HOC3AFIE.js', 'dist/c-YLZ3DFYD.js', 'dist/c-WAWADAFA.js', 'dist/c-4CWEYO4V.js', 'dist/c-2B2AAD47.js', 'dist/c-OLLR5PRP.js', 'dist/c-FUVNZDNT.js', 'dist/c-XPYDZOPR.js', 'dist/c-4VFQ4BYE.js', 'dist/c-RMIWPR5X.js', 'dist/c-KKUGKOQB.js', 'dist/c-ADQ3I4E3.js', 'dist/c-IXFFFEN7.js', 'dist/c-5GGDTYOC.js', 'dist/c-IPEBGIAE.js', 'dist/c-3IQ5N55Z.js', 'dist/c-OPVZORDF.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
