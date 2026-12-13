/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-34zcyywz'/*CACHE*/;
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
  /*FILES*/ 'dist/c-7UPLZMZ4.js', 'dist/c-ICMJKKND.js', 'dist/c-5VCCVTXQ.js', 'dist/c-OAEMXGVH.js', 'dist/c-NJYD73QC.js', 'dist/c-M7QNASXK.js', 'dist/c-RRNIMQBC.js', 'dist/c-MS5JZWV6.js', 'dist/c-YPMTVNN7.js', 'dist/c-OESG4KHU.js', 'dist/c-233SP7FQ.js', 'dist/c-WZ2IQUSI.js', 'dist/c-CUSAIE4L.js', 'dist/c-SLYG6LZ5.js', 'dist/c-N3K5PLOL.js', 'dist/c-RHV2HOSH.js', 'dist/c-4FAIQMBJ.js', 'dist/c-GN4CM6P2.js', 'dist/c-DYGZOTOW.js', 'dist/c-SH3TBYDV.js', 'dist/c-VUF2AALK.js', 'dist/c-RRAUS6WE.js', 'dist/c-KPO3RM2Z.js', 'dist/c-VEP5X2CO.js', 'dist/c-PYUYLDGO.js', 'dist/c-FAO72OYD.js', 'dist/c-36PQPZQV.js', 'dist/c-LKU6ADMX.js', 'dist/c-O7PUMAL5.js', 'dist/c-QL7EBMCX.js', 'dist/c-QEXK6CCQ.js', 'dist/c-3CGOSOIY.js', 'dist/c-3M3CIYCW.js', 'dist/c-IKJODGDW.js', 'dist/c-5XTNVF7W.js', 'dist/c-ESF657JU.js', 'dist/c-C32X4SGS.js', 'dist/c-PMUFMDPY.js', 'dist/c-FKWVFSF6.js', 'dist/c-XRVENR7F.js', 'dist/c-PDTXGRUZ.js', 'dist/c-ZQDN7SFF.js', 'dist/c-WGPHY6Y6.js', 'dist/c-I7K6JL4L.js', 'dist/c-EJVXJHYL.js', 'dist/c-OGYAYYDF.js', 'dist/c-JDQAWTPG.js', 'dist/c-4S6F2RAP.js', 'dist/c-TS7ORC4Z.js', 'dist/c-V4YCYVSD.js', 'dist/c-GH2X4GWD.js', 'dist/c-QMSEQWLS.js', 'dist/c-TSAEBVGV.js', 'dist/c-KVVHRHOO.js', 'dist/c-3IUZUF5A.js', 'dist/c-HWUPDR6Y.js', 'dist/c-TECVL2KB.js', 'dist/c-OACFQDI2.js', 'dist/c-EOSSWNB3.js', 'dist/c-M25HF4I6.js', 'dist/c-FV32EGQF.js', 'dist/c-MHTEHEW3.js', 'dist/c-FVXE2TEL.js', 'dist/c-5T4KUEVF.js', 'dist/c-XIHCE75I.js', 'dist/c-XXGEXDYS.js', 'dist/c-YPW4TFCP.js', 'dist/c-3OI5NKKM.js', 'dist/c-RMQMQ3AM.js', 'dist/c-FMUIUYLO.js', 'dist/c-H7WDPLFW.js', 'dist/c-T24R437D.js', 'dist/c-Q2YQ3XW3.js', 'dist/c-NUZI34DU.js', 'dist/c-MNVOH7P3.js', 'dist/c-CNIEZATO.js', 'dist/c-KFKEMIQJ.js', 'dist/c-FR3244UR.js', 'dist/c-KO52KEXG.js', 'dist/c-HBUK77MY.js', 'dist/c-FEXSNPT7.js', 'dist/c-TNUL7KEW.js', 'dist/c-RJGQOSMW.js', 'dist/c-KDO5EXXX.js', 'dist/c-43DXW4NP.js', 'dist/c-HUS5MZ4M.js', 'dist/c-JWDUXXQA.js', 'dist/c-P6ZAOLN2.js', 'dist/c-XM3DPOEP.js', 'dist/c-G3XH633X.js', 'dist/c-DAMXP4NO.js', 'dist/c-75KPX5SD.js', 'dist/c-U5BVGAGS.js', 'dist/c-V2JMXYIH.js', 'dist/c-CCORUKEJ.js', 'dist/c-G7EN4A4V.js', 'dist/c-OCARQYZV.js', 'dist/c-JXOCQV26.js', 'dist/c-Z7RV355E.js', 'dist/c-MQSFAUYD.js', 'dist/c-VXAEZT6S.js', 'dist/c-FKCDB3O7.js', 'dist/c-D4AUMQEA.js', 'dist/c-OPZPS2JQ.js', 'dist/c-6VSVH5SX.js', 'dist/c-RE7ES2KB.js', 'dist/c-Z6BW6N3Q.js', 'dist/c-LJBIL735.js', 'dist/c-CCBLJHP2.js', 'dist/c-PZ6Z6DPB.js', 'dist/c-HZCC3IB5.js', 'dist/c-CEAXRRQB.js', 'dist/c-QIFRJAGO.js', 'dist/c-MKYSQFUR.js', 'dist/c-W2OYBOV2.js', 'dist/c-DM5QKXJC.js', 'dist/c-OS2YYVPT.js', 'dist/c-WN3Y6G6A.js', 'dist/c-LVK5TII7.js', 'dist/c-NJARVYWT.js', 'dist/c-JD4EP4I6.js', 'dist/c-3NPZFMAR.js', 'dist/c-NYNECMAD.js', 'dist/c-5AWTFGX3.js', 'dist/c-MO7SZ4EH.js', 'dist/c-H4YH7YSP.js', 'dist/c-DFPS2OST.js', 'dist/c-YTXICMXB.js', 'dist/c-SVKI6HIY.js', 'dist/c-UJIFH32H.js', 'dist/c-SK2K2OOZ.js', 'dist/c-YGJT6NWD.js', 'dist/c-ZV6PLWDO.js', 'dist/c-MWRHMSHY.js', 'dist/c-7QUF6BE4.js', 'dist/c-MQPEJJ2E.js', 'dist/c-AYATDUTO.js', 'dist/c-DSTUDREP.js', 'dist/c-UHRGN6G2.js', 'dist/c-T6KZBINE.js', 'dist/c-3Q2DUVHS.js', 'dist/c-4H56HHFT.js', 'dist/c-2PBOJYAK.js', 'dist/c-MNEUZY2C.js', 'dist/c-3CALBTNZ.js', 'dist/c-GOYHYDO6.js', 'dist/c-76ZUWBLT.js', 'dist/c-7ARSAY3Y.js', 'dist/c-AVXBS3Y6.js', 'dist/c-LNIY2CTM.js', 'dist/c-OFNZNG2N.js', 'dist/c-NW7AW5NY.js', 'dist/c-LQUHSH6L.js', 'dist/c-UDBR6HTN.js', 'dist/c-N5FT4UFS.js', 'dist/c-OQBJFJ4K.js', 'dist/a-34ZCYYWZ.js', 'dist/c-ZABHBFH4.js', 'dist/c-DZDT3KD2.js', 'dist/c-PWAIHNGS.js', 'dist/c-LOAOCYOG.js', 'dist/c-ZWX53WXC.js', 'dist/c-ASIT5FHK.js', 'dist/c-O63QXCYF.js', 'dist/c-TG5PCKUU.js', 'dist/c-OOI2I3MY.js', 'dist/c-FNVCZQAM.js', 'dist/c-OPE2T7D7.js', 'dist/c-SFP4BO5C.js', 'dist/c-C23XR4TD.js', 'dist/c-KHNWQJVL.js', 'dist/c-CHNQHOFW.js', 'dist/c-2Z4GOBMJ.js', 'dist/c-FKR77YVC.js', 'dist/c-OI7NMJU2.js', 'dist/c-JJHYN2CN.js', 'dist/c-U5NDH6GI.js', 'dist/c-JNRPQ7P5.js', 'dist/c-QBLNAWSO.js', 'dist/c-PNAXG5RH.js', 'dist/c-VKKWH25I.js', 'dist/c-IH4FP7JX.js', 'dist/c-RE62MTQW.js', 'dist/c-7OICTHWJ.js', 'dist/c-EZQ4FDOA.js', 'dist/c-SMMEDWFJ.js', 'dist/c-MOPYREYR.js', 'dist/c-ZUSEP7HI.js', 'dist/c-JJI5IHNA.js', 'dist/c-QNX2QPU5.js', 'dist/c-36WVFQZ5.js', 'dist/c-VKRQNRHM.js', 'dist/c-5YRKH2JA.js', 'dist/c-T2ZWJK24.js', 'dist/c-W6OMO7RF.js', 'dist/c-3F2US4UR.js', 'dist/c-SJFWPEE2.js', 'dist/c-HYHUIYJO.js', 'dist/c-MARBTHYQ.js', 'dist/c-B643CFMR.js', 'dist/c-JE7HEMFE.js', 'dist/c-NWAUSNDI.js', 'dist/c-RICJHBOS.js', 'dist/c-7XNLEOVN.js', 'dist/c-LUZZCO45.js', 'dist/c-OU6VDF6D.js', 'dist/c-4VPMYSAO.js', 'dist/c-KHC7XKLW.js', 'dist/c-3VBBQDHQ.js', 'dist/c-IQY3BFYL.js', 'dist/c-ZTOILRBB.js', 'dist/c-EQHK26XJ.js', 'dist/c-3YZRB5BO.js', 'dist/c-GGORCK5Y.js', 'dist/c-QBDULCGD.js', 'dist/c-7GAZFGFX.js', 'dist/c-Z3VHGUKP.js', 'dist/c-SIQL4RSY.js', 'dist/c-4DZR3N6J.js', 'dist/c-UVZTVDVL.js', 'dist/c-4LUBBFAX.js', 'dist/c-2TKS3KBE.js', 'dist/c-63ZLU2Q2.js', 'dist/c-BQLBNI2K.js', 'dist/c-HN6SHQ4M.js', 'dist/c-A5JPZVYM.js', 'dist/c-XVTAV4DE.js', 'dist/c-UCGDAWTK.js', 'dist/c-HVXXGNM3.js', 'dist/c-FTARCR5Z.js', 'dist/c-APUSTSHB.js', 'dist/c-4WRQLMJA.js', 'dist/c-N2ANZMQ6.js', 'dist/c-O24GAJ5D.js', 'dist/c-JDUGRJW6.js', 'dist/c-TIIPPQW6.js', 'dist/c-NAIRNKZY.js', 'dist/c-DPB573UA.js', 'dist/c-XMMZVZHX.js', 'dist/c-4VKSMSKN.js', 'dist/c-UEEKVCZS.js', 'dist/c-H33CDJMY.js', 'dist/c-27RPI34T.js', 'dist/c-7XBY5XXK.js', 'dist/c-BZKL5LD2.js', 'dist/c-SNIXIWHL.js', 'dist/c-2GN2ZQWC.js', 'dist/c-GUICQ2TX.js', 'dist/c-FUW5CPPN.js', 'dist/c-JXDHO6RH.js', 'dist/c-34UFXMUI.js', 'dist/c-R7KECD5H.js', 'dist/c-R3AO4H6R.js', 'dist/c-NZAXJ4UY.js', 'dist/c-B6RVEU4M.js', 'dist/c-EQ2GB7NY.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
