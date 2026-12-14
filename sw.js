/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-d3a5ezil'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/visual-novo.min.css', 'css/futuro.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-2TPRRNX7.js', 'dist/c-U2FBQRH7.js', 'dist/c-SQXDE2FK.js', 'dist/c-ROSVLBY5.js', 'dist/c-DHWRNTBB.js', 'dist/c-DVK7VXDG.js', 'dist/c-G5NZUSHS.js', 'dist/c-2UTFUJEJ.js', 'dist/c-P5RITDIO.js', 'dist/c-3YSYNTHA.js', 'dist/c-3VL3WK6E.js', 'dist/c-B3PQZTVT.js', 'dist/c-WBUXRZIU.js', 'dist/c-BJ5ITNI5.js', 'dist/c-UABCJUYO.js', 'dist/c-4FYJK6DK.js', 'dist/c-PSQIPSRA.js', 'dist/c-CHUFLILZ.js', 'dist/c-ZTBGJAHI.js', 'dist/c-FSD74XQS.js', 'dist/c-PT3U74XW.js', 'dist/c-YCXEFWP6.js', 'dist/c-2XKDWOHV.js', 'dist/c-KBOOKASS.js', 'dist/c-WJYMCZL7.js', 'dist/c-IYXKLUSK.js', 'dist/c-IIFRE7Z7.js', 'dist/c-TCJPY4XT.js', 'dist/c-64GIZOCW.js', 'dist/c-5EBHPC3E.js', 'dist/c-4NXUPOCW.js', 'dist/c-G4O3BG5D.js', 'dist/c-4DH3APPU.js', 'dist/c-PTQYP63U.js', 'dist/c-5GHBEGV7.js', 'dist/c-TVSXH4XL.js', 'dist/c-5BVIK4PU.js', 'dist/c-F36WYRMT.js', 'dist/c-CWILSDGE.js', 'dist/c-DYYJUH7Y.js', 'dist/c-ZFLZ2KOI.js', 'dist/c-TKWWGDBD.js', 'dist/c-PMTAXUED.js', 'dist/c-JBLFOWGQ.js', 'dist/c-7Z6AIV4E.js', 'dist/c-EHO4XXLZ.js', 'dist/c-62MUCVSH.js', 'dist/c-RGJJMGML.js', 'dist/c-QKBL7TNI.js', 'dist/c-C5GKQJTN.js', 'dist/c-HB4OJAEG.js', 'dist/c-4INHXV5F.js', 'dist/c-3VX5M3O4.js', 'dist/c-3IZO43QP.js', 'dist/c-PXLCDPAG.js', 'dist/c-2TGEZJYI.js', 'dist/c-NG6RUAYM.js', 'dist/c-FPB2K63Q.js', 'dist/c-LC47SLPC.js', 'dist/c-C73LSIWX.js', 'dist/c-37MRBK2O.js', 'dist/c-DT46AWB4.js', 'dist/c-4RSM253T.js', 'dist/c-XEID7WTV.js', 'dist/c-NDODGIVU.js', 'dist/c-CTBM354W.js', 'dist/c-IRGEQR7F.js', 'dist/c-WTHTN376.js', 'dist/c-LIH6S6CO.js', 'dist/c-SEX2JNKG.js', 'dist/c-KKNP7R55.js', 'dist/c-I4WOOAVT.js', 'dist/c-TIZ673LM.js', 'dist/c-6XYOQBIQ.js', 'dist/c-SGODLKDC.js', 'dist/c-67SYIST2.js', 'dist/c-HMIXM3KD.js', 'dist/c-EV56RNMY.js', 'dist/c-VX23A6RQ.js', 'dist/c-UQKW5U4Z.js', 'dist/c-6F5J7RME.js', 'dist/c-CMLCKOHV.js', 'dist/c-HXVMDAXN.js', 'dist/c-OQPZYL5Y.js', 'dist/c-TY5KBAHP.js', 'dist/c-BPXQPFFR.js', 'dist/c-5M5FWV5I.js', 'dist/c-RM3QLWNP.js', 'dist/c-XD2PDZZV.js', 'dist/c-A4Z5XTZL.js', 'dist/c-NOFUPYQN.js', 'dist/c-BT5XS7ER.js', 'dist/c-5ALUS6L3.js', 'dist/c-PNK3BRES.js', 'dist/c-UQKI7ZVK.js', 'dist/c-L5PNGUTH.js', 'dist/c-ERJXDVVD.js', 'dist/c-EB7HY76G.js', 'dist/c-N2SXGJJT.js', 'dist/c-DBC7D2JB.js', 'dist/c-OBUFAK4Z.js', 'dist/c-FIML5MY2.js', 'dist/c-CE5EKKBV.js', 'dist/c-VRAXCPR5.js', 'dist/c-UB2SZLDL.js', 'dist/c-PC35ZLVG.js', 'dist/c-6SIKR67X.js', 'dist/c-DZLPQHFN.js', 'dist/c-A3WMIHHG.js', 'dist/c-QE5ECUJJ.js', 'dist/c-ELFB62DY.js', 'dist/c-OOW2LAHC.js', 'dist/c-SZTAIPFF.js', 'dist/c-4BFD74FW.js', 'dist/c-OQGCLG3U.js', 'dist/c-4LSYRC6U.js', 'dist/c-5YK6WY47.js', 'dist/c-27I7ZYVO.js', 'dist/c-QWGZPDJ2.js', 'dist/c-TFAABWOA.js', 'dist/c-XRTJIW47.js', 'dist/c-HNDT7C4V.js', 'dist/c-MMZZJQ7P.js', 'dist/c-WQT7MXVI.js', 'dist/c-X5UNA6U3.js', 'dist/c-N7CK7TNV.js', 'dist/c-NKSCHLLB.js', 'dist/c-4BTOCCI3.js', 'dist/c-XMNTHBRB.js', 'dist/c-VS57Y3GN.js', 'dist/c-YNW36E6F.js', 'dist/c-SC26BNNA.js', 'dist/c-HYEVZG73.js', 'dist/c-5DJTYYRK.js', 'dist/c-MEP34SUS.js', 'dist/c-NIIAT7YH.js', 'dist/c-J3TOMDQL.js', 'dist/c-JKFCI66F.js', 'dist/c-DT76MH7Q.js', 'dist/c-CBUKQP3W.js', 'dist/c-FDERFBDA.js', 'dist/c-TRKW4F6G.js', 'dist/c-S3MWRMWH.js', 'dist/c-NHUX6RB7.js', 'dist/c-2YGHYF5X.js', 'dist/c-DBA7XV4C.js', 'dist/c-7AGRMUK4.js', 'dist/c-FEU45KP5.js', 'dist/c-KWKUSSP3.js', 'dist/c-PIFB6HYM.js', 'dist/c-V4M53DUU.js', 'dist/c-WEUCL72Z.js', 'dist/c-2N6FB62A.js', 'dist/c-LEWZJWQS.js', 'dist/c-NY3QFNSV.js', 'dist/c-TURZXQBL.js', 'dist/c-D22LVNTM.js', 'dist/a-D3A5EZIL.js', 'dist/c-F2HDN72E.js', 'dist/c-4FHNVGXS.js', 'dist/c-WMJS3XPZ.js', 'dist/c-ZFTOTOMN.js', 'dist/c-IRV2OFNT.js', 'dist/c-CD74OBG7.js', 'dist/c-2IMG44BN.js', 'dist/c-DTFZGDNF.js', 'dist/c-AQ3OBRJL.js', 'dist/c-DCGZDFMY.js', 'dist/c-PSAWMDA6.js', 'dist/c-XY4SPFMK.js', 'dist/c-C7QM54NI.js', 'dist/c-ESCQUNQZ.js', 'dist/c-JESIS3LP.js', 'dist/c-NLNUI5RH.js', 'dist/c-E6SRVW4H.js', 'dist/c-CEVKOZFD.js', 'dist/c-2GJNABTM.js', 'dist/c-HAKSR447.js', 'dist/c-4A6UI3JB.js', 'dist/c-YRAS5KT6.js', 'dist/c-HVQP5VMP.js', 'dist/c-XGDUFQOA.js', 'dist/c-KDGCPWDE.js', 'dist/c-AKZ4TSWN.js', 'dist/c-BTCHFML7.js', 'dist/c-RWMHE3ZX.js', 'dist/c-22JEWEH6.js', 'dist/c-ONOY4GAW.js', 'dist/c-7Q7RJDSJ.js', 'dist/c-K2TUUNPS.js', 'dist/c-U5E76QUY.js', 'dist/c-LYFXHAET.js', 'dist/c-EXHHD3OQ.js', 'dist/c-2EOVAEDK.js', 'dist/c-B7253GWE.js', 'dist/c-JX3VZ7GV.js', 'dist/c-UPRQ6NTH.js', 'dist/c-RUHET3KL.js', 'dist/c-KJGRF7GN.js', 'dist/c-ANJFQ6LU.js', 'dist/c-26J673IH.js', 'dist/c-JMTYMFJE.js', 'dist/c-XVRLLF7L.js', 'dist/c-TKIDVAFX.js', 'dist/c-BJTN4AEK.js', 'dist/c-CXW4K5PV.js', 'dist/c-KD3POWVQ.js', 'dist/c-CH6SQVHO.js', 'dist/c-5KNSBSJQ.js', 'dist/c-IJVTF5ZU.js', 'dist/c-WU53CUYK.js', 'dist/c-PC2DEIXF.js', 'dist/c-IQZV3WZR.js', 'dist/c-WQ35ERWO.js', 'dist/c-B6GWDU4G.js', 'dist/c-5NN7IVGK.js', 'dist/c-KN4QSLCT.js', 'dist/c-UVIR6CM5.js', 'dist/c-7G3HSL5X.js', 'dist/c-IWDUYJ5T.js', 'dist/c-XJMRZA7P.js', 'dist/c-IXRYB6GF.js', 'dist/c-WAMCV2KD.js', 'dist/c-LJHYGDFK.js', 'dist/c-RYEJ4FU2.js', 'dist/c-27GRREYT.js', 'dist/c-X3SATZRT.js', 'dist/c-44NPAF3N.js', 'dist/c-AECYONEC.js', 'dist/c-NPUP5LHA.js', 'dist/c-EKUCPPMC.js', 'dist/c-AJHF4REX.js', 'dist/c-QUUOHFXJ.js', 'dist/c-3MBJVK3B.js', 'dist/c-VY6MXZYJ.js', 'dist/c-JXEEAFVF.js', 'dist/c-ZBZBSD5G.js', 'dist/c-LRDFBKGE.js', 'dist/c-O7F3AMZY.js', 'dist/c-OBE7I7S2.js', 'dist/c-IGXUUJFE.js', 'dist/c-AEUHF34H.js', 'dist/c-3IHPE7V5.js', 'dist/c-HX6SXU6R.js', 'dist/c-AHU6LPPP.js', 'dist/c-R4ZWZCTG.js', 'dist/c-G32U7O7Z.js', 'dist/c-VN2BALD3.js', 'dist/c-6XZQZXPE.js', 'dist/c-XCIO6B5Q.js', 'dist/c-FO7ORAVY.js', 'dist/c-XN4EWCCI.js', 'dist/c-PJENKKPA.js', 'dist/c-QJMOEZCG.js', 'dist/c-C5Q7WCKY.js', 'dist/c-DTVCKMUI.js', 'dist/c-LGZNLVOH.js', 'dist/c-GDAZKD4H.js', 'dist/c-46AXCQ6E.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/inter-latin-wght-normal.woff2', 'media/fonts/jetbrains-mono-latin-wght-normal.woff2', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'media/fonts/space-grotesk-latin-wght-normal.woff2',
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
