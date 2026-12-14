/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-xzpymast'/*CACHE*/;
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
  /*FILES*/ 'dist/c-4F675TTQ.js', 'dist/c-REAZDZYK.js', 'dist/c-MOZMRR5U.js', 'dist/c-UCJPS2QY.js', 'dist/c-57W673H7.js', 'dist/c-GYDEO74A.js', 'dist/c-AO7HYHQG.js', 'dist/c-JJG2N7FK.js', 'dist/c-EYF2LIBT.js', 'dist/c-J7TSFH2Y.js', 'dist/c-VHKEUGO2.js', 'dist/c-XYS42UAX.js', 'dist/c-UX5UDGHE.js', 'dist/c-MRS4LPD5.js', 'dist/c-BVCRSGHE.js', 'dist/c-IWHKLU22.js', 'dist/c-H3VQG6IC.js', 'dist/c-TWKQUJGQ.js', 'dist/c-MZW4GN6M.js', 'dist/c-ADJ3PKMY.js', 'dist/c-J5U4A2GS.js', 'dist/c-T33LNBZU.js', 'dist/c-KX3ABF6Y.js', 'dist/c-CGWKOAO2.js', 'dist/c-7KTUIDKR.js', 'dist/c-PKZSYHXN.js', 'dist/c-SZE3SGSR.js', 'dist/c-4X5SI6XB.js', 'dist/c-A4IY57K2.js', 'dist/c-I6YTR7PG.js', 'dist/c-T3A7HIHF.js', 'dist/c-JGEPOKOV.js', 'dist/c-CRBZ2ZD5.js', 'dist/c-UX42BV4Z.js', 'dist/c-T6XGAMAM.js', 'dist/c-GHNM3CYG.js', 'dist/c-OSV3FRVN.js', 'dist/c-FYXZFZNC.js', 'dist/c-K3IWWLW7.js', 'dist/c-AMRHM4KJ.js', 'dist/c-AXBCGAHL.js', 'dist/c-YHZCHWJH.js', 'dist/c-Z64U4PIB.js', 'dist/c-ZAV3QDOM.js', 'dist/c-YHKHG5PZ.js', 'dist/c-OZJTFNIP.js', 'dist/c-75UOJV25.js', 'dist/c-57BXKMBZ.js', 'dist/c-N3VEFESK.js', 'dist/c-FJSAZWGK.js', 'dist/c-LWCD5CWG.js', 'dist/c-4NMHPZWK.js', 'dist/c-4TPXVHI2.js', 'dist/c-JZDKDTAE.js', 'dist/c-5GLBKUE2.js', 'dist/c-R4MWCMG3.js', 'dist/c-RMXN4F4R.js', 'dist/c-HL2O7X5O.js', 'dist/c-WMOMYIKC.js', 'dist/c-IRGWAKJ4.js', 'dist/c-445IMU6Y.js', 'dist/c-6KSXQFRU.js', 'dist/c-DBN44RVY.js', 'dist/c-CSZBGAF4.js', 'dist/c-KV7VMG2X.js', 'dist/c-CSYZKJ6W.js', 'dist/c-JKTJFMUZ.js', 'dist/c-AA42P42G.js', 'dist/c-PNLNTZZX.js', 'dist/c-KVSJ3VII.js', 'dist/c-E4UTPCFL.js', 'dist/c-U5OJIJSU.js', 'dist/c-TM26S6C3.js', 'dist/c-KMX6FLHH.js', 'dist/c-7FBGCXL5.js', 'dist/c-AD7M4GXA.js', 'dist/c-656FAMGY.js', 'dist/c-CN5D7FSQ.js', 'dist/c-4EUE6KDL.js', 'dist/c-BW7VGB7U.js', 'dist/c-AT4NHK6I.js', 'dist/c-D3JLVOYR.js', 'dist/c-A5I5GALI.js', 'dist/c-4C4TJJ6Z.js', 'dist/c-PPIT2R7V.js', 'dist/c-EPEG5MUU.js', 'dist/c-BIBHNHHN.js', 'dist/c-OZWF6GSE.js', 'dist/c-DLTT4ZIN.js', 'dist/c-HMRM6ZUV.js', 'dist/c-SI2GER3C.js', 'dist/c-6SNXQEN3.js', 'dist/c-XPRF5KR3.js', 'dist/c-JENOXV2G.js', 'dist/c-HWN77NAI.js', 'dist/c-PDPKFR4R.js', 'dist/c-KXI37AG7.js', 'dist/c-HIJ4TJUG.js', 'dist/c-TI4ORAPI.js', 'dist/c-OW5F5GBZ.js', 'dist/c-WEOASN3D.js', 'dist/c-5Q23WYGA.js', 'dist/c-QQLXIVJC.js', 'dist/c-MDRBSS7F.js', 'dist/c-LVLLJYJP.js', 'dist/c-EMQXLNRL.js', 'dist/c-MVBFBCWZ.js', 'dist/c-ANYIPFH5.js', 'dist/c-3MAR45Z4.js', 'dist/c-VGO5IERD.js', 'dist/c-XJK5UGQR.js', 'dist/c-BHQO37UN.js', 'dist/c-T4OITPT5.js', 'dist/c-EENVBZ3R.js', 'dist/c-CM3D5UIZ.js', 'dist/c-T6KQHL5C.js', 'dist/c-RSF4ANVO.js', 'dist/c-HPX62G7S.js', 'dist/c-V7ACTHM6.js', 'dist/c-6HLKESPL.js', 'dist/c-LIQIMPH7.js', 'dist/c-V3O5FIHT.js', 'dist/c-JVHQU7P2.js', 'dist/c-6AMJAVUL.js', 'dist/c-ALLLPOEY.js', 'dist/c-SE3OQVPC.js', 'dist/c-66U37VN2.js', 'dist/c-7KOB7YKK.js', 'dist/c-JAXQJPUH.js', 'dist/c-IT34ILVT.js', 'dist/c-TKBAKSB4.js', 'dist/c-LBWN2DXV.js', 'dist/c-7X5CBOFH.js', 'dist/c-K7LJTPWC.js', 'dist/c-L7WOIJP7.js', 'dist/c-THEMHPB4.js', 'dist/c-SXWKT3AB.js', 'dist/c-J55YXAYV.js', 'dist/c-6KEDEA56.js', 'dist/c-DLKXXJKK.js', 'dist/c-6YGUXFM7.js', 'dist/c-4FMZY377.js', 'dist/c-LKWR7WS7.js', 'dist/c-4B5ICXI5.js', 'dist/c-J7HY3LYB.js', 'dist/c-T5OLUR6B.js', 'dist/c-4G2RJHDA.js', 'dist/c-NH7CBLWP.js', 'dist/c-K4WHGKPO.js', 'dist/c-JTYPCQVI.js', 'dist/c-YH22UZTK.js', 'dist/c-3WM56SXE.js', 'dist/c-SGBQQ6F3.js', 'dist/c-6JDHQ5J6.js', 'dist/c-IDPMFNOZ.js', 'dist/c-U4C7CG7Y.js', 'dist/c-DR7BEA3H.js', 'dist/c-S2LMCNVD.js', 'dist/c-HHV7FY3T.js', 'dist/c-7C6PP6TV.js', 'dist/a-XZPYMAST.js', 'dist/c-Y4NDT7TU.js', 'dist/c-EVELE6QH.js', 'dist/c-PDNOQYLP.js', 'dist/c-BGBPV4G6.js', 'dist/c-QOJKZWZJ.js', 'dist/c-G2RAM5HF.js', 'dist/c-PBE3J7EY.js', 'dist/c-PMT2Y63D.js', 'dist/c-KRUYI3JA.js', 'dist/c-ROAWMZVQ.js', 'dist/c-27H4VH57.js', 'dist/c-RXXCZG2U.js', 'dist/c-JZWLGGDR.js', 'dist/c-SDYLKSF4.js', 'dist/c-ZMYBQPZV.js', 'dist/c-2F5UJATN.js', 'dist/c-MVA6YZDK.js', 'dist/c-AJMTKX4H.js', 'dist/c-KU5DBYNM.js', 'dist/c-VSWJXNK5.js', 'dist/c-SXVM5OWP.js', 'dist/c-ZAFFTAEZ.js', 'dist/c-GB2TTRIQ.js', 'dist/c-MQYOCDPV.js', 'dist/c-RKA5DNCV.js', 'dist/c-MT2OWIHJ.js', 'dist/c-BE2ENPJG.js', 'dist/c-DVSSCBLM.js', 'dist/c-DXMJ32QZ.js', 'dist/c-EEDL7IVC.js', 'dist/c-5L2U7A26.js', 'dist/c-HQGWXGVD.js', 'dist/c-6YMDKE3U.js', 'dist/c-KGFCYL57.js', 'dist/c-B3CMOTSD.js', 'dist/c-CPBR2LLP.js', 'dist/c-3SK23DPB.js', 'dist/c-4IV6ENHB.js', 'dist/c-VWJTB55U.js', 'dist/c-B3YO236L.js', 'dist/c-K4A7DUSU.js', 'dist/c-LZBBSPES.js', 'dist/c-DAQUKAAO.js', 'dist/c-LMYZEUI3.js', 'dist/c-X6ULWH57.js', 'dist/c-RQDKTMTV.js', 'dist/c-IYWRT5KL.js', 'dist/c-A33DTQH7.js', 'dist/c-774JXOVG.js', 'dist/c-5WLTHVEA.js', 'dist/c-KHLNIOG6.js', 'dist/c-E44E7MU5.js', 'dist/c-5O4UOLXI.js', 'dist/c-TJWYQ7DT.js', 'dist/c-HQEOHVIZ.js', 'dist/c-544BBEFV.js', 'dist/c-TCCGS6IS.js', 'dist/c-X3BU44MQ.js', 'dist/c-TSRQWEVN.js', 'dist/c-WTAT4TZT.js', 'dist/c-522N2JTO.js', 'dist/c-PWPXXEVZ.js', 'dist/c-CZBHBJS2.js', 'dist/c-66NTVFXX.js', 'dist/c-SCWCKARL.js', 'dist/c-FR6NSFLW.js', 'dist/c-77RQZ7QU.js', 'dist/c-KTYETFX4.js', 'dist/c-ZP3EBBCV.js', 'dist/c-MHZ5H5IM.js', 'dist/c-AZMUMFJP.js', 'dist/c-7PAVPUYN.js', 'dist/c-EXJIXBM4.js', 'dist/c-JWAA3WQI.js', 'dist/c-LYENYDTG.js', 'dist/c-YEMHZ5OY.js', 'dist/c-K4AUYY7K.js', 'dist/c-5DU7ZV66.js', 'dist/c-Q3KPI7XN.js', 'dist/c-EPCREREH.js', 'dist/c-BIOUHIW3.js', 'dist/c-O5PXRK6V.js', 'dist/c-M2KZHDTA.js', 'dist/c-TQRNXSJP.js', 'dist/c-QXD6RPXV.js', 'dist/c-RZKKWBYW.js', 'dist/c-VMXN4HDO.js', 'dist/c-JFRYK7Z3.js', 'dist/c-N3EOPJUG.js', 'dist/c-YMTEE7QG.js', 'dist/c-FQBY64HR.js', 'dist/c-2NJ6UULW.js', 'dist/c-QVA2EJRX.js', 'dist/c-AR7KUEYZ.js', 'dist/c-I4FZIUOO.js', 'dist/c-5PRXY5RE.js', 'dist/c-DVZFVOAQ.js', 'dist/c-DUGLYVYV.js', 'dist/c-JUX2OBQ6.js', 'dist/c-WCEBFPQM.js', 'dist/c-2A4Q2XEP.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
