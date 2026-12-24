/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-hffxlkih'/*CACHE*/;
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
  /*FILES*/ 'dist/c-6UK6DUQH.js', 'dist/c-XJM2UCH3.js', 'dist/c-E75LCX3J.js', 'dist/c-7IALK52Z.js', 'dist/c-VU7RFXP4.js', 'dist/c-N4352PRF.js', 'dist/c-FRJKZOMV.js', 'dist/c-MC6AC2G3.js', 'dist/c-Y7DPGY5C.js', 'dist/c-TOADN4JT.js', 'dist/c-6DI5F5P6.js', 'dist/c-VITADM2H.js', 'dist/c-RJUGJKJE.js', 'dist/c-O7RDWCAD.js', 'dist/c-HJUE2734.js', 'dist/c-JZXSEOPB.js', 'dist/c-7JH77IBB.js', 'dist/c-WEZ2JJJ3.js', 'dist/c-IXVZC2SD.js', 'dist/c-HCGRK4YB.js', 'dist/c-6DUZ2N2U.js', 'dist/c-MCJEQ4RP.js', 'dist/c-DZF2UDUZ.js', 'dist/c-F77TX62J.js', 'dist/c-PPM24EWN.js', 'dist/c-IF3ZWWIZ.js', 'dist/c-TQUN2SQ6.js', 'dist/c-HRXBPGWE.js', 'dist/c-L4SI36OG.js', 'dist/c-PZTDLL5A.js', 'dist/c-ZUEZL54R.js', 'dist/c-D6WFJJCZ.js', 'dist/c-BLVM4RK2.js', 'dist/c-W77FD2Y7.js', 'dist/c-AITXIKGM.js', 'dist/c-4A4XJ3M4.js', 'dist/c-ZSDKEJ5E.js', 'dist/c-H5PMTGG6.js', 'dist/c-7QLBQVQF.js', 'dist/c-72HIFWMR.js', 'dist/c-HMESGBTA.js', 'dist/c-OELTKPMF.js', 'dist/c-VQLJPVSL.js', 'dist/c-D3JAS2AN.js', 'dist/c-DRSFEG3V.js', 'dist/c-TAKU6IG2.js', 'dist/c-5PJUD25T.js', 'dist/c-CHJTZROU.js', 'dist/c-EOAKOCVN.js', 'dist/c-KVKRUWJO.js', 'dist/c-422XXFD5.js', 'dist/c-Z67WZS6T.js', 'dist/c-5CGZEBSW.js', 'dist/c-UUXRU5UX.js', 'dist/c-ATKUS24R.js', 'dist/c-Y7OJX75S.js', 'dist/c-GT3ZOOPW.js', 'dist/c-PDOJACLE.js', 'dist/c-WZJYYISH.js', 'dist/c-NDX5OPU5.js', 'dist/c-FR56AOCD.js', 'dist/c-QIPE3O2T.js', 'dist/c-5OX6EUDV.js', 'dist/c-MQOPSXMD.js', 'dist/c-2BYBVO6G.js', 'dist/c-H2G5J6BN.js', 'dist/c-MU7B4MJH.js', 'dist/c-CU7WCBJX.js', 'dist/c-FXCZBFZA.js', 'dist/c-22NW22U7.js', 'dist/c-VWQBUZXY.js', 'dist/c-LPJRPUCD.js', 'dist/c-GJ6XHTUU.js', 'dist/c-CVMAXDAD.js', 'dist/c-S7AHI6KM.js', 'dist/c-RYSGB2AN.js', 'dist/c-DGUDB5HI.js', 'dist/c-4SDLSR6Y.js', 'dist/c-O62WO76I.js', 'dist/c-TJQWQU3C.js', 'dist/c-CVI4VEP6.js', 'dist/c-2ZCREVUZ.js', 'dist/c-NSPDVB6L.js', 'dist/c-FOCIGWDM.js', 'dist/c-Q73R4IWT.js', 'dist/c-VPXBNZLU.js', 'dist/c-O5G4URRK.js', 'dist/c-D6LB252B.js', 'dist/c-SGRAQWGH.js', 'dist/c-AE4SNG3G.js', 'dist/c-UUSCC3QQ.js', 'dist/c-D2GZE2FU.js', 'dist/c-G5H75ANY.js', 'dist/c-OJOHASLO.js', 'dist/c-SDKRLPB2.js', 'dist/c-TPN23I54.js', 'dist/c-V6Z6RSMZ.js', 'dist/c-4NVJH766.js', 'dist/c-FNYYTJG7.js', 'dist/c-BURGXZIB.js', 'dist/c-W2LU5TXW.js', 'dist/c-5SVIOAWD.js', 'dist/c-2WHHM2IF.js', 'dist/c-W65JHIM3.js', 'dist/c-4PVK4QGU.js', 'dist/c-EQNJDTHQ.js', 'dist/c-7QJYHLLE.js', 'dist/c-UHPY4737.js', 'dist/c-DNIQ5CEY.js', 'dist/c-GY2CDCSD.js', 'dist/c-QU57K5I4.js', 'dist/c-FXKWGSBT.js', 'dist/c-UYEDJBC2.js', 'dist/c-5TGMRKI7.js', 'dist/c-HI4LLDLA.js', 'dist/c-24YFORXG.js', 'dist/c-AFVNP4XG.js', 'dist/c-4B3BBDIH.js', 'dist/c-AHU7CSVO.js', 'dist/c-YUNDBBN2.js', 'dist/c-5JHDMACQ.js', 'dist/c-KSBTGDRK.js', 'dist/c-42ZJL6WN.js', 'dist/c-O27ETISY.js', 'dist/c-7447R44Y.js', 'dist/c-YQHEUIPE.js', 'dist/c-4FKFWM27.js', 'dist/c-2RSSRFAA.js', 'dist/c-DIJMF6ML.js', 'dist/c-GAAK6D4X.js', 'dist/c-Y3PJUR4T.js', 'dist/c-VZMNTGUC.js', 'dist/c-EI2DDMDN.js', 'dist/c-JOFYHNBP.js', 'dist/c-CGMCIV4R.js', 'dist/c-XRWHZEEN.js', 'dist/c-QI7JOID5.js', 'dist/c-NOVG7WNT.js', 'dist/c-HZZECLNK.js', 'dist/c-M3GYOIDY.js', 'dist/c-HCKXQNM5.js', 'dist/c-R65XYUY2.js', 'dist/c-AJKM7IIN.js', 'dist/c-LHX3FSHW.js', 'dist/c-243YQ6B6.js', 'dist/c-QBCEUEXO.js', 'dist/c-4MDS3U4S.js', 'dist/c-JXUYB646.js', 'dist/c-US34KHVU.js', 'dist/c-ADYWHR4A.js', 'dist/c-C7O4JV7N.js', 'dist/c-7KOTSYVZ.js', 'dist/c-NC7SNENI.js', 'dist/c-7SDJ2O3J.js', 'dist/c-2TS5I2GN.js', 'dist/c-3KBK63RW.js', 'dist/c-5XIE7C6K.js', 'dist/c-JNR7HOSK.js', 'dist/c-7LB7DT3Q.js', 'dist/c-VCUW6LSU.js', 'dist/c-NUTFAUTN.js', 'dist/c-ECNJW5RJ.js', 'dist/c-6FFYRR4U.js', 'dist/c-2XZJHI2J.js', 'dist/c-WZSEJHBE.js', 'dist/c-2IJWIURL.js', 'dist/c-QQPNBGFK.js', 'dist/c-IIS6JT5B.js', 'dist/c-YPSQU6ZY.js', 'dist/c-LDNGMFH3.js', 'dist/c-BH4AKSVH.js', 'dist/c-OEHEQENS.js', 'dist/a-HFFXLKIH.js', 'dist/c-LJKH65MZ.js', 'dist/c-LKD2JYMG.js', 'dist/c-ACCPBANP.js', 'dist/c-DQB2YTEH.js', 'dist/c-TKEPMALN.js', 'dist/c-FPTFZY73.js', 'dist/c-U4ABECCB.js', 'dist/c-JBPMFF42.js', 'dist/c-7WGVUVGE.js', 'dist/c-OSS5SG3T.js', 'dist/c-JVEZRFWZ.js', 'dist/c-CCVMEPRJ.js', 'dist/c-GPX6HTFS.js', 'dist/c-TAUKRGKG.js', 'dist/c-CZR7M64D.js', 'dist/c-Y5UATF3G.js', 'dist/c-ZOA7UZ7T.js', 'dist/c-WB37FEX5.js', 'dist/c-6ACLI73U.js', 'dist/c-4TSNICQ4.js', 'dist/c-KOGRBWLP.js', 'dist/c-JUUMVBWS.js', 'dist/c-X7AYVDOZ.js', 'dist/c-XZPAR3BR.js', 'dist/c-Y3RYKVWV.js', 'dist/c-CXHOG3QM.js', 'dist/c-X6VALL3V.js', 'dist/c-A2XX6XBH.js', 'dist/c-D3M23URC.js', 'dist/c-CECC26GH.js', 'dist/c-EWJ34PG6.js', 'dist/c-VLAYJCY3.js', 'dist/c-7WD25P4W.js', 'dist/c-AHEY3HPL.js', 'dist/c-64PCDQBG.js', 'dist/c-SLBOVXQX.js', 'dist/c-ZAVIAXAA.js', 'dist/c-YRQYOZUJ.js', 'dist/c-ROP7YGAE.js', 'dist/c-N3TNQ5G4.js', 'dist/c-XCYDTNLH.js', 'dist/c-WVEJACIG.js', 'dist/c-4I25AZDJ.js', 'dist/c-DDJKX6JR.js', 'dist/c-IFOKVPVJ.js', 'dist/c-SPNQS2OG.js', 'dist/c-NVF7CV6K.js', 'dist/c-UOFU4JOQ.js', 'dist/c-LJJCOACY.js', 'dist/c-PI7YS76O.js', 'dist/c-N4KEH35T.js', 'dist/c-OS3TUBYQ.js', 'dist/c-B2DQAW6X.js', 'dist/c-QR352UV2.js', 'dist/c-AVNKETVC.js', 'dist/c-NV4PF4IR.js', 'dist/c-HL65TBFU.js', 'dist/c-A3NZ4IKM.js', 'dist/c-AGGEAJR5.js', 'dist/c-SSWRYLCF.js', 'dist/c-GA6WILPN.js', 'dist/c-WZXSXIWK.js', 'dist/c-ZJI22M3A.js', 'dist/c-LO3J4NBG.js', 'dist/c-JOW35UAG.js', 'dist/c-OAEF27KQ.js', 'dist/c-SMW4KSCD.js', 'dist/c-76XD6CSW.js', 'dist/c-G3MERBDT.js', 'dist/c-2HNYWYMV.js', 'dist/c-PB7EZ4R2.js', 'dist/c-ADWSMF7A.js', 'dist/c-LXTZLPBH.js', 'dist/c-EYXNG4RP.js', 'dist/c-IWJFE2HS.js', 'dist/c-P76SS75T.js', 'dist/c-6QZ56S4Z.js', 'dist/c-K2HN56XS.js', 'dist/c-UIEF2VBS.js', 'dist/c-SIR5XPHD.js', 'dist/c-C7GLXMRA.js', 'dist/c-QCIKCTU4.js', 'dist/c-3RQAVXMK.js', 'dist/c-DN6OU4MQ.js', 'dist/c-JQLU2D3P.js', 'dist/c-IZRA3FAR.js', 'dist/c-E5UURQAV.js', 'dist/c-N4MIR7ZF.js', 'dist/c-QGGS3677.js', 'dist/c-44P6CSPA.js', 'dist/c-R4YFYUAM.js', 'dist/c-NNH4VKF7.js', 'dist/c-DGP425TM.js', 'dist/c-ULY2FTJW.js', 'dist/c-PJYNJ26J.js', 'dist/c-VX5BQDOF.js', 'dist/c-TSPKJXR5.js', 'dist/c-MK5J7AWX.js', 'dist/c-5TMN5SIZ.js', 'dist/c-N5FSQQSO.js', 'dist/c-UVAKHVED.js', 'dist/c-FOPGLH6P.js', 'dist/c-3W24EKT7.js', 'dist/c-DW4AWM44.js', 'dist/c-YNTHKBTS.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
