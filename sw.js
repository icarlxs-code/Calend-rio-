/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-763wnwhc'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-ETGUP2HC.js', 'dist/c-LW5GXFVG.js', 'dist/c-EIJZTIMN.js', 'dist/c-MKI5Q4NE.js', 'dist/c-4R4GRBAA.js', 'dist/c-2VBLI7Q5.js', 'dist/c-AV6DYOLT.js', 'dist/c-KZIE7Z54.js', 'dist/c-4G3UCU2Q.js', 'dist/c-JN5VORYW.js', 'dist/c-3U3VOC35.js', 'dist/c-EM3E44KT.js', 'dist/c-FB2EIVKP.js', 'dist/c-DSCHJRHG.js', 'dist/c-VPG5Y26H.js', 'dist/c-HKOFGNDB.js', 'dist/c-MXTCM5Q6.js', 'dist/c-JEMNSDLO.js', 'dist/c-5V3I427Q.js', 'dist/c-LRSZ4K7L.js', 'dist/c-HWVDXSQV.js', 'dist/c-M54J6ZN4.js', 'dist/c-SNPJKBGJ.js', 'dist/c-3XG2WKYW.js', 'dist/c-FCIFOGWV.js', 'dist/c-EVNM55UN.js', 'dist/c-G6JONNSO.js', 'dist/c-BPCESDPW.js', 'dist/c-BON62ASK.js', 'dist/c-EXHMD3PU.js', 'dist/c-RPO56NTS.js', 'dist/c-LPYNLXX4.js', 'dist/c-FN3ZKR7R.js', 'dist/c-SFLDPVDS.js', 'dist/c-KD7TZISJ.js', 'dist/c-V7OGVOKG.js', 'dist/c-XMXMPNKL.js', 'dist/c-67YW2CWG.js', 'dist/c-YGR6SGVC.js', 'dist/c-IOC4POSX.js', 'dist/c-P7VN2ZYF.js', 'dist/c-IYLR3BKU.js', 'dist/c-52DLFPTW.js', 'dist/c-ZKVAGD2H.js', 'dist/c-PQ6F24EO.js', 'dist/c-PSAYBXIO.js', 'dist/c-RMO7N24V.js', 'dist/c-S24S4KCQ.js', 'dist/c-3QKGWHP2.js', 'dist/c-LG6OMTT3.js', 'dist/c-W3VJKLLE.js', 'dist/c-BW4PQDH2.js', 'dist/c-INIL5OGM.js', 'dist/c-Z2XZ6G3P.js', 'dist/c-XYLILBXU.js', 'dist/c-J43BK54D.js', 'dist/c-64KLKRKG.js', 'dist/c-5DAHVHAZ.js', 'dist/c-DSGYLZWG.js', 'dist/c-V65GCW2Y.js', 'dist/c-KPMMFG6I.js', 'dist/c-7TR3RDTL.js', 'dist/c-OSXA546R.js', 'dist/c-R4AFD6S4.js', 'dist/c-ZUTSFMGR.js', 'dist/c-47KBL6KM.js', 'dist/c-O4ZZDFJ4.js', 'dist/c-VDJGI6TX.js', 'dist/c-GXUTVIMQ.js', 'dist/c-VNKFUNXW.js', 'dist/c-DBID3XQB.js', 'dist/c-3P4YXRJA.js', 'dist/c-BIR4QNC2.js', 'dist/c-XS76SME4.js', 'dist/c-VRFNY5JT.js', 'dist/c-35WXQSBK.js', 'dist/c-5KYQWRKB.js', 'dist/c-PZ4JDPKI.js', 'dist/c-V3OJNQRA.js', 'dist/c-Z7JEBXR2.js', 'dist/c-VVUR4RIW.js', 'dist/c-SCNZJWVX.js', 'dist/c-3VSYOKYK.js', 'dist/c-DF7ZKSIO.js', 'dist/c-VRMXONKK.js', 'dist/c-NVE7ZCRD.js', 'dist/c-NTDWFHGT.js', 'dist/c-SAAZYNEQ.js', 'dist/c-WQN5QHLL.js', 'dist/c-OUMBACRM.js', 'dist/c-UVQHJKOB.js', 'dist/c-DNZFIREQ.js', 'dist/c-3F3FIMRK.js', 'dist/c-DZVKPP5S.js', 'dist/c-DOA3HTRU.js', 'dist/c-4D4E425H.js', 'dist/c-PPHHYCSW.js', 'dist/c-LKVBCFBO.js', 'dist/c-M36OR67J.js', 'dist/c-UYD7FQGC.js', 'dist/c-FTNW2KN4.js', 'dist/c-M4736X3C.js', 'dist/c-KD2JYMM6.js', 'dist/c-MWR7UOQY.js', 'dist/c-JDVUJ525.js', 'dist/c-WXGTYCIA.js', 'dist/c-RCFU374G.js', 'dist/c-75OBT5CR.js', 'dist/c-2DQ2XU3G.js', 'dist/c-QOGY6HIC.js', 'dist/c-3H3TJKW3.js', 'dist/c-VU4QAOD5.js', 'dist/c-3TL63RIA.js', 'dist/c-GOKMX65G.js', 'dist/c-3L7GZ6MH.js', 'dist/c-325J7ONI.js', 'dist/c-NQTDZRLT.js', 'dist/c-JXIHYHE2.js', 'dist/c-NGV7BM5P.js', 'dist/c-VNXMHC7S.js', 'dist/c-QSE5HDFC.js', 'dist/c-RTB4MVLK.js', 'dist/c-MQ6ZWKJW.js', 'dist/c-UFELQFT2.js', 'dist/c-SFBQQIYR.js', 'dist/c-TY2RHP2X.js', 'dist/c-WYCT2JEM.js', 'dist/c-OXP4LZGK.js', 'dist/c-AIXNLS2W.js', 'dist/c-PLRNZFDX.js', 'dist/c-53JB663Z.js', 'dist/c-RSHNNFAH.js', 'dist/c-EUZ6XYSZ.js', 'dist/c-CFPUSFGR.js', 'dist/c-WWAMFOTZ.js', 'dist/c-UHTVBBV4.js', 'dist/c-PUOZCXPY.js', 'dist/c-MEHYNZ7R.js', 'dist/c-YG5EGR2N.js', 'dist/c-2HT4WRHH.js', 'dist/c-5U7KR4G6.js', 'dist/c-VDDY5Y3U.js', 'dist/c-R5LJEFUO.js', 'dist/c-JERQEWYN.js', 'dist/c-IX5OZC74.js', 'dist/c-3LCZ35SL.js', 'dist/c-SCFDF3GO.js', 'dist/c-XRDOXCQG.js', 'dist/c-54RYSIPT.js', 'dist/c-LVDJYVUU.js', 'dist/c-LO5NWX4Q.js', 'dist/c-MBBMOR4K.js', 'dist/c-4SNTQQTO.js', 'dist/c-3NNGG33F.js', 'dist/c-C55FQZ4C.js', 'dist/c-NVOADBHS.js', 'dist/a-763WNWHC.js', 'dist/c-ES3F5RN2.js', 'dist/c-O2A3BW4Y.js', 'dist/c-TXZZ4OH4.js', 'dist/c-FBRS6X3K.js', 'dist/c-C7YOPBR6.js', 'dist/c-E5LAKPP3.js', 'dist/c-3PF6FDXS.js', 'dist/c-7NV3FRNQ.js', 'dist/c-SPG2HPQI.js', 'dist/c-XDJI4XOH.js', 'dist/c-2FVPWNQW.js', 'dist/c-S5RSCAUF.js', 'dist/c-R4CXI5OP.js', 'dist/c-5WUJQ3FI.js', 'dist/c-XJXNCQ2X.js', 'dist/c-SGD6KX2S.js', 'dist/c-Q6KRVG6I.js', 'dist/c-URZV3BSV.js', 'dist/c-WEEUQAJB.js', 'dist/c-5Q42HXSH.js', 'dist/c-G22Q2O6G.js', 'dist/c-AMHCLFWR.js', 'dist/c-OBEOZXJS.js', 'dist/c-R2QR7FQ5.js', 'dist/c-PFNZGE4I.js', 'dist/c-LQ4M56HE.js', 'dist/c-LDIFJKMH.js', 'dist/c-UR3YCJCZ.js', 'dist/c-HWQGZJNI.js', 'dist/c-6F5PUSZY.js', 'dist/c-S5L7VKZN.js', 'dist/c-36H6Q4WG.js', 'dist/c-HLMQZZX3.js', 'dist/c-52NZASJU.js', 'dist/c-6H3X4E75.js', 'dist/c-MM35DMPF.js', 'dist/c-KVQ2AIPS.js', 'dist/c-F6GC3TWF.js', 'dist/c-7LBC6XBL.js', 'dist/c-BRDPGTIP.js', 'dist/c-BAQUYNHU.js', 'dist/c-KPLBPISJ.js', 'dist/c-ABAKV6PN.js', 'dist/c-LKRQYXWH.js', 'dist/c-IAOTBZDC.js', 'dist/c-ZLMUWWZ4.js', 'dist/c-GWNG4O7L.js', 'dist/c-Y6TBAVIU.js', 'dist/c-DPZMRO4S.js', 'dist/c-3A6WZRGP.js', 'dist/c-DONTOKNG.js', 'dist/c-GXTVBTQG.js', 'dist/c-AXSTHAJR.js', 'dist/c-CMKGGV7Q.js', 'dist/c-3FB3ODJD.js', 'dist/c-NE6KXMGA.js', 'dist/c-PEM74XAD.js', 'dist/c-F6CHQZ2U.js', 'dist/c-Q7LYLAMX.js', 'dist/c-4GYPFIYF.js', 'dist/c-2NBXT6AS.js', 'dist/c-GIWW53HR.js', 'dist/c-DWLPA7O4.js', 'dist/c-F6DW3ACQ.js', 'dist/c-RDGRN5YF.js', 'dist/c-MFQX4BLW.js', 'dist/c-JMJVQEN4.js', 'dist/c-OY2IRLUI.js', 'dist/c-DQTI4QAH.js', 'dist/c-6QJN46SO.js', 'dist/c-52GXXOOY.js', 'dist/c-5BVSHBER.js', 'dist/c-KSRYSWWF.js', 'dist/c-T6YH65UA.js', 'dist/c-HSKC4Z4C.js', 'dist/c-N3NX4NCW.js', 'dist/c-75G4J6M7.js', 'dist/c-PSORBNLN.js', 'dist/c-UDGU2O2L.js', 'dist/c-TU22L3UR.js', 'dist/c-B32XDX4T.js', 'dist/c-WGNT4T5J.js', 'dist/c-NOM6A4I6.js', 'dist/c-3RGTVAIN.js', 'dist/c-IG3VPMCV.js', 'dist/c-UIFC2CXO.js', 'dist/c-W5SFYLTF.js', 'dist/c-7KKRMCSM.js', 'dist/c-CHSSUHE7.js', 'dist/c-QQ23SVKP.js', 'dist/c-P2QWDSXN.js', 'dist/c-M5FO55UG.js', 'dist/c-5H5Q2ICE.js', 'dist/c-YAIIYYLW.js', 'dist/c-CPFHBRQL.js', 'dist/c-BTWHBYPJ.js', 'dist/c-2TPVHSJX.js', 'dist/c-QCYJBJWT.js', 'dist/c-MG3QOFOA.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
