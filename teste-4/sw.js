/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-2eamvxhu'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/visual-novo.min.css', 'css/divertido.min.css', 'css/v4.min.css', 'media/lp/snh-acena.webp', 'media/lp/snh-surpreso.webp', 'media/lp/snh-comemora.webp', 'media/lp/snh-danca.webp', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-GBXBQE7W.js', 'dist/c-EFA2E2UO.js', 'dist/c-AM3FJELL.js', 'dist/c-4QLQNYIW.js', 'dist/c-55U4ATML.js', 'dist/c-Q4KNOEW3.js', 'dist/c-PGN3BGUO.js', 'dist/c-UXVW23U2.js', 'dist/c-JG3RSCJB.js', 'dist/c-KRGNS3XS.js', 'dist/c-EGHCCTWP.js', 'dist/c-JM7YMFSQ.js', 'dist/c-I5CX2R7H.js', 'dist/c-ECCN6BWV.js', 'dist/c-PKQQKC4W.js', 'dist/c-C4BXLXKM.js', 'dist/c-6SBCYZ36.js', 'dist/c-XHJFSPQV.js', 'dist/c-Z57NOM7D.js', 'dist/c-YN4424MC.js', 'dist/c-WWX4WVG4.js', 'dist/c-M4BJHPZO.js', 'dist/c-AXEN5QQU.js', 'dist/c-ZRP3NX4S.js', 'dist/c-PPN5BXQS.js', 'dist/c-VBVDOZN7.js', 'dist/c-HNBLBDRB.js', 'dist/c-EATMGQVF.js', 'dist/c-Y74SBVZF.js', 'dist/c-Q7E2GHRL.js', 'dist/c-BZI4IGVE.js', 'dist/c-IFM6GF5F.js', 'dist/c-DXI5IOR2.js', 'dist/c-WZJOIBQ6.js', 'dist/c-NT5JB7AJ.js', 'dist/c-PWRUIQWV.js', 'dist/c-CQCOIIZS.js', 'dist/c-HPUIZDMY.js', 'dist/c-2ZGO3MDX.js', 'dist/c-SAWSOPDJ.js', 'dist/c-P5WH7ECH.js', 'dist/c-ZIJ3FKBE.js', 'dist/c-XYINM25R.js', 'dist/c-PLCGZQLB.js', 'dist/c-26ANRSJM.js', 'dist/c-4H4LEEV5.js', 'dist/c-EDJWNOO6.js', 'dist/c-KPO6H2AV.js', 'dist/c-DLG7ZLSV.js', 'dist/c-2DODRVJT.js', 'dist/c-6SLUGNZR.js', 'dist/c-2A4V5G65.js', 'dist/c-MKLCN2RZ.js', 'dist/c-QBVMSUPH.js', 'dist/c-6IQTIIRM.js', 'dist/c-JHNXWVFT.js', 'dist/c-CRQNBIMO.js', 'dist/c-X4WESWBI.js', 'dist/c-5VOPLUL2.js', 'dist/c-QPFZJ7AL.js', 'dist/c-CIND6Y5T.js', 'dist/c-I4UL3HBP.js', 'dist/c-CD44E5VP.js', 'dist/c-MS3GSUH6.js', 'dist/c-DSXZ54TD.js', 'dist/c-5ALXLC6M.js', 'dist/c-QBPFUO5T.js', 'dist/c-RL3VIT46.js', 'dist/c-3UWJ3US2.js', 'dist/c-JZTJZFU5.js', 'dist/c-L6KX3MEM.js', 'dist/c-WTHSL563.js', 'dist/c-JUS3USMB.js', 'dist/c-D3GIZ5OX.js', 'dist/c-BLW53JJM.js', 'dist/c-UT5GEGPD.js', 'dist/c-CQYRGV56.js', 'dist/c-2VZDSBWY.js', 'dist/c-JE5UJGZC.js', 'dist/c-L2O66I3D.js', 'dist/c-CSLAJASG.js', 'dist/c-2HGLEW73.js', 'dist/c-TEUKLVEH.js', 'dist/c-YKWW2HR6.js', 'dist/c-SIJ2MYW7.js', 'dist/c-Q33VPND4.js', 'dist/c-KS6BLU4O.js', 'dist/c-EGBGRXLQ.js', 'dist/c-OTNA52SO.js', 'dist/c-QZ4DKB3J.js', 'dist/c-PUUKKJMB.js', 'dist/c-ODQILH73.js', 'dist/c-UXLS62HB.js', 'dist/c-USNHUIKI.js', 'dist/c-IIEA2UUO.js', 'dist/c-NB6BB4D4.js', 'dist/c-WBX424L4.js', 'dist/c-PRROY4LV.js', 'dist/c-YVBQWNBX.js', 'dist/c-6LMJUYAN.js', 'dist/c-CRQ6BBGK.js', 'dist/c-6KS7G7I6.js', 'dist/c-IU5524ZV.js', 'dist/c-PNDU4ERW.js', 'dist/c-VKQIFATF.js', 'dist/c-BG36JMNI.js', 'dist/c-UAP3XGKZ.js', 'dist/c-A7CDQP2F.js', 'dist/c-R6V63NP2.js', 'dist/c-SFXQ5W2J.js', 'dist/c-6SWNGEEB.js', 'dist/c-VTPL52OY.js', 'dist/c-Z5X4O7TP.js', 'dist/c-TGXESS3W.js', 'dist/c-SCBW3VSY.js', 'dist/c-WGWMZJNL.js', 'dist/c-5WPGIFYA.js', 'dist/c-CAJD6YYB.js', 'dist/c-VPOKGITK.js', 'dist/c-QAASKFHQ.js', 'dist/c-F23BMIWG.js', 'dist/c-6SZJQUAG.js', 'dist/c-RPI4IIPC.js', 'dist/c-SPC3RLNX.js', 'dist/c-VO5ZI6J7.js', 'dist/c-KLSAQTXZ.js', 'dist/c-R5AB6WAI.js', 'dist/c-DDBAW7NH.js', 'dist/c-SMTO7FPA.js', 'dist/c-YYCX6YUM.js', 'dist/c-RKW4N6ZB.js', 'dist/c-V24MQLU2.js', 'dist/c-S6ZADPJ6.js', 'dist/c-XVEYTPQM.js', 'dist/c-5N6X2QLF.js', 'dist/c-IZ3JFHBZ.js', 'dist/c-N6PDLBCG.js', 'dist/c-OSWS52BS.js', 'dist/c-L3TKU2TU.js', 'dist/c-CYCLXW3Z.js', 'dist/c-DBAKBM5E.js', 'dist/c-6TN7JTXG.js', 'dist/c-NWMFQZC2.js', 'dist/c-YNDHTTD4.js', 'dist/c-3NH2G2EG.js', 'dist/c-KYD555N3.js', 'dist/c-HHDTW4XQ.js', 'dist/c-YI6NAAMS.js', 'dist/c-EELPPGXM.js', 'dist/c-L5UZBRTC.js', 'dist/c-HXTWFSIG.js', 'dist/c-JNQ4MLMN.js', 'dist/c-GHHTOH5D.js', 'dist/c-WDVNVG3Q.js', 'dist/c-LD7DXLRL.js', 'dist/c-XTRJJEA5.js', 'dist/c-QB7YMKYL.js', 'dist/c-PB3MWYFF.js', 'dist/c-CTQXWCHR.js', 'dist/c-M65KLCFG.js', 'dist/a-2EAMVXHU.js', 'dist/c-NCM2H7BU.js', 'dist/c-OZROJJYE.js', 'dist/c-5RGXS24X.js', 'dist/c-O56OZM2P.js', 'dist/c-JMWBHWIP.js', 'dist/c-QMKZYOVI.js', 'dist/c-LHKOCLSO.js', 'dist/c-2T53HYDP.js', 'dist/c-LI4Y3PE7.js', 'dist/c-SH3YGTTI.js', 'dist/c-RV5W5JNI.js', 'dist/c-M5OXJGCX.js', 'dist/c-S3S4SFDX.js', 'dist/c-GH3JAHZO.js', 'dist/c-XAEQV37H.js', 'dist/c-YCMWF44V.js', 'dist/c-KEK6ZUIR.js', 'dist/c-GN6ICBCS.js', 'dist/c-B5PGVRWH.js', 'dist/c-E42HOK2B.js', 'dist/c-PGB542DP.js', 'dist/c-LHLN53B5.js', 'dist/c-KTLR53AX.js', 'dist/c-IXN6FZD4.js', 'dist/c-G4D6OUGF.js', 'dist/c-2PYOYNFJ.js', 'dist/c-ZZTEM5RI.js', 'dist/c-QQA4UUMW.js', 'dist/c-DUMLYRK3.js', 'dist/c-WWPJHXBL.js', 'dist/c-BBRMPWLR.js', 'dist/c-ZPOTKK7T.js', 'dist/c-CJOVR76B.js', 'dist/c-LQ5UVK5P.js', 'dist/c-HKZ5OO3H.js', 'dist/c-C2BWJTZ3.js', 'dist/c-F4UXWYUR.js', 'dist/c-D5MKRP6R.js', 'dist/c-VDTV7U4B.js', 'dist/c-CZWSO6PN.js', 'dist/c-VOYH6DJ5.js', 'dist/c-PRMIM4QU.js', 'dist/c-R4ZQSKXT.js', 'dist/c-V37W7D7Z.js', 'dist/c-QZZTVYWC.js', 'dist/c-JD22YJNV.js', 'dist/c-4XET2WQU.js', 'dist/c-FK4MUFIW.js', 'dist/c-GMQG3CNI.js', 'dist/c-UO64YB6S.js', 'dist/c-JLIROB2C.js', 'dist/c-4XWY27FB.js', 'dist/c-CAZ5FNZF.js', 'dist/c-Z5M2ZYHH.js', 'dist/c-6VU5NM7Y.js', 'dist/c-EM23IU3D.js', 'dist/c-KCHV64JJ.js', 'dist/c-FVENLKW6.js', 'dist/c-SX5UDXYF.js', 'dist/c-E5H4YFMU.js', 'dist/c-75OERR3A.js', 'dist/c-B3U4YT3P.js', 'dist/c-APB6ECIE.js', 'dist/c-E5KXHHTL.js', 'dist/c-4VRC6TDD.js', 'dist/c-HXXQUSCH.js', 'dist/c-5SBKX34P.js', 'dist/c-AQDQLS6P.js', 'dist/c-42W5Z2RJ.js', 'dist/c-JQQZIMHZ.js', 'dist/c-C4J6ST3G.js', 'dist/c-EBX47474.js', 'dist/c-ITNR6KKD.js', 'dist/c-YJ52X36N.js', 'dist/c-L677IYZH.js', 'dist/c-K4ILVTBQ.js', 'dist/c-AJYZYFVE.js', 'dist/c-TSTNTJIP.js', 'dist/c-FRL3YZ2B.js', 'dist/c-NP22JZZ2.js', 'dist/c-LWELDD5L.js', 'dist/c-RDUCLTYI.js', 'dist/c-Q32W3LBD.js', 'dist/c-LJJIBBAC.js', 'dist/c-KOX6IFCX.js', 'dist/c-ZCVCOAP7.js', 'dist/c-5CXKCJBX.js', 'dist/c-EWSGTKOV.js', 'dist/c-UHBE7IGL.js', 'dist/c-2SQNXUYJ.js', 'dist/c-H4V6NK3E.js', 'dist/c-YBSBXDIA.js', 'dist/c-IYKW3AAH.js', 'dist/c-E34WFAK6.js', 'dist/c-H7TQWKZJ.js', 'dist/c-TMXEGGHB.js', 'dist/c-OHIDEY35.js', 'dist/c-ARAR2AM4.js', 'dist/c-JQHZF6DQ.js', 'dist/c-M4QNEFEZ.js', 'dist/c-HAM4FF4U.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
