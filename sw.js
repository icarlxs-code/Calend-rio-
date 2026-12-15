/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-edu424a3'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/visual-novo.min.css', 'css/divertido.min.css', 'css/v4.min.css', 'media/lp/snh-acena.webp', 'media/lp/snh-surpreso.webp', 'media/lp/snh-comemora.webp', 'media/lp/snh-danca.webp', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-6HYDDPHR.js', 'dist/c-IQDQI3XP.js', 'dist/c-IVHZTYQF.js', 'dist/c-M24P627O.js', 'dist/c-BTVM2FWQ.js', 'dist/c-XL3B2CDN.js', 'dist/c-PQDVLPKF.js', 'dist/c-7IJ6HCFS.js', 'dist/c-OONYOVNG.js', 'dist/c-A6MPS46B.js', 'dist/c-7AEMNJWF.js', 'dist/c-TR3SVBNB.js', 'dist/c-6VVQN6CN.js', 'dist/c-6TVFRM4P.js', 'dist/c-ALPNLHJF.js', 'dist/c-WNHR4ROO.js', 'dist/c-MNKMDYQZ.js', 'dist/c-OBIC7KFT.js', 'dist/c-HNYPFYKB.js', 'dist/c-OYYN3KIE.js', 'dist/c-OAYPCYTD.js', 'dist/c-6KZQSUSX.js', 'dist/c-PWSSES5Y.js', 'dist/c-L5SUIQVV.js', 'dist/c-LXRWWZYC.js', 'dist/c-AZ7767YF.js', 'dist/c-2IYUOGDW.js', 'dist/c-Q4M3OYEF.js', 'dist/c-A7XVHRIX.js', 'dist/c-GV2H272T.js', 'dist/c-GQLJI5Q2.js', 'dist/c-OALYDZZS.js', 'dist/c-OXST4JPJ.js', 'dist/c-CTSBPZDD.js', 'dist/c-DWJEGE2V.js', 'dist/c-Q3U7NKTD.js', 'dist/c-2NLYCXPV.js', 'dist/c-XQDDACMK.js', 'dist/c-CKHKSN5G.js', 'dist/c-DKBO74HN.js', 'dist/c-PQOPGGER.js', 'dist/c-3BZZ7SZH.js', 'dist/c-YKWMPDME.js', 'dist/c-LXUNRRVR.js', 'dist/c-JL4RRK3W.js', 'dist/c-HVFDOGR3.js', 'dist/c-KQTXJAT4.js', 'dist/c-4OFJH6C2.js', 'dist/c-3QWSRHFK.js', 'dist/c-QR7LUXX4.js', 'dist/c-SRFR4GZ7.js', 'dist/c-RMTEI4VB.js', 'dist/c-4ODDD2AB.js', 'dist/c-VBQ6KAHP.js', 'dist/c-FYEJ3WCL.js', 'dist/c-E7Y3LEBH.js', 'dist/c-IQJ7FF75.js', 'dist/c-3BJ2OJZC.js', 'dist/c-24VONCMH.js', 'dist/c-L6WACT4H.js', 'dist/c-X4URNKXE.js', 'dist/c-APBGRQ5N.js', 'dist/c-GP7SO5QR.js', 'dist/c-W7IKZPYK.js', 'dist/c-DNEUUCCU.js', 'dist/c-XSBJI4NG.js', 'dist/c-XN6ZTGCH.js', 'dist/c-2SUXSAZB.js', 'dist/c-RIRXZ57J.js', 'dist/c-MAQSCMV7.js', 'dist/c-MMENLSVG.js', 'dist/c-JTMCUMKS.js', 'dist/c-JJWGXRWW.js', 'dist/c-TGM5MOMR.js', 'dist/c-TMO2F7OJ.js', 'dist/c-GB3E4VWC.js', 'dist/c-AZLM3Y7S.js', 'dist/c-IT4WCZQD.js', 'dist/c-JPV3X4ZA.js', 'dist/c-MA4SM7CI.js', 'dist/c-IXEEMNI5.js', 'dist/c-J55S7PFW.js', 'dist/c-35HGH2WY.js', 'dist/c-EUGFGOX2.js', 'dist/c-QHVY3LKP.js', 'dist/c-7YFI3UDR.js', 'dist/c-QZF2XTG2.js', 'dist/c-CAAXUM2O.js', 'dist/c-5QRW4IVS.js', 'dist/c-IKIPJDVW.js', 'dist/c-ZAATHTFW.js', 'dist/c-NBPFQDYU.js', 'dist/c-KGZWNKGI.js', 'dist/c-EIML66UH.js', 'dist/c-3TMYSAC2.js', 'dist/c-B3HHQHVY.js', 'dist/c-QZHCFXDO.js', 'dist/c-WN2N3HKI.js', 'dist/c-4ACVJPZT.js', 'dist/c-SGDGV6HU.js', 'dist/c-UDWQIMPP.js', 'dist/c-C4ZOWLQC.js', 'dist/c-AKYK5NQF.js', 'dist/c-574W6ZJT.js', 'dist/c-5Y3IFPWF.js', 'dist/c-J7AED6MH.js', 'dist/c-YLOI7CQO.js', 'dist/c-SJQY3TNN.js', 'dist/c-4AX5XFJT.js', 'dist/c-VVYYRXUT.js', 'dist/c-WE5OIEMC.js', 'dist/c-I4DC2CEH.js', 'dist/c-JOZOVAAH.js', 'dist/c-Q4P5ZTFF.js', 'dist/c-SXF5SMGM.js', 'dist/c-ZQFNBIUD.js', 'dist/c-QBDA275K.js', 'dist/c-UF2DSVKU.js', 'dist/c-P36C7V6S.js', 'dist/c-XIABULRE.js', 'dist/c-4YIXPYNI.js', 'dist/c-LWHYMRN6.js', 'dist/c-V2V6I7P4.js', 'dist/c-IUKPKWF7.js', 'dist/c-IBGNHYJZ.js', 'dist/c-EDOSPQTM.js', 'dist/c-CDIQ6VUS.js', 'dist/c-A2ECDA27.js', 'dist/c-PXCRDCYL.js', 'dist/c-TN55KB2C.js', 'dist/c-TK7WUZWL.js', 'dist/c-NZBFNHBZ.js', 'dist/c-2FYZJ5DO.js', 'dist/c-4AV6GWYE.js', 'dist/c-5FS7URUT.js', 'dist/c-AMZ2RKLI.js', 'dist/c-TJUZPHXI.js', 'dist/c-6TSK24FT.js', 'dist/c-637KGCCO.js', 'dist/c-VWEW2OEL.js', 'dist/c-IZEFH7HX.js', 'dist/c-2J7I7WV2.js', 'dist/c-ZHLWXXMR.js', 'dist/c-VOHNIIL6.js', 'dist/c-FIW64ADN.js', 'dist/c-23M5PHHV.js', 'dist/c-VATFS6SJ.js', 'dist/c-PGOEI37B.js', 'dist/c-GSWSVFWH.js', 'dist/c-N5N73AWH.js', 'dist/c-YR5B5J2I.js', 'dist/c-WAKE6IT2.js', 'dist/c-ZKW7US67.js', 'dist/c-4WZWNS2E.js', 'dist/c-TKBE436L.js', 'dist/c-FVRIQCRR.js', 'dist/c-QZEGPG5N.js', 'dist/c-LEDTIMGT.js', 'dist/a-EDU424A3.js', 'dist/c-SLRME7YW.js', 'dist/c-5W64BFM4.js', 'dist/c-GTGV2HLZ.js', 'dist/c-2PFELTIL.js', 'dist/c-MKTNZZHT.js', 'dist/c-4ZLNVSTH.js', 'dist/c-YS7M65TR.js', 'dist/c-6AVZLXHG.js', 'dist/c-RTBKAJ7I.js', 'dist/c-2FX74YD4.js', 'dist/c-A32QCOPA.js', 'dist/c-VP7YDDYA.js', 'dist/c-U22E3D5C.js', 'dist/c-UADZ3MAR.js', 'dist/c-MQ3PYLLJ.js', 'dist/c-QCO45ULR.js', 'dist/c-B6I2RIXG.js', 'dist/c-A7OR6O7Y.js', 'dist/c-2DKXQ53I.js', 'dist/c-RKPENPIK.js', 'dist/c-3T5OMIQW.js', 'dist/c-2AJKVXSE.js', 'dist/c-7UMLOIWZ.js', 'dist/c-23DQ6LN5.js', 'dist/c-DEWH4K4M.js', 'dist/c-TDDOIOU6.js', 'dist/c-CK5TQPJK.js', 'dist/c-KKVEAAWD.js', 'dist/c-LIDG3626.js', 'dist/c-TR5335BN.js', 'dist/c-P7KUIDHI.js', 'dist/c-L7Q3D2OE.js', 'dist/c-FWWPHAR4.js', 'dist/c-GSHRVRSU.js', 'dist/c-OKSX2KIF.js', 'dist/c-LBW6ULQZ.js', 'dist/c-CC77IJSI.js', 'dist/c-PXRKM3Z3.js', 'dist/c-NOWK4INE.js', 'dist/c-FPFVVHNK.js', 'dist/c-6NWCJ2HO.js', 'dist/c-4SEBHCA7.js', 'dist/c-5I2NPKXF.js', 'dist/c-GYWW57EP.js', 'dist/c-7RC6UMDS.js', 'dist/c-AUXGVE44.js', 'dist/c-X5ZZFT6N.js', 'dist/c-YLDKADR5.js', 'dist/c-SVCHHBT5.js', 'dist/c-C6SYKCCR.js', 'dist/c-IFJTVFVD.js', 'dist/c-5VCBK426.js', 'dist/c-HYBU25QG.js', 'dist/c-3DSLF3D7.js', 'dist/c-5C52EA3A.js', 'dist/c-CXGMSZ3F.js', 'dist/c-6K4BN6AX.js', 'dist/c-2GENXBVN.js', 'dist/c-5MP5O33U.js', 'dist/c-F7X7OJOQ.js', 'dist/c-VDYRON6C.js', 'dist/c-XNFES33B.js', 'dist/c-WA2QVVG6.js', 'dist/c-OGJGMNDK.js', 'dist/c-2MUYZYGZ.js', 'dist/c-CJIXQ5RH.js', 'dist/c-Z6LAGOZE.js', 'dist/c-ROM2TZAW.js', 'dist/c-DIOOTGW4.js', 'dist/c-53HILVIR.js', 'dist/c-S6SSWKAR.js', 'dist/c-K4DZNT2X.js', 'dist/c-B7WC4EOK.js', 'dist/c-HUHD2DQ4.js', 'dist/c-ZA6LM7RH.js', 'dist/c-TXBPJB25.js', 'dist/c-65SWP7EB.js', 'dist/c-O4EMHEQF.js', 'dist/c-OR6VWCYN.js', 'dist/c-S423MYPO.js', 'dist/c-QI7OV56F.js', 'dist/c-UP25DL3W.js', 'dist/c-IFWSNGOJ.js', 'dist/c-ELUU6BR5.js', 'dist/c-FNCNGXS5.js', 'dist/c-CIJIJB2R.js', 'dist/c-VFEF7A7E.js', 'dist/c-EPXNFU5Q.js', 'dist/c-C5HAG2VW.js', 'dist/c-PUQL42TP.js', 'dist/c-5Z7DVOFR.js', 'dist/c-M2QC74O4.js', 'dist/c-2UTE7ZNV.js', 'dist/c-H5M4Y2EO.js', 'dist/c-TSP6AZ43.js', 'dist/c-OCNK3GYZ.js', 'dist/c-VIV7RNWT.js', 'dist/c-APXRDTND.js', 'dist/c-7VEZPTCY.js', 'dist/c-LT4K22TR.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
