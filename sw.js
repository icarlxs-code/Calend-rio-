/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-xv5as4kc'/*CACHE*/;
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
  /*FILES*/ 'dist/c-I7NDWMYP.js', 'dist/c-4ZLW74HC.js', 'dist/c-4SOKS4JY.js', 'dist/c-UCSTM7XU.js', 'dist/c-FSJR7SNS.js', 'dist/c-DJI62GBZ.js', 'dist/c-GVUFMSTG.js', 'dist/c-Y5TZYIN3.js', 'dist/c-273VN7S7.js', 'dist/c-WMTASE3V.js', 'dist/c-XXYNBHGI.js', 'dist/c-R5XXXQWV.js', 'dist/c-3OMGWTDH.js', 'dist/c-CALZRFOX.js', 'dist/c-P5NXJJ6E.js', 'dist/c-4EI4OCNC.js', 'dist/c-7QHGIHON.js', 'dist/c-HR6OXACV.js', 'dist/c-DPPBO5MV.js', 'dist/c-VS7I4WHR.js', 'dist/c-CKGWZBU2.js', 'dist/c-73DDNPTU.js', 'dist/c-2ZGTJEGC.js', 'dist/c-SXHCDVCR.js', 'dist/c-Q3KOXTUJ.js', 'dist/c-KSPSTC64.js', 'dist/c-7WFOKAP7.js', 'dist/c-GSABJUZH.js', 'dist/c-6WNVJKGI.js', 'dist/c-L5T7JRO4.js', 'dist/c-LITCNOBK.js', 'dist/c-7FOOSZ3T.js', 'dist/c-RSZF4TLX.js', 'dist/c-AP4GDGZI.js', 'dist/c-L2O6RLE2.js', 'dist/c-OG6L5PCJ.js', 'dist/c-M6CYWOSF.js', 'dist/c-DWFR6W6A.js', 'dist/c-OOFBB23X.js', 'dist/c-2OT5XOF7.js', 'dist/c-FEJQ4SEH.js', 'dist/c-NA52FYSQ.js', 'dist/c-RYPI5X4X.js', 'dist/c-NT5JKLZ2.js', 'dist/c-ANG36UHN.js', 'dist/c-F63XCK2P.js', 'dist/c-P4BYCGNZ.js', 'dist/c-GSNTGXHT.js', 'dist/c-KKTJ75GJ.js', 'dist/c-IJRT4W7M.js', 'dist/c-D2FMYP6J.js', 'dist/c-LOZ2GDS7.js', 'dist/c-TQAQOHG4.js', 'dist/c-ZTXMWXLC.js', 'dist/c-NNWE4ZHE.js', 'dist/c-MBVPHFBO.js', 'dist/c-GBDOCXIE.js', 'dist/c-S2JCFG53.js', 'dist/c-BGN27WFQ.js', 'dist/c-EH2GM4FG.js', 'dist/c-VAYOO4OX.js', 'dist/c-BPTUDEQY.js', 'dist/c-7OYMABXR.js', 'dist/c-4BF4WW5K.js', 'dist/c-VB2OROV4.js', 'dist/c-NK65LRIG.js', 'dist/c-DXCYWCL3.js', 'dist/c-NXF4ZGRL.js', 'dist/c-2VHWIAA5.js', 'dist/c-56TL2KKR.js', 'dist/c-RFUV5XKD.js', 'dist/c-TXRTSSYP.js', 'dist/c-QVKTUOBW.js', 'dist/c-GQWTMHEF.js', 'dist/c-DBXCQSWE.js', 'dist/c-DLLQ7PWL.js', 'dist/c-OHZKGR3V.js', 'dist/c-DZDYUFTW.js', 'dist/c-BKRQKATN.js', 'dist/c-CNAQZ2UB.js', 'dist/c-H7G4RQTP.js', 'dist/c-P5KENOIM.js', 'dist/c-XM2AYAB4.js', 'dist/c-W3PMWVKT.js', 'dist/c-GB5EYUA3.js', 'dist/c-RRWNKPPX.js', 'dist/c-ODMR5XMO.js', 'dist/c-SF4JA37J.js', 'dist/c-Q47CW4AF.js', 'dist/c-B3ADYHSX.js', 'dist/c-OX7RKD6G.js', 'dist/c-VNYUVWVS.js', 'dist/c-LN2UAC74.js', 'dist/c-RJ7IPPDA.js', 'dist/c-E533JIRE.js', 'dist/c-HF2MRNOW.js', 'dist/c-MLFAS7RR.js', 'dist/c-A47WP63Y.js', 'dist/c-ONF3R6BH.js', 'dist/c-R5MQFNOM.js', 'dist/c-3NFWXJJU.js', 'dist/c-VWTYG64K.js', 'dist/c-PQ3CWOAT.js', 'dist/c-6B2CSWLJ.js', 'dist/c-AZKPOGHZ.js', 'dist/c-CP7HPQYV.js', 'dist/c-7K7NAAAO.js', 'dist/c-4RHFSQU7.js', 'dist/c-ETXJDPDT.js', 'dist/c-PZZQUFBG.js', 'dist/c-J5H2A5OO.js', 'dist/c-RAPIA3NW.js', 'dist/c-CHSMT56P.js', 'dist/c-U4JDXM6M.js', 'dist/c-U42BQNYL.js', 'dist/c-H6DVIF2B.js', 'dist/c-RQKI3XXR.js', 'dist/c-VXCNYLQ2.js', 'dist/c-JSITT5DO.js', 'dist/c-C4GFR6XR.js', 'dist/c-BRDO27WG.js', 'dist/c-6HBE36RD.js', 'dist/c-22GRKSXX.js', 'dist/c-JML24STD.js', 'dist/c-2OVRDJFV.js', 'dist/c-XAIM7DP5.js', 'dist/c-EVP7GGC2.js', 'dist/c-3VBIIHWW.js', 'dist/c-PXGWH4RJ.js', 'dist/c-4URP6QHY.js', 'dist/c-FDDBSY6J.js', 'dist/c-AMFNOSMV.js', 'dist/c-IZ3WYOWN.js', 'dist/c-U4Y23TDC.js', 'dist/c-47V46UEK.js', 'dist/c-Z53YATBA.js', 'dist/c-3STFZU65.js', 'dist/c-Y6CZHYVI.js', 'dist/c-Q5QUMJGH.js', 'dist/c-4BZMFIJR.js', 'dist/c-ZVKJ6AKV.js', 'dist/c-66ZI4G3M.js', 'dist/c-JCUTB64Z.js', 'dist/c-ILKK7XRI.js', 'dist/c-RMEIPXMO.js', 'dist/c-5LCFFWZF.js', 'dist/c-7UGEVDDS.js', 'dist/c-EZ7BULFM.js', 'dist/c-6RYYCSQA.js', 'dist/c-RJ7X4GW2.js', 'dist/c-QK5RCNWS.js', 'dist/c-6UX7XBFA.js', 'dist/c-WNH26RFU.js', 'dist/c-NEDZ57TP.js', 'dist/c-G6LOKDZ7.js', 'dist/c-W2YER5PU.js', 'dist/c-TYGNYYGC.js', 'dist/c-I2VOCGY4.js', 'dist/c-MH3J2PYR.js', 'dist/a-XV5AS4KC.js', 'dist/c-4ZFIRIJK.js', 'dist/c-JK42YANK.js', 'dist/c-P5WFPZI3.js', 'dist/c-G3U22COG.js', 'dist/c-B75YS6QQ.js', 'dist/c-47GQ3XHE.js', 'dist/c-B5BYAHH3.js', 'dist/c-7HISUQUF.js', 'dist/c-4UDNE6KU.js', 'dist/c-TRMKTECE.js', 'dist/c-OC7CMHUU.js', 'dist/c-DVOAIIDT.js', 'dist/c-YJNK2Z7F.js', 'dist/c-LYONGUXZ.js', 'dist/c-GDWNCGS2.js', 'dist/c-ZPKM3ZB2.js', 'dist/c-HLOFHCJ4.js', 'dist/c-J4DIGRMT.js', 'dist/c-Z2GJDJS7.js', 'dist/c-DRYE732N.js', 'dist/c-AT4OGUXS.js', 'dist/c-ZO2RHX73.js', 'dist/c-FOYACLDI.js', 'dist/c-ZMGCGQ5L.js', 'dist/c-6E7WHX5F.js', 'dist/c-WT6RN34V.js', 'dist/c-EKX4SWYV.js', 'dist/c-7F56PBPZ.js', 'dist/c-WDQDELE7.js', 'dist/c-DBTGZXXG.js', 'dist/c-ZLBTGFUX.js', 'dist/c-24BK36AE.js', 'dist/c-ROIXR5QV.js', 'dist/c-2H3FPT4W.js', 'dist/c-G7TGV66F.js', 'dist/c-2SYDSLSA.js', 'dist/c-YTHWKLA7.js', 'dist/c-FNK2Q2O6.js', 'dist/c-YWOVXKWM.js', 'dist/c-JYLXEM2H.js', 'dist/c-B5QB6FT5.js', 'dist/c-RBJ4XDN4.js', 'dist/c-VTBYVTO4.js', 'dist/c-EUFSLRI7.js', 'dist/c-OBKISYQ4.js', 'dist/c-RFOHH7T2.js', 'dist/c-CODDEJKE.js', 'dist/c-7NQXDJ2F.js', 'dist/c-RULDHJME.js', 'dist/c-G6KUOPHB.js', 'dist/c-VMI2O4SD.js', 'dist/c-534WFCM7.js', 'dist/c-BWZI3LMZ.js', 'dist/c-YGBUQLJO.js', 'dist/c-NDEHNFCX.js', 'dist/c-V6ETW4Y5.js', 'dist/c-UEAJLQX5.js', 'dist/c-EWFRBQKY.js', 'dist/c-EYTBMUVC.js', 'dist/c-QYC3M6HW.js', 'dist/c-BQ554ORK.js', 'dist/c-PV7LNI2E.js', 'dist/c-BC2NVTRS.js', 'dist/c-FMRVUC5W.js', 'dist/c-7RU7HDSU.js', 'dist/c-WR4ZF74A.js', 'dist/c-HBFT77RJ.js', 'dist/c-7QZ7IDBH.js', 'dist/c-DEUKTYV6.js', 'dist/c-5SXP36XK.js', 'dist/c-64AKVZLI.js', 'dist/c-74JMAKFQ.js', 'dist/c-4HYNUOHL.js', 'dist/c-5AICNNX7.js', 'dist/c-YDEIY4GG.js', 'dist/c-5TTOMHGP.js', 'dist/c-HSLTVTVU.js', 'dist/c-F3BANQPF.js', 'dist/c-OZLNUFIV.js', 'dist/c-A6G7SXDA.js', 'dist/c-X5QOVEWY.js', 'dist/c-DO5UXWOY.js', 'dist/c-AQFBBFYH.js', 'dist/c-B6CIHLBH.js', 'dist/c-5NZHICNY.js', 'dist/c-YEXHPC5T.js', 'dist/c-MTTNU2BU.js', 'dist/c-25MZ2KYT.js', 'dist/c-TJSFXBDA.js', 'dist/c-I6RSABP5.js', 'dist/c-EGJ4HRZX.js', 'dist/c-NPSGENQJ.js', 'dist/c-Z4B665RY.js', 'dist/c-SKA46X7G.js', 'dist/c-LQBS4SCB.js', 'dist/c-RZXYH7GZ.js', 'dist/c-HE3WWGIO.js', 'dist/c-FAPBLPXA.js', 'dist/c-MEJ6UIZX.js', 'dist/c-J26CSYA4.js', 'dist/c-UL54LYVW.js', 'dist/c-VHKB3DIW.js', 'dist/c-CTLFUPBB.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
