/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-pyisuest'/*CACHE*/;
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
  /*FILES*/ 'dist/c-E7OAKN6F.js', 'dist/c-LDPMFZXD.js', 'dist/c-SXBWZT2Z.js', 'dist/c-AE6DPDS7.js', 'dist/c-XY6EBXIJ.js', 'dist/c-AYMNZMTS.js', 'dist/c-3F3XSGO2.js', 'dist/c-2F5IBP2H.js', 'dist/c-C7DYFPGZ.js', 'dist/c-7L7S2ZZJ.js', 'dist/c-K2ITOLVN.js', 'dist/c-BESKVWRB.js', 'dist/c-TCF664WN.js', 'dist/c-EAQHIMVK.js', 'dist/c-IIIIYJTZ.js', 'dist/c-IAVYV744.js', 'dist/c-XTSOC4ZD.js', 'dist/c-22JK5UAU.js', 'dist/c-PEDTCNN5.js', 'dist/c-YBG5B475.js', 'dist/c-GEC5JFFF.js', 'dist/c-JAYII7ZE.js', 'dist/c-6FG2YWVQ.js', 'dist/c-SVVN6ORT.js', 'dist/c-ERSA27L5.js', 'dist/c-EFLNFRPW.js', 'dist/c-65K3BSBB.js', 'dist/c-EYBWT2GW.js', 'dist/c-TVR7OC2S.js', 'dist/c-S3N237CT.js', 'dist/c-KC2L6ZWP.js', 'dist/c-HLW7A77P.js', 'dist/c-2EGUDE5G.js', 'dist/c-3WOHITHP.js', 'dist/c-57IFFHOR.js', 'dist/c-BWQO4KJZ.js', 'dist/c-6ATIW4T4.js', 'dist/c-DELAVZYX.js', 'dist/c-MOKBK4W7.js', 'dist/c-HA5O5R53.js', 'dist/c-YKXYOXXG.js', 'dist/c-ODUI6H7L.js', 'dist/c-VNTUZFSY.js', 'dist/c-YBANRAOD.js', 'dist/c-H5PIZPCL.js', 'dist/c-7X4CFST5.js', 'dist/c-JBEJEQA6.js', 'dist/c-SKKJT2X6.js', 'dist/c-XY5PBYRC.js', 'dist/c-EVKEBMO4.js', 'dist/c-H3DSFUIL.js', 'dist/c-67HDMSOO.js', 'dist/c-2UXNMOWO.js', 'dist/c-I53TGMXK.js', 'dist/c-AJCIWTW7.js', 'dist/c-PU42KKA2.js', 'dist/c-OV2SBSHS.js', 'dist/c-CHAGOF2B.js', 'dist/c-YEQYRVMG.js', 'dist/c-QZ2YWZMF.js', 'dist/c-EXJAKVBN.js', 'dist/c-Y3O247SR.js', 'dist/c-VA26JT32.js', 'dist/c-47CJ5RG5.js', 'dist/c-XRFLOMKT.js', 'dist/c-5NPUAKOR.js', 'dist/c-FEYODCK3.js', 'dist/c-3DSVOCDG.js', 'dist/c-35QV5EPZ.js', 'dist/c-F7WKK2UO.js', 'dist/c-YV2T7GPH.js', 'dist/c-672DFGYW.js', 'dist/c-BCFYD6UO.js', 'dist/c-SNHKW4LD.js', 'dist/c-X3D2V53L.js', 'dist/c-MACC4DDY.js', 'dist/c-NH3LTC4E.js', 'dist/c-OS5WZPYI.js', 'dist/c-CYDZHBC5.js', 'dist/c-7BKSQ4EB.js', 'dist/c-CSOU7JWU.js', 'dist/c-XDYHUWIS.js', 'dist/c-2JASLEC5.js', 'dist/c-FCJ3WZR6.js', 'dist/c-2ALBVRJM.js', 'dist/c-CQNRTFF3.js', 'dist/c-B5JAEYW2.js', 'dist/c-UAYPQF6M.js', 'dist/c-7MG5OGWJ.js', 'dist/c-AJHUVPFC.js', 'dist/c-NTQD7UUO.js', 'dist/c-OSXCKH6J.js', 'dist/c-BV2UPV4H.js', 'dist/c-U3IKYCAH.js', 'dist/c-OWRENXI2.js', 'dist/c-TCL36RCE.js', 'dist/c-OTNAPI2S.js', 'dist/c-QVXDV5DB.js', 'dist/c-C3NKZUU4.js', 'dist/c-WS2EYPOH.js', 'dist/c-2RAXDR67.js', 'dist/c-MC7L4RQE.js', 'dist/c-H2PJEZ5U.js', 'dist/c-7PWNJA62.js', 'dist/c-J3UDCNIL.js', 'dist/c-DNTNPK3N.js', 'dist/c-B6J5ENHB.js', 'dist/c-XY457KQT.js', 'dist/c-3YA6BSYF.js', 'dist/c-ZJL2FMZ5.js', 'dist/c-MPU3ZICX.js', 'dist/c-2R6CWNFX.js', 'dist/c-44T7QCEQ.js', 'dist/c-UVQ35IXS.js', 'dist/c-A4ZFIMKY.js', 'dist/c-NRBTY4C3.js', 'dist/c-VCJFUX34.js', 'dist/c-TZFCS66Q.js', 'dist/c-5MQZTE4Z.js', 'dist/c-65DGSU6S.js', 'dist/c-BFQ6TUV6.js', 'dist/c-LMELKBWD.js', 'dist/c-5NOKMRKH.js', 'dist/c-USPVZBFT.js', 'dist/c-2E5BSPNZ.js', 'dist/c-ZB3RMPXW.js', 'dist/c-SJ64LXFV.js', 'dist/c-JDVM3XRE.js', 'dist/c-XIB6UZO3.js', 'dist/c-YWADCFSD.js', 'dist/c-HID74V7J.js', 'dist/c-SXEPO7J3.js', 'dist/c-2NQIYLS2.js', 'dist/c-UIJHATHZ.js', 'dist/c-ZILNM7HO.js', 'dist/c-XBGALQBW.js', 'dist/c-U2GNKLZM.js', 'dist/c-UI5JCVT4.js', 'dist/c-KBUUSBTW.js', 'dist/c-C75VPISN.js', 'dist/c-QCGJBQTI.js', 'dist/c-QIAHLGRR.js', 'dist/c-EZDS36IM.js', 'dist/c-6DVWKVD5.js', 'dist/c-ADQBHFXW.js', 'dist/c-SQOR5U56.js', 'dist/c-YODUOF5D.js', 'dist/c-HF3W33TX.js', 'dist/c-GZI3HREX.js', 'dist/c-OQN64FLM.js', 'dist/c-EPYAXDQW.js', 'dist/c-J4ALBBZY.js', 'dist/c-63D4F534.js', 'dist/c-N7JZM5TC.js', 'dist/c-5ACKKZCN.js', 'dist/c-OCM3NDEG.js', 'dist/c-5BWHXCQA.js', 'dist/c-GRSNEK27.js', 'dist/c-43KICQQ4.js', 'dist/c-HM7F5NKU.js', 'dist/c-27QFJ4DU.js', 'dist/a-PYISUEST.js', 'dist/c-RS44HFS5.js', 'dist/c-7X7CRYXS.js', 'dist/c-7T3QGQJ6.js', 'dist/c-BN7C7RUL.js', 'dist/c-UPPNK3SZ.js', 'dist/c-5SWAHTCC.js', 'dist/c-6HSIEWE3.js', 'dist/c-KHTOTPXV.js', 'dist/c-MQWMOTY2.js', 'dist/c-TSP5O57J.js', 'dist/c-53P3V523.js', 'dist/c-2D3BWECD.js', 'dist/c-7Z2DYLAY.js', 'dist/c-WFHB5ZAE.js', 'dist/c-GG7TU6W4.js', 'dist/c-H33ZZ76C.js', 'dist/c-Z77JJDVK.js', 'dist/c-C3MJMHSM.js', 'dist/c-FYMUUJUZ.js', 'dist/c-ZULTEN6C.js', 'dist/c-EWSEOPLP.js', 'dist/c-MJPGFBDB.js', 'dist/c-ARSPQCCL.js', 'dist/c-QMEMY6KE.js', 'dist/c-P2FZ5PRI.js', 'dist/c-6QPFXD3Y.js', 'dist/c-JOM6UY3M.js', 'dist/c-3EEOONA7.js', 'dist/c-A7NGNP24.js', 'dist/c-IXQTBUAL.js', 'dist/c-4RVZP74P.js', 'dist/c-WYOJBJVV.js', 'dist/c-2DVE2JU6.js', 'dist/c-7Q3LIGIC.js', 'dist/c-FKNWWREG.js', 'dist/c-HPUJ6IKY.js', 'dist/c-4E35KZ6T.js', 'dist/c-5G77HEKC.js', 'dist/c-CTZDLU3B.js', 'dist/c-5RVLNTIA.js', 'dist/c-2FLGNWM3.js', 'dist/c-N67UH3PX.js', 'dist/c-E3NGJDTP.js', 'dist/c-PTARNOUN.js', 'dist/c-R6RUDDGH.js', 'dist/c-TIWKITRS.js', 'dist/c-OTHSTNJE.js', 'dist/c-JCICB53D.js', 'dist/c-ORIHX24R.js', 'dist/c-WQEESJ5R.js', 'dist/c-EIPXA2YZ.js', 'dist/c-JBZKLQL5.js', 'dist/c-5IFQR2TJ.js', 'dist/c-FDKOMZKM.js', 'dist/c-OJV6FTA7.js', 'dist/c-TE3UQTQO.js', 'dist/c-BY7CWIEE.js', 'dist/c-OPDG6W6L.js', 'dist/c-62CSCS3G.js', 'dist/c-LWH2O23P.js', 'dist/c-AQTPINQF.js', 'dist/c-NAC63BW6.js', 'dist/c-FQPQQ4UA.js', 'dist/c-464IG3CL.js', 'dist/c-QCCZB6NF.js', 'dist/c-AICCA6GV.js', 'dist/c-ONJXFNEU.js', 'dist/c-GSHULMDL.js', 'dist/c-4OU7LCK2.js', 'dist/c-XFIBHQ7J.js', 'dist/c-4JMFQVFD.js', 'dist/c-CBDKBSMT.js', 'dist/c-ZAVQHHJD.js', 'dist/c-4FCEQ52C.js', 'dist/c-DEFMSGTF.js', 'dist/c-EPWF3GMO.js', 'dist/c-7P7DVKWF.js', 'dist/c-FJFQVQSW.js', 'dist/c-NHZHPADR.js', 'dist/c-WNYXQ35T.js', 'dist/c-HMJCATXX.js', 'dist/c-WGMSKTBY.js', 'dist/c-WDLFYMYN.js', 'dist/c-H5N67S6E.js', 'dist/c-D5VF3SIM.js', 'dist/c-MYPWLOHG.js', 'dist/c-XPBN2OQ5.js', 'dist/c-EEKMOGZM.js', 'dist/c-VMWUTCHU.js', 'dist/c-DJKBJP46.js', 'dist/c-TGRXPT3R.js', 'dist/c-7EKADUKH.js', 'dist/c-NMC72ZOG.js', 'dist/c-47YGGN3W.js', 'dist/c-W2NLEEBP.js', 'dist/c-UNZMPOCY.js', 'dist/c-6SXZGVYI.js', 'dist/c-3J73SAKK.js', 'dist/c-BZP54R4K.js', 'dist/c-CVRPX5LO.js', 'dist/c-WLSBC7EF.js', 'dist/c-K4BYWS7A.js', 'dist/c-7ZFRJTHD.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
