/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-45ucmczk'/*CACHE*/;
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
  /*FILES*/ 'dist/c-BQFBUQ6S.js', 'dist/c-WOP5PBDZ.js', 'dist/c-3WDDDKFV.js', 'dist/c-KNHELGS4.js', 'dist/c-SFAI4YU2.js', 'dist/c-TE23XDL4.js', 'dist/c-CWSW5EU6.js', 'dist/c-74OVGXSS.js', 'dist/c-SQK2QO5I.js', 'dist/c-JVNUZQGH.js', 'dist/c-TMRP4O6V.js', 'dist/c-CQZKMKUT.js', 'dist/c-KES7GDBY.js', 'dist/c-6M3DESEN.js', 'dist/c-SXEPO54T.js', 'dist/c-RWO4KZX3.js', 'dist/c-Z2FH7Z5B.js', 'dist/c-ORDZQR7Z.js', 'dist/c-NSWBLCYY.js', 'dist/c-EEWCQVTK.js', 'dist/c-CYGRZWBC.js', 'dist/c-H2AVNKAO.js', 'dist/c-3JQJFYM3.js', 'dist/c-I62E5HFJ.js', 'dist/c-JJUNNXFN.js', 'dist/c-EO6I5V4E.js', 'dist/c-B733QWLE.js', 'dist/c-GWSOPPEW.js', 'dist/c-3KTIM7L5.js', 'dist/c-XH7IKTXQ.js', 'dist/c-T4MOSTS4.js', 'dist/c-YTUZQVN2.js', 'dist/c-MQ6E3HYZ.js', 'dist/c-EYBL2MBB.js', 'dist/c-PWGBM3HW.js', 'dist/c-XTMIVW4W.js', 'dist/c-56QTZIIO.js', 'dist/c-VOEGGHY2.js', 'dist/c-PM5656ID.js', 'dist/c-DABPODK7.js', 'dist/c-7GALOM32.js', 'dist/c-5VQCZ6TX.js', 'dist/c-QNUS2WCF.js', 'dist/c-63PVKFBS.js', 'dist/c-PWVXLWBC.js', 'dist/c-5LQN622N.js', 'dist/c-3NSRC6ZR.js', 'dist/c-557YGDDB.js', 'dist/c-GHLRSHWN.js', 'dist/c-GJEY36LF.js', 'dist/c-P4IAX73C.js', 'dist/c-VM5ITHM5.js', 'dist/c-U3PG5PMU.js', 'dist/c-MUIMD3ZK.js', 'dist/c-NFJZQZZS.js', 'dist/c-GRTR6CPR.js', 'dist/c-VK44RAZ6.js', 'dist/c-KKI4VGXL.js', 'dist/c-ZRAOEPI6.js', 'dist/c-2ISN7Z23.js', 'dist/c-5ZG7GLSV.js', 'dist/c-JM6MX6NQ.js', 'dist/c-YT5OHCMO.js', 'dist/c-UDRJUSOK.js', 'dist/c-GV5GSSDN.js', 'dist/c-UXWH34SA.js', 'dist/c-66V3E3BQ.js', 'dist/c-WNROQ7TC.js', 'dist/c-6JZFXPZM.js', 'dist/c-GAUM6FHW.js', 'dist/c-XSRKY3GZ.js', 'dist/c-PZETWSTV.js', 'dist/c-23NIH4HK.js', 'dist/c-YRWHL5QG.js', 'dist/c-GSDPFKDL.js', 'dist/c-737VZM3S.js', 'dist/c-N7HUIRON.js', 'dist/c-3I6W2O3S.js', 'dist/c-QC3SL4HH.js', 'dist/c-AHFH74Z4.js', 'dist/c-GW6FNUHW.js', 'dist/c-64O56GD6.js', 'dist/c-335FCNIA.js', 'dist/c-FKRTS7V3.js', 'dist/c-IT4KDVN4.js', 'dist/c-DJOOUKJH.js', 'dist/c-IYPXSX6V.js', 'dist/c-4EHE4KXJ.js', 'dist/c-VZ26M47S.js', 'dist/c-VNIPZVIC.js', 'dist/c-6ZUZZGM3.js', 'dist/c-2XU56YUR.js', 'dist/c-YPK6PGWR.js', 'dist/c-JHX277OS.js', 'dist/c-MXTX7HBL.js', 'dist/c-IYSPOKU7.js', 'dist/c-JKB4CZAI.js', 'dist/c-KRSJSPLU.js', 'dist/c-X3EKPYGQ.js', 'dist/c-SIUTFORX.js', 'dist/c-MP2NCANT.js', 'dist/c-TVOJEXRQ.js', 'dist/c-CBTALEMN.js', 'dist/c-ZXE3IMID.js', 'dist/c-FAMJNDNE.js', 'dist/c-RBAJ6KEB.js', 'dist/c-BZUXI32H.js', 'dist/c-YP7QMFKU.js', 'dist/c-FRHXGKRT.js', 'dist/c-D6RXU3HO.js', 'dist/c-6ZMZW7DB.js', 'dist/c-366PGBEN.js', 'dist/c-DO7ZIGXL.js', 'dist/c-XPLNRBTW.js', 'dist/c-IPEBKQIT.js', 'dist/c-MUVI64H2.js', 'dist/c-YQBONKIK.js', 'dist/c-5VMJT5YT.js', 'dist/c-BKJZKADV.js', 'dist/c-ZFQ5FQPF.js', 'dist/c-2RZC3GBN.js', 'dist/c-IFULU65Q.js', 'dist/c-R25OYFEM.js', 'dist/c-DNU3ZQNN.js', 'dist/c-2XRC5MG7.js', 'dist/c-IH5DN2KS.js', 'dist/c-D6ZMB5JC.js', 'dist/c-TRBB4T66.js', 'dist/c-6MGH2F7P.js', 'dist/c-3VS2HTUE.js', 'dist/c-6SAPIAOX.js', 'dist/c-OQNK2G3B.js', 'dist/c-AZH5UCM3.js', 'dist/c-MUTQNKQ6.js', 'dist/c-E55RQVII.js', 'dist/c-AST6PDIQ.js', 'dist/c-62QIHPUW.js', 'dist/c-VCBXXD27.js', 'dist/c-WAOMU6I6.js', 'dist/c-EDQQIJFA.js', 'dist/c-C36B23HU.js', 'dist/c-TDGB4FPH.js', 'dist/c-FJZ2SFV7.js', 'dist/c-PHRVXICP.js', 'dist/c-7DZ5QE5T.js', 'dist/c-XG5P4CMZ.js', 'dist/c-BZ6MMWMG.js', 'dist/c-YHTJWMQZ.js', 'dist/c-3GORH5HC.js', 'dist/c-XN7BQJ2K.js', 'dist/c-A7GZEEVD.js', 'dist/c-YSU4XZCW.js', 'dist/c-DCGPVQ6B.js', 'dist/c-OCOTHNMB.js', 'dist/c-ORPG7TBN.js', 'dist/c-4DGJTQFW.js', 'dist/c-VTTM2IDJ.js', 'dist/c-KQ6CXR4B.js', 'dist/c-ORIECBR2.js', 'dist/a-45UCMCZK.js', 'dist/c-6GJYSCUI.js', 'dist/c-PMFNSC4J.js', 'dist/c-NYOJSDTZ.js', 'dist/c-ZBLA6LV5.js', 'dist/c-OLW4VLEX.js', 'dist/c-GECJNBTB.js', 'dist/c-QEFRT2Z7.js', 'dist/c-V77K3Y42.js', 'dist/c-4XNSE4CQ.js', 'dist/c-ESD6AYZT.js', 'dist/c-TWQCF3QZ.js', 'dist/c-Z4TAEV36.js', 'dist/c-UHEXMV3K.js', 'dist/c-JUOTOVLJ.js', 'dist/c-ZNY7VRNH.js', 'dist/c-GW7NVANP.js', 'dist/c-OAXHB26M.js', 'dist/c-6OAIOTYS.js', 'dist/c-QGYRXH6F.js', 'dist/c-QXBJD4FE.js', 'dist/c-VUL345IN.js', 'dist/c-25KS4YU3.js', 'dist/c-AUZR5MHO.js', 'dist/c-YT6VHWVV.js', 'dist/c-VT7ZWH6X.js', 'dist/c-FOB4B5NL.js', 'dist/c-PONBKHZR.js', 'dist/c-6AZCNVLW.js', 'dist/c-WS2QXJ3Z.js', 'dist/c-TFBYMV6S.js', 'dist/c-4VWE56ML.js', 'dist/c-PY75DEMS.js', 'dist/c-622VMRTZ.js', 'dist/c-XR3TPTHY.js', 'dist/c-S5GN6LN4.js', 'dist/c-64MICLEM.js', 'dist/c-X32XCVZ7.js', 'dist/c-ELMXZNRO.js', 'dist/c-M7ABLIMP.js', 'dist/c-S43MEYFT.js', 'dist/c-H5OVRFSK.js', 'dist/c-DCL5UG3T.js', 'dist/c-4F4K2ZVR.js', 'dist/c-J7VEVF27.js', 'dist/c-W6LLV5L3.js', 'dist/c-B6X5MXTD.js', 'dist/c-3R54YZDW.js', 'dist/c-2GFAVXHQ.js', 'dist/c-4RRCLHP2.js', 'dist/c-X6SCC376.js', 'dist/c-2VZ5ONX4.js', 'dist/c-G4LWICE5.js', 'dist/c-JOCVQFD7.js', 'dist/c-DCGD4XUW.js', 'dist/c-G6CKVJQ2.js', 'dist/c-TR3HAXUZ.js', 'dist/c-RCBCZOTE.js', 'dist/c-W2F4HS2U.js', 'dist/c-UJOOI3SF.js', 'dist/c-C5JCR6NL.js', 'dist/c-EDWAYKTY.js', 'dist/c-YNRHGWHW.js', 'dist/c-S4PVEUMU.js', 'dist/c-6X7ASKGR.js', 'dist/c-XDHDEXLS.js', 'dist/c-25IMWZYZ.js', 'dist/c-FYGICZ56.js', 'dist/c-QQEDEWB4.js', 'dist/c-UGMNYZ4G.js', 'dist/c-CVWZCD2F.js', 'dist/c-IU3PEIS6.js', 'dist/c-MKWQUAZW.js', 'dist/c-VOGNO4M4.js', 'dist/c-F3VX2FQY.js', 'dist/c-EDGVBDYV.js', 'dist/c-5RQUQHLF.js', 'dist/c-BHPL5G3T.js', 'dist/c-3RVGGW4K.js', 'dist/c-I3DRIPNU.js', 'dist/c-UBB5D6PD.js', 'dist/c-ICGYQBJ2.js', 'dist/c-LBXDJEBN.js', 'dist/c-VA6W2W3H.js', 'dist/c-HWEZQM3V.js', 'dist/c-QQNNUMNH.js', 'dist/c-4J2K7KFC.js', 'dist/c-AJGT6EL5.js', 'dist/c-QBIIAUXC.js', 'dist/c-OMCCOUPQ.js', 'dist/c-IFCLKR4L.js', 'dist/c-AHWEBE6E.js', 'dist/c-J6I4DYSD.js', 'dist/c-Z4ATEVEC.js', 'dist/c-7DJAZA45.js', 'dist/c-DX4NXDY4.js', 'dist/c-TJRXZONV.js', 'dist/c-S4IIQW76.js', 'dist/c-TXSOJ52T.js', 'dist/c-4FBFNTEC.js', 'dist/c-G6RCQ6Y4.js', 'dist/c-7K4TW4YP.js', 'dist/c-AQR3HVX7.js', 'dist/c-BGAWP3RM.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
