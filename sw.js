/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-hltkyxrw'/*CACHE*/;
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
  /*FILES*/ 'dist/c-KJXRFOTM.js', 'dist/c-I2LFOQDW.js', 'dist/c-P7X4KQ4U.js', 'dist/c-MOHS6PBB.js', 'dist/c-CRUOCQ3R.js', 'dist/c-WXJLV5RZ.js', 'dist/c-IGX2YQOG.js', 'dist/c-VZW6XDKC.js', 'dist/c-5DX7PBCH.js', 'dist/c-ZQQP7QP5.js', 'dist/c-JJTEWXIR.js', 'dist/c-QP2RLUCP.js', 'dist/c-6NNWF4VX.js', 'dist/c-HRT6SQQ7.js', 'dist/c-F45IYSX4.js', 'dist/c-XEEUYMYO.js', 'dist/c-7IJI4FYN.js', 'dist/c-75Z7XI5X.js', 'dist/c-44HG3GC7.js', 'dist/c-RBQ44R2N.js', 'dist/c-ATB3GXTQ.js', 'dist/c-4JSV4SLP.js', 'dist/c-QDKGEBZA.js', 'dist/c-X3AQUCTF.js', 'dist/c-SC3DAXHO.js', 'dist/c-GLJPFJHL.js', 'dist/c-YV5JOUUJ.js', 'dist/c-Y4FKS2AI.js', 'dist/c-MDKULLOH.js', 'dist/c-I3NYB2UB.js', 'dist/c-YMRHH6YV.js', 'dist/c-WONJK353.js', 'dist/c-476DEAYT.js', 'dist/c-5CN4GO2R.js', 'dist/c-XHPQ4NER.js', 'dist/c-L3UIY7SL.js', 'dist/c-DTQUKZN3.js', 'dist/c-ONWBJOY6.js', 'dist/c-DS75TJET.js', 'dist/c-KUMGTT7E.js', 'dist/c-E5ACT5IP.js', 'dist/c-EOR3VASL.js', 'dist/c-Y23CHWVD.js', 'dist/c-UKCVD6KK.js', 'dist/c-YOUIDKRG.js', 'dist/c-2BAUZGJF.js', 'dist/c-SANQI76P.js', 'dist/c-6QWPNAIF.js', 'dist/c-PSFCCSW6.js', 'dist/c-ABXPMOM7.js', 'dist/c-F4TBLVTU.js', 'dist/c-DWVSYNF7.js', 'dist/c-3CTAWNGT.js', 'dist/c-U6IUVEI5.js', 'dist/c-6PII5IME.js', 'dist/c-DL53SEZ3.js', 'dist/c-B4AMPO7A.js', 'dist/c-IZCLKTPV.js', 'dist/c-JWSM3CBF.js', 'dist/c-MJYMEW4L.js', 'dist/c-3YTIAC2G.js', 'dist/c-OTT3F543.js', 'dist/c-SRNU3M3A.js', 'dist/c-E76QKY7P.js', 'dist/c-KVH2EM27.js', 'dist/c-4YHHLHXV.js', 'dist/c-IQYAXENL.js', 'dist/c-AG4HM56B.js', 'dist/c-QJLLIXK7.js', 'dist/c-G54DLZDR.js', 'dist/c-TRHQE2ND.js', 'dist/c-7GWAQA75.js', 'dist/c-CH3OHZVJ.js', 'dist/c-3QHMA7JG.js', 'dist/c-IZQL6RKP.js', 'dist/c-KNGAUWP3.js', 'dist/c-CYL6ZT3J.js', 'dist/c-J6APA7RB.js', 'dist/c-Z6HVRIAF.js', 'dist/c-5GNNPDYG.js', 'dist/c-BK2XLLGH.js', 'dist/c-35MSWTG2.js', 'dist/c-GDUJDNRD.js', 'dist/c-357SVPJH.js', 'dist/c-OK57JDN7.js', 'dist/c-7V3FEHXV.js', 'dist/c-AJ2SF4EO.js', 'dist/c-ARW5X3DZ.js', 'dist/c-K7ESNPRV.js', 'dist/c-5X3IIGOJ.js', 'dist/c-2N7TYDRC.js', 'dist/c-6D6RJIOQ.js', 'dist/c-DRRH5ELC.js', 'dist/c-57KPQI6A.js', 'dist/c-LLSVYD3Z.js', 'dist/c-JI7JVHLO.js', 'dist/c-PZWMADSF.js', 'dist/c-J5BEHN7G.js', 'dist/c-43DMRQ6L.js', 'dist/c-MHST45XI.js', 'dist/c-YPIXK4OE.js', 'dist/c-VOU7FUFJ.js', 'dist/c-2JMIEQSC.js', 'dist/c-Z5VF3K5O.js', 'dist/c-SX5INHTE.js', 'dist/c-74ACVKMO.js', 'dist/c-D6BTJ3VO.js', 'dist/c-CNX5DQJ4.js', 'dist/c-7YB267IO.js', 'dist/c-IJ2LUDWY.js', 'dist/c-BZ7ZPLU2.js', 'dist/c-IZANBTJ6.js', 'dist/c-J4LKZ7OM.js', 'dist/c-D6JN6YH5.js', 'dist/c-ZUH534U3.js', 'dist/c-KYYTX2SC.js', 'dist/c-VWZJPK5W.js', 'dist/c-V3OFB6YX.js', 'dist/c-NQ5QBFMG.js', 'dist/c-XWOSZU6B.js', 'dist/c-5FHBUR5M.js', 'dist/c-FNSAMJQH.js', 'dist/c-R7SJBQJV.js', 'dist/c-LPQ4HKXE.js', 'dist/c-BH6UP5GO.js', 'dist/c-HPXAT7AS.js', 'dist/c-VKU2QAOW.js', 'dist/c-GDZSOANL.js', 'dist/c-GGBN4MZR.js', 'dist/c-HHSEQS3A.js', 'dist/c-DHWJ2F5J.js', 'dist/c-32X7MAA5.js', 'dist/c-D7LC65BF.js', 'dist/c-B4XSWY4F.js', 'dist/c-2NE7T2S3.js', 'dist/c-43KDTM6W.js', 'dist/c-3QZQG2LF.js', 'dist/c-HYWKIH5E.js', 'dist/c-2WBIKDFN.js', 'dist/c-QWOAC4SQ.js', 'dist/c-AFSJJPQG.js', 'dist/c-BNFVWQK4.js', 'dist/c-IE33PZT5.js', 'dist/c-75FWIXAK.js', 'dist/c-SJ5JIZXA.js', 'dist/c-4WUQJG43.js', 'dist/c-U25LLNZN.js', 'dist/c-YF6WUZKB.js', 'dist/c-4H4EDXRI.js', 'dist/c-3IN7G6WK.js', 'dist/c-SKF2T4JT.js', 'dist/c-ELIZKFOL.js', 'dist/c-PNQND3FZ.js', 'dist/c-BYE5KL5V.js', 'dist/c-ADSJRXYD.js', 'dist/c-DKV7N236.js', 'dist/c-6QCQMPUO.js', 'dist/c-34AHSFHG.js', 'dist/c-VJCU2CSW.js', 'dist/c-Y4UF4WQO.js', 'dist/c-W2WQHN5S.js', 'dist/c-KX22C447.js', 'dist/a-HLTKYXRW.js', 'dist/c-5FWEYARE.js', 'dist/c-5YM3WROW.js', 'dist/c-3H67ENRI.js', 'dist/c-4HRQMNSQ.js', 'dist/c-2YG34Z4K.js', 'dist/c-PAGYQONO.js', 'dist/c-U3KR6FOI.js', 'dist/c-OGUAIQUN.js', 'dist/c-EMBAAFGY.js', 'dist/c-OOBFO264.js', 'dist/c-E2AGN5TM.js', 'dist/c-JSQDIQRW.js', 'dist/c-Z3L2VNOV.js', 'dist/c-C2OSVIVW.js', 'dist/c-LV64NUJC.js', 'dist/c-DLEVR2CN.js', 'dist/c-5APIUDT5.js', 'dist/c-4OPPXVK5.js', 'dist/c-SY6TJLQW.js', 'dist/c-XRREMFQR.js', 'dist/c-AOUPZFF7.js', 'dist/c-GK55FFHV.js', 'dist/c-SVEPGKRW.js', 'dist/c-OSVCSBVE.js', 'dist/c-NIVU562L.js', 'dist/c-O7JS4GCK.js', 'dist/c-TW5OQUVS.js', 'dist/c-L27QCWVQ.js', 'dist/c-QW7CS4MV.js', 'dist/c-6EPUMQQX.js', 'dist/c-TIDT2R4R.js', 'dist/c-53BZMAPL.js', 'dist/c-DD2CMJKE.js', 'dist/c-XHMQEURB.js', 'dist/c-3SLQPKNE.js', 'dist/c-4EYUT34W.js', 'dist/c-YDYG6NTI.js', 'dist/c-KTF7BGQ7.js', 'dist/c-OKHSNIUJ.js', 'dist/c-HWZVP5TI.js', 'dist/c-3HEJDLVQ.js', 'dist/c-4LUHX5AN.js', 'dist/c-HHEZBNWE.js', 'dist/c-E2GC6YV3.js', 'dist/c-ZXRPPATV.js', 'dist/c-ERZPH5JU.js', 'dist/c-2PSHKSX2.js', 'dist/c-RPAYGVWY.js', 'dist/c-TWFJEMGL.js', 'dist/c-SYQIN3NQ.js', 'dist/c-X5CLM2QV.js', 'dist/c-HVMSXSLH.js', 'dist/c-2ZUMS6PN.js', 'dist/c-MCYGEMTL.js', 'dist/c-MMXFPNJI.js', 'dist/c-JNYXEOGR.js', 'dist/c-QTHXOY57.js', 'dist/c-JLC5S5SU.js', 'dist/c-OZ6PJQL5.js', 'dist/c-CTP6RGEI.js', 'dist/c-EYLOAOLZ.js', 'dist/c-KNFTFPS3.js', 'dist/c-QJK2BQ26.js', 'dist/c-VJLJQMO3.js', 'dist/c-DBZEVPTK.js', 'dist/c-YZ5EGHSH.js', 'dist/c-ZAYNSADC.js', 'dist/c-CU32YMSL.js', 'dist/c-UD4KAAEY.js', 'dist/c-DESEVQQX.js', 'dist/c-NF4SOIT3.js', 'dist/c-ET2SVQWI.js', 'dist/c-6LKU7JEY.js', 'dist/c-TMNJTNFB.js', 'dist/c-QI5LEPHQ.js', 'dist/c-HOW7RLZY.js', 'dist/c-VUAKHFGE.js', 'dist/c-XVFFCOVQ.js', 'dist/c-GXIGWMA4.js', 'dist/c-Q6FIS37U.js', 'dist/c-RI63DF57.js', 'dist/c-UB2BU224.js', 'dist/c-X7H6SYDI.js', 'dist/c-N2V5BBEA.js', 'dist/c-QHBK2VYJ.js', 'dist/c-ARRJTMT3.js', 'dist/c-JGDNY2OV.js', 'dist/c-BNTNAKLZ.js', 'dist/c-QP3KR737.js', 'dist/c-JNR2OV2U.js', 'dist/c-A3VQV5CW.js', 'dist/c-CR7G7QAC.js', 'dist/c-A3BADPDC.js', 'dist/c-BZUKF2JW.js', 'dist/c-DFHG3ELT.js', 'dist/c-GHZI5QRJ.js', 'dist/c-H6Z52LZI.js', 'dist/c-I46G5IDQ.js', 'dist/c-P4JLPZO6.js', 'dist/c-TEE6KH6P.js', 'dist/c-EKKOKHCV.js', 'dist/c-X53OUQ66.js', 'dist/c-EOV42TPW.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
