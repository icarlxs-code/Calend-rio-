/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-oazx4oww'/*CACHE*/;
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
  /*FILES*/ 'dist/c-XNKM5OMQ.js', 'dist/c-CVLB6NMW.js', 'dist/c-KZLKHFDV.js', 'dist/c-24KJ7BRM.js', 'dist/c-PUGKAB25.js', 'dist/c-RY3IABZC.js', 'dist/c-3QMVPURK.js', 'dist/c-QLLTVR2X.js', 'dist/c-LOFAU77B.js', 'dist/c-ZYNWEACL.js', 'dist/c-7VSAZWTA.js', 'dist/c-Z5KVV7P2.js', 'dist/c-6EHUZWJQ.js', 'dist/c-6P64ZITM.js', 'dist/c-Z2OD24NE.js', 'dist/c-C5QSPZ3E.js', 'dist/c-ZP3U7ZLS.js', 'dist/c-ZD3D2FOL.js', 'dist/c-VLUQ3MKQ.js', 'dist/c-VPVE2NJO.js', 'dist/c-NPRQSZ7G.js', 'dist/c-2AX5HAHO.js', 'dist/c-GFZHDEVG.js', 'dist/c-HDAFLF6A.js', 'dist/c-BNMTM37O.js', 'dist/c-VCP37NA4.js', 'dist/c-JSUXDTY6.js', 'dist/c-RV2AC3PL.js', 'dist/c-ZGIKDOEJ.js', 'dist/c-P2XEBWSQ.js', 'dist/c-P52M26BG.js', 'dist/c-7YXNS66C.js', 'dist/c-HYDXG366.js', 'dist/c-BLT4FIOV.js', 'dist/c-5R64Q6ZR.js', 'dist/c-4IZNRIE2.js', 'dist/c-TBGRGA3V.js', 'dist/c-NPHLZMK3.js', 'dist/c-YSZMLB3P.js', 'dist/c-6VKUAI4B.js', 'dist/c-F2ZSBNSO.js', 'dist/c-LQWXL5BT.js', 'dist/c-CJT4XIM7.js', 'dist/c-PRMAHLOV.js', 'dist/c-6SIPMEYV.js', 'dist/c-6VA7OIHP.js', 'dist/c-W7NJ4ZOP.js', 'dist/c-ZJWKPQLC.js', 'dist/c-CFDLXQ6M.js', 'dist/c-WY5UM3MT.js', 'dist/c-VRQRBLDK.js', 'dist/c-JMVAMAV3.js', 'dist/c-TZKIU6GN.js', 'dist/c-GMPJPXRW.js', 'dist/c-VNPEZJ45.js', 'dist/c-AYKGABM5.js', 'dist/c-VZ2M7AIO.js', 'dist/c-MGLXQNZK.js', 'dist/c-AQQLKD4F.js', 'dist/c-HORQW3T4.js', 'dist/c-TPISPOWQ.js', 'dist/c-5VWS2P3M.js', 'dist/c-2J7V6XUU.js', 'dist/c-HS6VPELF.js', 'dist/c-WXTQTSG5.js', 'dist/c-IB2ZZTSU.js', 'dist/c-NVW7Y4RJ.js', 'dist/c-HVUORX36.js', 'dist/c-YJ3ULB4U.js', 'dist/c-FB3DQ6XZ.js', 'dist/c-JM2HYEUM.js', 'dist/c-2DFBLHST.js', 'dist/c-7I2LWZGI.js', 'dist/c-QPXPPFZD.js', 'dist/c-FV42GB5G.js', 'dist/c-3NLXGTHW.js', 'dist/c-JPK6XPYW.js', 'dist/c-JLFHIZDI.js', 'dist/c-AJO53W54.js', 'dist/c-55AQD2GI.js', 'dist/c-UHGGL3UX.js', 'dist/c-3CGV3BIJ.js', 'dist/c-FS2VVWEC.js', 'dist/c-AQATWH3T.js', 'dist/c-5T77OHDK.js', 'dist/c-VSHQ7SJO.js', 'dist/c-UHWVJIW4.js', 'dist/c-WXGVCZRW.js', 'dist/c-YPVPMCI2.js', 'dist/c-DHNCG3BY.js', 'dist/c-IYJYFRTR.js', 'dist/c-PQ4UIRFK.js', 'dist/c-YAOCFKNI.js', 'dist/c-GYKHGAUY.js', 'dist/c-7IJKLSF4.js', 'dist/c-4SEOTYWP.js', 'dist/c-WKD5O5KV.js', 'dist/c-PEGMBYT6.js', 'dist/c-WOUOW7LB.js', 'dist/c-OAEALNVF.js', 'dist/c-72O6OUL5.js', 'dist/c-4CUSD5AG.js', 'dist/c-PELFLYAL.js', 'dist/c-RUGBQVEB.js', 'dist/c-3V4A7IBM.js', 'dist/c-PE7FYDBF.js', 'dist/c-XWGZLWXR.js', 'dist/c-5TVIY7VA.js', 'dist/c-CD3VENK5.js', 'dist/c-AWYYVBJP.js', 'dist/c-HLRRO7PI.js', 'dist/c-XRGBHZ7U.js', 'dist/c-SPHHJBQ4.js', 'dist/c-PG5R6EKX.js', 'dist/c-SVOKE5UG.js', 'dist/c-UW3CMO36.js', 'dist/c-NJSPEDT4.js', 'dist/c-ABOZGCNB.js', 'dist/c-GEW56GGP.js', 'dist/c-J43KTTM6.js', 'dist/c-TKRH6DLZ.js', 'dist/c-ZYXGQ67X.js', 'dist/c-YQJCR42U.js', 'dist/c-3EGSUX6O.js', 'dist/c-QTWZYBKD.js', 'dist/c-YKEWOAUO.js', 'dist/c-UV3V57R6.js', 'dist/c-ZCC3KXRO.js', 'dist/c-R6QPFDEB.js', 'dist/c-GU2F2NA3.js', 'dist/c-JRRHE4KW.js', 'dist/c-ZPEQMPWG.js', 'dist/c-LIDN6OAJ.js', 'dist/c-KZFMG77S.js', 'dist/c-2IDRJDNG.js', 'dist/c-CX74WVRA.js', 'dist/c-DDKN6TXB.js', 'dist/c-2UUP7QUC.js', 'dist/c-PVU22RZO.js', 'dist/c-Q4ZDSQM3.js', 'dist/c-WKXECN7N.js', 'dist/c-HQHNBCG3.js', 'dist/c-TTAHUNXI.js', 'dist/c-CX5QAWKG.js', 'dist/c-LR3JUF4A.js', 'dist/c-VASHX2WE.js', 'dist/c-X7BPVL3S.js', 'dist/c-F5S5CVVF.js', 'dist/c-DIJDDCEI.js', 'dist/c-KSQ4BVEK.js', 'dist/c-NGCYJ3SB.js', 'dist/c-MSOI5WIW.js', 'dist/c-G2YUQWOP.js', 'dist/c-63L3SNI4.js', 'dist/c-PEGLY4LX.js', 'dist/c-MV3EQJVL.js', 'dist/c-D6P4TR6R.js', 'dist/c-5SYGJ2P6.js', 'dist/a-OAZX4OWW.js', 'dist/c-JBDO4OSB.js', 'dist/c-KKXFSJJJ.js', 'dist/c-WD26OW6N.js', 'dist/c-3WC276E4.js', 'dist/c-7FUDHRTQ.js', 'dist/c-EMXJM6V7.js', 'dist/c-CAFMYP4P.js', 'dist/c-FBEP25GI.js', 'dist/c-Y446RMND.js', 'dist/c-F6H72Y5Q.js', 'dist/c-NS3FTVGA.js', 'dist/c-RGMNBPEY.js', 'dist/c-YAFHHPE6.js', 'dist/c-PHCZ766W.js', 'dist/c-7RVB7NQO.js', 'dist/c-WA5HQGHL.js', 'dist/c-FNI6MSEN.js', 'dist/c-DRHHAFAO.js', 'dist/c-JCX5TCTE.js', 'dist/c-J5RY6WDR.js', 'dist/c-Q23ZGGZU.js', 'dist/c-NN3F7QOF.js', 'dist/c-GGOO7NLI.js', 'dist/c-MKYC6URR.js', 'dist/c-O5N6NXFK.js', 'dist/c-UMYL23KK.js', 'dist/c-OHJCR47I.js', 'dist/c-PWVCB5MI.js', 'dist/c-BTS5I42K.js', 'dist/c-VO3FOFLG.js', 'dist/c-3Q2PNUZ5.js', 'dist/c-MF2AHFCX.js', 'dist/c-6TGKX3PM.js', 'dist/c-ATIJKE4K.js', 'dist/c-63GEEXLW.js', 'dist/c-2GZANWU2.js', 'dist/c-MM7D5BYF.js', 'dist/c-73MI6DIL.js', 'dist/c-HQ727VJJ.js', 'dist/c-DRCAB73N.js', 'dist/c-GB3VV3RU.js', 'dist/c-7IRJJQUG.js', 'dist/c-3V6HUF2G.js', 'dist/c-Z3QP4VJ3.js', 'dist/c-MMYV7LVX.js', 'dist/c-4JLTXVTK.js', 'dist/c-ANQENSZL.js', 'dist/c-4X3MYD5P.js', 'dist/c-K3SXHJTN.js', 'dist/c-VQCQRDBS.js', 'dist/c-UNZBD7VK.js', 'dist/c-4SIMHTEG.js', 'dist/c-64VO2IXA.js', 'dist/c-G2Y6SR53.js', 'dist/c-AEU2FX2Q.js', 'dist/c-B3KT2WSS.js', 'dist/c-SJ2GBQYW.js', 'dist/c-BYPXE7SA.js', 'dist/c-SP3NUKJZ.js', 'dist/c-FGLBGC6N.js', 'dist/c-CUZI6KMQ.js', 'dist/c-5S2MRIOC.js', 'dist/c-RXY2KEER.js', 'dist/c-U6PYAMG2.js', 'dist/c-52BEC3BZ.js', 'dist/c-LMMRLSBM.js', 'dist/c-ISGKKIMI.js', 'dist/c-GD3BO5NT.js', 'dist/c-U7CPIQ7I.js', 'dist/c-LAKR5VKP.js', 'dist/c-W2OXYQ6W.js', 'dist/c-NJWUBF6W.js', 'dist/c-JJPPARFR.js', 'dist/c-EUZ6S2US.js', 'dist/c-Y7YBWFUI.js', 'dist/c-RL5YFVTO.js', 'dist/c-H26RX7LY.js', 'dist/c-UYRR3RNP.js', 'dist/c-5K7A4F2I.js', 'dist/c-ZXECJEF7.js', 'dist/c-66DOV2XK.js', 'dist/c-A7R5US6G.js', 'dist/c-VP6BDEIJ.js', 'dist/c-DSU5HL4W.js', 'dist/c-3AGGGFBG.js', 'dist/c-2RJKD7US.js', 'dist/c-FGMDUM5X.js', 'dist/c-RUVZZFU5.js', 'dist/c-DSOS5OJR.js', 'dist/c-CGIP6R63.js', 'dist/c-67GQT3CC.js', 'dist/c-UHLMIUJB.js', 'dist/c-63S5LJ2K.js', 'dist/c-2K3XDIER.js', 'dist/c-UVOGUPFJ.js', 'dist/c-5EBX7DNV.js', 'dist/c-EJ2BQ3FO.js', 'dist/c-AYJR5JFF.js', 'dist/c-3K2J4HW2.js', 'dist/c-EYU4ZUHX.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
