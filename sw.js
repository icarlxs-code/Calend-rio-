/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-ljrq6voo'/*CACHE*/;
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
  /*FILES*/ 'dist/c-HMIMLHCG.js', 'dist/c-SYMUEW2W.js', 'dist/c-IEWZL2HT.js', 'dist/c-7TBDYOAQ.js', 'dist/c-NVM2GQ7D.js', 'dist/c-Z5557QJ3.js', 'dist/c-25JUIJ4F.js', 'dist/c-K3BAENJB.js', 'dist/c-BP5XBWTM.js', 'dist/c-5DRDCCUU.js', 'dist/c-BXQAP6VR.js', 'dist/c-YE4IYICB.js', 'dist/c-MCNESVIJ.js', 'dist/c-XTMLUKVB.js', 'dist/c-3XQZNWCJ.js', 'dist/c-V3RDPEB7.js', 'dist/c-HQP6A6YL.js', 'dist/c-VM6A4U4G.js', 'dist/c-NV3W7EU3.js', 'dist/c-LKVVG3ES.js', 'dist/c-IEBRMN7I.js', 'dist/c-R3UMVPKX.js', 'dist/c-U5TNJRMV.js', 'dist/c-54G7XTIY.js', 'dist/c-KOYYPGSP.js', 'dist/c-2IMYFTVS.js', 'dist/c-5YTKLNM5.js', 'dist/c-CODU2DR7.js', 'dist/c-XGG4OVSM.js', 'dist/c-C4CVQ4UB.js', 'dist/c-VKKZ4HCC.js', 'dist/c-4KLMF6QU.js', 'dist/c-N5U4PJI5.js', 'dist/c-PVOZOS3K.js', 'dist/c-7NYLEOUB.js', 'dist/c-43WAPMOZ.js', 'dist/c-YCHTPOUQ.js', 'dist/c-YEOMIDXS.js', 'dist/c-KJWAB42O.js', 'dist/c-7KKOAHGI.js', 'dist/c-SFPAL4GL.js', 'dist/c-MGFN7ES6.js', 'dist/c-IJCNO7O6.js', 'dist/c-NCA6NHAN.js', 'dist/c-UAC7ZSJH.js', 'dist/c-FG7GVFPF.js', 'dist/c-QGGMS6CN.js', 'dist/c-PPJOPSFP.js', 'dist/c-SR5N4GWL.js', 'dist/c-6BZQPDNG.js', 'dist/c-5HJQRKB2.js', 'dist/c-FWMKJN7L.js', 'dist/c-XDUD3FL5.js', 'dist/c-QF4DJCWC.js', 'dist/c-XTQFEULV.js', 'dist/c-CAYSOGD5.js', 'dist/c-JBOJY5Z4.js', 'dist/c-Y46Q7YEV.js', 'dist/c-NJ6TZMB3.js', 'dist/c-RJBWEWCZ.js', 'dist/c-72A4V4XJ.js', 'dist/c-65QLFE77.js', 'dist/c-3K3GQ7V4.js', 'dist/c-HY3YQI7M.js', 'dist/c-JOA2P3IX.js', 'dist/c-RVXXR7UC.js', 'dist/c-I36NCKVJ.js', 'dist/c-VRGLYWBB.js', 'dist/c-4TR3CSFF.js', 'dist/c-QQXM7E7U.js', 'dist/c-DYJGFMNU.js', 'dist/c-O3TELOP3.js', 'dist/c-FBR5YDCN.js', 'dist/c-AZ7JJDZH.js', 'dist/c-IRQAHKPJ.js', 'dist/c-VAQ36L66.js', 'dist/c-TR36NZOD.js', 'dist/c-QNZBUWQ4.js', 'dist/c-YVPH3Q4D.js', 'dist/c-3VTOPHM6.js', 'dist/c-ZLPGMRTR.js', 'dist/c-KJCMVN2A.js', 'dist/c-SY7M34XJ.js', 'dist/c-2YCBWARD.js', 'dist/c-ISBFHNL3.js', 'dist/c-U2ZSRU6R.js', 'dist/c-AO6KORBA.js', 'dist/c-STN2M4AX.js', 'dist/c-MPDLRP5U.js', 'dist/c-X4IOWMOS.js', 'dist/c-XRLOLGHS.js', 'dist/c-LNUPR33M.js', 'dist/c-JUKZVNKI.js', 'dist/c-ENAA2RBF.js', 'dist/c-4NWURBWH.js', 'dist/c-VO75O4PH.js', 'dist/c-URFZZ5RL.js', 'dist/c-MFRWPCSG.js', 'dist/c-37SXDNP4.js', 'dist/c-4FDBD66O.js', 'dist/c-QA3ZWEFF.js', 'dist/c-V6S3K4HD.js', 'dist/c-BGU53BRM.js', 'dist/c-BI6JE4LT.js', 'dist/c-REBVCBOA.js', 'dist/c-QRK2U2JM.js', 'dist/c-5ZYGS4FW.js', 'dist/c-IIKI6VDQ.js', 'dist/c-7LNIJJTA.js', 'dist/c-AG53DQ7A.js', 'dist/c-FUZMMVEQ.js', 'dist/c-GDO3MFFB.js', 'dist/c-VBSUWAJT.js', 'dist/c-AFBBGHHG.js', 'dist/c-OV4SZSXV.js', 'dist/c-ANZVZE26.js', 'dist/c-WT3SBHA3.js', 'dist/c-IVXKV47X.js', 'dist/c-MWK4YQ3C.js', 'dist/c-J7IDFRIB.js', 'dist/c-XSHZJ72Q.js', 'dist/c-5PDRR5BR.js', 'dist/c-NTWCJK7I.js', 'dist/c-WP2WUD4H.js', 'dist/c-JECUN7BO.js', 'dist/c-MCQATPZC.js', 'dist/c-J2YZA5WH.js', 'dist/c-4OLYOGTM.js', 'dist/c-QK3ZLCG3.js', 'dist/c-25NTR6X3.js', 'dist/c-NC3MV2F7.js', 'dist/c-B7OWKWIL.js', 'dist/c-NG3BTNCG.js', 'dist/c-KYMGEHHB.js', 'dist/c-EQJV6SJE.js', 'dist/c-EYON77KY.js', 'dist/c-WQOTL3W3.js', 'dist/c-XG6FNTGE.js', 'dist/c-REBGUD5R.js', 'dist/c-SJVX5B26.js', 'dist/c-KUYNRDEB.js', 'dist/c-M5G5UWCN.js', 'dist/c-GSPA6Q52.js', 'dist/c-LFUR2DTB.js', 'dist/c-FF6OKOIC.js', 'dist/c-Z4PVFGHI.js', 'dist/c-COC7YKFI.js', 'dist/c-4U2I3GCR.js', 'dist/c-WZK4NI65.js', 'dist/c-N4VBCN7Y.js', 'dist/c-YT6JLENN.js', 'dist/c-U2EVPQEI.js', 'dist/c-BMMCYZ3W.js', 'dist/c-NKSSCSOP.js', 'dist/c-LASYOXUG.js', 'dist/c-H5IWC2OC.js', 'dist/c-TRS3JF4E.js', 'dist/c-65TF5CJA.js', 'dist/a-LJRQ6VOO.js', 'dist/c-B3FMPQ2G.js', 'dist/c-AE7W3U36.js', 'dist/c-E3ZODMAK.js', 'dist/c-6XUULF4L.js', 'dist/c-7ZASK6SM.js', 'dist/c-OMLHXQZT.js', 'dist/c-OXYRZA2F.js', 'dist/c-22SOKLCW.js', 'dist/c-FPWINTVW.js', 'dist/c-K3IPUHIA.js', 'dist/c-56OWBECX.js', 'dist/c-MO6EAEYJ.js', 'dist/c-UJRZBGZH.js', 'dist/c-GHL6YQWF.js', 'dist/c-IIJXJF7M.js', 'dist/c-BOCBTBY7.js', 'dist/c-TQTGBGZY.js', 'dist/c-QJMSRGJD.js', 'dist/c-LZABM64C.js', 'dist/c-KZPA7TBW.js', 'dist/c-YWG6NWLC.js', 'dist/c-3GQFVPPK.js', 'dist/c-5ZNEPKHY.js', 'dist/c-32BHRYDE.js', 'dist/c-HCH5AS5Y.js', 'dist/c-NDNRERJO.js', 'dist/c-FWNDAVAJ.js', 'dist/c-DSSMBATO.js', 'dist/c-26XEVJOA.js', 'dist/c-NLZOKM4O.js', 'dist/c-ZHBFMS65.js', 'dist/c-JENLWKHL.js', 'dist/c-BO2XK6Y7.js', 'dist/c-ZIC2OTZ4.js', 'dist/c-V22OP5LB.js', 'dist/c-JGAGMNQN.js', 'dist/c-QS2XCZVM.js', 'dist/c-J3YAIH7V.js', 'dist/c-YPDYMT4S.js', 'dist/c-5EOG4MVO.js', 'dist/c-7VNCXWHN.js', 'dist/c-WQJAVH7Z.js', 'dist/c-5WPB6B3Z.js', 'dist/c-QWNIPCKQ.js', 'dist/c-5OCRTXAK.js', 'dist/c-L2EJW6JG.js', 'dist/c-IFARZUGA.js', 'dist/c-NNVQNGLP.js', 'dist/c-JNNEV4KZ.js', 'dist/c-XJNBDC7R.js', 'dist/c-B66BM2FX.js', 'dist/c-X6GQHQEQ.js', 'dist/c-RHIV6HCC.js', 'dist/c-RQ2VC4VV.js', 'dist/c-2ZBOXXXF.js', 'dist/c-H5AP2CQD.js', 'dist/c-DU6HEVFX.js', 'dist/c-3ILYGGED.js', 'dist/c-V24R47LO.js', 'dist/c-6PDT7QHB.js', 'dist/c-7KVTLSQZ.js', 'dist/c-HWCAS5BP.js', 'dist/c-3I7Z7WID.js', 'dist/c-PUZC5Q5O.js', 'dist/c-BKS6NN76.js', 'dist/c-7PMCXJCI.js', 'dist/c-6IU7LFPC.js', 'dist/c-77Y35NU2.js', 'dist/c-SRKHJT2R.js', 'dist/c-IVLB7DES.js', 'dist/c-YZ26V3X6.js', 'dist/c-XLPYMUK3.js', 'dist/c-AJXRRAV4.js', 'dist/c-4TAVT74K.js', 'dist/c-P7VBXRNH.js', 'dist/c-UDYDHBSA.js', 'dist/c-ELS2PT5O.js', 'dist/c-63SMUM3V.js', 'dist/c-GBQTMFXY.js', 'dist/c-OXDI53BJ.js', 'dist/c-BAGIUFHX.js', 'dist/c-MPD75KO4.js', 'dist/c-G6MYJMEE.js', 'dist/c-7EI57XSM.js', 'dist/c-IMT42KJK.js', 'dist/c-BLGSQTGL.js', 'dist/c-FMUNF76N.js', 'dist/c-665WVRMX.js', 'dist/c-E5FPOQQP.js', 'dist/c-ZHIUSNZT.js', 'dist/c-4GLLKR6G.js', 'dist/c-TDINKYG6.js', 'dist/c-G56V7HPK.js', 'dist/c-C7KBIBEO.js', 'dist/c-R5QI6VUJ.js', 'dist/c-ND4B6HFE.js', 'dist/c-5TQFAOED.js', 'dist/c-Z6DZ2GI4.js', 'dist/c-ZONFZGHC.js', 'dist/c-QXKT6NZU.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
