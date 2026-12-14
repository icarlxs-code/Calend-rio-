/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-crm747un'/*CACHE*/;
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
  /*FILES*/ 'dist/c-AI6BQAU6.js', 'dist/c-22C2RPYK.js', 'dist/c-6K3VHIN7.js', 'dist/c-FHZOA2GW.js', 'dist/c-C4SGDPW5.js', 'dist/c-PHPMFXBF.js', 'dist/c-MWSYAWS5.js', 'dist/c-LOOQFQQY.js', 'dist/c-UG72PJKA.js', 'dist/c-CDFBZVQ6.js', 'dist/c-5CLLRDXU.js', 'dist/c-4NGHLZOF.js', 'dist/c-YSXKIHWF.js', 'dist/c-7CESOU6M.js', 'dist/c-FX4EZDXQ.js', 'dist/c-AOKEXCB7.js', 'dist/c-URG3BP7B.js', 'dist/c-TC3XBAIK.js', 'dist/c-GSLUIXK6.js', 'dist/c-DZIMZYDS.js', 'dist/c-SMC5QORF.js', 'dist/c-P2GHGJIG.js', 'dist/c-MLQ5PR3U.js', 'dist/c-3TT66QMY.js', 'dist/c-GTYGDM2Z.js', 'dist/c-UHJ65VGO.js', 'dist/c-EPWU3TPW.js', 'dist/c-FNSILT3H.js', 'dist/c-KAGZUIRH.js', 'dist/c-XMHXOOLF.js', 'dist/c-G3YBOYRK.js', 'dist/c-T2JJRYKX.js', 'dist/c-L2XTRX6X.js', 'dist/c-76ZRWRGH.js', 'dist/c-55SPBORW.js', 'dist/c-G7AI6TLF.js', 'dist/c-TK4U3EUL.js', 'dist/c-LMJUDQER.js', 'dist/c-EGUPPP5L.js', 'dist/c-VXXSUC4V.js', 'dist/c-D72KHZE3.js', 'dist/c-GNWCTDLL.js', 'dist/c-2M2E4HST.js', 'dist/c-6F6QX6LD.js', 'dist/c-TQM3XGC3.js', 'dist/c-3D6GXORU.js', 'dist/c-KTXNJUBP.js', 'dist/c-S52JN7RR.js', 'dist/c-BZRMX3HI.js', 'dist/c-GUURBTBP.js', 'dist/c-VNSNDAGJ.js', 'dist/c-QV7B7C74.js', 'dist/c-Z2FTVTLN.js', 'dist/c-B3M57RX5.js', 'dist/c-F2N6IHM5.js', 'dist/c-FGHOCDTL.js', 'dist/c-PEV263P3.js', 'dist/c-AAZLK4YX.js', 'dist/c-WL67PBHC.js', 'dist/c-7GY54MW4.js', 'dist/c-NG6ZZ57O.js', 'dist/c-DUPVWB5U.js', 'dist/c-O2EY6SG3.js', 'dist/c-QX5RPJ54.js', 'dist/c-DFDQAWQK.js', 'dist/c-E3KSZ7IE.js', 'dist/c-PB2NI2DL.js', 'dist/c-FTW4Y33U.js', 'dist/c-UA676I6Y.js', 'dist/c-FFX6PHAH.js', 'dist/c-QP5DQFSU.js', 'dist/c-OSW6SRY3.js', 'dist/c-LBXGY6K7.js', 'dist/c-XU4X2UBC.js', 'dist/c-NETR3SZ4.js', 'dist/c-76RTNYK5.js', 'dist/c-H6KT345T.js', 'dist/c-ORYQAH7E.js', 'dist/c-JFVDSVWK.js', 'dist/c-DD5ZKZW7.js', 'dist/c-X77GIRZL.js', 'dist/c-ODIHFYFJ.js', 'dist/c-ELFLYU3K.js', 'dist/c-MVP32QKS.js', 'dist/c-XRXKH6IJ.js', 'dist/c-KC5ZNNCU.js', 'dist/c-5EO5NHT2.js', 'dist/c-7FBK3CKN.js', 'dist/c-KNR7VJWA.js', 'dist/c-GUPYW3PC.js', 'dist/c-QDIKJIUC.js', 'dist/c-25ZE42FZ.js', 'dist/c-LWLUHK7J.js', 'dist/c-I7BNO37D.js', 'dist/c-RTLEBFXD.js', 'dist/c-Z2JYXIK6.js', 'dist/c-WFBXD6OU.js', 'dist/c-23XWWMFP.js', 'dist/c-KCJ2QJAK.js', 'dist/c-DQO4YT34.js', 'dist/c-75VUGOY2.js', 'dist/c-TCXLIKPE.js', 'dist/c-WP57QWNJ.js', 'dist/c-BDP3LRPM.js', 'dist/c-YYGLA5A7.js', 'dist/c-Y5TYSZG3.js', 'dist/c-XEGZZCJO.js', 'dist/c-TEQEUEQE.js', 'dist/c-Y72QU76K.js', 'dist/c-A2TEXMBM.js', 'dist/c-GRL742BN.js', 'dist/c-AQDLDDN6.js', 'dist/c-WRQUPXML.js', 'dist/c-R4TWXPVS.js', 'dist/c-LPT5CZPX.js', 'dist/c-52XW2UM2.js', 'dist/c-KW454AC2.js', 'dist/c-ABUBV6PK.js', 'dist/c-ICEZ2YV5.js', 'dist/c-UWF2F233.js', 'dist/c-YBRLSLTV.js', 'dist/c-5J2CFFMQ.js', 'dist/c-MQ52NO4R.js', 'dist/c-OS7PUO7V.js', 'dist/c-KQQQ5EKM.js', 'dist/c-L6N6YSDU.js', 'dist/c-GYVLRYN7.js', 'dist/c-5NSWAR5B.js', 'dist/c-XMJSQLBV.js', 'dist/c-UZJJQ2ZT.js', 'dist/c-JKP47T2K.js', 'dist/c-L5UN3BGH.js', 'dist/c-DPADLFI6.js', 'dist/c-MUOASAQB.js', 'dist/c-D7QZZPNO.js', 'dist/c-4LF2H6IZ.js', 'dist/c-L346GMXD.js', 'dist/c-5WUL6TPE.js', 'dist/c-OWILEOMY.js', 'dist/c-ZNO3PGAT.js', 'dist/c-23SXOBZQ.js', 'dist/c-E5DVI74P.js', 'dist/c-2MIQKWBS.js', 'dist/c-FF6TXCF3.js', 'dist/c-MNQTE7ZU.js', 'dist/c-FZL46DC2.js', 'dist/c-G3EXLWX7.js', 'dist/c-MZZLEPKA.js', 'dist/c-IDFDYUDO.js', 'dist/c-TA67L6BZ.js', 'dist/c-ZPENN437.js', 'dist/c-4S4B63KI.js', 'dist/c-MEDOZN5T.js', 'dist/c-X7IODNLD.js', 'dist/c-62XMJJET.js', 'dist/c-7JD7W7XW.js', 'dist/c-OZZFVMEQ.js', 'dist/c-YKBJ7OKU.js', 'dist/c-Q7Y6U7YS.js', 'dist/c-PO7MQPYA.js', 'dist/a-CRM747UN.js', 'dist/c-SSOAR2OG.js', 'dist/c-WAJIBHCA.js', 'dist/c-WKIIN7HH.js', 'dist/c-ZXJTDIB3.js', 'dist/c-5SBXPPDW.js', 'dist/c-DOBHG32K.js', 'dist/c-RFS4FATR.js', 'dist/c-765GQVZB.js', 'dist/c-7WDDJO2W.js', 'dist/c-23AJ66AY.js', 'dist/c-TDKGBKKA.js', 'dist/c-NMFVFPYU.js', 'dist/c-PCYR2CHL.js', 'dist/c-2VPBTCTM.js', 'dist/c-2Z2S5KGF.js', 'dist/c-QXZRYY6K.js', 'dist/c-D7TWJZLH.js', 'dist/c-AXZUYFMI.js', 'dist/c-7SVE2JWR.js', 'dist/c-DRJBVGNE.js', 'dist/c-LBA5Y3HM.js', 'dist/c-JYPTJISM.js', 'dist/c-DCXFPS5J.js', 'dist/c-6AAME422.js', 'dist/c-ZC6WL3XT.js', 'dist/c-ACUYNJWC.js', 'dist/c-ZUHGANUR.js', 'dist/c-4RK3LVDJ.js', 'dist/c-GYRNJKNP.js', 'dist/c-UMSFKR5A.js', 'dist/c-NEQ26D33.js', 'dist/c-CFZMADB4.js', 'dist/c-RCZ3SZIS.js', 'dist/c-KMN72YVT.js', 'dist/c-6CXNHPV3.js', 'dist/c-BNTFEBPM.js', 'dist/c-QMO4EAZL.js', 'dist/c-3BOEBDPX.js', 'dist/c-CXR2N6BZ.js', 'dist/c-XEYTOVUI.js', 'dist/c-YMRPI6LS.js', 'dist/c-CQ3MB4BI.js', 'dist/c-6LHSC3UE.js', 'dist/c-3PXFYGBP.js', 'dist/c-WBQOV7DM.js', 'dist/c-KMA2HWB4.js', 'dist/c-NDSQ5HFY.js', 'dist/c-S24N2VM3.js', 'dist/c-GZXR64SZ.js', 'dist/c-BAL3IZN4.js', 'dist/c-R353TMYB.js', 'dist/c-AQHT7T3R.js', 'dist/c-77OJYHAW.js', 'dist/c-DGIKIH2J.js', 'dist/c-5W5G6BRA.js', 'dist/c-2Z32CXPA.js', 'dist/c-KWYSGMD3.js', 'dist/c-RRMGC5PC.js', 'dist/c-WWX3E6UP.js', 'dist/c-4LEG7XB2.js', 'dist/c-I6RU6NLU.js', 'dist/c-HR3T5E3N.js', 'dist/c-ITSFQTWE.js', 'dist/c-FBUSF63Q.js', 'dist/c-AEHPEGJQ.js', 'dist/c-IZQQZ2JQ.js', 'dist/c-5N7A2ESS.js', 'dist/c-BIT55EBP.js', 'dist/c-JCOPIPOF.js', 'dist/c-LEKUU3QG.js', 'dist/c-ZNHIWWNP.js', 'dist/c-ORS2MFQI.js', 'dist/c-KUSF2BBC.js', 'dist/c-CTBKCUGP.js', 'dist/c-DEOXK3CL.js', 'dist/c-2KDTXXMH.js', 'dist/c-BYJVSFCZ.js', 'dist/c-D77UAMJY.js', 'dist/c-TVO7FUMK.js', 'dist/c-6O2T6BZS.js', 'dist/c-CZUZYAY6.js', 'dist/c-LBR5TKXH.js', 'dist/c-MCAD4CKE.js', 'dist/c-K62ITLOG.js', 'dist/c-X4IP3DCX.js', 'dist/c-BLZW27VB.js', 'dist/c-PGKR6QXS.js', 'dist/c-43YQ57UP.js', 'dist/c-QIQ6T3SK.js', 'dist/c-N5ZFZPQ4.js', 'dist/c-VQOANCNL.js', 'dist/c-2WD5CDPE.js', 'dist/c-4YTB2GTY.js', 'dist/c-VFOE2DZ4.js', 'dist/c-6S7YW37D.js', 'dist/c-4BGDTMOX.js', 'dist/c-V4ZU5O5S.js', 'dist/c-7TXL3TS4.js', 'dist/c-DO7PPF6P.js', 'dist/c-ES6MSSV3.js', 'dist/c-XVL5NO4D.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
