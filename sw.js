/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-55htbt3f'/*CACHE*/;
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
  /*FILES*/ 'dist/c-B2TQBPB3.js', 'dist/c-RVAJJV3M.js', 'dist/c-ASWX4NWP.js', 'dist/c-7GZLLLHU.js', 'dist/c-VSPCOYI7.js', 'dist/c-NL2UJJTD.js', 'dist/c-VI4I2OKA.js', 'dist/c-X6AXPMAS.js', 'dist/c-FRUR6JPY.js', 'dist/c-L7T47VV3.js', 'dist/c-ZHXKAKW2.js', 'dist/c-V6Q7K2NA.js', 'dist/c-3RQTB327.js', 'dist/c-NSH5XQRB.js', 'dist/c-RBVMKPSS.js', 'dist/c-VZPZEPOI.js', 'dist/c-54VAC66F.js', 'dist/c-FOUROVQP.js', 'dist/c-H3MYZDFY.js', 'dist/c-H536ZB7W.js', 'dist/c-TABTYRMO.js', 'dist/c-BFGDQPVG.js', 'dist/c-KRFYWYXX.js', 'dist/c-IJROI4IU.js', 'dist/c-GTSC4FWT.js', 'dist/c-SJL5MGRY.js', 'dist/c-4MAB7WBZ.js', 'dist/c-U67KFUZV.js', 'dist/c-KORTKT4T.js', 'dist/c-WVQOCHV5.js', 'dist/c-GOODB45P.js', 'dist/c-PU73PNIS.js', 'dist/c-JXOIG2B4.js', 'dist/c-OZBXPLAV.js', 'dist/c-DHL7FETN.js', 'dist/c-QIRQ5LA6.js', 'dist/c-M32JBUM2.js', 'dist/c-KCBUZWEH.js', 'dist/c-A3SLIBLI.js', 'dist/c-VAEGQVLB.js', 'dist/c-4L4IYH7P.js', 'dist/c-XUG4KPGX.js', 'dist/c-4ISWZM6T.js', 'dist/c-E2CFKDNY.js', 'dist/c-3U3HGIPB.js', 'dist/c-MNKHMCXG.js', 'dist/c-EGT65HEQ.js', 'dist/c-JSCAZVDZ.js', 'dist/c-WZY67QF2.js', 'dist/c-FOMVQQRI.js', 'dist/c-VZII3AW4.js', 'dist/c-4FHRJVRB.js', 'dist/c-M47HQANO.js', 'dist/c-WQAM6EUP.js', 'dist/c-BDL6PS7O.js', 'dist/c-M2QCW2KK.js', 'dist/c-2V3E4HQP.js', 'dist/c-JHXLFTRU.js', 'dist/c-W2YAVKY5.js', 'dist/c-KKN4BSOQ.js', 'dist/c-PBT6M6XC.js', 'dist/c-6SSPKDTE.js', 'dist/c-V2VKBSVB.js', 'dist/c-S2XQQOKP.js', 'dist/c-LY4XV3BY.js', 'dist/c-PGPTYABE.js', 'dist/c-QHWZ5GTV.js', 'dist/c-CX6ZULEC.js', 'dist/c-EP3RRZK7.js', 'dist/c-SWFF5ZBN.js', 'dist/c-H2GBVOQB.js', 'dist/c-APU7I7PE.js', 'dist/c-672S3ZHQ.js', 'dist/c-VOBFBMIC.js', 'dist/c-CNQQDHYT.js', 'dist/c-EILVUHAG.js', 'dist/c-DNJ6QW4O.js', 'dist/c-MERFMR7V.js', 'dist/c-V2SVVNFM.js', 'dist/c-BI3L557W.js', 'dist/c-CCWVUBXT.js', 'dist/c-JROQ5PA5.js', 'dist/c-QX2VPP3F.js', 'dist/c-HMWB5QY6.js', 'dist/c-K4UVRBRB.js', 'dist/c-HBFWPMLB.js', 'dist/c-ZXHVKJPW.js', 'dist/c-NAFGPXNF.js', 'dist/c-K5QPJKDD.js', 'dist/c-HAKMLLYK.js', 'dist/c-MOFJWTSK.js', 'dist/c-QEYTSPRQ.js', 'dist/c-ZBCQ4SP5.js', 'dist/c-K3MY5ALN.js', 'dist/c-6N53Z5NX.js', 'dist/c-Z5Q6POLH.js', 'dist/c-KEYJ2QFQ.js', 'dist/c-AWENINS7.js', 'dist/c-5LALF3WV.js', 'dist/c-HJWBEYOB.js', 'dist/c-NFSWR3GQ.js', 'dist/c-4S3QJNVU.js', 'dist/c-AR3OGDQY.js', 'dist/c-QHJ37WS6.js', 'dist/c-UCLFH3GN.js', 'dist/c-GCWCRA4F.js', 'dist/c-HRVY5TGH.js', 'dist/c-26NUXBNM.js', 'dist/c-EH5E2WK3.js', 'dist/c-T3GT66XH.js', 'dist/c-XKS6RC4Y.js', 'dist/c-GH24NOFH.js', 'dist/c-6P7GF2DZ.js', 'dist/c-AV25ON3L.js', 'dist/c-B3RDF2OI.js', 'dist/c-IMS4GONX.js', 'dist/c-J6CMFMYF.js', 'dist/c-SZ7APJWZ.js', 'dist/c-JYTNXNFP.js', 'dist/c-MKL7RB6S.js', 'dist/c-2I5SKV4O.js', 'dist/c-F4U5YUZE.js', 'dist/c-FKGXTNTT.js', 'dist/c-ZDJFPAR6.js', 'dist/c-WSQ5JTYJ.js', 'dist/c-EPUNR6LE.js', 'dist/c-74KYKYJZ.js', 'dist/c-6NGA4GTM.js', 'dist/c-KTUJE3TA.js', 'dist/c-C5XKXINO.js', 'dist/c-26VMSIBJ.js', 'dist/c-VMPIZLHX.js', 'dist/c-RPSCGACK.js', 'dist/c-OKPRIBCQ.js', 'dist/c-CH3UKN7C.js', 'dist/c-6SWUTZLQ.js', 'dist/c-CJWW7SQ6.js', 'dist/c-FB7KYX7P.js', 'dist/c-WOA5MDFS.js', 'dist/c-QBFX47M2.js', 'dist/c-TWXDU3GY.js', 'dist/c-EORNPRHH.js', 'dist/c-KQ2PFVSO.js', 'dist/c-JE53FMGO.js', 'dist/c-2HTVYRUW.js', 'dist/c-IPCSPL3K.js', 'dist/c-42ZSZANE.js', 'dist/c-LNJP562Q.js', 'dist/c-MBIYI26Y.js', 'dist/c-V6YPO5YE.js', 'dist/c-PR7W65CF.js', 'dist/c-OD2W6PXV.js', 'dist/c-6NXUUZ6F.js', 'dist/c-FND3STEF.js', 'dist/c-LQGKFYA3.js', 'dist/c-RY7KR6KQ.js', 'dist/c-LGDVE6BB.js', 'dist/c-NLHIWHKY.js', 'dist/c-PLJU7PDH.js', 'dist/c-67RJ57ZT.js', 'dist/c-CEUEH3EP.js', 'dist/a-55HTBT3F.js', 'dist/c-SKNZFZ5G.js', 'dist/c-5MDD5Q5Q.js', 'dist/c-PY7JVDUJ.js', 'dist/c-EV3MZAQR.js', 'dist/c-IP7DCWFV.js', 'dist/c-7HAHIHIK.js', 'dist/c-SKZUP5WF.js', 'dist/c-HMXZ6JMJ.js', 'dist/c-F6APZFEK.js', 'dist/c-C7IVKGPE.js', 'dist/c-IRTSGPEZ.js', 'dist/c-P7C7KD5S.js', 'dist/c-KGAE34TT.js', 'dist/c-MA4TFCIQ.js', 'dist/c-UXOYI57C.js', 'dist/c-YVTBKRNL.js', 'dist/c-RDRKQ3O5.js', 'dist/c-BXESJ5XT.js', 'dist/c-IHAJPU2K.js', 'dist/c-N4GAMRF7.js', 'dist/c-KTEJPUGU.js', 'dist/c-ZL5AFGO6.js', 'dist/c-VJKTKDZ6.js', 'dist/c-5RMGOOEF.js', 'dist/c-CBJDDOHA.js', 'dist/c-UYI6OTCC.js', 'dist/c-36XVC7EW.js', 'dist/c-FAOQOEK2.js', 'dist/c-XECHDVYB.js', 'dist/c-GS7YIA7Q.js', 'dist/c-2RAUSS4Y.js', 'dist/c-LBFVQGGE.js', 'dist/c-Z2V2TP2T.js', 'dist/c-3ZUNIZ74.js', 'dist/c-7FGJFXIF.js', 'dist/c-TG2JIKSN.js', 'dist/c-HFZMB5JY.js', 'dist/c-7NYGQX5C.js', 'dist/c-CUHK43JS.js', 'dist/c-HDNEVPPV.js', 'dist/c-QTNHVUMQ.js', 'dist/c-OAQZWQQ2.js', 'dist/c-CLHCBHSH.js', 'dist/c-WZ54HORE.js', 'dist/c-EQAVJOBM.js', 'dist/c-XUAHMEQX.js', 'dist/c-MPSIRGSV.js', 'dist/c-ZKO4W4VF.js', 'dist/c-BXWMHA3L.js', 'dist/c-HNA4HA4I.js', 'dist/c-QTFNPFGY.js', 'dist/c-VX6AKELG.js', 'dist/c-MARDYCZR.js', 'dist/c-S6E5SFZD.js', 'dist/c-MO3J54XU.js', 'dist/c-GWEUOFTL.js', 'dist/c-M2PQJCGA.js', 'dist/c-UWFCLSOP.js', 'dist/c-O7XY2SI4.js', 'dist/c-6I647TYO.js', 'dist/c-FGUYWCKP.js', 'dist/c-KVGU3FH7.js', 'dist/c-5TANYTFO.js', 'dist/c-HOAKFQGE.js', 'dist/c-NWYMKXNG.js', 'dist/c-ZO7OFHOY.js', 'dist/c-VV6MVBDK.js', 'dist/c-E5JPQTER.js', 'dist/c-6FSUFQHW.js', 'dist/c-I4HCIKN5.js', 'dist/c-4ZVRYHIQ.js', 'dist/c-FVAUOIZE.js', 'dist/c-DHFD3KLB.js', 'dist/c-MIFTXC65.js', 'dist/c-MDRUDF7Z.js', 'dist/c-HTT77FLS.js', 'dist/c-G4AIEVBF.js', 'dist/c-UHNKSR36.js', 'dist/c-B724RPGB.js', 'dist/c-LMKGALLR.js', 'dist/c-5HGW6BFP.js', 'dist/c-7SCRTFNM.js', 'dist/c-43EWFQTZ.js', 'dist/c-J3GWG7DN.js', 'dist/c-76QETOVT.js', 'dist/c-2SC75B4U.js', 'dist/c-BA6PRPNA.js', 'dist/c-L5Y7FDVZ.js', 'dist/c-M4ZGNUIV.js', 'dist/c-6FCOO6PL.js', 'dist/c-XQBSKB67.js', 'dist/c-6ODTJAEX.js', 'dist/c-CRBLDWAI.js', 'dist/c-NRPIVUG2.js', 'dist/c-35D6UYRK.js', 'dist/c-CFZU3OHK.js', 'dist/c-53ECBCO2.js', 'dist/c-CR3JQD6L.js', 'dist/c-CX5NKDA5.js', 'dist/c-OKU5WAAJ.js', 'dist/c-TQVQOH6C.js', 'dist/c-74CFHNVX.js', 'dist/c-QY3642V5.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
