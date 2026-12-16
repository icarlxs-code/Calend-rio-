/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-qlcv3tvq'/*CACHE*/;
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
  /*FILES*/ 'dist/c-IZY4PL67.js', 'dist/c-CB7PZWNQ.js', 'dist/c-JSMMGQ2P.js', 'dist/c-2FB63RRO.js', 'dist/c-YB7ETEBH.js', 'dist/c-D2FH3XMK.js', 'dist/c-NFLDP4SA.js', 'dist/c-BX6YU5WA.js', 'dist/c-GOPSO7JB.js', 'dist/c-VXCR6S2F.js', 'dist/c-JSM3APWK.js', 'dist/c-HJOWDZSV.js', 'dist/c-3HUON7O2.js', 'dist/c-UDNGXUIV.js', 'dist/c-TAIC7KZT.js', 'dist/c-K3PZXUR6.js', 'dist/c-MZ62R5LK.js', 'dist/c-M7EU7XMS.js', 'dist/c-B75YR2XW.js', 'dist/c-B4JP5SG4.js', 'dist/c-HPOO2R4C.js', 'dist/c-NV63I3RY.js', 'dist/c-AAMVH36C.js', 'dist/c-KZYG54XK.js', 'dist/c-KMJPU2X7.js', 'dist/c-H2WQILPE.js', 'dist/c-X6DA6BUZ.js', 'dist/c-ZWZMRO25.js', 'dist/c-J43XQR3P.js', 'dist/c-35OD3CCY.js', 'dist/c-ISHRRFOG.js', 'dist/c-4AJ3XIYI.js', 'dist/c-JTMA6GYI.js', 'dist/c-PO2ADRWK.js', 'dist/c-PH2P6XQ2.js', 'dist/c-JBSTINPB.js', 'dist/c-I74HGWAJ.js', 'dist/c-HDFKFRNZ.js', 'dist/c-SQWQVFBV.js', 'dist/c-MWATOLND.js', 'dist/c-OI34JLBI.js', 'dist/c-UPILSCRT.js', 'dist/c-RYVU3GQM.js', 'dist/c-6XSN67NO.js', 'dist/c-OT4QMDCW.js', 'dist/c-X6IUQBB7.js', 'dist/c-ZTD74WA5.js', 'dist/c-3RMKSRFB.js', 'dist/c-67QPDVUC.js', 'dist/c-B46FRVRS.js', 'dist/c-DLMN26JK.js', 'dist/c-WCGCQSUG.js', 'dist/c-S67JUTQU.js', 'dist/c-KCHITDVZ.js', 'dist/c-JPSMTBLI.js', 'dist/c-CK72UX5X.js', 'dist/c-GVSSXAA7.js', 'dist/c-ICZ3UV5R.js', 'dist/c-GSJHQ65F.js', 'dist/c-CCJO33P2.js', 'dist/c-3QD56QSA.js', 'dist/c-BPP3MG3Y.js', 'dist/c-WF2LWWZ3.js', 'dist/c-4QZHTISS.js', 'dist/c-V2W56RGH.js', 'dist/c-EPESUIJ6.js', 'dist/c-QRNIGOZS.js', 'dist/c-YCWLBFEJ.js', 'dist/c-B4PXOSSN.js', 'dist/c-SWEPODS2.js', 'dist/c-D5UBXCIJ.js', 'dist/c-FD47UJTZ.js', 'dist/c-IFEO6MOV.js', 'dist/c-WXHZUDXP.js', 'dist/c-XGLVTMIL.js', 'dist/c-7DF4HBRT.js', 'dist/c-OFPDP4UY.js', 'dist/c-BL5TNUH5.js', 'dist/c-BHKCSUKY.js', 'dist/c-KNX7QYOJ.js', 'dist/c-LDNA5GY2.js', 'dist/c-KSL4CZ7A.js', 'dist/c-FPH75YJY.js', 'dist/c-2YNGH7CA.js', 'dist/c-RYND6SZ3.js', 'dist/c-LM3PHSG3.js', 'dist/c-PLMKULIG.js', 'dist/c-C6HVV76M.js', 'dist/c-O3OPKY6I.js', 'dist/c-AAF3AT5U.js', 'dist/c-WT5Q5D25.js', 'dist/c-FGY25K67.js', 'dist/c-MB2LXXRL.js', 'dist/c-TVQFZBWA.js', 'dist/c-MCM6Q3TN.js', 'dist/c-L64TXLJ7.js', 'dist/c-PZNEYWZK.js', 'dist/c-HJZF5HKL.js', 'dist/c-ZF6DP244.js', 'dist/c-RXKIZJQW.js', 'dist/c-OFVMALQO.js', 'dist/c-5LCTCITA.js', 'dist/c-FO6JBOB2.js', 'dist/c-ZDKDUGG2.js', 'dist/c-7RCFX2S2.js', 'dist/c-YMKBVV4C.js', 'dist/c-Y2LIA5R7.js', 'dist/c-SOVIBIMO.js', 'dist/c-D5DWQH4Z.js', 'dist/c-Q227UGPF.js', 'dist/c-Y7NAYFRF.js', 'dist/c-YUA7RDNS.js', 'dist/c-7IDIQJXH.js', 'dist/c-Q5BDU6OL.js', 'dist/c-L33OMSHP.js', 'dist/c-LTQL55D3.js', 'dist/c-VYWX2WGV.js', 'dist/c-4IKGJ2J4.js', 'dist/c-HU3MEORM.js', 'dist/c-52MRKJWK.js', 'dist/c-YAUAGJHQ.js', 'dist/c-EUPBBCFV.js', 'dist/c-EWDFVNHG.js', 'dist/c-NLW3WDD5.js', 'dist/c-XYXAU3NX.js', 'dist/c-JYX6AEJJ.js', 'dist/c-5HXOEKYB.js', 'dist/c-NUGVYIFP.js', 'dist/c-AYJG4T57.js', 'dist/c-VDR6JUWB.js', 'dist/c-D6OB7YKN.js', 'dist/c-7JHZ22Y6.js', 'dist/c-6UWKRVTX.js', 'dist/c-VXQGTI4R.js', 'dist/c-7VY34PMI.js', 'dist/c-32A6K7ED.js', 'dist/c-ULB2J5DS.js', 'dist/c-HGJP2O3I.js', 'dist/c-WNMBOIVK.js', 'dist/c-TYSWQPUJ.js', 'dist/c-OZFOLZXD.js', 'dist/c-HG5ZN2SQ.js', 'dist/c-Z2LKUKMM.js', 'dist/c-HTODSGPP.js', 'dist/c-X2AAXRVV.js', 'dist/c-SEIT5MVH.js', 'dist/c-HJE6K5JH.js', 'dist/c-GX5BYSKO.js', 'dist/c-BSVOBJPK.js', 'dist/c-4N22KZOX.js', 'dist/c-2NHZZPYS.js', 'dist/c-2IQWGZS5.js', 'dist/c-IW7CYV6C.js', 'dist/c-WIPZM7WH.js', 'dist/c-ZBE46T2X.js', 'dist/c-J5YZ4IQT.js', 'dist/c-YOU4JDSL.js', 'dist/c-5RDNARHX.js', 'dist/c-EHSHGCUG.js', 'dist/c-BGDQG5GC.js', 'dist/c-A7Y7FJQO.js', 'dist/a-QLCV3TVQ.js', 'dist/c-MH2MGYPZ.js', 'dist/c-W5Z5NIL4.js', 'dist/c-TSWDKZ7C.js', 'dist/c-6QNCCRUR.js', 'dist/c-YCQTRZ3S.js', 'dist/c-MYHOUUPS.js', 'dist/c-LF7WRTYZ.js', 'dist/c-7WAIBK4L.js', 'dist/c-J5JL5T4Y.js', 'dist/c-74ZTKGU6.js', 'dist/c-27AGY6RZ.js', 'dist/c-ZA3P4VSL.js', 'dist/c-MPJT7B4C.js', 'dist/c-UHKZ7ZIJ.js', 'dist/c-WKGSFIRY.js', 'dist/c-Y7GBXCSS.js', 'dist/c-MN55FS2V.js', 'dist/c-54565K6L.js', 'dist/c-ZFZASP3N.js', 'dist/c-2F3PIZCH.js', 'dist/c-LXABEITH.js', 'dist/c-SB26LRLX.js', 'dist/c-R2TD76ST.js', 'dist/c-H3I54VWX.js', 'dist/c-AS4ECWOT.js', 'dist/c-ZQ6HTWWC.js', 'dist/c-I65TWHSR.js', 'dist/c-HN6U7N3I.js', 'dist/c-IYAAJTV3.js', 'dist/c-XDZLPI4W.js', 'dist/c-L2N3OKPK.js', 'dist/c-TCYVH5TD.js', 'dist/c-HHDKHMXC.js', 'dist/c-VL34LCYB.js', 'dist/c-RXIV63T5.js', 'dist/c-YCKCBRJO.js', 'dist/c-MAWQSAYI.js', 'dist/c-5GYL53YR.js', 'dist/c-XDOVRXL4.js', 'dist/c-ZYCEYLX6.js', 'dist/c-7BP6QHGF.js', 'dist/c-J46SPE6J.js', 'dist/c-2JOJXJ54.js', 'dist/c-TN3RRKP6.js', 'dist/c-3XV7VBTG.js', 'dist/c-UTXMJDKQ.js', 'dist/c-YPUL2SHI.js', 'dist/c-H34HMUOJ.js', 'dist/c-ZLSOEKCW.js', 'dist/c-RQUXOF7G.js', 'dist/c-Y46YHY5A.js', 'dist/c-HP2CB6E3.js', 'dist/c-XQME4HTA.js', 'dist/c-Y4NWTGYN.js', 'dist/c-NGSYWPWH.js', 'dist/c-MLOD7ZZ5.js', 'dist/c-6ZQQVE63.js', 'dist/c-E6KCN3IU.js', 'dist/c-VUOE3NLH.js', 'dist/c-72INMLFC.js', 'dist/c-Z36JOV3R.js', 'dist/c-75TWBHU5.js', 'dist/c-7TKTYDJI.js', 'dist/c-57XMLOUY.js', 'dist/c-MRZ2IWMJ.js', 'dist/c-P3Y7KWQJ.js', 'dist/c-6N3ETFEQ.js', 'dist/c-T3YWKHR7.js', 'dist/c-7C6VAOSF.js', 'dist/c-RWUAVH62.js', 'dist/c-IHL5OOWX.js', 'dist/c-O2RGSSUX.js', 'dist/c-UB4UIIIB.js', 'dist/c-WPCVEXKP.js', 'dist/c-Q63D43BT.js', 'dist/c-HMPZ6TG3.js', 'dist/c-KFTBWXF4.js', 'dist/c-PHINUKJQ.js', 'dist/c-Q5A3T42F.js', 'dist/c-IF26IW2I.js', 'dist/c-V37WYBHA.js', 'dist/c-GJI5H3PM.js', 'dist/c-5W4LEAK4.js', 'dist/c-W2X6HB6U.js', 'dist/c-XFP4OW7V.js', 'dist/c-PJBMU5VD.js', 'dist/c-LUXLFZ2Z.js', 'dist/c-F3GINNRD.js', 'dist/c-Y5VYPJUP.js', 'dist/c-QUEHMIVQ.js', 'dist/c-NGS5PLWU.js', 'dist/c-TCJIV22T.js', 'dist/c-V3RTV2HX.js', 'dist/c-CTJDSMLO.js', 'dist/c-PVH5THDW.js', 'dist/c-2MEANQTM.js', 'dist/c-UT3EBCZI.js', 'dist/c-3RW7K2P4.js', 'dist/c-2VSZWBLF.js', 'dist/c-NL5QJCGX.js', 'dist/c-TAG3CYQ3.js', 'dist/c-PR4MRIXB.js', 'dist/c-Q55G3SM3.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
