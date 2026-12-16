/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-l72ninwk'/*CACHE*/;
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
  'assets/intel/modelo.json', // Lembra Intelligence: classificador local (opcional; sem ele as regras seguem)
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-U6YBUWGN.js', 'dist/c-5NQXEFB6.js', 'dist/c-GVFG5D2G.js', 'dist/c-HVT665BJ.js', 'dist/c-457X5BUX.js', 'dist/c-4GHS4K4O.js', 'dist/c-XGR52UNY.js', 'dist/c-QNFJF62P.js', 'dist/c-44IVIARF.js', 'dist/c-5FIPJQ5G.js', 'dist/c-V2ZWQ5QA.js', 'dist/c-TJRFSTGW.js', 'dist/c-XIAA3ELA.js', 'dist/c-GZK5POKD.js', 'dist/c-OBZHJCVE.js', 'dist/c-B3RSYNLH.js', 'dist/c-BWN37RCU.js', 'dist/c-NGNQNKLM.js', 'dist/c-YFHZUMY5.js', 'dist/c-LYC32VFT.js', 'dist/c-HZ6XP3HH.js', 'dist/c-X3MUTPPY.js', 'dist/c-SHQEYLLM.js', 'dist/c-4YDYNR3F.js', 'dist/c-7X7PQZDS.js', 'dist/c-2CP3A7VH.js', 'dist/c-L5GKXTP6.js', 'dist/c-CPHV6P6V.js', 'dist/c-DQARKUZL.js', 'dist/c-6ZXTTTWO.js', 'dist/c-G7QSVDFT.js', 'dist/c-IJ26ML52.js', 'dist/c-VHXFRHRT.js', 'dist/c-NZUISCTG.js', 'dist/c-BLO36Z5Q.js', 'dist/c-HZHSPPMV.js', 'dist/c-B34WJG4S.js', 'dist/c-KMAN77VA.js', 'dist/c-Y2HYU5L7.js', 'dist/c-2HHZYA6M.js', 'dist/c-LWCK5IWX.js', 'dist/c-AWVKPLNT.js', 'dist/c-4OJKK4MB.js', 'dist/c-XC3M63G3.js', 'dist/c-O2U2D6ZS.js', 'dist/c-Y2HMLQ5U.js', 'dist/c-FR2UG3C2.js', 'dist/c-2OKKVF74.js', 'dist/c-KW6EZU4H.js', 'dist/c-2BDG75VS.js', 'dist/c-L2UWS7VJ.js', 'dist/c-DEXJAKR7.js', 'dist/c-FATA6NKN.js', 'dist/c-WFPASG3H.js', 'dist/c-KNTEHT46.js', 'dist/c-475SDN6A.js', 'dist/c-5MRJ7EWT.js', 'dist/c-VO4XUYQY.js', 'dist/c-MVWHOHOW.js', 'dist/c-AIHHV36K.js', 'dist/c-LUQYRTDO.js', 'dist/c-IOODJASQ.js', 'dist/c-O6O7TPNZ.js', 'dist/c-YNH2JIVK.js', 'dist/c-JJ4XDSVA.js', 'dist/c-BBEBKVUZ.js', 'dist/c-3DX3XO5D.js', 'dist/c-SEKMSUFZ.js', 'dist/c-SNS6YXAO.js', 'dist/c-L4H52PAX.js', 'dist/c-OK6ERVKS.js', 'dist/c-VEZKTUBN.js', 'dist/c-DZDIN2UA.js', 'dist/c-5HLEMEOU.js', 'dist/c-4YZZ6IZC.js', 'dist/c-YOFX3GSQ.js', 'dist/c-X5G2GWCG.js', 'dist/c-LYNWEVNE.js', 'dist/c-2SV6WGLH.js', 'dist/c-RSPWKAZZ.js', 'dist/c-KFBMOZ3X.js', 'dist/c-J6S35YG2.js', 'dist/c-5W2IHQXD.js', 'dist/c-PGVXSGKX.js', 'dist/c-AQTKNKOU.js', 'dist/c-XK543CTY.js', 'dist/c-MQ3X52IF.js', 'dist/c-ZN4JHFOZ.js', 'dist/c-Z4LKYAUS.js', 'dist/c-GYTKNKCI.js', 'dist/c-TDC6OBF2.js', 'dist/c-HTGWSXWB.js', 'dist/c-C6FMHSGB.js', 'dist/c-7KRBYZIR.js', 'dist/c-E7GPJFBL.js', 'dist/c-WCUUKEGZ.js', 'dist/c-AYNGU5GJ.js', 'dist/c-X7U6G53Q.js', 'dist/c-H6BOSF3N.js', 'dist/c-TN6QMNTZ.js', 'dist/c-KLMAJ3SV.js', 'dist/c-QI7DINXQ.js', 'dist/c-TEUXLBLZ.js', 'dist/c-OEYCT34H.js', 'dist/c-EKLJH65S.js', 'dist/c-RDPLTFGQ.js', 'dist/c-MWBQE4J6.js', 'dist/c-KDAOBEWD.js', 'dist/c-FX63OT3I.js', 'dist/c-53BEOAN4.js', 'dist/c-CV46IUAT.js', 'dist/c-IGD7QPFN.js', 'dist/c-WS3HBOBR.js', 'dist/c-LCURA5AE.js', 'dist/c-A76WBOG3.js', 'dist/c-ZFOCMJZB.js', 'dist/c-D4WAPX5P.js', 'dist/c-VQIJVCFY.js', 'dist/c-7U3YSVIN.js', 'dist/c-N44KDV5D.js', 'dist/c-6GTS4WAM.js', 'dist/c-PYQB4EYX.js', 'dist/c-INNYFF3U.js', 'dist/c-ANN4CTPD.js', 'dist/c-SVUHTQAZ.js', 'dist/c-RERDJ7YH.js', 'dist/c-A444IFQ4.js', 'dist/c-D7UPJIME.js', 'dist/c-HPLKECYZ.js', 'dist/c-GT7UVLKP.js', 'dist/c-C2AGY56V.js', 'dist/c-IHIVDT2B.js', 'dist/c-XIX4K3WY.js', 'dist/c-GEVWH3RW.js', 'dist/c-THCESEKN.js', 'dist/c-LFQHTEAZ.js', 'dist/c-SURSFKUX.js', 'dist/c-EQF5MTPC.js', 'dist/c-75FNP54G.js', 'dist/c-YNI7UYZ3.js', 'dist/c-DN6DTPU3.js', 'dist/c-SQJXXCWX.js', 'dist/c-XBOYIBHA.js', 'dist/c-DAP4OFF4.js', 'dist/c-BIAS3THZ.js', 'dist/c-B5XLNETH.js', 'dist/c-I2GDQRPN.js', 'dist/c-QPVJZESF.js', 'dist/c-I6YZVATS.js', 'dist/c-OOTTB2B6.js', 'dist/c-52TUAZ7O.js', 'dist/c-XUSLN247.js', 'dist/c-JPNLHY4B.js', 'dist/c-65ZY5GO3.js', 'dist/c-SN3BAFME.js', 'dist/c-E34VKZHW.js', 'dist/c-CAT3KUEE.js', 'dist/c-UJ3YFB6E.js', 'dist/c-ZVS2JLDA.js', 'dist/c-CNVCM2BP.js', 'dist/c-7S3NR433.js', 'dist/c-S45DYHOG.js', 'dist/c-NQVO6GB4.js', 'dist/c-WDJFDRJN.js', 'dist/c-IZ3GTC3D.js', 'dist/c-ITIOH2B6.js', 'dist/c-44FFW7ZH.js', 'dist/c-GMZGGQBH.js', 'dist/c-VGBJ6CW3.js', 'dist/a-L72NINWK.js', 'dist/c-GL5N4EG7.js', 'dist/c-WGIV2MAY.js', 'dist/c-FTU2RYH2.js', 'dist/c-3MCEU4AL.js', 'dist/c-FLKMUOHF.js', 'dist/c-CTRVZUXU.js', 'dist/c-6SJUP4CW.js', 'dist/c-554J4KD5.js', 'dist/c-F6SODWS3.js', 'dist/c-IIVFATAT.js', 'dist/c-EF5DUY4F.js', 'dist/c-XVNRFBB2.js', 'dist/c-DZS4QETZ.js', 'dist/c-TM2RNPW7.js', 'dist/c-3MI4ETKR.js', 'dist/c-UDHPNL4V.js', 'dist/c-D24SASAW.js', 'dist/c-NGMIFFBK.js', 'dist/c-7EMR73LV.js', 'dist/c-2434SL36.js', 'dist/c-P5HM5PF4.js', 'dist/c-NSPYQ2UB.js', 'dist/c-F73JEJA6.js', 'dist/c-VJBMTHIG.js', 'dist/c-54RDB4IH.js', 'dist/c-KRCWI7ZC.js', 'dist/c-KE7UWYD6.js', 'dist/c-Y6QQJKFM.js', 'dist/c-3X5DKBEE.js', 'dist/c-73YRLJ4W.js', 'dist/c-QDA7NTQ4.js', 'dist/c-NWCVWO54.js', 'dist/c-ORWZO5FK.js', 'dist/c-3UEIZV5X.js', 'dist/c-JJGKSL24.js', 'dist/c-NPWXGVWX.js', 'dist/c-B7N5AYVJ.js', 'dist/c-ZO6Q4F5U.js', 'dist/c-L6WKU7RO.js', 'dist/c-FCVESEPM.js', 'dist/c-CQOXWKS3.js', 'dist/c-QQMCMELQ.js', 'dist/c-JXLVRJR5.js', 'dist/c-PV6LLZQE.js', 'dist/c-V5R22WO6.js', 'dist/c-FO3XTORM.js', 'dist/c-3467EZG2.js', 'dist/c-JJD2BEDS.js', 'dist/c-NQWPP3P4.js', 'dist/c-RCIXFEHX.js', 'dist/c-XKAK7X5D.js', 'dist/c-RB2U72UU.js', 'dist/c-VTNQARBN.js', 'dist/c-MQWJFV2N.js', 'dist/c-KU4WUONV.js', 'dist/c-EMQEFGBP.js', 'dist/c-IJFRHFLK.js', 'dist/c-2CJK3PTQ.js', 'dist/c-AEENSAKP.js', 'dist/c-X2MY6SHI.js', 'dist/c-M6B6ODDZ.js', 'dist/c-4SV4LLWE.js', 'dist/c-U6G3KF3Y.js', 'dist/c-LZWMCAJ6.js', 'dist/c-AWTSZBZZ.js', 'dist/c-6QG4CLYT.js', 'dist/c-WP3WUFKH.js', 'dist/c-5TNCWQ33.js', 'dist/c-I53UURIB.js', 'dist/c-LMFKDRED.js', 'dist/c-DKCMY2NL.js', 'dist/c-Q3WZ7RY6.js', 'dist/c-H37MOO7F.js', 'dist/c-IFYD6ITQ.js', 'dist/c-ZCKVIPEQ.js', 'dist/c-SX54NVZK.js', 'dist/c-DEVBKSGM.js', 'dist/c-Y7SNOPDG.js', 'dist/c-KAETDEKH.js', 'dist/c-WJJFF5HT.js', 'dist/c-XPYCAQFE.js', 'dist/c-QK2LKFTN.js', 'dist/c-TVRFJRJH.js', 'dist/c-B2VRSND3.js', 'dist/c-46UZ5Z2Z.js', 'dist/c-UTI2MN7C.js', 'dist/c-6UD72HMP.js', 'dist/c-ZJ3W7X3T.js', 'dist/c-32Z4HHL2.js', 'dist/c-L4ALGOKF.js', 'dist/c-4C2YMSMP.js', 'dist/c-55IGBXHG.js', 'dist/c-RY4IFEXC.js', 'dist/c-HWBVAXNC.js', 'dist/c-WI3WLO2R.js', 'dist/c-2SCVZHJJ.js', 'dist/c-IGCCSIVD.js', 'dist/c-PC7FJHO6.js', 'dist/c-3XW7NV33.js', 'dist/c-4PXTMCQY.js', 'dist/c-FJMT7GBF.js', 'dist/c-TKGDCCUG.js', 'dist/c-IYWRIISO.js', 'dist/c-OBGGHHGL.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
  // cartaz de filme (TMDB / Ingresso.com): guardado no celular na primeira vez e servido daqui para sempre,
  // com ou sem internet (a capa do ingresso não some mais). Resposta opaca serve para <img>.
  if (e.request.method === 'GET' && /^(image\.tmdb\.org|ingresso-a\.akamaihd\.net)$/.test(url.hostname)) {
    e.respondWith(caches.open(MEDIA).then((c) => c.match(e.request.url).then((memo) => memo || fetch(e.request.url, { mode: 'no-cors' }).then((res) => { if (res.type === 'opaque' || res.ok) c.put(e.request.url, res.clone()); return res; }).catch(() => Response.error()))));
    return;
  }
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
