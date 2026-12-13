/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-svxd66b4'/*CACHE*/;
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
  /*FILES*/ 'dist/c-M7ORAIZH.js', 'dist/c-2SCIHQ4S.js', 'dist/c-HC5UNPSM.js', 'dist/c-QHV2YH4L.js', 'dist/c-XSOSDSNO.js', 'dist/c-I6F3I2A7.js', 'dist/c-VAREB7ZV.js', 'dist/c-6QLKFFPZ.js', 'dist/c-N5WFWEEY.js', 'dist/c-T5CZVBBO.js', 'dist/c-GLKPYECB.js', 'dist/c-2W7Z3WRF.js', 'dist/c-CEWGFUNA.js', 'dist/c-2TLUT3LS.js', 'dist/c-COSLLA2Y.js', 'dist/c-RQ7UTEJG.js', 'dist/c-E6B7EJWZ.js', 'dist/c-6JPNAYQO.js', 'dist/c-5ZMTZT2W.js', 'dist/c-VZB2JHE6.js', 'dist/c-YLW4OFCK.js', 'dist/c-LWW7AQFN.js', 'dist/c-YO46BVWI.js', 'dist/c-XAZMUTZQ.js', 'dist/c-MNJ47OTI.js', 'dist/c-34NJU7E3.js', 'dist/c-RDRQSIOX.js', 'dist/c-NFXY4SEA.js', 'dist/c-TKBR6BJ3.js', 'dist/c-44O3DBZG.js', 'dist/c-DOLXVGCM.js', 'dist/c-B4QKCVAX.js', 'dist/c-ZWR2FTGU.js', 'dist/c-X5PH5UPE.js', 'dist/c-Q6URZIQO.js', 'dist/c-EIESP2IX.js', 'dist/c-J3TVLYLE.js', 'dist/c-AFJ35MGY.js', 'dist/c-R53UUZJI.js', 'dist/c-JZWIPBBV.js', 'dist/c-PNLHDWQK.js', 'dist/c-UMHCWWRG.js', 'dist/c-SPZUFIWM.js', 'dist/c-WLKOLBCJ.js', 'dist/c-7INQZDUO.js', 'dist/c-4O57DS5B.js', 'dist/c-EW2YB5L3.js', 'dist/c-S7I7W6TK.js', 'dist/c-WJMOCJNW.js', 'dist/c-66NI3TY4.js', 'dist/c-LFY4H5LT.js', 'dist/c-VPB6U342.js', 'dist/c-2OX5DLII.js', 'dist/c-WJAX3MSQ.js', 'dist/c-FUTCAVZV.js', 'dist/c-TKKT5RVS.js', 'dist/c-25ACWXE2.js', 'dist/c-X23SO7MD.js', 'dist/c-H6DDXGME.js', 'dist/c-MVFZUKRD.js', 'dist/c-MJOHKVDZ.js', 'dist/c-Y4ZM2LGT.js', 'dist/c-MSTOSMNE.js', 'dist/c-XANJJFYJ.js', 'dist/c-Z4OMIHBM.js', 'dist/c-KXO7SOI5.js', 'dist/c-OE7SXP5N.js', 'dist/c-BK2JM2TA.js', 'dist/c-5BXKVEFP.js', 'dist/c-FL7F2TSL.js', 'dist/c-HUGNRBSN.js', 'dist/c-TGIZAFK7.js', 'dist/c-FR362UHP.js', 'dist/c-PEY5WHGT.js', 'dist/c-OT4FR64U.js', 'dist/c-KFVB7EF7.js', 'dist/c-3NQCZI2Z.js', 'dist/c-D5VPWRTV.js', 'dist/c-IWEHJMUO.js', 'dist/c-MRNKNWPB.js', 'dist/c-HPNT5IRU.js', 'dist/c-LIUN7HLN.js', 'dist/c-2DBNS7VB.js', 'dist/c-3KMGRALL.js', 'dist/c-GEQUVJVV.js', 'dist/c-LXRA3GNX.js', 'dist/c-L7HNKBDI.js', 'dist/c-JPXW7B2K.js', 'dist/c-QZV6ICFV.js', 'dist/c-RQVVJVFK.js', 'dist/c-WZPSFYIV.js', 'dist/c-IJX6YS3V.js', 'dist/c-GRMRUAY7.js', 'dist/c-LWMCHL4J.js', 'dist/c-UZUGB274.js', 'dist/c-6K7EVVJ4.js', 'dist/c-564WESUB.js', 'dist/c-MUBAXZVG.js', 'dist/c-KF7MF4N7.js', 'dist/c-TDSWXJDO.js', 'dist/c-B4HDV6X7.js', 'dist/c-YKPOK6OD.js', 'dist/c-5PVFDI4C.js', 'dist/c-3P75CPNO.js', 'dist/c-7JGH7EHO.js', 'dist/c-DMDS4Y7Q.js', 'dist/c-NGVTUESV.js', 'dist/c-EUFAMTHF.js', 'dist/c-PAI52S2L.js', 'dist/c-ZL6K5IF2.js', 'dist/c-TKYLGHRX.js', 'dist/c-CTIHME4W.js', 'dist/c-I7NEA4NK.js', 'dist/c-VWEEKDWL.js', 'dist/c-OWJB6FMQ.js', 'dist/c-45DITOBG.js', 'dist/c-PSXTC53G.js', 'dist/c-CALYQIR6.js', 'dist/c-SWYPVU33.js', 'dist/c-FZMYCTB7.js', 'dist/c-PPE6BC2C.js', 'dist/c-MOEHOULW.js', 'dist/c-5DL2TBB3.js', 'dist/c-WZDI7AF5.js', 'dist/c-NAOAXRCH.js', 'dist/c-36MSIIJQ.js', 'dist/c-T2QO5VEZ.js', 'dist/c-46ZEC3PR.js', 'dist/c-F77GL5KS.js', 'dist/c-J6QZUXZ3.js', 'dist/c-BYRBSI6Q.js', 'dist/c-547FTGIB.js', 'dist/c-QH6O2IWQ.js', 'dist/c-TUKBMUPY.js', 'dist/c-YMRHRNK4.js', 'dist/c-J7BLWG7N.js', 'dist/c-A6PQSTJF.js', 'dist/c-MNBEJE7X.js', 'dist/c-52437DGL.js', 'dist/c-KAH4IOO5.js', 'dist/c-7OOH4IF6.js', 'dist/c-QIBPG6WA.js', 'dist/c-UMHWAZRX.js', 'dist/c-AFR44A24.js', 'dist/c-C2THI4BN.js', 'dist/c-LXEBRWDT.js', 'dist/c-QU4TYIRY.js', 'dist/c-2TJWXQBJ.js', 'dist/c-TZRDIIXD.js', 'dist/c-N3UTSFMX.js', 'dist/c-2EG2LRSR.js', 'dist/c-CPMUGIHI.js', 'dist/c-T3G2ZF63.js', 'dist/c-NIB7BSDE.js', 'dist/c-P2A3LM6I.js', 'dist/c-KQ236DCO.js', 'dist/a-SVXD66B4.js', 'dist/c-CTM6ASHW.js', 'dist/c-DTBF2YIP.js', 'dist/c-K6RVA7F3.js', 'dist/c-4INNN2NC.js', 'dist/c-JGJQETVK.js', 'dist/c-NV3OJ4AY.js', 'dist/c-T3WLVPRG.js', 'dist/c-X7F63XNU.js', 'dist/c-D336B7T7.js', 'dist/c-C3THFSGT.js', 'dist/c-4P2F6ED3.js', 'dist/c-CIYPHYHB.js', 'dist/c-KX6GCDIM.js', 'dist/c-CWVZLW2Z.js', 'dist/c-GNFU4YQK.js', 'dist/c-AONUNAIK.js', 'dist/c-F23E7NHF.js', 'dist/c-HISJBQF7.js', 'dist/c-VUOGNH7J.js', 'dist/c-BVT6HJV7.js', 'dist/c-YDKJLZVX.js', 'dist/c-CKD2H32Y.js', 'dist/c-IGX7WKHS.js', 'dist/c-PZEJDC62.js', 'dist/c-YHPXTZYE.js', 'dist/c-GMII5NPK.js', 'dist/c-GGGJGL7T.js', 'dist/c-O5NJE4E5.js', 'dist/c-V5NKXFEI.js', 'dist/c-L6CV2HBC.js', 'dist/c-YBXE4WAU.js', 'dist/c-Y4IQ2COP.js', 'dist/c-DRSF2JR3.js', 'dist/c-ZLX5EGMJ.js', 'dist/c-K6LAEHDG.js', 'dist/c-QDQ5WD2E.js', 'dist/c-DSDVAQBC.js', 'dist/c-6JFX4QXG.js', 'dist/c-GO5PTQZL.js', 'dist/c-2Q4MP636.js', 'dist/c-X5OCD7AU.js', 'dist/c-XE73M5XJ.js', 'dist/c-45G3OHDX.js', 'dist/c-YSACVL7W.js', 'dist/c-XXNTXGOA.js', 'dist/c-XAK72Y7U.js', 'dist/c-XZDWOQTV.js', 'dist/c-VEUJNENT.js', 'dist/c-KE2U6ESP.js', 'dist/c-7QPH4TLO.js', 'dist/c-DEDM6KME.js', 'dist/c-4GCWNEXW.js', 'dist/c-5ABQCP5Z.js', 'dist/c-JFTUXWEG.js', 'dist/c-2MHR6UWJ.js', 'dist/c-YVWMVKGC.js', 'dist/c-SMWTEBO3.js', 'dist/c-QROICNXD.js', 'dist/c-7FAXVQ63.js', 'dist/c-5ADYATHP.js', 'dist/c-VOQAGRUC.js', 'dist/c-DOZHDIC7.js', 'dist/c-UXD4NG4E.js', 'dist/c-NWIK3GEB.js', 'dist/c-YICZLBZF.js', 'dist/c-FERIQ4VG.js', 'dist/c-X2PLO6UY.js', 'dist/c-V73QAYRN.js', 'dist/c-3T7VXZHS.js', 'dist/c-EGRYVAW5.js', 'dist/c-EMCTHVAJ.js', 'dist/c-SR6KQYMU.js', 'dist/c-4SO4NCNW.js', 'dist/c-2JQMBROT.js', 'dist/c-4BNFMDQ4.js', 'dist/c-RLISPTEV.js', 'dist/c-EZCIFIWZ.js', 'dist/c-753GLGWF.js', 'dist/c-GXOVHDLQ.js', 'dist/c-PXZIOU27.js', 'dist/c-YAFGFSE7.js', 'dist/c-D6R5LAGP.js', 'dist/c-ZIQXT6LJ.js', 'dist/c-NNDT7H5L.js', 'dist/c-ORYXCQLM.js', 'dist/c-HO56TCCD.js', 'dist/c-UZXLTE6X.js', 'dist/c-QRRIHOQA.js', 'dist/c-6LO3ERZK.js', 'dist/c-C6RQUGQN.js', 'dist/c-JQTRQCGP.js', 'dist/c-L2E5V5L3.js', 'dist/c-RJJKAUAQ.js', 'dist/c-2DDI3TVY.js', 'dist/c-4WKVCDHI.js', 'dist/c-XNHK2QFH.js', 'dist/c-OIVOHT2P.js', 'dist/c-6XTF4TEQ.js', 'dist/c-AZYH7HVL.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
