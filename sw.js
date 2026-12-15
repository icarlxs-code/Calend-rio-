/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-gusc27cs'/*CACHE*/;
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
  /*FILES*/ 'dist/c-6K2Y7VNK.js', 'dist/c-BOYSEWIS.js', 'dist/c-UKJZ2VAV.js', 'dist/c-MKMRZABL.js', 'dist/c-EWGKS6OG.js', 'dist/c-LHUDWPVO.js', 'dist/c-2P2YRL73.js', 'dist/c-LJDER5FQ.js', 'dist/c-X72YSKVE.js', 'dist/c-PMPTFHQ6.js', 'dist/c-KYGLIIVH.js', 'dist/c-7T3PLNE6.js', 'dist/c-VZH34C6J.js', 'dist/c-Q22I4PEX.js', 'dist/c-AK2XWWYT.js', 'dist/c-CPXLO6Z3.js', 'dist/c-ED3CW25L.js', 'dist/c-325XYNON.js', 'dist/c-TUTVTR5V.js', 'dist/c-VXUBOIC3.js', 'dist/c-MTKA6PFT.js', 'dist/c-BWK3WQXE.js', 'dist/c-DN5DGVGG.js', 'dist/c-DLABP5Y3.js', 'dist/c-VZHPJNMP.js', 'dist/c-ZNQUHN46.js', 'dist/c-MLKFPUR5.js', 'dist/c-K4WI53W2.js', 'dist/c-SOAKDPS6.js', 'dist/c-XS5NLJ7G.js', 'dist/c-TD3IRYUM.js', 'dist/c-TORXVPWD.js', 'dist/c-SXUWZOGJ.js', 'dist/c-CUVEQANT.js', 'dist/c-2ZZ52IPC.js', 'dist/c-WTHWJL3Y.js', 'dist/c-ZKL3DTXR.js', 'dist/c-OUCX23JO.js', 'dist/c-MXUGEYNT.js', 'dist/c-RTI6D2CY.js', 'dist/c-OGABDR4V.js', 'dist/c-D6LXKFRO.js', 'dist/c-IICWLBZL.js', 'dist/c-MK6VMIQG.js', 'dist/c-E6QM4GFY.js', 'dist/c-RE5RLGYG.js', 'dist/c-IZXSO4KF.js', 'dist/c-H4VYG75Z.js', 'dist/c-YJKUPKXB.js', 'dist/c-GOI36FUU.js', 'dist/c-IBEHMBU6.js', 'dist/c-J54675RP.js', 'dist/c-763B7YCE.js', 'dist/c-KCLV77SE.js', 'dist/c-LBJDHQLN.js', 'dist/c-MMEZBNFC.js', 'dist/c-VNG67E4O.js', 'dist/c-X22GR6JC.js', 'dist/c-FT5STGLB.js', 'dist/c-Q3LGABX6.js', 'dist/c-E27P52OQ.js', 'dist/c-4LGGWDT4.js', 'dist/c-3NFW2IOW.js', 'dist/c-NOIIXKVA.js', 'dist/c-ZGFCAMSF.js', 'dist/c-6MPOWR7D.js', 'dist/c-Y2QTN5BW.js', 'dist/c-KQY5VKUC.js', 'dist/c-JHKVR7RP.js', 'dist/c-KHRURXVQ.js', 'dist/c-5LDX5RWC.js', 'dist/c-ILDNEFGV.js', 'dist/c-AVGQ2BAB.js', 'dist/c-YEOFSHOD.js', 'dist/c-C22K5NZT.js', 'dist/c-IP4E3MBR.js', 'dist/c-KQIDS3SU.js', 'dist/c-B3F53H3Q.js', 'dist/c-CEICJJ7F.js', 'dist/c-73Z4UF47.js', 'dist/c-OUW64FUP.js', 'dist/c-7LPS5BI4.js', 'dist/c-43SQ7ZDL.js', 'dist/c-WNN37J5R.js', 'dist/c-EKSTU22X.js', 'dist/c-HE2EQNJK.js', 'dist/c-NTMXUUY2.js', 'dist/c-3ZHBFWHJ.js', 'dist/c-LC6BRHZI.js', 'dist/c-52ZWYXYO.js', 'dist/c-SOJRKKED.js', 'dist/c-RV3J7ODG.js', 'dist/c-KCHZX5LA.js', 'dist/c-4CZ55FNC.js', 'dist/c-UQEGKCKS.js', 'dist/c-5R76PHUE.js', 'dist/c-ARPCXI2P.js', 'dist/c-STICORQC.js', 'dist/c-5EZRNKHL.js', 'dist/c-VNVB27M3.js', 'dist/c-RTS3ZZFN.js', 'dist/c-B4IQRO3F.js', 'dist/c-6DJ24BIP.js', 'dist/c-2RW2JEAW.js', 'dist/c-BMIYIXRN.js', 'dist/c-NI26HK73.js', 'dist/c-NC45GGXV.js', 'dist/c-4E566VZM.js', 'dist/c-ALRMO6T3.js', 'dist/c-3VDXB2RJ.js', 'dist/c-6FTQS4VV.js', 'dist/c-XYOBWGBU.js', 'dist/c-PQ6KTZ35.js', 'dist/c-BPIUQSMM.js', 'dist/c-5OL72VLD.js', 'dist/c-I4MGQ244.js', 'dist/c-5YBQWGZ6.js', 'dist/c-HUWGMQEI.js', 'dist/c-JTHSMY6P.js', 'dist/c-ET5GMPTH.js', 'dist/c-KTPIKYNG.js', 'dist/c-HJNJ4RMI.js', 'dist/c-B3BBA7ZW.js', 'dist/c-XTMO2PY3.js', 'dist/c-SS3FMNBQ.js', 'dist/c-G5JVPEFV.js', 'dist/c-2GSIXR6N.js', 'dist/c-OSOVA4EC.js', 'dist/c-7FNWNR4V.js', 'dist/c-PRM7R4RC.js', 'dist/c-Y756CFW4.js', 'dist/c-XUZYA2ZR.js', 'dist/c-WW67RO4F.js', 'dist/c-5RZHSNEY.js', 'dist/c-ELQRRSZJ.js', 'dist/c-RMLYJ2ZP.js', 'dist/c-CMK74SNL.js', 'dist/c-3PMLF2J5.js', 'dist/c-TLAUUYNI.js', 'dist/c-PIUB34ZW.js', 'dist/c-5AAH3PAW.js', 'dist/c-DBTFV4OM.js', 'dist/c-PHL5AQMB.js', 'dist/c-REGURIOZ.js', 'dist/c-MNFWXQOD.js', 'dist/c-IIEZS6LG.js', 'dist/c-UQOUI7HN.js', 'dist/c-U64T43UN.js', 'dist/c-BDZVGM54.js', 'dist/c-DPYVHJ2Y.js', 'dist/c-K342YKZS.js', 'dist/c-MJ5HOJPG.js', 'dist/c-DJWO6MGQ.js', 'dist/c-NXZXA3BW.js', 'dist/c-SJWBY5O7.js', 'dist/c-P7HF546F.js', 'dist/c-CJ2YLLBF.js', 'dist/c-46LR3SZU.js', 'dist/a-GUSC27CS.js', 'dist/c-BULVFNST.js', 'dist/c-GZH5NUMZ.js', 'dist/c-HYSYEW53.js', 'dist/c-JY2W3HXG.js', 'dist/c-45KVZNED.js', 'dist/c-2N5GAR4O.js', 'dist/c-VQCACKHA.js', 'dist/c-OAIGDXK6.js', 'dist/c-7P7FIWAK.js', 'dist/c-BDI5DCES.js', 'dist/c-3QHLP5MO.js', 'dist/c-FVC5HNJW.js', 'dist/c-FAPPWA33.js', 'dist/c-GS34UPAM.js', 'dist/c-XFNXGHBF.js', 'dist/c-NBFEFDW4.js', 'dist/c-X64UMIN3.js', 'dist/c-J55HOX7Q.js', 'dist/c-65TIKGQ4.js', 'dist/c-RPRGFQHO.js', 'dist/c-TWF2XUH5.js', 'dist/c-I7Q35PER.js', 'dist/c-DHMU7JQE.js', 'dist/c-XRPEMKWK.js', 'dist/c-J6NMWY6F.js', 'dist/c-V4NHB2CB.js', 'dist/c-TTWD273P.js', 'dist/c-3SUZBBXH.js', 'dist/c-RRVXDEVX.js', 'dist/c-PK7NUXIZ.js', 'dist/c-RJX6YLFS.js', 'dist/c-VBRPTWD5.js', 'dist/c-7J4Q6F7B.js', 'dist/c-ZKXDEEJL.js', 'dist/c-NO36GZYB.js', 'dist/c-T2G6IKQR.js', 'dist/c-CSRUWKLE.js', 'dist/c-PJQ2GJBK.js', 'dist/c-3N6VNLZE.js', 'dist/c-ZHU7ZTCG.js', 'dist/c-NJEMPZQD.js', 'dist/c-5PSCOAUF.js', 'dist/c-K2Q7POUE.js', 'dist/c-SHC3ZC5X.js', 'dist/c-G5I7X7MH.js', 'dist/c-BPZ222AG.js', 'dist/c-76LIJH5Y.js', 'dist/c-W2SXYAGF.js', 'dist/c-BHJDCYP6.js', 'dist/c-2IGZ3GO4.js', 'dist/c-7BEXHNFR.js', 'dist/c-FERMXQZO.js', 'dist/c-3NNKA6Y4.js', 'dist/c-K4YJOJQN.js', 'dist/c-YJEMRQVO.js', 'dist/c-2XCTY5XH.js', 'dist/c-5U5J5V7L.js', 'dist/c-OIWGICMI.js', 'dist/c-PYMARXEL.js', 'dist/c-KJ4X37MG.js', 'dist/c-25ZB4T4C.js', 'dist/c-JCO3HR6P.js', 'dist/c-Q5C5THIP.js', 'dist/c-DOT7225A.js', 'dist/c-5XKFEDGZ.js', 'dist/c-IXK3KKQ3.js', 'dist/c-KXF2UJNS.js', 'dist/c-F6ELA76D.js', 'dist/c-BA7S7P7B.js', 'dist/c-VXKV2S6O.js', 'dist/c-OW2DEZ35.js', 'dist/c-YAAUS3BZ.js', 'dist/c-6ME2RGCD.js', 'dist/c-X6LQZSAN.js', 'dist/c-WFIXWHXV.js', 'dist/c-ONR6NHHU.js', 'dist/c-NLKDKBQQ.js', 'dist/c-3MJPS3XK.js', 'dist/c-PRDQ4NCH.js', 'dist/c-LZRT6KXB.js', 'dist/c-ZMPZVN3I.js', 'dist/c-RAICPLU5.js', 'dist/c-2DSQ3DNZ.js', 'dist/c-P6NQNGXY.js', 'dist/c-TJAZ4ZC3.js', 'dist/c-FWIIU3CU.js', 'dist/c-OMP63MC7.js', 'dist/c-52VRGWQI.js', 'dist/c-A43VJQPI.js', 'dist/c-YTAUCYRX.js', 'dist/c-QFMSKII5.js', 'dist/c-7QB7SS75.js', 'dist/c-XMXGURQ3.js', 'dist/c-L4ASLYKL.js', 'dist/c-E7AYR3LE.js', 'dist/c-OBCCD3FZ.js', 'dist/c-BJI5OC5R.js', 'dist/c-VOL2V2VO.js', 'dist/c-NB67YOMG.js', 'dist/c-PTHZKI2P.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
