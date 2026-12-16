/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-htclkexo'/*CACHE*/;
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
  /*FILES*/ 'dist/c-CAOMFO4K.js', 'dist/c-2CZCNKBI.js', 'dist/c-3XMEWGUQ.js', 'dist/c-EBBW4JBY.js', 'dist/c-IQL72NBN.js', 'dist/c-33CEXQ4K.js', 'dist/c-GMRUW2RA.js', 'dist/c-LD7SKLCP.js', 'dist/c-4U6Q7RTD.js', 'dist/c-7ZGBPZSW.js', 'dist/c-PMFMLR3R.js', 'dist/c-R7V4YJFB.js', 'dist/c-BRNFRWXB.js', 'dist/c-2WEMNVCV.js', 'dist/c-2TB35BN6.js', 'dist/c-6KNC27L4.js', 'dist/c-LEFHCIO2.js', 'dist/c-TPCZ5U4F.js', 'dist/c-UTG4WRZH.js', 'dist/c-RHAEWTPZ.js', 'dist/c-L6KUVWMW.js', 'dist/c-EAZ2XAAM.js', 'dist/c-ZIIBVN6I.js', 'dist/c-7SPXIXG3.js', 'dist/c-S6SKATIV.js', 'dist/c-M7LIHMV3.js', 'dist/c-3WHGT2VW.js', 'dist/c-GAL6UIRX.js', 'dist/c-6BK5MHMM.js', 'dist/c-6RD7YMGE.js', 'dist/c-PWQXXFTJ.js', 'dist/c-4I77TKMP.js', 'dist/c-JM5WMCZA.js', 'dist/c-SG5FURFX.js', 'dist/c-VXBQQPWR.js', 'dist/c-T2BQ3JMW.js', 'dist/c-YXUR554D.js', 'dist/c-T2YQF36K.js', 'dist/c-YGG4CMJZ.js', 'dist/c-5TK4TZAV.js', 'dist/c-EDJDYGHH.js', 'dist/c-ZB7QBLZF.js', 'dist/c-BRCVTLUL.js', 'dist/c-RSYZXQPM.js', 'dist/c-TYLKFEGA.js', 'dist/c-OYVRVGLM.js', 'dist/c-WUO5LFLM.js', 'dist/c-T4DRMBGD.js', 'dist/c-PBLPHYUL.js', 'dist/c-B7QY5QGX.js', 'dist/c-IUBBJKYW.js', 'dist/c-GQE4IHW2.js', 'dist/c-EGUPENFY.js', 'dist/c-2CMRRYML.js', 'dist/c-VUBC7JED.js', 'dist/c-5J2NA7Q2.js', 'dist/c-57STPWJB.js', 'dist/c-JLERZDFQ.js', 'dist/c-GFL5YWUX.js', 'dist/c-TBMQLXY5.js', 'dist/c-XKSTTCNU.js', 'dist/c-577NCXGU.js', 'dist/c-2IHA2HHL.js', 'dist/c-XJLZ7S67.js', 'dist/c-BDOKEAYB.js', 'dist/c-DT4CNNDR.js', 'dist/c-F3X2BUHP.js', 'dist/c-UKVRWJZK.js', 'dist/c-HUXICFGG.js', 'dist/c-GWH4GYJH.js', 'dist/c-KVQQOSNQ.js', 'dist/c-56CSC5MK.js', 'dist/c-GGO5W7LY.js', 'dist/c-HSPEEF7E.js', 'dist/c-JORXXT3E.js', 'dist/c-VGUQ6XHX.js', 'dist/c-4PFQL3XO.js', 'dist/c-B24DH6HD.js', 'dist/c-IJUVT6IE.js', 'dist/c-E6GQ7AGX.js', 'dist/c-OSUO6MPT.js', 'dist/c-WHWT56TO.js', 'dist/c-F4LMN3A6.js', 'dist/c-6FPEYU7K.js', 'dist/c-DC6G6KFQ.js', 'dist/c-THO6AS3G.js', 'dist/c-27OXOJ2W.js', 'dist/c-SNYOW4AR.js', 'dist/c-MJD3Q5UV.js', 'dist/c-DTD6X4XQ.js', 'dist/c-UWK5GO6B.js', 'dist/c-G72UI6UH.js', 'dist/c-WGEA6JOG.js', 'dist/c-VOQJJSEQ.js', 'dist/c-NIUQINA3.js', 'dist/c-N5Z2MEDD.js', 'dist/c-I424BFSI.js', 'dist/c-ZLVP5MP7.js', 'dist/c-LTY256CG.js', 'dist/c-65PNWXPS.js', 'dist/c-YEE6YZ7E.js', 'dist/c-QFUMJJ2R.js', 'dist/c-ZNWAJYSN.js', 'dist/c-6V46TFYE.js', 'dist/c-KLOJ52SC.js', 'dist/c-U55MWOC6.js', 'dist/c-V5EGQOKV.js', 'dist/c-HKGOHFQ7.js', 'dist/c-C5JBPUEE.js', 'dist/c-3TK2RDWZ.js', 'dist/c-YRZJVG2I.js', 'dist/c-NR6AK3JK.js', 'dist/c-DGA6N5GF.js', 'dist/c-VXNAOFMH.js', 'dist/c-OBIDF6U2.js', 'dist/c-KCCYZEND.js', 'dist/c-7IEHZNB4.js', 'dist/c-IK7ZTCK6.js', 'dist/c-UDW6JQO7.js', 'dist/c-D6TQXFYB.js', 'dist/c-XLNBIRCW.js', 'dist/c-BVNX24CK.js', 'dist/c-VUICUKKT.js', 'dist/c-ZF3S3RVR.js', 'dist/c-J7QBN2Z7.js', 'dist/c-7MFV4MMG.js', 'dist/c-7NJ4TA6K.js', 'dist/c-E75TTGAB.js', 'dist/c-HQWI64ZQ.js', 'dist/c-UYO5GW57.js', 'dist/c-CBAFP5FM.js', 'dist/c-TOSRFQOO.js', 'dist/c-GWDIHHEI.js', 'dist/c-QCR6OXVE.js', 'dist/c-HMY4C377.js', 'dist/c-ODU4FHG6.js', 'dist/c-X73VJXFS.js', 'dist/c-MJPVLG6K.js', 'dist/c-PLK2ZZGI.js', 'dist/c-RPVK6QFR.js', 'dist/c-ZOKKPJ6Y.js', 'dist/c-MLKDERSS.js', 'dist/c-XTAWI5QF.js', 'dist/c-ODFZLVWZ.js', 'dist/c-X7MWLX3O.js', 'dist/c-GRDLY5VV.js', 'dist/c-BJ5IMOM4.js', 'dist/c-D7KEFSRG.js', 'dist/c-SGC2T73U.js', 'dist/c-G7QEER53.js', 'dist/c-WOLIFJRH.js', 'dist/c-S47CPPR6.js', 'dist/c-LVSLNO3A.js', 'dist/c-QIQPWRZB.js', 'dist/c-BLHSQYDR.js', 'dist/c-VWUFJQPF.js', 'dist/c-Z75LC4VU.js', 'dist/c-5XXBELDY.js', 'dist/c-MWLCFCLR.js', 'dist/c-XDJHARRT.js', 'dist/a-HTCLKEXO.js', 'dist/c-EJGSH7BB.js', 'dist/c-D4XHQFHF.js', 'dist/c-C7J2WFPW.js', 'dist/c-W4SYLR7R.js', 'dist/c-RFIRQVKM.js', 'dist/c-YIKTEJ5J.js', 'dist/c-EJ65ACEB.js', 'dist/c-UJ57OELU.js', 'dist/c-4FUUHXWP.js', 'dist/c-OKUOE3AD.js', 'dist/c-SEPFORU3.js', 'dist/c-R5DHCLFM.js', 'dist/c-OPZVTY46.js', 'dist/c-HWZJ7PVB.js', 'dist/c-EQ3N246G.js', 'dist/c-VXITD555.js', 'dist/c-HBUV6FZM.js', 'dist/c-GT67IQHN.js', 'dist/c-3EGPZVMJ.js', 'dist/c-KLLMEGNM.js', 'dist/c-M6MC54I6.js', 'dist/c-CIDCEJM2.js', 'dist/c-RLUJECJD.js', 'dist/c-Y32RVJLT.js', 'dist/c-23CYDJNG.js', 'dist/c-67LYV3K3.js', 'dist/c-4MV2UUDP.js', 'dist/c-CKYNE5BL.js', 'dist/c-3GUDTWAB.js', 'dist/c-RJGMNNCN.js', 'dist/c-HH64VTY5.js', 'dist/c-G7EMOOMH.js', 'dist/c-H4YZ75W3.js', 'dist/c-TNICOVFB.js', 'dist/c-K7S3WBHX.js', 'dist/c-ZX2VR6ZJ.js', 'dist/c-OL2Q52O6.js', 'dist/c-TJWAV7WO.js', 'dist/c-WFK4SP42.js', 'dist/c-YWZRYIZ3.js', 'dist/c-BOWLBHPR.js', 'dist/c-XCE6C5GI.js', 'dist/c-ITHOVC54.js', 'dist/c-ZNVYKSJL.js', 'dist/c-XF3FQGYA.js', 'dist/c-YSS4DL73.js', 'dist/c-3FK6HR2S.js', 'dist/c-HKWSLL54.js', 'dist/c-3XHVWKFB.js', 'dist/c-HTQS6IHI.js', 'dist/c-ZWNBIQ67.js', 'dist/c-7TTFECRE.js', 'dist/c-KCH2NT2N.js', 'dist/c-PVO4NGKY.js', 'dist/c-CR33MMLW.js', 'dist/c-TQLM6CH4.js', 'dist/c-JME7KLDD.js', 'dist/c-O4CRGMXO.js', 'dist/c-X4SBB6FK.js', 'dist/c-A7AXKA6K.js', 'dist/c-WHOCMD3R.js', 'dist/c-YRPZEDIR.js', 'dist/c-FDQHWHJD.js', 'dist/c-LB7K5HEC.js', 'dist/c-PMO6XUTF.js', 'dist/c-JVJHT7BA.js', 'dist/c-PAALZJDJ.js', 'dist/c-USNV4DMH.js', 'dist/c-HXGKNQYB.js', 'dist/c-QHWR22C6.js', 'dist/c-S5MT66PV.js', 'dist/c-CGLHQJDZ.js', 'dist/c-ZJGZIGBZ.js', 'dist/c-6XBXC24U.js', 'dist/c-IV2B3KNT.js', 'dist/c-2SJL44SL.js', 'dist/c-KWBYQODA.js', 'dist/c-VBYWABYD.js', 'dist/c-2JT6IG6Z.js', 'dist/c-53K6H6TB.js', 'dist/c-Y6U5QHWQ.js', 'dist/c-MOGWMF53.js', 'dist/c-4I5657JE.js', 'dist/c-F7BKPQIK.js', 'dist/c-WJFYROGR.js', 'dist/c-D5MI5IAB.js', 'dist/c-P67OUHOK.js', 'dist/c-LJTJYWL7.js', 'dist/c-IPMSNYBD.js', 'dist/c-7KFOPRDA.js', 'dist/c-6QIY3HNL.js', 'dist/c-TIIKZASO.js', 'dist/c-GX3TLOFK.js', 'dist/c-5LSKEVAG.js', 'dist/c-JDZ4E4AF.js', 'dist/c-4F7QIMCT.js', 'dist/c-M46YYJVV.js', 'dist/c-ZMPVQCNM.js', 'dist/c-AZITASQZ.js', 'dist/c-SF7IWQAW.js', 'dist/c-RLYZPXXC.js', 'dist/c-KJPR2AEQ.js', 'dist/c-Z6ZQMQWA.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
