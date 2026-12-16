/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-xg3kfdhb'/*CACHE*/;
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
  /*FILES*/ 'dist/c-CKOSR5BR.js', 'dist/c-WYGGF74K.js', 'dist/c-3XHLI3A7.js', 'dist/c-DFFILEUD.js', 'dist/c-LEQBAF6J.js', 'dist/c-H37DOQDW.js', 'dist/c-RM4ZNR7P.js', 'dist/c-B5DHK7PF.js', 'dist/c-S6DMXQKE.js', 'dist/c-GPPWGFU5.js', 'dist/c-5ZE6EOIV.js', 'dist/c-5O5GLTG3.js', 'dist/c-GMS2BDPO.js', 'dist/c-6QOIK5BY.js', 'dist/c-SCEYNRXH.js', 'dist/c-LE6JKQJY.js', 'dist/c-ZYIMPBHL.js', 'dist/c-BJI4W3DL.js', 'dist/c-EAE5YBKW.js', 'dist/c-LPEKPASU.js', 'dist/c-3GOGQVE7.js', 'dist/c-FNC2VMMD.js', 'dist/c-SY7NYZEJ.js', 'dist/c-YVE7ZGDL.js', 'dist/c-WB74UWNJ.js', 'dist/c-HDFLHBLF.js', 'dist/c-N553GAD2.js', 'dist/c-RF7HRNOQ.js', 'dist/c-57CNGFLW.js', 'dist/c-O5LOA6S7.js', 'dist/c-66BTDHB6.js', 'dist/c-NRXI7JWW.js', 'dist/c-DZHZSYUH.js', 'dist/c-PEO5TYV5.js', 'dist/c-PMGFV5KJ.js', 'dist/c-IA6FCP3I.js', 'dist/c-JKUXUIS3.js', 'dist/c-CHT6XR2V.js', 'dist/c-PUGKH32K.js', 'dist/c-KR5WLHUA.js', 'dist/c-FZAMR3XX.js', 'dist/c-KEJOX7M6.js', 'dist/c-37725AOW.js', 'dist/c-ZYPMKKMF.js', 'dist/c-MTJVPHM3.js', 'dist/c-MVHOHLCQ.js', 'dist/c-PEBV4KA6.js', 'dist/c-6MDSGNLS.js', 'dist/c-F7A3UTMC.js', 'dist/c-WSCHJUJ5.js', 'dist/c-5HLSTWOI.js', 'dist/c-TNKLTZL3.js', 'dist/c-KKN767WY.js', 'dist/c-KP7GRGOD.js', 'dist/c-QYVXPVAG.js', 'dist/c-WBMOTICM.js', 'dist/c-WFKIXZ5X.js', 'dist/c-X4S7XXJB.js', 'dist/c-CPUKGFWQ.js', 'dist/c-WPQQSTLB.js', 'dist/c-VGIW3QX6.js', 'dist/c-HRBWRDTI.js', 'dist/c-NTK4FAU6.js', 'dist/c-Y5QX2J7G.js', 'dist/c-2HPIUYE3.js', 'dist/c-6AFMLI5Q.js', 'dist/c-S3RXANPU.js', 'dist/c-SVCFR4A4.js', 'dist/c-N2L4576V.js', 'dist/c-X7PCGSEG.js', 'dist/c-GHE646C4.js', 'dist/c-4OZ46W22.js', 'dist/c-IQNDGBQJ.js', 'dist/c-EUJJMGAF.js', 'dist/c-NGLB5BMY.js', 'dist/c-K4KOQVY7.js', 'dist/c-BSF5UFO4.js', 'dist/c-AOLMCR6F.js', 'dist/c-R775GCWY.js', 'dist/c-NRVQFUOJ.js', 'dist/c-2HP6FFH4.js', 'dist/c-KFKAHXHI.js', 'dist/c-H23KN7VI.js', 'dist/c-H3XWTTCP.js', 'dist/c-TW6HE6RT.js', 'dist/c-QWTCLSRA.js', 'dist/c-FHPNJVGT.js', 'dist/c-JMME65B2.js', 'dist/c-SWOSHSVT.js', 'dist/c-WGVPKZZJ.js', 'dist/c-KZIJW5O5.js', 'dist/c-FBFA5OCT.js', 'dist/c-JA6FOCFN.js', 'dist/c-7P2GXUMC.js', 'dist/c-FHWX2WN6.js', 'dist/c-J5KAEENP.js', 'dist/c-2FI37O36.js', 'dist/c-EAF3GSPQ.js', 'dist/c-YYZR7KFZ.js', 'dist/c-FG3UB7WK.js', 'dist/c-OLOOUDYY.js', 'dist/c-LY27BCY5.js', 'dist/c-QD6F4A6F.js', 'dist/c-OMKRR7L7.js', 'dist/c-AOVUK63L.js', 'dist/c-NO5REDRQ.js', 'dist/c-IXUT2MFJ.js', 'dist/c-2NKYODKI.js', 'dist/c-Z4LPS4BF.js', 'dist/c-TUOC3CVQ.js', 'dist/c-RCTPVMVG.js', 'dist/c-JY3LF7HO.js', 'dist/c-H7HEMGJ2.js', 'dist/c-OGGPL7GA.js', 'dist/c-NICMK37Z.js', 'dist/c-DNWN5IJC.js', 'dist/c-ADRO72KP.js', 'dist/c-JKSDC3PL.js', 'dist/c-NL7BHOL7.js', 'dist/c-TI3GKXDC.js', 'dist/c-OIBZCS74.js', 'dist/c-2GTHEAGH.js', 'dist/c-Q3L4A7SP.js', 'dist/c-JBHZXESE.js', 'dist/c-CVZRC5CZ.js', 'dist/c-VUPQKRA3.js', 'dist/c-ERQHU3J5.js', 'dist/c-O3AJE4VW.js', 'dist/c-J2RJ2LIL.js', 'dist/c-CXKNH6Q6.js', 'dist/c-W6T472XF.js', 'dist/c-VIAAFL7E.js', 'dist/c-BEYPWGNX.js', 'dist/c-FOIU5DBZ.js', 'dist/c-45VFCX4W.js', 'dist/c-NL7KRGTB.js', 'dist/c-NOHOBMVW.js', 'dist/c-YNPX3VPA.js', 'dist/c-4VXNFCKA.js', 'dist/c-77ALIYW2.js', 'dist/c-QYAKGEFS.js', 'dist/c-LLGPTYA2.js', 'dist/c-JE6EN775.js', 'dist/c-3JSO7E74.js', 'dist/c-7M2RURDJ.js', 'dist/c-NABQGMMV.js', 'dist/c-2AWL4OKG.js', 'dist/c-G7KLBQ6P.js', 'dist/c-77LXNYFX.js', 'dist/c-RMGMCW5O.js', 'dist/c-7GBYEALV.js', 'dist/c-4MA2J6RL.js', 'dist/c-YEUQLJJD.js', 'dist/c-FHC4G2GR.js', 'dist/c-2J7NF5JT.js', 'dist/c-V4RE7UF6.js', 'dist/c-BUPTXOHY.js', 'dist/c-JSPYZ7R3.js', 'dist/c-XPLB6KB7.js', 'dist/c-QF3GUHB6.js', 'dist/c-QOXLRVSR.js', 'dist/c-6WOTZP5D.js', 'dist/c-KLAZTRU2.js', 'dist/c-I4552AEJ.js', 'dist/c-SCVBTHPT.js', 'dist/c-IAVNQ62R.js', 'dist/a-XG3KFDHB.js', 'dist/c-ZBADQJEZ.js', 'dist/c-54WNYBXM.js', 'dist/c-JIXZY2DY.js', 'dist/c-CH2W2QQA.js', 'dist/c-4AVFTQ4U.js', 'dist/c-Q4BSIH4N.js', 'dist/c-HJ37B5F2.js', 'dist/c-JELXUA2F.js', 'dist/c-L4QIO3WG.js', 'dist/c-DAHNVHNF.js', 'dist/c-BDLB3WII.js', 'dist/c-ZJ5AP575.js', 'dist/c-ZMDYLW3N.js', 'dist/c-OJ7GOI7V.js', 'dist/c-S3IKOYAP.js', 'dist/c-OKD3ABKM.js', 'dist/c-XE6JQYXJ.js', 'dist/c-3DTXOA2K.js', 'dist/c-ABLYKPQP.js', 'dist/c-YX4FNOOF.js', 'dist/c-QVBA7VA2.js', 'dist/c-7HGXY4UB.js', 'dist/c-5JEMS3J4.js', 'dist/c-MTTZ4EMJ.js', 'dist/c-73MZRFLN.js', 'dist/c-MK5JDV6A.js', 'dist/c-2K3VLLWD.js', 'dist/c-C6MMZ32W.js', 'dist/c-XWEPOQJP.js', 'dist/c-RHJS7ZVM.js', 'dist/c-ENU6UJKY.js', 'dist/c-TURZUQYM.js', 'dist/c-WVZ7GL7E.js', 'dist/c-73D2LJKO.js', 'dist/c-P6FLE7ND.js', 'dist/c-F2O5RXTW.js', 'dist/c-WZMH5NT3.js', 'dist/c-546OIKTK.js', 'dist/c-JQ323RQ4.js', 'dist/c-SCOMH6GL.js', 'dist/c-AJRDY6T5.js', 'dist/c-UKQ24WG2.js', 'dist/c-6G4RIBVS.js', 'dist/c-TSC6N5VA.js', 'dist/c-A3OERJ67.js', 'dist/c-DJRMALTO.js', 'dist/c-VGPJFBU5.js', 'dist/c-EIOKOKKQ.js', 'dist/c-SXQ2R2U4.js', 'dist/c-IRDCCDTL.js', 'dist/c-ET7LB4MQ.js', 'dist/c-JQBKIIZQ.js', 'dist/c-BE6CY32D.js', 'dist/c-33BDKN66.js', 'dist/c-6TYGVSJ5.js', 'dist/c-MIQD3VVD.js', 'dist/c-M6FRBSBO.js', 'dist/c-24SDE5II.js', 'dist/c-CULPQGIP.js', 'dist/c-MIZO2JVY.js', 'dist/c-VXFMLGDJ.js', 'dist/c-3FMHYVBP.js', 'dist/c-TOJOJYJM.js', 'dist/c-Y7R6J3LD.js', 'dist/c-QQB4Y2ZH.js', 'dist/c-6HZ7PMG5.js', 'dist/c-YNWRLTHD.js', 'dist/c-TIGIE2SU.js', 'dist/c-JGCI7AM5.js', 'dist/c-CZSYZOOT.js', 'dist/c-UYTQ2DKT.js', 'dist/c-NPGGOSYE.js', 'dist/c-WAXWK2XJ.js', 'dist/c-CCBL727I.js', 'dist/c-7OX2ATGM.js', 'dist/c-VUF3Z7GS.js', 'dist/c-DUKPQFQC.js', 'dist/c-X4QACI2F.js', 'dist/c-QRFYN2EM.js', 'dist/c-M3K4L6OE.js', 'dist/c-PSZS62GE.js', 'dist/c-I5GEKRXD.js', 'dist/c-RS4HZNIU.js', 'dist/c-TA6LT4XH.js', 'dist/c-2AQPYNO3.js', 'dist/c-2FF42UAQ.js', 'dist/c-ZKE4DA2J.js', 'dist/c-RDF3SIBX.js', 'dist/c-T32XAOGF.js', 'dist/c-QGMZHRLG.js', 'dist/c-JDXQLP4K.js', 'dist/c-WWWS7R5C.js', 'dist/c-6GVCX4T2.js', 'dist/c-ESE3KEHT.js', 'dist/c-BFXMYU2S.js', 'dist/c-WT57SHIF.js', 'dist/c-PB34JOKH.js', 'dist/c-MNKKR77G.js', 'dist/c-QTV3X2WT.js', 'dist/c-NX5S4G3K.js', 'dist/c-CCZVGQ42.js', 'dist/c-BBLZLOSK.js', 'dist/c-ZSUNMXVF.js', 'dist/c-5NTP27LB.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
