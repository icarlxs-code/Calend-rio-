/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-wp62dwos'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/visual-novo.min.css', 'css/divertido.min.css', 'media/lp/snh-acena.webp', 'media/lp/snh-surpreso.webp', 'media/lp/snh-comemora.webp', 'media/lp/snh-danca.webp', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-ECCQBWZI.js', 'dist/c-YAQMQ2BG.js', 'dist/c-SYB2AQUX.js', 'dist/c-7INBUXR7.js', 'dist/c-6N3IXIPF.js', 'dist/c-QMV3VP5A.js', 'dist/c-DDSPZI2D.js', 'dist/c-UKUFLJL6.js', 'dist/c-HSBLUXHF.js', 'dist/c-KAPVI5IN.js', 'dist/c-GHBBYI2M.js', 'dist/c-B2JF5LBL.js', 'dist/c-AYGKLUL2.js', 'dist/c-YEOOLJU3.js', 'dist/c-6D2RZVWT.js', 'dist/c-RCION2Y3.js', 'dist/c-BSN66MFD.js', 'dist/c-4RYRT55C.js', 'dist/c-LAH6FV5E.js', 'dist/c-RVSBQWD4.js', 'dist/c-ZIZ4MXJ4.js', 'dist/c-GNHSYXPI.js', 'dist/c-VQXHLVNL.js', 'dist/c-Q2QDIWMH.js', 'dist/c-WS4IMQEB.js', 'dist/c-N3OAGNSV.js', 'dist/c-EXIY64CE.js', 'dist/c-LHFLIGRL.js', 'dist/c-4B3WVF42.js', 'dist/c-HLV734MX.js', 'dist/c-KPSYAFWI.js', 'dist/c-4BZNZ2TL.js', 'dist/c-4CMTH3M2.js', 'dist/c-XG67IM64.js', 'dist/c-SXPEONNE.js', 'dist/c-VL3GY2PR.js', 'dist/c-ZFIFDAF7.js', 'dist/c-NGDSAGYG.js', 'dist/c-NH746ZZO.js', 'dist/c-YBOOBKDU.js', 'dist/c-4OLIITFI.js', 'dist/c-JPUFKHJE.js', 'dist/c-HPVFHRDM.js', 'dist/c-UC6FVNLK.js', 'dist/c-WZ44FLAW.js', 'dist/c-34UW456R.js', 'dist/c-47UKEO4A.js', 'dist/c-XZZXZMFF.js', 'dist/c-GYGFYOOL.js', 'dist/c-EP26ZPVA.js', 'dist/c-R3EJN26Y.js', 'dist/c-3HTWEL7B.js', 'dist/c-ZY7MGRMQ.js', 'dist/c-RDW47FYL.js', 'dist/c-CTOM4SOV.js', 'dist/c-CPP7AZ7I.js', 'dist/c-37GGA7V3.js', 'dist/c-O2JKL4BU.js', 'dist/c-EF4VMRUQ.js', 'dist/c-4VPTWHYF.js', 'dist/c-BB4ZNKVD.js', 'dist/c-S7DMGM43.js', 'dist/c-L7OHEFX4.js', 'dist/c-ZJYPTURV.js', 'dist/c-DJF473K4.js', 'dist/c-WPSDR3O2.js', 'dist/c-CVPZ7BYH.js', 'dist/c-QD6ATVUP.js', 'dist/c-SKAMWD5T.js', 'dist/c-CNOEFCWQ.js', 'dist/c-LUXSYKES.js', 'dist/c-X4S5TLPU.js', 'dist/c-X5YHHOS7.js', 'dist/c-QF6XMPQU.js', 'dist/c-V4RM3XKA.js', 'dist/c-5PFS7JCI.js', 'dist/c-RYFVBE2H.js', 'dist/c-EQ2TDXJ2.js', 'dist/c-OZEDHK3G.js', 'dist/c-ZDBSW36S.js', 'dist/c-ARF5UL7Q.js', 'dist/c-GL47Q3ZZ.js', 'dist/c-EFEIIZEB.js', 'dist/c-U3V5DJHE.js', 'dist/c-FYSWEF4V.js', 'dist/c-7VGZCSYG.js', 'dist/c-OYT7AYFF.js', 'dist/c-NDQGFL64.js', 'dist/c-3CRN4GUA.js', 'dist/c-UCRBEGKI.js', 'dist/c-3C6OW523.js', 'dist/c-WDWZMJCA.js', 'dist/c-7GTJGYWN.js', 'dist/c-LKOLRQGO.js', 'dist/c-AZIIUJRR.js', 'dist/c-7FD734B5.js', 'dist/c-WGGSTE3D.js', 'dist/c-ILBFUX7W.js', 'dist/c-7CDZNC3Y.js', 'dist/c-RDIAYC5W.js', 'dist/c-FJWHX7ZD.js', 'dist/c-TDUPECXA.js', 'dist/c-EUTXHQ2H.js', 'dist/c-N4YPJUDV.js', 'dist/c-G2VRGFSC.js', 'dist/c-GEKCKOHH.js', 'dist/c-5TVUKJUN.js', 'dist/c-B4ZVKV4V.js', 'dist/c-YX6EIQYO.js', 'dist/c-GH5427MA.js', 'dist/c-USQV5RJO.js', 'dist/c-652CTW2J.js', 'dist/c-ZYJ4Q5Y5.js', 'dist/c-GYL42MIZ.js', 'dist/c-FE36IL6B.js', 'dist/c-OMKCKLNW.js', 'dist/c-NNBZAZQS.js', 'dist/c-4OWSQKN7.js', 'dist/c-NT2GQKUI.js', 'dist/c-Q4KZMX5E.js', 'dist/c-KLQKZJSC.js', 'dist/c-WVJE5CO6.js', 'dist/c-ZGCHHZCL.js', 'dist/c-MTTJU7QA.js', 'dist/c-OPTE6XOE.js', 'dist/c-V672NFY7.js', 'dist/c-5D5OJ5JT.js', 'dist/c-SDP6W3PV.js', 'dist/c-IFZO5XZR.js', 'dist/c-CVFXF2LU.js', 'dist/c-UQVMMHQN.js', 'dist/c-IIUKESML.js', 'dist/c-JAJ3EBFZ.js', 'dist/c-E2VQIEOL.js', 'dist/c-GZAZTLCV.js', 'dist/c-WDAYILL2.js', 'dist/c-MUNJB3NV.js', 'dist/c-B53I7QTX.js', 'dist/c-L4YENFV5.js', 'dist/c-2X7F5UEZ.js', 'dist/c-2777M6VY.js', 'dist/c-GRILQ7N3.js', 'dist/c-LOOT46GR.js', 'dist/c-LX7YXT2H.js', 'dist/c-LPSGSR4E.js', 'dist/c-5IZCLGRJ.js', 'dist/c-523YDVNC.js', 'dist/c-4RDPS7NW.js', 'dist/c-DXS66VZ4.js', 'dist/c-HG6ROWBQ.js', 'dist/c-5GFDWBEN.js', 'dist/c-4TC4OCMA.js', 'dist/c-CGN2KRUG.js', 'dist/c-PZVA2B52.js', 'dist/c-572OTOLL.js', 'dist/c-67DKWA5E.js', 'dist/c-J3QWIVKT.js', 'dist/c-KDXSANMU.js', 'dist/a-WP62DWOS.js', 'dist/c-PYX3GMHJ.js', 'dist/c-4VMFLDED.js', 'dist/c-CRBITWFJ.js', 'dist/c-C6SYNRHQ.js', 'dist/c-OWG5YDDC.js', 'dist/c-RJKNRZCF.js', 'dist/c-RB3KIZ4W.js', 'dist/c-5IK6YWDK.js', 'dist/c-ETP3BJ7Z.js', 'dist/c-5BVAQDLD.js', 'dist/c-VHCANGRM.js', 'dist/c-B2KAAK5D.js', 'dist/c-4GD34GTI.js', 'dist/c-EJHWRQSQ.js', 'dist/c-OBUSGFXS.js', 'dist/c-PNM5AF6D.js', 'dist/c-X5ECABCT.js', 'dist/c-OUEKYDNZ.js', 'dist/c-KSOA6WLT.js', 'dist/c-56SO7YOQ.js', 'dist/c-PONCIZV4.js', 'dist/c-4X6TPMW2.js', 'dist/c-C7REGXHQ.js', 'dist/c-6Y2BRWB7.js', 'dist/c-A56WCLG3.js', 'dist/c-NQ3XJKHH.js', 'dist/c-EAFTQXVQ.js', 'dist/c-IBSQCSAY.js', 'dist/c-M3XZQLT4.js', 'dist/c-CXF76CI3.js', 'dist/c-GVK532U7.js', 'dist/c-Q76NYQEI.js', 'dist/c-G2VJY2WD.js', 'dist/c-XPDMS5HG.js', 'dist/c-TMETWSVY.js', 'dist/c-YDAJLLYI.js', 'dist/c-YMBUZXAR.js', 'dist/c-UI5K2PNU.js', 'dist/c-ILUMD4PQ.js', 'dist/c-DVD6CWLK.js', 'dist/c-SLLTQQH7.js', 'dist/c-OZR3MZXV.js', 'dist/c-DGN7TWDM.js', 'dist/c-2JWRDZV3.js', 'dist/c-K5DY4NCW.js', 'dist/c-UIHCSPDP.js', 'dist/c-HICEB7I6.js', 'dist/c-IQ3EPFEJ.js', 'dist/c-7AOH47MK.js', 'dist/c-K7475YPA.js', 'dist/c-HUKZ4BRG.js', 'dist/c-G7W3VYRE.js', 'dist/c-ZP7KCFGX.js', 'dist/c-HIKMZPFX.js', 'dist/c-R2DWWHWY.js', 'dist/c-LX3SV2HK.js', 'dist/c-DHHXBYXA.js', 'dist/c-ZHCMM6T3.js', 'dist/c-OGX2ZJDH.js', 'dist/c-RKLEW7IR.js', 'dist/c-KRUJTX5G.js', 'dist/c-IPITGLPW.js', 'dist/c-GHUD7W7T.js', 'dist/c-F3GVQ43I.js', 'dist/c-7HTI2TKQ.js', 'dist/c-TIQ2V5RT.js', 'dist/c-WBZV6NHQ.js', 'dist/c-5LNN6MRT.js', 'dist/c-HE62TRXY.js', 'dist/c-XHZLLSDN.js', 'dist/c-ELK7SKET.js', 'dist/c-X7OMDZXO.js', 'dist/c-G6FKZIYI.js', 'dist/c-TMO2HERR.js', 'dist/c-AJEPYWXL.js', 'dist/c-UOPEDPEH.js', 'dist/c-HL4VICOO.js', 'dist/c-VPWYSRW4.js', 'dist/c-5CXJU7O2.js', 'dist/c-AXR7HLXA.js', 'dist/c-SGOLXKYA.js', 'dist/c-KAMVUQK6.js', 'dist/c-ALMY3DZE.js', 'dist/c-UOLV3EMW.js', 'dist/c-IGYCRSAA.js', 'dist/c-ZWNNKFU3.js', 'dist/c-KBJ7CVIV.js', 'dist/c-2TMGEANG.js', 'dist/c-DA3LE4MQ.js', 'dist/c-76P7PV7A.js', 'dist/c-VOFC67JI.js', 'dist/c-OTW52PYC.js', 'dist/c-3KSHALVV.js', 'dist/c-AV3X4YKA.js', 'dist/c-KVTZKUBY.js', 'dist/c-K4OCRYS7.js', 'dist/c-5UUDLEUO.js', 'dist/c-S3YQLCVI.js', 'dist/c-64YWRQGT.js', 'dist/c-TY7MHT5V.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
