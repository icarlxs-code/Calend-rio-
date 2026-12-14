/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-we54ofmf'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/visual-novo.min.css', 'css/divertido.min.css', 'media/lp/snh-acena.webp', 'media/lp/snh-surpreso.webp', 'media/lp/snh-comemora.webp', 'media/lp/snh-danca.webp', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-QRV6E37D.js', 'dist/c-SQIO4KGS.js', 'dist/c-TYN5DEHS.js', 'dist/c-SJ64SMT3.js', 'dist/c-4JWDHFXX.js', 'dist/c-JW6XFSKT.js', 'dist/c-ISZYK55D.js', 'dist/c-RU4HVEXV.js', 'dist/c-IDXPJR6L.js', 'dist/c-3YKOJPR6.js', 'dist/c-IGKIODGH.js', 'dist/c-ZYJAXQL4.js', 'dist/c-FGMLPU54.js', 'dist/c-TV3SJ24D.js', 'dist/c-45GTHSPC.js', 'dist/c-ZFTGRXXR.js', 'dist/c-WONPSRXU.js', 'dist/c-3NCM6ZOE.js', 'dist/c-N7B3HBWO.js', 'dist/c-KNO4ZXT2.js', 'dist/c-4XH72PRD.js', 'dist/c-FAZU5XRO.js', 'dist/c-Y3MXRP7A.js', 'dist/c-CDCLT64Y.js', 'dist/c-DEUBEYC2.js', 'dist/c-6GWBDIYY.js', 'dist/c-5I22JSZY.js', 'dist/c-PCBN7C2W.js', 'dist/c-DGQRYT6Z.js', 'dist/c-76KGJNFP.js', 'dist/c-BEOUXGCI.js', 'dist/c-YSBHQIB6.js', 'dist/c-NP4NLZSF.js', 'dist/c-DEUGTQ6R.js', 'dist/c-LRCDENHJ.js', 'dist/c-6GN6AVL4.js', 'dist/c-TQ3LBHD6.js', 'dist/c-VARRPIJQ.js', 'dist/c-P25M7LPA.js', 'dist/c-KJQ4S7ZP.js', 'dist/c-LI3RYLHT.js', 'dist/c-J2SEMIPT.js', 'dist/c-FHIONTL3.js', 'dist/c-SPIWEIPU.js', 'dist/c-OTMTX2M6.js', 'dist/c-VNNYX3RE.js', 'dist/c-OLAGLOZC.js', 'dist/c-KMYGGQEE.js', 'dist/c-PMNG47Y3.js', 'dist/c-NWAQCD2G.js', 'dist/c-ZYJF62OI.js', 'dist/c-USRSLF6D.js', 'dist/c-URX2TYQQ.js', 'dist/c-RLQM6I5F.js', 'dist/c-QDXTAV3Z.js', 'dist/c-NV3FAPXA.js', 'dist/c-E4Y6LOBP.js', 'dist/c-CXIAFPIT.js', 'dist/c-2LBVJ75K.js', 'dist/c-6UEK4U2E.js', 'dist/c-I5ZZB34U.js', 'dist/c-OWBK3KG7.js', 'dist/c-UCMIGUG3.js', 'dist/c-UFBXWNTT.js', 'dist/c-NFXS4GMB.js', 'dist/c-LFHDAWMY.js', 'dist/c-IK7OGAMK.js', 'dist/c-27ZFSI55.js', 'dist/c-IWNRGP23.js', 'dist/c-5ONG67LG.js', 'dist/c-QIQMTYJS.js', 'dist/c-UD3KPGDF.js', 'dist/c-7EQWNH4Q.js', 'dist/c-C2FLSB5F.js', 'dist/c-USZWSYGO.js', 'dist/c-G2VS6NDQ.js', 'dist/c-VA3F2VNC.js', 'dist/c-XBW27TCY.js', 'dist/c-T2HU33ZA.js', 'dist/c-4TQU2NHM.js', 'dist/c-RKREMNEC.js', 'dist/c-MUNAERP7.js', 'dist/c-2G6OPVIL.js', 'dist/c-G352H434.js', 'dist/c-PXATYX25.js', 'dist/c-UD7IOZWE.js', 'dist/c-NB4MHD5M.js', 'dist/c-QE25IZJU.js', 'dist/c-DY4G6EY5.js', 'dist/c-UO5NU3BU.js', 'dist/c-2T3G5YEX.js', 'dist/c-4JEACKIP.js', 'dist/c-ZNZGVUQT.js', 'dist/c-TJKLGHVM.js', 'dist/c-QTVYZPPE.js', 'dist/c-2HUGSPHJ.js', 'dist/c-X3O5YYKC.js', 'dist/c-4OIVBQ36.js', 'dist/c-CHBD4MLH.js', 'dist/c-VXL4QPFL.js', 'dist/c-ZYFXIILM.js', 'dist/c-MYY4A22J.js', 'dist/c-PJ2Z5NTX.js', 'dist/c-3JOHVRZE.js', 'dist/c-336NJ4UM.js', 'dist/c-SGRR77A6.js', 'dist/c-7ZGJUR2Y.js', 'dist/c-N3PCLLED.js', 'dist/c-YN3UJMQP.js', 'dist/c-PBRB43WI.js', 'dist/c-YIA5XDTS.js', 'dist/c-HD5LTA55.js', 'dist/c-5LSVUAIM.js', 'dist/c-72CYMXVK.js', 'dist/c-Q7GI54N3.js', 'dist/c-6VAPM7SE.js', 'dist/c-VX22TQXJ.js', 'dist/c-QNWNRETJ.js', 'dist/c-GRKWCMTH.js', 'dist/c-NPHRLGUW.js', 'dist/c-RAZ7FN6G.js', 'dist/c-USD6A36V.js', 'dist/c-7MWQJJ6S.js', 'dist/c-6RFHOFVP.js', 'dist/c-FZNCTB37.js', 'dist/c-N3GRIQCQ.js', 'dist/c-2PVVGL6W.js', 'dist/c-ETQEQ7DY.js', 'dist/c-M2SBENH6.js', 'dist/c-2AT2BFYN.js', 'dist/c-52DPQIN6.js', 'dist/c-YSZBAXZR.js', 'dist/c-XD3US22F.js', 'dist/c-CNPICI4I.js', 'dist/c-2G7VL3KU.js', 'dist/c-UBNEEHMP.js', 'dist/c-WBEFOUEE.js', 'dist/c-IASCD43F.js', 'dist/c-GW5K65GS.js', 'dist/c-UWORSSR6.js', 'dist/c-ZWW5H7CO.js', 'dist/c-WHWGQAU2.js', 'dist/c-QMATLLU5.js', 'dist/c-MEJHIPEH.js', 'dist/c-XRXSBTW4.js', 'dist/c-74TKNSMY.js', 'dist/c-OMK36KBI.js', 'dist/c-WDGVSV6V.js', 'dist/c-YFWNOJAL.js', 'dist/c-ETO2DJ5N.js', 'dist/c-Q4FNEZ6S.js', 'dist/c-SUAFCJNE.js', 'dist/c-CI6QJT3I.js', 'dist/c-K7MRZDKQ.js', 'dist/c-AMUT4YW4.js', 'dist/c-DZ63M4KL.js', 'dist/c-RGO5QHE4.js', 'dist/c-SXAVOCWR.js', 'dist/a-WE54OFMF.js', 'dist/c-HDXGIJ5Q.js', 'dist/c-PVHJZBUR.js', 'dist/c-LC6NEHT7.js', 'dist/c-MAGNIIE3.js', 'dist/c-6XNHZQIL.js', 'dist/c-F74ANMBC.js', 'dist/c-Q7Z4YTDG.js', 'dist/c-AACJIASG.js', 'dist/c-CRTMIIT4.js', 'dist/c-3P2QLRFN.js', 'dist/c-VIB24AYN.js', 'dist/c-7DKX2E5D.js', 'dist/c-FZKPDFDN.js', 'dist/c-RS3FAO2I.js', 'dist/c-RGU3Z6MW.js', 'dist/c-RT4EP3YN.js', 'dist/c-6IIXN4RY.js', 'dist/c-J3TU2SID.js', 'dist/c-TJLHGWBU.js', 'dist/c-6YWKRQ5A.js', 'dist/c-RNC7UM5U.js', 'dist/c-UYAPCU7F.js', 'dist/c-XYBVUCXH.js', 'dist/c-UHUF7TIC.js', 'dist/c-VFWDPXRM.js', 'dist/c-UXCPCIBG.js', 'dist/c-25BWK6LI.js', 'dist/c-NRKYBJVI.js', 'dist/c-SQBICS32.js', 'dist/c-4NKGVEIJ.js', 'dist/c-HNDP5AOW.js', 'dist/c-H5EUIZLF.js', 'dist/c-FGQIFOWZ.js', 'dist/c-RDLV322A.js', 'dist/c-AAOICMCK.js', 'dist/c-IVFU5FEA.js', 'dist/c-QA63NUSC.js', 'dist/c-L3FOUKOC.js', 'dist/c-SILZLBTX.js', 'dist/c-OW3AROEL.js', 'dist/c-CNTROCGS.js', 'dist/c-O2DX63QI.js', 'dist/c-UU2S3OOR.js', 'dist/c-Y5W6J4VW.js', 'dist/c-JPRIQR4X.js', 'dist/c-CUPTVV2O.js', 'dist/c-7BGGA6SZ.js', 'dist/c-JITY6Z7G.js', 'dist/c-W24XKYTL.js', 'dist/c-L24LK645.js', 'dist/c-YIJLG46L.js', 'dist/c-B4LORFHO.js', 'dist/c-KC5QH2GO.js', 'dist/c-QLNHSGLY.js', 'dist/c-AWXYKX4M.js', 'dist/c-6HOH6A4B.js', 'dist/c-JGGPC4CA.js', 'dist/c-CQWWPNYZ.js', 'dist/c-PKGDQXBW.js', 'dist/c-6APKA4GJ.js', 'dist/c-V3INQYUO.js', 'dist/c-X24HSCNQ.js', 'dist/c-DE6OUNOA.js', 'dist/c-N7B52ZHC.js', 'dist/c-H45CBGY3.js', 'dist/c-2CTU4BB3.js', 'dist/c-HP5Y3QMN.js', 'dist/c-R5LH2Z76.js', 'dist/c-YAX745NG.js', 'dist/c-5HLCMQE7.js', 'dist/c-BCBUGIU3.js', 'dist/c-UDHENPRM.js', 'dist/c-U5AX3HRR.js', 'dist/c-MKJPFPHG.js', 'dist/c-DCNOBWAW.js', 'dist/c-BJ3AM4AJ.js', 'dist/c-ACXPHAPM.js', 'dist/c-G3G4CAAK.js', 'dist/c-P5ODTEA3.js', 'dist/c-2GYPFIF3.js', 'dist/c-HFSWAVUS.js', 'dist/c-VTMAR33A.js', 'dist/c-JQKFCK7D.js', 'dist/c-JE5KEJ3J.js', 'dist/c-PBVJRA4E.js', 'dist/c-A54VAH3R.js', 'dist/c-MU4QQ3YE.js', 'dist/c-UFZBPSBH.js', 'dist/c-4UOIDEPT.js', 'dist/c-7UQUYV7A.js', 'dist/c-NONMRUX4.js', 'dist/c-J6MM2MNJ.js', 'dist/c-ECTTEP4P.js', 'dist/c-JXP4NTRG.js', 'dist/c-YKFGECLY.js', 'dist/c-3BYNQH6N.js', 'dist/c-4DB3OPRA.js', 'dist/c-KTSTB66P.js', 'dist/c-S4DBXLYT.js', 'dist/c-3GYE3ZQL.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
