/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-5nc3q6wj'/*CACHE*/;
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
  /*FILES*/ 'dist/c-3LKNKINW.js', 'dist/c-45JL5GHJ.js', 'dist/c-ANBSZUZC.js', 'dist/c-IENGZYDO.js', 'dist/c-3IX37FJZ.js', 'dist/c-QNZW4THF.js', 'dist/c-D7L6FZ6D.js', 'dist/c-3ZTIABOJ.js', 'dist/c-7AKQAD42.js', 'dist/c-Q52G6YOY.js', 'dist/c-SUG7WXDQ.js', 'dist/c-2NU25LFM.js', 'dist/c-KNUXL7IU.js', 'dist/c-IPXQ3QVW.js', 'dist/c-WFZ2C6UG.js', 'dist/c-BRVYEKPP.js', 'dist/c-QYSKACQO.js', 'dist/c-TJHNOQFU.js', 'dist/c-E46E4NOK.js', 'dist/c-7QVGGVEI.js', 'dist/c-VXU6SFP4.js', 'dist/c-S3TYHMO3.js', 'dist/c-6WSXXXAG.js', 'dist/c-4YUBEDH4.js', 'dist/c-OQNMSV3I.js', 'dist/c-ETFWKX3A.js', 'dist/c-7I6IXEOI.js', 'dist/c-JSFDTINA.js', 'dist/c-EKQPWSXP.js', 'dist/c-42USKKJ4.js', 'dist/c-SH42EO2Z.js', 'dist/c-5N4LUDAX.js', 'dist/c-ALU2ZAHR.js', 'dist/c-AQLA5XBD.js', 'dist/c-XTXSIDAB.js', 'dist/c-4HBNM7ZA.js', 'dist/c-EECO4F3Y.js', 'dist/c-VNXKRQ55.js', 'dist/c-H7TGXASJ.js', 'dist/c-US2J7MS5.js', 'dist/c-GKZ74Y5C.js', 'dist/c-XPO4MRKV.js', 'dist/c-P2SCTCU6.js', 'dist/c-6N7N2WXT.js', 'dist/c-LCPEVZOX.js', 'dist/c-CMEOLQRX.js', 'dist/c-JPTGHTNN.js', 'dist/c-HMS2LZDO.js', 'dist/c-TP73WOMQ.js', 'dist/c-MM5UT6S6.js', 'dist/c-OEF3Q6FY.js', 'dist/c-U42LLW2D.js', 'dist/c-PT34OFIL.js', 'dist/c-5NOPQLB3.js', 'dist/c-6MHNW44I.js', 'dist/c-VEGXK2XO.js', 'dist/c-EIF4LOYV.js', 'dist/c-CO376TR2.js', 'dist/c-DHKLLKNY.js', 'dist/c-7NXKSLVX.js', 'dist/c-WR7TELJC.js', 'dist/c-HYZ4KMJK.js', 'dist/c-63DI76KB.js', 'dist/c-BXKFSGF7.js', 'dist/c-3JHB5ZTH.js', 'dist/c-A5G74U3H.js', 'dist/c-UHEH4DRL.js', 'dist/c-V5B4F54Y.js', 'dist/c-ILN657LR.js', 'dist/c-QRNGEPSB.js', 'dist/c-2GWJETYD.js', 'dist/c-WFXFYKJO.js', 'dist/c-A4AOFRHV.js', 'dist/c-KQHLIF7J.js', 'dist/c-A7L3SVNC.js', 'dist/c-HUKZH4XU.js', 'dist/c-Z6DDCQ6D.js', 'dist/c-S2O6IR3A.js', 'dist/c-3OQMQP6E.js', 'dist/c-HK2MCB4G.js', 'dist/c-IUUPWT3K.js', 'dist/c-6XZ6NI2C.js', 'dist/c-QYDD4N2R.js', 'dist/c-BA7XRBP5.js', 'dist/c-2UGBWCAG.js', 'dist/c-7FUGPJNL.js', 'dist/c-7ITOFZQW.js', 'dist/c-F7UGEZVC.js', 'dist/c-EYLUPOT7.js', 'dist/c-LZUPVWZ7.js', 'dist/c-HCXMFSIG.js', 'dist/c-XL2U7D5X.js', 'dist/c-HJLI2FCE.js', 'dist/c-E67QWJBD.js', 'dist/c-6TW5IQX5.js', 'dist/c-3H7XMTKQ.js', 'dist/c-3RMB7QUJ.js', 'dist/c-LHV6X4HL.js', 'dist/c-2BLOHIXI.js', 'dist/c-GQ5XPJ4G.js', 'dist/c-W3C32IO4.js', 'dist/c-ROHDPHYR.js', 'dist/c-DOVCRBJS.js', 'dist/c-JNJE6Z7Y.js', 'dist/c-MW62GBOW.js', 'dist/c-KGUMYTKU.js', 'dist/c-DUIGBI5N.js', 'dist/c-7L47XQIO.js', 'dist/c-7LTM4P4D.js', 'dist/c-FOMAXU2I.js', 'dist/c-ZAUWMGNF.js', 'dist/c-Y4JEZNCD.js', 'dist/c-BXQDAHC5.js', 'dist/c-C3FQHK5R.js', 'dist/c-AHS7DQ7Y.js', 'dist/c-P6HRQ4P6.js', 'dist/c-RCHBKXPR.js', 'dist/c-RSWBWWC2.js', 'dist/c-7WN4JBII.js', 'dist/c-6JYMTBYA.js', 'dist/c-JSHN2T4J.js', 'dist/c-A66DJZGN.js', 'dist/c-43JN67VQ.js', 'dist/c-VQW6C47B.js', 'dist/c-BNCBIN3Z.js', 'dist/c-6JVKP2PO.js', 'dist/c-T7NTJ7QE.js', 'dist/c-BXCKYGS3.js', 'dist/c-CYBYETBZ.js', 'dist/c-KWE2LZDN.js', 'dist/c-2MCNQC22.js', 'dist/c-6PJ3WXGG.js', 'dist/c-U6HVOM2L.js', 'dist/c-UZ3ZYL7L.js', 'dist/c-5OCIJLGL.js', 'dist/c-6QXCBTVM.js', 'dist/c-DRZHU3BG.js', 'dist/c-HOO2BDGX.js', 'dist/c-362B5EN6.js', 'dist/c-FYWMXR7L.js', 'dist/c-6YJFM4QK.js', 'dist/c-4GVXWHMN.js', 'dist/c-2XGNQFMW.js', 'dist/c-3LLEXVKS.js', 'dist/c-AAFPB5TQ.js', 'dist/c-ADEMLY4F.js', 'dist/c-QUUR4R3V.js', 'dist/c-P4AR3UR2.js', 'dist/c-TL7FKEZB.js', 'dist/c-PZPVTNHU.js', 'dist/c-DKMXUEL2.js', 'dist/c-ZS35FGZB.js', 'dist/c-CTQKSISM.js', 'dist/c-7PH7B3BV.js', 'dist/c-WG2OQ3OD.js', 'dist/c-PML3UNUR.js', 'dist/c-S5766GCU.js', 'dist/c-DPNNCRYI.js', 'dist/c-7WVLM4LK.js', 'dist/c-4QNHUAYV.js', 'dist/a-5NC3Q6WJ.js', 'dist/c-2266TDAN.js', 'dist/c-4BHQKHGI.js', 'dist/c-XVFBGKJE.js', 'dist/c-QYPH4XKQ.js', 'dist/c-KALP3VHH.js', 'dist/c-QJDAI3N6.js', 'dist/c-JVGZVYPN.js', 'dist/c-WCGECURN.js', 'dist/c-SXEDDFV5.js', 'dist/c-52OICMBR.js', 'dist/c-OJ5DV7ZP.js', 'dist/c-ZXFC2WVO.js', 'dist/c-RL4FF5CM.js', 'dist/c-FWGVJCNN.js', 'dist/c-GBN66SN6.js', 'dist/c-3OAC5PGW.js', 'dist/c-UBDQ2JS2.js', 'dist/c-N5ZD4SDZ.js', 'dist/c-N6VHQRS7.js', 'dist/c-ZW3MPA6E.js', 'dist/c-MST3SDGY.js', 'dist/c-3VGYBGCM.js', 'dist/c-735AKPRX.js', 'dist/c-DF7H7Q5E.js', 'dist/c-Z7HYEOWR.js', 'dist/c-LGCVSKIS.js', 'dist/c-G7TMN3WL.js', 'dist/c-HKVIROSO.js', 'dist/c-H7XNGGCQ.js', 'dist/c-BSCUPYPB.js', 'dist/c-O7WKSRRR.js', 'dist/c-QCINPCVE.js', 'dist/c-GUYXQ3I6.js', 'dist/c-6SFT52PV.js', 'dist/c-QD4KOW7Y.js', 'dist/c-2N5ONLOC.js', 'dist/c-F7N2HEM5.js', 'dist/c-M53LLJO6.js', 'dist/c-3J3QQNG4.js', 'dist/c-AHU4REB6.js', 'dist/c-6J5N7ZGL.js', 'dist/c-27ANDJ6K.js', 'dist/c-HDSPK7AI.js', 'dist/c-4IXKGD3W.js', 'dist/c-UMEJD7TK.js', 'dist/c-VNF5GLR4.js', 'dist/c-2GCPSVRI.js', 'dist/c-V3TX2C3O.js', 'dist/c-WEETKJNM.js', 'dist/c-DHH3GEJH.js', 'dist/c-IXZCUJTB.js', 'dist/c-QR73QEIN.js', 'dist/c-4SC3WQKJ.js', 'dist/c-4LMM4WR5.js', 'dist/c-ZCKKGA67.js', 'dist/c-UTMCDHZ3.js', 'dist/c-DEOOP7VF.js', 'dist/c-SLSPWS7O.js', 'dist/c-36JWCO4C.js', 'dist/c-PSAM3R2I.js', 'dist/c-ATEONAJC.js', 'dist/c-VI7UUVGG.js', 'dist/c-D272KAHX.js', 'dist/c-476ZKZTK.js', 'dist/c-HJSO2P4N.js', 'dist/c-LJWTUUVD.js', 'dist/c-7RC4MYLH.js', 'dist/c-L6ZVQUWQ.js', 'dist/c-RWTJZJPE.js', 'dist/c-GNIABWRA.js', 'dist/c-RNAE2AHB.js', 'dist/c-AY263EZ5.js', 'dist/c-W33BRBL4.js', 'dist/c-ECJ3DLRK.js', 'dist/c-47CX6UPJ.js', 'dist/c-WFRWP7IU.js', 'dist/c-KP5I7F2L.js', 'dist/c-DR6TLDIM.js', 'dist/c-XN2HSJ27.js', 'dist/c-HBXHZILC.js', 'dist/c-FAM5QT5M.js', 'dist/c-GGLEJUH4.js', 'dist/c-YX2DEHS7.js', 'dist/c-EJTZCUWJ.js', 'dist/c-ELM2P4RU.js', 'dist/c-47RKRIDH.js', 'dist/c-C2XTOFXU.js', 'dist/c-TQMULSAP.js', 'dist/c-YGDFQMKZ.js', 'dist/c-DC2CL65T.js', 'dist/c-PHD5XU3H.js', 'dist/c-JNAC7D27.js', 'dist/c-DHOYMJDB.js', 'dist/c-7J5JFLTC.js', 'dist/c-SHW7IC5C.js', 'dist/c-4T6FLCTP.js', 'dist/c-UUHRE7OW.js', 'dist/c-ROUSA67R.js', 'dist/c-F72EJC6Q.js', 'dist/c-25IC52YG.js', 'dist/c-A7GPA5BV.js', 'dist/c-DDRPEVMB.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
