/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-wgspj6oj'/*CACHE*/;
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
  /*FILES*/ 'dist/c-XJ24FDY3.js', 'dist/c-JENKSKIE.js', 'dist/c-JU3K735Q.js', 'dist/c-OZDOK3GB.js', 'dist/c-PVILPLO7.js', 'dist/c-U6NMU23N.js', 'dist/c-3DLPO2XG.js', 'dist/c-TN5VRMQD.js', 'dist/c-C65IV6MB.js', 'dist/c-RACOKIO7.js', 'dist/c-FMYUAGUB.js', 'dist/c-THD5M6NT.js', 'dist/c-E3LK6HFF.js', 'dist/c-KNVSUGVS.js', 'dist/c-DZUXUHIJ.js', 'dist/c-ICGPXAHU.js', 'dist/c-745TQ4PP.js', 'dist/c-YKWP3C7D.js', 'dist/c-PXWJSJF7.js', 'dist/c-F2QPE2M7.js', 'dist/c-32RVTHDR.js', 'dist/c-SUZELNRY.js', 'dist/c-B4AY7OPD.js', 'dist/c-C66XKV4O.js', 'dist/c-HX4WQKWR.js', 'dist/c-M4NTUYWD.js', 'dist/c-WKZRRNCB.js', 'dist/c-43SYPIC6.js', 'dist/c-F44UTSOA.js', 'dist/c-S2YRP3UV.js', 'dist/c-ARU45OE6.js', 'dist/c-NZKURNA7.js', 'dist/c-TMOWRH4L.js', 'dist/c-UYQD3G5M.js', 'dist/c-SDGWUECK.js', 'dist/c-4FAFUYTN.js', 'dist/c-LGZAICTX.js', 'dist/c-DX7MNPGF.js', 'dist/c-QWETUZAH.js', 'dist/c-FQIFPJGN.js', 'dist/c-G6B2FYOV.js', 'dist/c-XTXVRFL3.js', 'dist/c-EMDGT5OG.js', 'dist/c-P6YEQLPY.js', 'dist/c-MXVCJVBT.js', 'dist/c-YKGW4R3I.js', 'dist/c-QPXJAZZU.js', 'dist/c-CHOBXQ7D.js', 'dist/c-6Y43VPAT.js', 'dist/c-CEDM7DUT.js', 'dist/c-OW6TNWIC.js', 'dist/c-5X245CEN.js', 'dist/c-CU5W4R62.js', 'dist/c-TZVUV2D2.js', 'dist/c-BOQ5XOKX.js', 'dist/c-DCL632YR.js', 'dist/c-ASLLIIHL.js', 'dist/c-RED7RQJX.js', 'dist/c-AHOYFFPP.js', 'dist/c-NB2APDD5.js', 'dist/c-5RL4OCC7.js', 'dist/c-26Y56T3B.js', 'dist/c-OOI5CAIG.js', 'dist/c-DIPI7JAS.js', 'dist/c-U2PD65MY.js', 'dist/c-4TFQWPGT.js', 'dist/c-F3HXXHFA.js', 'dist/c-HBJU3BQL.js', 'dist/c-JCMZPMWR.js', 'dist/c-VUHXHB5O.js', 'dist/c-MTQKH72J.js', 'dist/c-Z7E5YST3.js', 'dist/c-J4F3VNJP.js', 'dist/c-IRJLATH6.js', 'dist/c-AZ3ZHBNH.js', 'dist/c-K2KA6UGP.js', 'dist/c-NQ64YJOH.js', 'dist/c-ZDHSCOQH.js', 'dist/c-HFWUANR3.js', 'dist/c-HXSGONUE.js', 'dist/c-UIYLSRRM.js', 'dist/c-SPLRQZ6W.js', 'dist/c-B73JFQWP.js', 'dist/c-63CRXCXH.js', 'dist/c-4TD7IZ3D.js', 'dist/c-EC7WESTC.js', 'dist/c-AEWTZBRL.js', 'dist/c-7BVVIEH4.js', 'dist/c-XRFF4TMK.js', 'dist/c-PHXSH2IW.js', 'dist/c-WLBLGQT3.js', 'dist/c-QRCB5WL6.js', 'dist/c-TNM4OJZU.js', 'dist/c-QW64OZRD.js', 'dist/c-SFYYMHSP.js', 'dist/c-OA4B543B.js', 'dist/c-MJKN42EJ.js', 'dist/c-WBB2LVZU.js', 'dist/c-WTMDD2EJ.js', 'dist/c-VYDSWLOK.js', 'dist/c-S4DUVA5B.js', 'dist/c-2IY4VKPD.js', 'dist/c-5GRYJSPI.js', 'dist/c-WTSDC2JQ.js', 'dist/c-6ALJ35GT.js', 'dist/c-O2QIQDAC.js', 'dist/c-4Y2XZAHS.js', 'dist/c-C526ZYQA.js', 'dist/c-CKFYCDB3.js', 'dist/c-YZSAQOWZ.js', 'dist/c-43ZBJUTN.js', 'dist/c-FE7K55EM.js', 'dist/c-ZPAXVFNP.js', 'dist/c-Z7DL4PNH.js', 'dist/c-FW2YBMDG.js', 'dist/c-FZUZXTMQ.js', 'dist/c-QMAL3HHB.js', 'dist/c-6GWEPGS7.js', 'dist/c-QVQKOBM2.js', 'dist/c-Q4QKGWLH.js', 'dist/c-QSXEO4BU.js', 'dist/c-VM4ZHA6J.js', 'dist/c-5H5YJFOV.js', 'dist/c-6GIFJUA7.js', 'dist/c-MOTJHJE4.js', 'dist/c-6TFNZINW.js', 'dist/c-5A6D7KE5.js', 'dist/c-2BP3ASHA.js', 'dist/c-6DE7Y6KL.js', 'dist/c-5M6O77MV.js', 'dist/c-YCM624B4.js', 'dist/c-TE4K2V25.js', 'dist/c-ALNZZZIR.js', 'dist/c-QOXNLGCH.js', 'dist/c-PVWH33TJ.js', 'dist/c-V3DTTOGT.js', 'dist/c-5JMP5KGH.js', 'dist/c-LZOM24KE.js', 'dist/c-7EK3J4OA.js', 'dist/c-RJ2NGZ35.js', 'dist/c-U423VSBO.js', 'dist/c-25GNQS4L.js', 'dist/c-EE7EDWNF.js', 'dist/c-B546LSDD.js', 'dist/c-GMWDGGFY.js', 'dist/c-UH3MUBM6.js', 'dist/c-FVVBJAP2.js', 'dist/c-TCDRUKIW.js', 'dist/c-62BRXYGK.js', 'dist/c-NQNDHCOI.js', 'dist/c-3P77LBDX.js', 'dist/c-SQ54QTXK.js', 'dist/c-ITQUV23Z.js', 'dist/c-GTMZLVY2.js', 'dist/c-4VSXPOMK.js', 'dist/c-SMYDA5HY.js', 'dist/c-WUMBA4Z3.js', 'dist/c-PWCKNMF4.js', 'dist/c-F54WQ7B6.js', 'dist/c-537NHKJZ.js', 'dist/a-WGSPJ6OJ.js', 'dist/c-NL7O6ED7.js', 'dist/c-NPDWIS2R.js', 'dist/c-ZO5MMUGJ.js', 'dist/c-SNFRBOGS.js', 'dist/c-7LNQ6NVG.js', 'dist/c-VJ7G7QOS.js', 'dist/c-ZF45AT2V.js', 'dist/c-SXP2OXDJ.js', 'dist/c-ZO5NQ2HS.js', 'dist/c-L3573BLU.js', 'dist/c-QDNBDOHB.js', 'dist/c-H6O344WI.js', 'dist/c-J4LPESWV.js', 'dist/c-UNUWDMF5.js', 'dist/c-VH3NIRGK.js', 'dist/c-ZGE5XZYL.js', 'dist/c-HZ634GKV.js', 'dist/c-K72TF4QT.js', 'dist/c-BFASQ5Y3.js', 'dist/c-UUIPMUOI.js', 'dist/c-YRT5NUW5.js', 'dist/c-FLQDFVK5.js', 'dist/c-CJK74ZO4.js', 'dist/c-N6FHVFQE.js', 'dist/c-5NIZDZ4L.js', 'dist/c-CJC4IB6L.js', 'dist/c-2W4E6INN.js', 'dist/c-IBB5SCWU.js', 'dist/c-E7ML6K42.js', 'dist/c-4VUPUKXZ.js', 'dist/c-U2RFWBFW.js', 'dist/c-WXGJM6BD.js', 'dist/c-4CUKKABX.js', 'dist/c-EZUTGIHT.js', 'dist/c-IAXWCNMJ.js', 'dist/c-3XHQG6FE.js', 'dist/c-UA5XFCBT.js', 'dist/c-TXUJBLXP.js', 'dist/c-U4OMGF6N.js', 'dist/c-AYHVJRX6.js', 'dist/c-3U4WJVIW.js', 'dist/c-LGYOPSYY.js', 'dist/c-UJEZMNAE.js', 'dist/c-WUKCSEIT.js', 'dist/c-WNSZ7HRR.js', 'dist/c-TQMJEP45.js', 'dist/c-YY75UXBQ.js', 'dist/c-TP7DSUA6.js', 'dist/c-RNU7QOE5.js', 'dist/c-5DUA3T37.js', 'dist/c-55UFBGXX.js', 'dist/c-GM6UDZ5M.js', 'dist/c-DUV3PV7F.js', 'dist/c-IHQNM62E.js', 'dist/c-5LBVHPZR.js', 'dist/c-AGAB2DNU.js', 'dist/c-22MRB7PM.js', 'dist/c-CXEIV2HW.js', 'dist/c-XUJVPUVY.js', 'dist/c-XBR7R2IX.js', 'dist/c-IPGZA55N.js', 'dist/c-76CLFTZZ.js', 'dist/c-NHUWBMBJ.js', 'dist/c-TCSDBCJC.js', 'dist/c-Z2HUT2SW.js', 'dist/c-JPUKQQZF.js', 'dist/c-AGCGIRJM.js', 'dist/c-XCM7ZQVD.js', 'dist/c-YQ4Z4M7E.js', 'dist/c-RU76E4O5.js', 'dist/c-KY4SRVSE.js', 'dist/c-ERV75JR2.js', 'dist/c-RWS6N2LN.js', 'dist/c-JXV7YOOF.js', 'dist/c-HEOY43HQ.js', 'dist/c-SLQV2QGU.js', 'dist/c-6GOBR7JV.js', 'dist/c-NPQVVJCO.js', 'dist/c-SOOULCKC.js', 'dist/c-UUQ6XSR6.js', 'dist/c-7Y7XSWBU.js', 'dist/c-R42BHDNN.js', 'dist/c-37TDAMAN.js', 'dist/c-JESMB7OD.js', 'dist/c-UZOIK6AO.js', 'dist/c-NCHMDEMY.js', 'dist/c-PCLBFMSL.js', 'dist/c-PO73CETR.js', 'dist/c-YUQ25DJH.js', 'dist/c-ZGHQC3J3.js', 'dist/c-K2BRCE6E.js', 'dist/c-F2MAHZVC.js', 'dist/c-3EHZZYUB.js', 'dist/c-NKE22KYB.js', 'dist/c-STTZLNX7.js', 'dist/c-LF5C4MPZ.js', 'dist/c-NMGCCO6P.js', 'dist/c-2QNGZPIX.js', 'dist/c-NRX3ZBVJ.js', 'dist/c-P2GXDS75.js', 'dist/c-5HFZUI6L.js', 'dist/c-RO5KVZNL.js', 'dist/c-R5IZHZ2N.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
