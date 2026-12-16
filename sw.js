/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-up2uwmsy'/*CACHE*/;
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
  /*FILES*/ 'dist/c-QNXASUYE.js', 'dist/c-QT26D7QS.js', 'dist/c-OP7TE3KL.js', 'dist/c-PNEXW2RR.js', 'dist/c-OSIMGTPE.js', 'dist/c-JNGJSBIZ.js', 'dist/c-VX6KG4F2.js', 'dist/c-ZMBM6ZMY.js', 'dist/c-PONQKGA6.js', 'dist/c-LQB2FONM.js', 'dist/c-YFNREKHX.js', 'dist/c-ZAXAZI22.js', 'dist/c-GVHWBOJS.js', 'dist/c-HSBLKZUY.js', 'dist/c-TC3WES4O.js', 'dist/c-G6R7G3KE.js', 'dist/c-ZE4Q67DN.js', 'dist/c-2VOLW4UN.js', 'dist/c-LLV6X7FB.js', 'dist/c-WRWUVAFJ.js', 'dist/c-WJFDLE26.js', 'dist/c-AU2DAFDH.js', 'dist/c-IJRKN5SS.js', 'dist/c-XVMRVSDR.js', 'dist/c-5VEI3VX7.js', 'dist/c-E55BCNKQ.js', 'dist/c-ISSENIAL.js', 'dist/c-5Q3VIXDD.js', 'dist/c-OD4BRAT4.js', 'dist/c-WJN7H5IB.js', 'dist/c-SLMKEOLM.js', 'dist/c-L25IHOFA.js', 'dist/c-3TZ2XBMA.js', 'dist/c-MB7QFYBI.js', 'dist/c-KPFCQWLI.js', 'dist/c-I6ODR7ZZ.js', 'dist/c-UNL63YBX.js', 'dist/c-37BG4XY2.js', 'dist/c-5TOE7WG5.js', 'dist/c-F2XLUNSR.js', 'dist/c-MHNUCV2D.js', 'dist/c-6W2POQMG.js', 'dist/c-RIYENUTY.js', 'dist/c-5UHKARR6.js', 'dist/c-5RVAREKM.js', 'dist/c-DSYLKLDD.js', 'dist/c-6BWVGABA.js', 'dist/c-XF7QIPGZ.js', 'dist/c-OXFS7U2B.js', 'dist/c-AHBENGXU.js', 'dist/c-WZN2V3PV.js', 'dist/c-I5IPOKSS.js', 'dist/c-EYJX63ZZ.js', 'dist/c-VQYRTLBM.js', 'dist/c-PR6YEARU.js', 'dist/c-3XXCWV5H.js', 'dist/c-EP56SCZN.js', 'dist/c-MV5U2HVE.js', 'dist/c-ETEY6IZG.js', 'dist/c-YWF33LH5.js', 'dist/c-3YNXLZ2E.js', 'dist/c-LFGLTJLF.js', 'dist/c-JSUKE5SI.js', 'dist/c-GLZ3FXKB.js', 'dist/c-KSCTZ5B7.js', 'dist/c-6RJ52NWX.js', 'dist/c-ZHUG6IUD.js', 'dist/c-FFTSAC5U.js', 'dist/c-VAPQCR3I.js', 'dist/c-IQ7RNB2P.js', 'dist/c-N25LFT3H.js', 'dist/c-SJLHUODI.js', 'dist/c-FG5TTGFJ.js', 'dist/c-P6CMXJAE.js', 'dist/c-AXRCJ5X5.js', 'dist/c-IGFIASYF.js', 'dist/c-QUISY37Q.js', 'dist/c-HSL27NEG.js', 'dist/c-OGAA622F.js', 'dist/c-FWLK3562.js', 'dist/c-HTUM6XEC.js', 'dist/c-ZHDW4G2J.js', 'dist/c-HTJXD7JR.js', 'dist/c-YHKZOE5J.js', 'dist/c-NRK2UQA4.js', 'dist/c-7O2QJXGV.js', 'dist/c-J3GY5KMP.js', 'dist/c-HMRBJFJM.js', 'dist/c-UWLC7WWC.js', 'dist/c-5OVCNWN3.js', 'dist/c-JAAH3VJO.js', 'dist/c-YOAYL7LR.js', 'dist/c-NWT6Z2TN.js', 'dist/c-G75LDMSU.js', 'dist/c-J7UNOEQA.js', 'dist/c-LBEEAAYZ.js', 'dist/c-4TCTB2TU.js', 'dist/c-UILQTVPZ.js', 'dist/c-HY2U3QYN.js', 'dist/c-YCC6I5SU.js', 'dist/c-K3Z4LSAI.js', 'dist/c-TUFQAK44.js', 'dist/c-DKWPM6JJ.js', 'dist/c-JGJXREVO.js', 'dist/c-VVOO4X4D.js', 'dist/c-RKL6PDZE.js', 'dist/c-ZUKH55V5.js', 'dist/c-QZLPKKO3.js', 'dist/c-RRRXPN6U.js', 'dist/c-2QRGWO2I.js', 'dist/c-XY5MV5YE.js', 'dist/c-NYGXP6TX.js', 'dist/c-DVI2CRXM.js', 'dist/c-WOUI5VBF.js', 'dist/c-HVITZL2H.js', 'dist/c-VFISY3EX.js', 'dist/c-27FNA4CK.js', 'dist/c-7MQJPXHN.js', 'dist/c-7TKQXB67.js', 'dist/c-H7INBFAT.js', 'dist/c-FJ3DUZVP.js', 'dist/c-VGJNPZ2Z.js', 'dist/c-TT2WICOP.js', 'dist/c-H3SF5YI7.js', 'dist/c-UWQBC4AE.js', 'dist/c-IPHWNDEF.js', 'dist/c-4ZHHU4IX.js', 'dist/c-RHTUHQUV.js', 'dist/c-RYSP7FUW.js', 'dist/c-MS3CDNQL.js', 'dist/c-QTAOWHNN.js', 'dist/c-FXRHYKJC.js', 'dist/c-PEYGC3MJ.js', 'dist/c-FUHFYQXE.js', 'dist/c-RQ2ASFNU.js', 'dist/c-GOTDHW2O.js', 'dist/c-JYKOKZWI.js', 'dist/c-MJ534WQI.js', 'dist/c-CZNDRFS5.js', 'dist/c-RHZ62UDS.js', 'dist/c-A4NWRI7K.js', 'dist/c-5J52AKBN.js', 'dist/c-WXGGN6J2.js', 'dist/c-U4QEK5AM.js', 'dist/c-MJXSF4QV.js', 'dist/c-D7OFWER6.js', 'dist/c-QC5Q7HHS.js', 'dist/c-VNM4RZV5.js', 'dist/c-Y6PWRS2O.js', 'dist/c-IFZRXKY7.js', 'dist/c-KGFZIH2D.js', 'dist/c-34VKD46K.js', 'dist/c-FMAL552N.js', 'dist/c-YFHY3P6V.js', 'dist/c-ULXIECQP.js', 'dist/c-Y5KMEFPX.js', 'dist/c-IQ4FHMBL.js', 'dist/c-LQJKQIXM.js', 'dist/c-SFKTS5K2.js', 'dist/c-MY22MNF3.js', 'dist/a-UP2UWMSY.js', 'dist/c-BCCFREA7.js', 'dist/c-IQ7ZERAD.js', 'dist/c-VEROIEY5.js', 'dist/c-62EKIQC2.js', 'dist/c-QNJGC5W6.js', 'dist/c-CMRDR4SJ.js', 'dist/c-VOWISUT3.js', 'dist/c-LH6UZDC2.js', 'dist/c-3TVLD3BY.js', 'dist/c-OJQB7HH6.js', 'dist/c-67YONF6P.js', 'dist/c-ITPRBZEO.js', 'dist/c-VOXCWW2H.js', 'dist/c-N7SDFSYZ.js', 'dist/c-Q37IUW7D.js', 'dist/c-WN6OASOY.js', 'dist/c-IQMHS6EY.js', 'dist/c-E55P77QC.js', 'dist/c-HC34XQ3X.js', 'dist/c-K5LQLQKR.js', 'dist/c-4ATDDXRU.js', 'dist/c-MCNSUJOD.js', 'dist/c-OWPWUOOD.js', 'dist/c-BVZSYWTW.js', 'dist/c-PXJMDI6G.js', 'dist/c-FIBW3TM7.js', 'dist/c-F6AOT6HO.js', 'dist/c-H2JWLG4U.js', 'dist/c-2XM6YYNF.js', 'dist/c-JP6GDYTH.js', 'dist/c-3J7OCOKJ.js', 'dist/c-WY254DLJ.js', 'dist/c-I2UP2A3S.js', 'dist/c-NWE6QMDE.js', 'dist/c-AYM2KPW3.js', 'dist/c-IEMKZKFP.js', 'dist/c-ELMQNGGM.js', 'dist/c-5LY5MTZM.js', 'dist/c-EYD2UUET.js', 'dist/c-QBFZA3VV.js', 'dist/c-EMILLURL.js', 'dist/c-UP2YHTBF.js', 'dist/c-OFHM7IH7.js', 'dist/c-VCT2KQWJ.js', 'dist/c-UK3NSSTD.js', 'dist/c-DRGL7SBS.js', 'dist/c-44K6ZIFZ.js', 'dist/c-6ASGNZT3.js', 'dist/c-6FNVU4ES.js', 'dist/c-R7BPV5OU.js', 'dist/c-QUXT7XMU.js', 'dist/c-FPXYR2UJ.js', 'dist/c-OFX6NW7H.js', 'dist/c-YH3B3PW3.js', 'dist/c-DM32BH7C.js', 'dist/c-GIYKYOKJ.js', 'dist/c-KFK23X3I.js', 'dist/c-SBJ4I2CZ.js', 'dist/c-PK3AQ74Y.js', 'dist/c-IZD4QDDU.js', 'dist/c-5LKJ5SJ6.js', 'dist/c-TD6GGWIH.js', 'dist/c-OFBSEMV2.js', 'dist/c-H472GFMI.js', 'dist/c-UQH5MZB3.js', 'dist/c-2WGPKPUA.js', 'dist/c-X7CYWKUQ.js', 'dist/c-BFICKHTT.js', 'dist/c-WZKLB3BD.js', 'dist/c-RKRO76FH.js', 'dist/c-RIVJY7KG.js', 'dist/c-JXRIT7AY.js', 'dist/c-VNFAINTJ.js', 'dist/c-VSYMYIEA.js', 'dist/c-6C75AESS.js', 'dist/c-HESS73PD.js', 'dist/c-6QTFKLWF.js', 'dist/c-5CHMUFP4.js', 'dist/c-EP2G72TN.js', 'dist/c-PPPQ6JKP.js', 'dist/c-HZ3YEUQY.js', 'dist/c-NAKC7DE6.js', 'dist/c-ST2RA5RP.js', 'dist/c-WZSIXVYE.js', 'dist/c-DNVKAIXR.js', 'dist/c-PUSI6EBS.js', 'dist/c-COXRYUTO.js', 'dist/c-QF4AA4HE.js', 'dist/c-GYLEZFOQ.js', 'dist/c-X7EOD2UZ.js', 'dist/c-O2OPZLCS.js', 'dist/c-VGDOBIYH.js', 'dist/c-GE5FQWF5.js', 'dist/c-VQMJTBI5.js', 'dist/c-SOTTFO6Z.js', 'dist/c-HXIODGW5.js', 'dist/c-CLPXRNMO.js', 'dist/c-XBPS6P5F.js', 'dist/c-4QNKOWSU.js', 'dist/c-7LPONG2G.js', 'dist/c-UFJSSAYA.js', 'dist/c-MJSVOLKA.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
