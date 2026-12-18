/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-vgbnzxdt'/*CACHE*/;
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
  /*FILES*/ 'dist/c-3EB5V3S5.js', 'dist/c-DPAS2DI2.js', 'dist/c-LYE7LR7S.js', 'dist/c-WRVSGWBR.js', 'dist/c-4MCEXEBN.js', 'dist/c-76CSMYNF.js', 'dist/c-SAWTJKMC.js', 'dist/c-2TPMK576.js', 'dist/c-JAITUJG6.js', 'dist/c-2NS2ELE7.js', 'dist/c-FG6VYVSH.js', 'dist/c-3PTE4MJD.js', 'dist/c-7XVI5REN.js', 'dist/c-SFMR2TTC.js', 'dist/c-IGL6FLXG.js', 'dist/c-UDWSQJU3.js', 'dist/c-RMYNH4UX.js', 'dist/c-I3IHJRQD.js', 'dist/c-O7FYFLZX.js', 'dist/c-PZ4LHWVQ.js', 'dist/c-PJCBXWUN.js', 'dist/c-ZBTJAQO3.js', 'dist/c-V2MTAVBF.js', 'dist/c-TAOALH45.js', 'dist/c-RPHRWBAQ.js', 'dist/c-MTZ7S4QV.js', 'dist/c-VSWCQLME.js', 'dist/c-DYO3E3VP.js', 'dist/c-OMHOMHRO.js', 'dist/c-F6LJ5D7R.js', 'dist/c-ZXARJM2K.js', 'dist/c-LLU3ZUWM.js', 'dist/c-FIVQAI3I.js', 'dist/c-75BOAKUK.js', 'dist/c-72IMYW44.js', 'dist/c-OFAQOXVX.js', 'dist/c-MTA45HHW.js', 'dist/c-Q4BEXOXA.js', 'dist/c-IWGW2PJV.js', 'dist/c-QLVVQQ63.js', 'dist/c-QYMDMFLM.js', 'dist/c-VRBU56ND.js', 'dist/c-PUMHZQDC.js', 'dist/c-OZ56WE5L.js', 'dist/c-RD4QE6QB.js', 'dist/c-HN7X4YFZ.js', 'dist/c-UPSGCZZN.js', 'dist/c-F5URCW3E.js', 'dist/c-6KHDPHDP.js', 'dist/c-GZHUERL4.js', 'dist/c-BFXBLUB2.js', 'dist/c-7SSPJBQG.js', 'dist/c-F53FAGJL.js', 'dist/c-CLIR2YPX.js', 'dist/c-AJV7BAJA.js', 'dist/c-3B7BP664.js', 'dist/c-AJVZMSEL.js', 'dist/c-SMOQEADU.js', 'dist/c-I7L7BGNP.js', 'dist/c-WXEKC4Q4.js', 'dist/c-IVTTFNNU.js', 'dist/c-EXWHQUSQ.js', 'dist/c-7ECYOCBC.js', 'dist/c-NRWL4SZB.js', 'dist/c-6SR5QEU4.js', 'dist/c-7OBVPUFV.js', 'dist/c-5LQ2BIZZ.js', 'dist/c-3L6XZLJR.js', 'dist/c-MJQMJ23E.js', 'dist/c-TI6OBIQP.js', 'dist/c-4V5666HN.js', 'dist/c-ZUONDZPL.js', 'dist/c-57NCQFEE.js', 'dist/c-6VXJ2E6Q.js', 'dist/c-FNWCKNFZ.js', 'dist/c-BUH62OQ6.js', 'dist/c-WPUOKXH6.js', 'dist/c-AK6GLNYT.js', 'dist/c-F7FQU4VV.js', 'dist/c-5KFLMSSG.js', 'dist/c-2Q77XCLC.js', 'dist/c-AFCPOTIP.js', 'dist/c-PMLUN2VG.js', 'dist/c-5V26AG5G.js', 'dist/c-EYXNXRQA.js', 'dist/c-RJ6VWL5F.js', 'dist/c-KNDEYCWI.js', 'dist/c-HWABFAYX.js', 'dist/c-HPWX7DBY.js', 'dist/c-2WRSXM7Q.js', 'dist/c-BDT56G4W.js', 'dist/c-ETU5XPQ6.js', 'dist/c-ILF5D3IE.js', 'dist/c-4GH2B4DW.js', 'dist/c-3NPSVC25.js', 'dist/c-MBGHHFIZ.js', 'dist/c-JX7BEZGO.js', 'dist/c-JQAG4TQY.js', 'dist/c-RFZ6KERR.js', 'dist/c-PC5Z5HCU.js', 'dist/c-ZNTKPOKP.js', 'dist/c-ENKACKAO.js', 'dist/c-AZNPBMCF.js', 'dist/c-RDQSXXR2.js', 'dist/c-5OUJWNQG.js', 'dist/c-XP4ZUTPP.js', 'dist/c-FMZSPILV.js', 'dist/c-FHWCXPMR.js', 'dist/c-SAYCLTXI.js', 'dist/c-GDEDZT22.js', 'dist/c-BQ5DQLJ2.js', 'dist/c-UFXRV4EL.js', 'dist/c-WVOYDF5O.js', 'dist/c-FZXDXRG5.js', 'dist/c-WJ724QOK.js', 'dist/c-RHZCSFHP.js', 'dist/c-RFUQT5ZP.js', 'dist/c-ZCVMTKSK.js', 'dist/c-ZBSWMDJQ.js', 'dist/c-D4CHSJM6.js', 'dist/c-CNIDDTHL.js', 'dist/c-JNO7CPDQ.js', 'dist/c-44PAR6CU.js', 'dist/c-52UY43EV.js', 'dist/c-AMN3XTEJ.js', 'dist/c-3Y32TR7X.js', 'dist/c-OKHNYFXL.js', 'dist/c-QKVIZZMB.js', 'dist/c-4IHV4PDO.js', 'dist/c-22WAQIBQ.js', 'dist/c-TA2ZFVY5.js', 'dist/c-5PTGN2EA.js', 'dist/c-V5B3XCUI.js', 'dist/c-SL5XFRVI.js', 'dist/c-I3MGF3TA.js', 'dist/c-FHZ6LWKS.js', 'dist/c-DQUDN4MK.js', 'dist/c-VEJXZJZ3.js', 'dist/c-ERD7XP7Q.js', 'dist/c-YJLYIZH4.js', 'dist/c-DYRNR5IY.js', 'dist/c-I2CWJETM.js', 'dist/c-ZVJINL3J.js', 'dist/c-6JJONY6M.js', 'dist/c-HP7NWAJI.js', 'dist/c-PCTCQ5AR.js', 'dist/c-2PSKJI2F.js', 'dist/c-2F2HWJXH.js', 'dist/c-34CZBSX7.js', 'dist/c-SP57RCWY.js', 'dist/c-GG4GO32T.js', 'dist/c-YB3XGLLR.js', 'dist/c-66HGKMCL.js', 'dist/c-66HVCHMS.js', 'dist/c-DWPA3QUK.js', 'dist/c-43DQEBH4.js', 'dist/c-LJNY3QZN.js', 'dist/c-HSRG7EWZ.js', 'dist/c-D46K2CLA.js', 'dist/c-YN5Z62BU.js', 'dist/c-OK2Q6PIC.js', 'dist/c-JGDQIMIN.js', 'dist/c-WN7SKCBU.js', 'dist/c-HSAZWOFY.js', 'dist/c-VQEISFR2.js', 'dist/c-NNZVACD3.js', 'dist/c-EOI2KDGQ.js', 'dist/c-36FD5H6T.js', 'dist/c-HA5P4QLY.js', 'dist/c-JF4DQQT4.js', 'dist/a-VGBNZXDT.js', 'dist/c-GQDR3AGU.js', 'dist/c-QBPTEERP.js', 'dist/c-DLGQXIVO.js', 'dist/c-3K6R6H53.js', 'dist/c-DWXFVN2C.js', 'dist/c-VCGTRZYF.js', 'dist/c-5RFDNURJ.js', 'dist/c-DS3U2QBC.js', 'dist/c-OQRQ2UWF.js', 'dist/c-7UAO4L6C.js', 'dist/c-FJPIPVGE.js', 'dist/c-WTULMRJB.js', 'dist/c-TNBTBHDV.js', 'dist/c-WWBBAMXP.js', 'dist/c-4IAB2434.js', 'dist/c-CZNXQ5OQ.js', 'dist/c-P2ZO6VBF.js', 'dist/c-6LFKUVIV.js', 'dist/c-QIMAL34R.js', 'dist/c-JVHZ2MLP.js', 'dist/c-G4FKH3O3.js', 'dist/c-7PILI7OY.js', 'dist/c-FLBFWNLZ.js', 'dist/c-E42WVC4R.js', 'dist/c-GPCTKW64.js', 'dist/c-UJRLGMR4.js', 'dist/c-VZD3IGSN.js', 'dist/c-2WYG7NZL.js', 'dist/c-2P6U5CKU.js', 'dist/c-556DAT5U.js', 'dist/c-5PTSN466.js', 'dist/c-VTSKMJTH.js', 'dist/c-3VTG6PFG.js', 'dist/c-IKHUHSZH.js', 'dist/c-V4PGW3PH.js', 'dist/c-CRXDZS3B.js', 'dist/c-WWBFA3IZ.js', 'dist/c-3KEQU6B3.js', 'dist/c-T7D33ED2.js', 'dist/c-WVQQ7TOP.js', 'dist/c-E6G4PKQU.js', 'dist/c-QJIBRCRE.js', 'dist/c-RWSI5UAH.js', 'dist/c-KP3MZAKF.js', 'dist/c-YD64DIZE.js', 'dist/c-7G5FMYBJ.js', 'dist/c-EN2KWHZ4.js', 'dist/c-DOCKVO6X.js', 'dist/c-7TK2KZ44.js', 'dist/c-UC64B6NF.js', 'dist/c-CMM347ZN.js', 'dist/c-HJKY6FP4.js', 'dist/c-ST6IW7ST.js', 'dist/c-UD34WLL4.js', 'dist/c-TEYL23KF.js', 'dist/c-DBHSWK2A.js', 'dist/c-UJTC6AN7.js', 'dist/c-PL7NVCED.js', 'dist/c-7J6RTOB5.js', 'dist/c-QINKUFEG.js', 'dist/c-6PWY2DX7.js', 'dist/c-D52LG2T7.js', 'dist/c-7O7JJR5F.js', 'dist/c-WDH2UWGC.js', 'dist/c-V4K7FZAG.js', 'dist/c-5FB254PZ.js', 'dist/c-KUXPYL7Y.js', 'dist/c-FMYNHSOP.js', 'dist/c-SLCYFS4P.js', 'dist/c-OLUPP22P.js', 'dist/c-BWNOJJKC.js', 'dist/c-6UMIDAIB.js', 'dist/c-WYSRE6KP.js', 'dist/c-7VUQJZBY.js', 'dist/c-CZMZPHFR.js', 'dist/c-PKXIIU43.js', 'dist/c-7FLKSS45.js', 'dist/c-MKZF7QMW.js', 'dist/c-OMGWHLIB.js', 'dist/c-VCSUQO6R.js', 'dist/c-A7JZUEYJ.js', 'dist/c-CJ4TPQ2O.js', 'dist/c-VQHJ4A7Y.js', 'dist/c-PRGRPAJC.js', 'dist/c-WDERQZ7Y.js', 'dist/c-AQW425GL.js', 'dist/c-JKPBTYQ2.js', 'dist/c-ESO5CPCA.js', 'dist/c-S3HZEN5U.js', 'dist/c-BPHNNQB2.js', 'dist/c-VN3W4PYH.js', 'dist/c-GIR2HQTS.js', 'dist/c-3YN26WWW.js', 'dist/c-THLFL64G.js', 'dist/c-GMHQBT7T.js', 'dist/c-ERIBQNUV.js', 'dist/c-AMGTJZUD.js', 'dist/c-W5Z5VWS6.js', 'dist/c-PQUID2IT.js', 'dist/c-5M3OEWWT.js', 'dist/c-APIR7F2I.js', 'dist/c-QUAUX23Q.js', 'dist/c-ZFUCODBT.js', 'dist/c-FFJYYJ55.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
