/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-he6hxwgm'/*CACHE*/;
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
  /*FILES*/ 'dist/c-O6E7RY7A.js', 'dist/c-6RK37V6P.js', 'dist/c-E4H37EG7.js', 'dist/c-ODTYVZU4.js', 'dist/c-IZ2WRXMK.js', 'dist/c-Q55VEIHO.js', 'dist/c-AGSAAY3S.js', 'dist/c-3QPBCTAQ.js', 'dist/c-CC4SNOBG.js', 'dist/c-XGT2GUVR.js', 'dist/c-J5633JXA.js', 'dist/c-IFM2FT6I.js', 'dist/c-X66ET4HP.js', 'dist/c-FEVYND3T.js', 'dist/c-QH6A7IRM.js', 'dist/c-ZNTDZEQR.js', 'dist/c-7N6I4INZ.js', 'dist/c-ONZ4XXBN.js', 'dist/c-LKQL7IKD.js', 'dist/c-GHQ6XIMW.js', 'dist/c-7NTLPPDN.js', 'dist/c-BNFKS3IK.js', 'dist/c-NVXUSZFH.js', 'dist/c-LVILBBG2.js', 'dist/c-A533LMHQ.js', 'dist/c-K6BTHES3.js', 'dist/c-XUUXF3BF.js', 'dist/c-J6GYF6BK.js', 'dist/c-ZWLNQLJD.js', 'dist/c-33XSPPZP.js', 'dist/c-5J3AMBLT.js', 'dist/c-S4TDYZ3G.js', 'dist/c-2YQHMJDE.js', 'dist/c-R7JLNAVP.js', 'dist/c-RHBN4GKQ.js', 'dist/c-MUVPOZG4.js', 'dist/c-YULXJMCO.js', 'dist/c-5FCH7IOY.js', 'dist/c-YVOISAFR.js', 'dist/c-IFKGBZZP.js', 'dist/c-5I2XQZRB.js', 'dist/c-HD2SZGH2.js', 'dist/c-7DRBCZNB.js', 'dist/c-OYBQLDTA.js', 'dist/c-XVHQFRDH.js', 'dist/c-NJAOSOX7.js', 'dist/c-DXKRQQMG.js', 'dist/c-3HCKUKJL.js', 'dist/c-WUPRITT6.js', 'dist/c-HFYJURAP.js', 'dist/c-R4ROMC3K.js', 'dist/c-2TKSMPFV.js', 'dist/c-VMHQYZMY.js', 'dist/c-MNUASM3Y.js', 'dist/c-XRPFZAVM.js', 'dist/c-L3XFLHRB.js', 'dist/c-KTDHZFTH.js', 'dist/c-2MQUYWCC.js', 'dist/c-UUZ5TLJD.js', 'dist/c-ZAPJS6PJ.js', 'dist/c-Q64D5OLC.js', 'dist/c-AI57HD4X.js', 'dist/c-ZKQMQLUQ.js', 'dist/c-L4ZZVTEN.js', 'dist/c-7XSHNPOT.js', 'dist/c-JG7LNQLO.js', 'dist/c-4QDH7CES.js', 'dist/c-TPMJFCQI.js', 'dist/c-DYTLWIOS.js', 'dist/c-SF2PSDYX.js', 'dist/c-V5P5PIRT.js', 'dist/c-CERDPAHH.js', 'dist/c-3CM662DO.js', 'dist/c-Y3324CAS.js', 'dist/c-GADOIYO7.js', 'dist/c-5QZOPTID.js', 'dist/c-ZCOG4H5R.js', 'dist/c-2UK6Y3E6.js', 'dist/c-B7FNSFHQ.js', 'dist/c-24UE55BG.js', 'dist/c-W6UUEBNL.js', 'dist/c-R5AE4SP5.js', 'dist/c-Z3GHU4ZT.js', 'dist/c-LR6SFC4L.js', 'dist/c-EEZSJYVN.js', 'dist/c-4NCKVBBK.js', 'dist/c-BFWBUROM.js', 'dist/c-ZWGTCD24.js', 'dist/c-4ARJCPHJ.js', 'dist/c-B5EJRTVS.js', 'dist/c-PHGW5HLV.js', 'dist/c-2AUINGOC.js', 'dist/c-KHZU7OJ2.js', 'dist/c-UJNRZS5T.js', 'dist/c-TK5FHRJ2.js', 'dist/c-KNRP5XHO.js', 'dist/c-SES2ACDW.js', 'dist/c-GEZNKLD7.js', 'dist/c-GF2OSFPP.js', 'dist/c-SBQOA4S2.js', 'dist/c-DRYCVXH2.js', 'dist/c-EUVODE7Q.js', 'dist/c-AL25UK4R.js', 'dist/c-JNJCKYPT.js', 'dist/c-2SJAWEZF.js', 'dist/c-AHBFP6ZJ.js', 'dist/c-ESAPEHK5.js', 'dist/c-5SYJ5LQG.js', 'dist/c-2BTFNC5T.js', 'dist/c-SX7ASVLY.js', 'dist/c-X5KSMW63.js', 'dist/c-WNLO34RW.js', 'dist/c-AMYD5FFQ.js', 'dist/c-CEG5YG47.js', 'dist/c-F3MPA6WK.js', 'dist/c-NQSQRGI2.js', 'dist/c-GF2CXHOW.js', 'dist/c-WZXEOXUD.js', 'dist/c-J2EVO4BW.js', 'dist/c-VLWKF6HM.js', 'dist/c-XO2UQLJL.js', 'dist/c-CRAQXPMB.js', 'dist/c-3USB5JXC.js', 'dist/c-6EBH4E4V.js', 'dist/c-KJWNDH77.js', 'dist/c-7A2VEQMF.js', 'dist/c-6BLCM5CI.js', 'dist/c-ZZKDZDWY.js', 'dist/c-ZED3H6DN.js', 'dist/c-PMWG6LYM.js', 'dist/c-GJ7OIRE2.js', 'dist/c-W5DTQPR5.js', 'dist/c-XBJQWO32.js', 'dist/c-G6ISCANS.js', 'dist/c-QNVMJ4GH.js', 'dist/c-FZ4TZRNB.js', 'dist/c-4A34MBIJ.js', 'dist/c-L5IM3TUV.js', 'dist/c-AJKAEOD6.js', 'dist/c-5CXC43GP.js', 'dist/c-U455ULWZ.js', 'dist/c-OHITBRAY.js', 'dist/c-A6VQURQS.js', 'dist/c-KJXKSYLN.js', 'dist/c-VFZI4UF7.js', 'dist/c-BXLUCWBH.js', 'dist/c-FL7HRQGB.js', 'dist/c-BSONXII5.js', 'dist/c-ETV65SFK.js', 'dist/c-RF37Q2WV.js', 'dist/c-6S3WFDMG.js', 'dist/c-7KHRM2DV.js', 'dist/c-5PBYPJOZ.js', 'dist/c-5ZFIJPOM.js', 'dist/c-YTP2HNH6.js', 'dist/c-2LMBVPGF.js', 'dist/c-IDQFLZ5Z.js', 'dist/c-UB25CRKG.js', 'dist/c-JDMGMK5Q.js', 'dist/c-R5MLT7QE.js', 'dist/c-R2JRPN5I.js', 'dist/a-HE6HXWGM.js', 'dist/c-ZBB5A7JE.js', 'dist/c-ZDFANNYH.js', 'dist/c-VYO6RVIH.js', 'dist/c-GSMJK7I6.js', 'dist/c-KMM673F2.js', 'dist/c-VU5RS2ZD.js', 'dist/c-QK7GHIDA.js', 'dist/c-RAZQMLZZ.js', 'dist/c-CJHDOHFG.js', 'dist/c-RXSVJM6B.js', 'dist/c-F3OIRIGS.js', 'dist/c-55WU3IPZ.js', 'dist/c-H5YHYOCU.js', 'dist/c-P2VXOVMN.js', 'dist/c-FO2BX57O.js', 'dist/c-5HSCPOK7.js', 'dist/c-UUUWAIWQ.js', 'dist/c-SZ5ISFYX.js', 'dist/c-Z6Y2PDP2.js', 'dist/c-FKLLYSNV.js', 'dist/c-YKGW7URW.js', 'dist/c-OTYEXZSW.js', 'dist/c-TL7UW6SP.js', 'dist/c-EBRMKYHK.js', 'dist/c-TW44QO6D.js', 'dist/c-FXHOKUYA.js', 'dist/c-3NAKZMPE.js', 'dist/c-H7ICAW2U.js', 'dist/c-BYTVG7C4.js', 'dist/c-VNOQK5PX.js', 'dist/c-XG2APM6Y.js', 'dist/c-JK6VGBJJ.js', 'dist/c-XXD4AVU7.js', 'dist/c-OLGGUNAY.js', 'dist/c-HJ5WJIGY.js', 'dist/c-BXTGPIS4.js', 'dist/c-SNRNBTEP.js', 'dist/c-OH4DS7IK.js', 'dist/c-LLT4M5QW.js', 'dist/c-OKCFHGZG.js', 'dist/c-VZYH2VEZ.js', 'dist/c-HZCE3IQF.js', 'dist/c-6YMNTNGE.js', 'dist/c-V5I6KQYR.js', 'dist/c-KJXTBKCO.js', 'dist/c-UVIQNE6L.js', 'dist/c-UAJ2SJ7Q.js', 'dist/c-MIVGWBHI.js', 'dist/c-KFIJJOCT.js', 'dist/c-NQ7ZQXN4.js', 'dist/c-TEMOLGST.js', 'dist/c-FKEFGQV6.js', 'dist/c-E7K5WMTC.js', 'dist/c-D2KMXFUK.js', 'dist/c-CC6P64YX.js', 'dist/c-O36A5GI4.js', 'dist/c-H2YSXJDP.js', 'dist/c-6DPUZJDW.js', 'dist/c-7NO7KRQC.js', 'dist/c-3IDICA55.js', 'dist/c-W6ANWPG5.js', 'dist/c-VZ3PBLBA.js', 'dist/c-YNRTMVX2.js', 'dist/c-45K77NJU.js', 'dist/c-UEN4O23J.js', 'dist/c-M2EOLXOX.js', 'dist/c-V24KEXKB.js', 'dist/c-34R5J4KV.js', 'dist/c-NOFKJNRQ.js', 'dist/c-KU55VQJZ.js', 'dist/c-4Y6R4UN2.js', 'dist/c-Q5FTAUNT.js', 'dist/c-YRHM5ARD.js', 'dist/c-BYGPIBVS.js', 'dist/c-EJT3Y344.js', 'dist/c-2CMAYYKL.js', 'dist/c-V7NS5GVH.js', 'dist/c-33PIQLYY.js', 'dist/c-RKQSARIY.js', 'dist/c-XFMUK6YK.js', 'dist/c-BNY4ZC6C.js', 'dist/c-HQ65JQB2.js', 'dist/c-PMGWUKJZ.js', 'dist/c-GR44XMY3.js', 'dist/c-4S5YV4F2.js', 'dist/c-TQFWLZPB.js', 'dist/c-4IV5VCZP.js', 'dist/c-BFGX7GEK.js', 'dist/c-O56NJ47S.js', 'dist/c-LHKRUNKN.js', 'dist/c-MZWK46SS.js', 'dist/c-O2CRIJJK.js', 'dist/c-EUGVAYAI.js', 'dist/c-625BS6FG.js', 'dist/c-UYN5GKPK.js', 'dist/c-45SPFUGJ.js', 'dist/c-FJMFTW4N.js', 'dist/c-ILWUJPYJ.js', 'dist/c-QZPTRIQW.js', 'dist/c-CU6P2MSZ.js', 'dist/c-P477YPAL.js', 'dist/c-OKEHNCSO.js', 'dist/c-GLEJ2COG.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
