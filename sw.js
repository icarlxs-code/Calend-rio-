/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-rirw56td'/*CACHE*/;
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
  /*FILES*/ 'dist/c-WSQACAS2.js', 'dist/c-UFTC6NCB.js', 'dist/c-NISDHQFF.js', 'dist/c-ZYEQRSHV.js', 'dist/c-3QZRIZGD.js', 'dist/c-VEKO34MW.js', 'dist/c-CCACOP76.js', 'dist/c-4V3VIUO5.js', 'dist/c-PQ3NKGGX.js', 'dist/c-73ACWG4S.js', 'dist/c-JIRGZGKC.js', 'dist/c-LN3MHCHQ.js', 'dist/c-LJRS3GAI.js', 'dist/c-3AZZX4CQ.js', 'dist/c-7EW3EPC7.js', 'dist/c-FVXUDTLT.js', 'dist/c-CC7X6H4Z.js', 'dist/c-OF7VKKLV.js', 'dist/c-YDROOLAU.js', 'dist/c-2OCBBYSP.js', 'dist/c-Z42IIEOO.js', 'dist/c-WLHDQMCW.js', 'dist/c-XHDP3I7E.js', 'dist/c-XVRGLTIF.js', 'dist/c-6H3Q5IMM.js', 'dist/c-6EJW6W3H.js', 'dist/c-UFELTCLY.js', 'dist/c-X3PXR72C.js', 'dist/c-LPREBKBD.js', 'dist/c-RYNUHN7N.js', 'dist/c-COLSN6VC.js', 'dist/c-PRBLKWIS.js', 'dist/c-GAH4OMUM.js', 'dist/c-3UPHIDUD.js', 'dist/c-77FQ5GXI.js', 'dist/c-OBKWPPFW.js', 'dist/c-D6NTVBJR.js', 'dist/c-LO3ZPADO.js', 'dist/c-75JEIGQY.js', 'dist/c-7YSITI4V.js', 'dist/c-4B6X6J5K.js', 'dist/c-LZHJVG35.js', 'dist/c-FP75ZBI6.js', 'dist/c-A2IT26O4.js', 'dist/c-WC4FX2VR.js', 'dist/c-RDX2X2BL.js', 'dist/c-IB24GZF3.js', 'dist/c-FBUP4BUJ.js', 'dist/c-3U2UKB2P.js', 'dist/c-ROH6GX6D.js', 'dist/c-PFIJ5Q64.js', 'dist/c-GJY5IH6T.js', 'dist/c-BBLVNH3S.js', 'dist/c-FAJNHLWA.js', 'dist/c-2QJ6MLNR.js', 'dist/c-S2TKLJVN.js', 'dist/c-SMCJIB6B.js', 'dist/c-4JYPSJ2F.js', 'dist/c-BT2DTUG5.js', 'dist/c-UIBKJEP5.js', 'dist/c-SEP5QL7G.js', 'dist/c-SANH7LNK.js', 'dist/c-JZXP7LLM.js', 'dist/c-5N23EM6V.js', 'dist/c-BTUTRYLY.js', 'dist/c-MUGNOCV3.js', 'dist/c-JVASM6BX.js', 'dist/c-IEU26UCY.js', 'dist/c-QH3ZHNTC.js', 'dist/c-ZDIE3GIZ.js', 'dist/c-X52KYGG4.js', 'dist/c-SYOKNAA5.js', 'dist/c-FAPJ3L2R.js', 'dist/c-M5UNRBQ5.js', 'dist/c-ZAS5LMFG.js', 'dist/c-UKAWAJ2Z.js', 'dist/c-45UCUNIP.js', 'dist/c-356A4WMQ.js', 'dist/c-6NRLJN7E.js', 'dist/c-GQZTPYQS.js', 'dist/c-RTEMVSZD.js', 'dist/c-657G7WT2.js', 'dist/c-VG3UZRK7.js', 'dist/c-CIUUTLWQ.js', 'dist/c-2HVXRJUS.js', 'dist/c-LGSAD2O4.js', 'dist/c-IAX2V7TN.js', 'dist/c-TP75PZIV.js', 'dist/c-CHUMMHMI.js', 'dist/c-XCEUIDD7.js', 'dist/c-MGG4KJCA.js', 'dist/c-WQGPIS6M.js', 'dist/c-CPDQVXRK.js', 'dist/c-ENWKILHZ.js', 'dist/c-RHOTQAMZ.js', 'dist/c-U56YPAYH.js', 'dist/c-RNTO5DPT.js', 'dist/c-JZOUR5YW.js', 'dist/c-TYLQLNPT.js', 'dist/c-OUXEYZLC.js', 'dist/c-WLLJS4BQ.js', 'dist/c-TVBR5WQ4.js', 'dist/c-5A5DSV7N.js', 'dist/c-B5SF35FW.js', 'dist/c-YSV6DVJJ.js', 'dist/c-TV5HXMSA.js', 'dist/c-UN6UCJVL.js', 'dist/c-2KGKJZG6.js', 'dist/c-LSYUXQYQ.js', 'dist/c-XCUDXDWU.js', 'dist/c-DY2VUZ7C.js', 'dist/c-I2P5LUNH.js', 'dist/c-QZRQOHXT.js', 'dist/c-MFFUHCU3.js', 'dist/c-ZDOEKE6L.js', 'dist/c-6C7SD556.js', 'dist/c-VPT37E7Q.js', 'dist/c-4SWIXUT5.js', 'dist/c-VKIOEEVS.js', 'dist/c-74BUURBQ.js', 'dist/c-2EVOEDBY.js', 'dist/c-RSOP7L6Z.js', 'dist/c-5IJMH7KM.js', 'dist/c-S2CL53HE.js', 'dist/c-NFIFGC7C.js', 'dist/c-27YG4RSX.js', 'dist/c-5VW64QKG.js', 'dist/c-CMRCMSMO.js', 'dist/c-ATUCBELK.js', 'dist/c-YUYWVULV.js', 'dist/c-4SKQNHIV.js', 'dist/c-XPV3Q3XU.js', 'dist/c-HYYD5HKN.js', 'dist/c-KZHWAHTX.js', 'dist/c-JRA6U6UN.js', 'dist/c-LCLMZLHO.js', 'dist/c-A7DOBPJY.js', 'dist/c-5MN57BRT.js', 'dist/c-LOVWCNUK.js', 'dist/c-6FQE2W2E.js', 'dist/c-5REXMCNC.js', 'dist/c-3E3WI74U.js', 'dist/c-YW6UM5HJ.js', 'dist/c-PRLEFL3V.js', 'dist/c-MUZWZS2L.js', 'dist/c-WQOAUHID.js', 'dist/c-OHRXKCSJ.js', 'dist/c-PEA4BYLI.js', 'dist/c-YV3EAKWD.js', 'dist/c-YHLBES5N.js', 'dist/c-75BTRC4Y.js', 'dist/c-HNUS42AZ.js', 'dist/c-BQ3GPB7A.js', 'dist/c-6LA2Z3VR.js', 'dist/c-6X7C7NVS.js', 'dist/a-RIRW56TD.js', 'dist/c-GIRYB5DD.js', 'dist/c-N3ASPISA.js', 'dist/c-BXAATU7I.js', 'dist/c-JHGRPYWR.js', 'dist/c-RQQC3OFO.js', 'dist/c-GOGJ4FS5.js', 'dist/c-64IDXWDU.js', 'dist/c-6QCEGVKA.js', 'dist/c-2TXPVW2B.js', 'dist/c-4KLJO7LJ.js', 'dist/c-KBUCEBS5.js', 'dist/c-UW43XRAT.js', 'dist/c-DSXOMZAL.js', 'dist/c-H3IUIZ7Y.js', 'dist/c-SBH5MYND.js', 'dist/c-ORUK2VEE.js', 'dist/c-IKA5AL5Z.js', 'dist/c-E43QSNXM.js', 'dist/c-HOLMJ5TE.js', 'dist/c-ACUDPGT6.js', 'dist/c-CQCV6C3H.js', 'dist/c-LZYGZ7DT.js', 'dist/c-Y7KBV5NX.js', 'dist/c-4GXHFUUV.js', 'dist/c-PM6CCDGT.js', 'dist/c-FBYPLMAA.js', 'dist/c-QG33G37X.js', 'dist/c-4UMKAVK5.js', 'dist/c-XDKALBIE.js', 'dist/c-6TSKGOCX.js', 'dist/c-YUZUERA4.js', 'dist/c-MQX7K7TF.js', 'dist/c-URZEBFQP.js', 'dist/c-ACKJMVDL.js', 'dist/c-G6CNXNZ4.js', 'dist/c-JZYOMQHR.js', 'dist/c-5I5QKLTJ.js', 'dist/c-3K4UTA3E.js', 'dist/c-WHODA7WZ.js', 'dist/c-AJ4JWNIF.js', 'dist/c-MHMTWZ4W.js', 'dist/c-7ICPOAVU.js', 'dist/c-MF7KDG4A.js', 'dist/c-CEG5X7C5.js', 'dist/c-U4ZQTI2T.js', 'dist/c-E4SID3EB.js', 'dist/c-5I4GY6NJ.js', 'dist/c-Y25UQJW6.js', 'dist/c-PISKTYS2.js', 'dist/c-XQIZAX2G.js', 'dist/c-PR2K3EGQ.js', 'dist/c-RYYIJ3WL.js', 'dist/c-UXOOCHDX.js', 'dist/c-7ZWKTYOL.js', 'dist/c-O35BQFKK.js', 'dist/c-CR73Y5MQ.js', 'dist/c-PBD5VW4H.js', 'dist/c-LWHVYX4N.js', 'dist/c-K3H6DA6R.js', 'dist/c-B43LAG3U.js', 'dist/c-33WQWXRH.js', 'dist/c-FN2DKNLA.js', 'dist/c-VGALI4CD.js', 'dist/c-NBJ64PHH.js', 'dist/c-7E5KIVTY.js', 'dist/c-XOAEK2B4.js', 'dist/c-TMSSVWUF.js', 'dist/c-KGE4L4LP.js', 'dist/c-RKKVZ6G5.js', 'dist/c-7IPYXCLI.js', 'dist/c-PFT4LNIF.js', 'dist/c-V3ZGKJXX.js', 'dist/c-ZSGECPT6.js', 'dist/c-TDF5SNOW.js', 'dist/c-QXFCKYTM.js', 'dist/c-IBXHK4GW.js', 'dist/c-HUUVJD5H.js', 'dist/c-OSRD7EOF.js', 'dist/c-VXMYV5D7.js', 'dist/c-Y4IPXF3X.js', 'dist/c-TO6NKW4D.js', 'dist/c-KDCNP34F.js', 'dist/c-F5ACDGDI.js', 'dist/c-5LI6RKRX.js', 'dist/c-X3ZR4OGJ.js', 'dist/c-Y7FFDY3K.js', 'dist/c-7H3WQQGR.js', 'dist/c-YRD6R4Z2.js', 'dist/c-KAJAT44G.js', 'dist/c-YLA4N2MC.js', 'dist/c-5Q6CYMOR.js', 'dist/c-AN4D6XFH.js', 'dist/c-2JTKT72C.js', 'dist/c-BH2R5OZY.js', 'dist/c-TOUIZZZS.js', 'dist/c-YHI2Y4JS.js', 'dist/c-5VZDIDGN.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
