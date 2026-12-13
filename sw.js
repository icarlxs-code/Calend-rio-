/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-g25lyk33'/*CACHE*/;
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
  /*FILES*/ 'dist/c-NXIJOECM.js', 'dist/c-WLWGYF2P.js', 'dist/c-6V22YMOC.js', 'dist/c-H2UU3BEF.js', 'dist/c-R6Y56D4U.js', 'dist/c-DZ3NBSPF.js', 'dist/c-3CDGNGLL.js', 'dist/c-6KTZRFBZ.js', 'dist/c-OQW7G63N.js', 'dist/c-7H6H2US6.js', 'dist/c-BNP7JHHH.js', 'dist/c-27B42CNN.js', 'dist/c-D6V3PHQ4.js', 'dist/c-ONIFJWRN.js', 'dist/c-KYWIXSS2.js', 'dist/c-JTOTYFLA.js', 'dist/c-NBYXF37G.js', 'dist/c-7TLTJM5G.js', 'dist/c-DAEQOGYR.js', 'dist/c-YE5GT72A.js', 'dist/c-2A2WX4SY.js', 'dist/c-T4KT2TJN.js', 'dist/c-ZLFZKLSR.js', 'dist/c-O77LK4NO.js', 'dist/c-FHJBKY3K.js', 'dist/c-PLB2TUDM.js', 'dist/c-FWJS3QAQ.js', 'dist/c-KXYUQMWW.js', 'dist/c-Q4LBIACE.js', 'dist/c-HLUPR2XE.js', 'dist/c-R27AS5UT.js', 'dist/c-USDMMHRK.js', 'dist/c-OYK6VOMD.js', 'dist/c-RG4KKKJN.js', 'dist/c-KX5IMFDB.js', 'dist/c-OFHGNKUK.js', 'dist/c-AAIH6DL4.js', 'dist/c-EXO4ZYRQ.js', 'dist/c-UIEZTXAI.js', 'dist/c-WK7Q5U3X.js', 'dist/c-PPXXPNCB.js', 'dist/c-BF75WFBD.js', 'dist/c-6CFGCFQO.js', 'dist/c-FHRWV4XL.js', 'dist/c-TMMOA3NO.js', 'dist/c-YGSPXGWS.js', 'dist/c-RHSO4HQ6.js', 'dist/c-TQM4CABZ.js', 'dist/c-AEX6DMYU.js', 'dist/c-BJR6VWIE.js', 'dist/c-IOAA7FE7.js', 'dist/c-Z3KPAQTS.js', 'dist/c-34AGLIWZ.js', 'dist/c-AWC52XP7.js', 'dist/c-X6R7WOQP.js', 'dist/c-QDL72X4D.js', 'dist/c-I5VBWV4H.js', 'dist/c-3NWYIVMJ.js', 'dist/c-L74LOW5F.js', 'dist/c-NZ33YWPQ.js', 'dist/c-EVNX74J7.js', 'dist/c-EF5FJYGK.js', 'dist/c-XC2B3WTB.js', 'dist/c-7FZL6MLF.js', 'dist/c-YKESJEP6.js', 'dist/c-VXGTOHE2.js', 'dist/c-JDKR7N4H.js', 'dist/c-2EPVWXMR.js', 'dist/c-6JF5QY7Y.js', 'dist/c-6LHAO76Q.js', 'dist/c-DHZLHQL7.js', 'dist/c-T4OETO4W.js', 'dist/c-KY7MEDLE.js', 'dist/c-SPYOFFVC.js', 'dist/c-HCHW6YRO.js', 'dist/c-YFDHFKZ7.js', 'dist/c-DVCRTQV4.js', 'dist/c-XRRNTVKA.js', 'dist/c-J6HKBZAV.js', 'dist/c-BYEEFSRU.js', 'dist/c-3BXTYKIS.js', 'dist/c-GCGUOWCD.js', 'dist/c-L5PHIWKV.js', 'dist/c-QU4VVRRE.js', 'dist/c-JEM7XJIB.js', 'dist/c-35BIK524.js', 'dist/c-5HKC7G4R.js', 'dist/c-YZKU2BEI.js', 'dist/c-XK3VIBMT.js', 'dist/c-2PL5IAFM.js', 'dist/c-P4OGJFP2.js', 'dist/c-VVDSQXKK.js', 'dist/c-PANOKTUS.js', 'dist/c-UOE63HZQ.js', 'dist/c-NGCQ2QHE.js', 'dist/c-SRLYVBUH.js', 'dist/c-UM5ASDGW.js', 'dist/c-UI3BGLF4.js', 'dist/c-6D7WX2HN.js', 'dist/c-6HQJQ4V7.js', 'dist/c-ZAW4DOOF.js', 'dist/c-7T2W5V6C.js', 'dist/c-6SO4FI2Q.js', 'dist/c-N3BJUH6C.js', 'dist/c-OEH7JZ4J.js', 'dist/c-Q74GWTMY.js', 'dist/c-Z3ALDR2M.js', 'dist/c-SOR264EJ.js', 'dist/c-HORIJFKJ.js', 'dist/c-XG6ET3NA.js', 'dist/c-FEFX6T3K.js', 'dist/c-RCTMCMZB.js', 'dist/c-P5WKU35K.js', 'dist/c-4EVJOE6M.js', 'dist/c-OEPPV4LM.js', 'dist/c-547ZDVME.js', 'dist/c-VJX667HP.js', 'dist/c-WMN4TCAN.js', 'dist/c-6EGCAUBN.js', 'dist/c-USLMHWTR.js', 'dist/c-KQ5SDUVV.js', 'dist/c-WJDHMVHM.js', 'dist/c-3RKGYWVB.js', 'dist/c-MT5G7ZKF.js', 'dist/c-5ZCKYXCE.js', 'dist/c-DWCQ2EJG.js', 'dist/c-DOHJAV66.js', 'dist/c-SJZQNDU4.js', 'dist/c-33IICA53.js', 'dist/c-2QCXSGSK.js', 'dist/c-A5KKUECV.js', 'dist/c-DU5YBIT4.js', 'dist/c-TKB3DX4Z.js', 'dist/c-G6ADTIUS.js', 'dist/c-FG5DMMV6.js', 'dist/c-X7I7MLDO.js', 'dist/c-XVHJYSF5.js', 'dist/c-AN7IKXPM.js', 'dist/c-AHHZQCRS.js', 'dist/c-HYFR62CE.js', 'dist/c-HJKV6BDE.js', 'dist/c-MM6CAFEK.js', 'dist/c-EABES5TX.js', 'dist/c-KL3FZJCS.js', 'dist/c-KIOD4643.js', 'dist/c-ZMY3W3VO.js', 'dist/c-EQAI3EO3.js', 'dist/c-ZNZQ7ULY.js', 'dist/c-MIXGHVVK.js', 'dist/c-UDTAV3W7.js', 'dist/c-S6UXWAXA.js', 'dist/c-OWZKW7DC.js', 'dist/c-7MZK4R7V.js', 'dist/c-S6CEUQQP.js', 'dist/c-MMJH7WER.js', 'dist/c-EINJ52FN.js', 'dist/c-S2NM7SZY.js', 'dist/a-G25LYK33.js', 'dist/c-XGKAFKAZ.js', 'dist/c-74OAI5GV.js', 'dist/c-4CNV4FVG.js', 'dist/c-XYM6R7RV.js', 'dist/c-VAQJ5LQX.js', 'dist/c-OJHX25UL.js', 'dist/c-PVLQAVHD.js', 'dist/c-SUTOYWX7.js', 'dist/c-KCZ2QRQ7.js', 'dist/c-FWU25MYC.js', 'dist/c-6TXMRTIE.js', 'dist/c-7V6GSKYE.js', 'dist/c-HGG7F3PK.js', 'dist/c-Z45TPW2I.js', 'dist/c-B2636JJH.js', 'dist/c-2H4RDHBV.js', 'dist/c-Q3NWF2OJ.js', 'dist/c-6XIYORMI.js', 'dist/c-5I2R3PYM.js', 'dist/c-4LIHMWOL.js', 'dist/c-XSOFWNHS.js', 'dist/c-VOE6VCDI.js', 'dist/c-UDWSEWMF.js', 'dist/c-JYY5BWIV.js', 'dist/c-WIHIMJIN.js', 'dist/c-AM7RFUPK.js', 'dist/c-XVNDOP73.js', 'dist/c-KNB2NGR3.js', 'dist/c-FDUTMLKN.js', 'dist/c-NUQJYVUX.js', 'dist/c-AAU2RZM4.js', 'dist/c-3RP2Y2O3.js', 'dist/c-WML63PH2.js', 'dist/c-J5ODF5GK.js', 'dist/c-3I77NAZZ.js', 'dist/c-JCHMCEDY.js', 'dist/c-BISHALTL.js', 'dist/c-T2GBYCYC.js', 'dist/c-PIOHPB3T.js', 'dist/c-3HC2LKHN.js', 'dist/c-PB5MQDRN.js', 'dist/c-EM5DUZBQ.js', 'dist/c-WRLAEYFK.js', 'dist/c-F62Z32BT.js', 'dist/c-7HNZDEII.js', 'dist/c-XGRZXMP5.js', 'dist/c-6DKO2BTB.js', 'dist/c-SP2IGUKA.js', 'dist/c-AIG2UKP4.js', 'dist/c-DMJW7C7N.js', 'dist/c-UFSRCMGT.js', 'dist/c-PGCCMGGU.js', 'dist/c-GCD5JAES.js', 'dist/c-57GVUTLK.js', 'dist/c-QL4V2WHH.js', 'dist/c-OXTHNFOO.js', 'dist/c-ZRVKTJGP.js', 'dist/c-XVTI2G3F.js', 'dist/c-MLIO3ADW.js', 'dist/c-QBFDVJNK.js', 'dist/c-ICVCDXJT.js', 'dist/c-TPYHMMJV.js', 'dist/c-UBFG6FKZ.js', 'dist/c-IKJAPDYV.js', 'dist/c-LUY35NF6.js', 'dist/c-CJ6N3XRU.js', 'dist/c-3QLHHYVF.js', 'dist/c-CVIDVLKX.js', 'dist/c-CWG4PFJN.js', 'dist/c-SV2P6MUD.js', 'dist/c-BAJW3WQT.js', 'dist/c-AEMCBC5G.js', 'dist/c-EFNKGP46.js', 'dist/c-DA7PZKHN.js', 'dist/c-KH7TH4DY.js', 'dist/c-4W2JVRHZ.js', 'dist/c-IQM2L63T.js', 'dist/c-B3SBJ3KK.js', 'dist/c-44RXFOP2.js', 'dist/c-LQHSJ3FY.js', 'dist/c-63O4LCGR.js', 'dist/c-6NPAXF4R.js', 'dist/c-QK4HSIXQ.js', 'dist/c-PETSHM4G.js', 'dist/c-GFDKOWGP.js', 'dist/c-GT4C7432.js', 'dist/c-A5LO4DKV.js', 'dist/c-KD423VVT.js', 'dist/c-FBNTMD3D.js', 'dist/c-YFG5PYFD.js', 'dist/c-274UIAEE.js', 'dist/c-YHXHSITE.js', 'dist/c-KF5NXGZR.js', 'dist/c-QLN5P5AO.js', 'dist/c-GJKOKGWM.js', 'dist/c-OGXPVYDB.js', 'dist/c-Y54TOJ2M.js', 'dist/c-LQL7VTPO.js', 'dist/c-JRWREMQG.js', 'dist/c-WLSMVRTR.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
