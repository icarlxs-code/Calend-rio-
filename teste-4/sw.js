/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-ulclu234'/*CACHE*/;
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
  /*FILES*/ 'dist/c-XLTO2ELS.js', 'dist/c-EWNCBIP4.js', 'dist/c-TRLPGQCH.js', 'dist/c-OI6HAPFN.js', 'dist/c-PU3YIBLO.js', 'dist/c-S5O56D32.js', 'dist/c-GWF7XCGN.js', 'dist/c-QHTSZPFZ.js', 'dist/c-PF3NU5A4.js', 'dist/c-4DDOTMIY.js', 'dist/c-IHUYZPO3.js', 'dist/c-E4QDDL2I.js', 'dist/c-HV3XJQZG.js', 'dist/c-3K54JAUY.js', 'dist/c-FJLP4D4B.js', 'dist/c-SEFQGXNV.js', 'dist/c-7JLVQ4S3.js', 'dist/c-RZMJNOZW.js', 'dist/c-THEL5VVU.js', 'dist/c-BQ7EBDIB.js', 'dist/c-7JTNASYJ.js', 'dist/c-Q3IW37EK.js', 'dist/c-IGE527WP.js', 'dist/c-WSFLZKF7.js', 'dist/c-6QMZK67B.js', 'dist/c-BFW42XSB.js', 'dist/c-QZWRCIHC.js', 'dist/c-SNXPJ4I6.js', 'dist/c-ZZEHJAJH.js', 'dist/c-JFNA75IS.js', 'dist/c-QO2ITN25.js', 'dist/c-MQ7QZLVZ.js', 'dist/c-D3NVQ4HZ.js', 'dist/c-6O7OB252.js', 'dist/c-CXEG3DF2.js', 'dist/c-JKAWBYCY.js', 'dist/c-NXJNDF2A.js', 'dist/c-UXSW74YB.js', 'dist/c-GVSVEBER.js', 'dist/c-X5DZO7A5.js', 'dist/c-FBQNJIMR.js', 'dist/c-X6QBIEWA.js', 'dist/c-PMSQNSV5.js', 'dist/c-OUZYZPBU.js', 'dist/c-R6NM6TBO.js', 'dist/c-FGVUDHAN.js', 'dist/c-OEKKH3DS.js', 'dist/c-5TJHAFTS.js', 'dist/c-YYSG4K6U.js', 'dist/c-6GVCFR6F.js', 'dist/c-Z2RPCJ5C.js', 'dist/c-GVOR6L5J.js', 'dist/c-E55LI6Z3.js', 'dist/c-VYA6HI2R.js', 'dist/c-AAGWBP45.js', 'dist/c-FDQMUGWS.js', 'dist/c-EZLBBC6M.js', 'dist/c-FQ6N6EMN.js', 'dist/c-Q4NUT23Q.js', 'dist/c-Z75HQNRC.js', 'dist/c-I6NIEZWF.js', 'dist/c-7OSTVKSL.js', 'dist/c-MCTRR4AQ.js', 'dist/c-AJM7TFQB.js', 'dist/c-DPSF23WL.js', 'dist/c-LR2YU7D6.js', 'dist/c-EQKC2JEJ.js', 'dist/c-MGU7VQV6.js', 'dist/c-RG7W22O4.js', 'dist/c-C3CXDW3L.js', 'dist/c-TC4VYII3.js', 'dist/c-TZFGIVSP.js', 'dist/c-A66DHFWF.js', 'dist/c-QUCWKGB6.js', 'dist/c-AMGANIHJ.js', 'dist/c-IFNRQRYG.js', 'dist/c-4A2KFTJW.js', 'dist/c-2IIZLHMX.js', 'dist/c-YVIATRWG.js', 'dist/c-US56SBYC.js', 'dist/c-NMZITBWN.js', 'dist/c-QYEFKOV4.js', 'dist/c-G3YTNBCI.js', 'dist/c-7VGIHORA.js', 'dist/c-5V6DNNJP.js', 'dist/c-H7XY4MUL.js', 'dist/c-FW6QLVVX.js', 'dist/c-JZR2UNJV.js', 'dist/c-R3KKK27E.js', 'dist/c-G55EID4X.js', 'dist/c-OUXJ2ROG.js', 'dist/c-NQ5TPVJC.js', 'dist/c-XSJX4UH6.js', 'dist/c-QPQEEPYF.js', 'dist/c-YW36NEJK.js', 'dist/c-U2HGMYWU.js', 'dist/c-OQXTUHD6.js', 'dist/c-KFN4UXSX.js', 'dist/c-JJMJ4E23.js', 'dist/c-QGQNILOT.js', 'dist/c-SXXCHNOE.js', 'dist/c-7Z7KBJCB.js', 'dist/c-7UM2VC7U.js', 'dist/c-726EIABB.js', 'dist/c-6FJXM6XD.js', 'dist/c-OSCKUBMI.js', 'dist/c-QH6DZO4I.js', 'dist/c-GERG72CS.js', 'dist/c-MOPJF6ZZ.js', 'dist/c-TKEQ4WPK.js', 'dist/c-XXUNVFSF.js', 'dist/c-6CXAB26P.js', 'dist/c-4HC7J5GG.js', 'dist/c-CCX6L4I6.js', 'dist/c-VUTLN447.js', 'dist/c-MVJLSBQT.js', 'dist/c-MOZSX57H.js', 'dist/c-DHLKFOKB.js', 'dist/c-P4P4KXAA.js', 'dist/c-QDWLDHIH.js', 'dist/c-LMKMP322.js', 'dist/c-HDNBOMG5.js', 'dist/c-F5WB2LWV.js', 'dist/c-KL52QNWO.js', 'dist/c-A4OVFEBU.js', 'dist/c-MFSOUY3U.js', 'dist/c-BB7RGLGT.js', 'dist/c-OXCTUM4J.js', 'dist/c-IRBFQJYR.js', 'dist/c-ATZ2HKQS.js', 'dist/c-KLJZCXJJ.js', 'dist/c-TSRPKRCI.js', 'dist/c-XOD4IALF.js', 'dist/c-BGV5CQKK.js', 'dist/c-4XP4ITUM.js', 'dist/c-J3F6DEBW.js', 'dist/c-SL45CTLD.js', 'dist/c-KBLEC5ZW.js', 'dist/c-65OESDJY.js', 'dist/c-ANQROFJ6.js', 'dist/c-XKKRRCDE.js', 'dist/c-4LT4OR5M.js', 'dist/c-7IZMOC3U.js', 'dist/c-OXDPWZLN.js', 'dist/c-DWZJQBQG.js', 'dist/c-OZZUB64V.js', 'dist/c-EO7OJMIU.js', 'dist/c-6II2AJ3F.js', 'dist/c-ZAQEC35F.js', 'dist/c-HSKFEGAV.js', 'dist/c-ZQBZWVV2.js', 'dist/c-5FACZTJQ.js', 'dist/c-HB6O2DAM.js', 'dist/c-ORPWYXJW.js', 'dist/c-CEI6WK4X.js', 'dist/c-ETNCH254.js', 'dist/c-XPZC6P6O.js', 'dist/c-IHOKYROL.js', 'dist/c-2CFN3LJ5.js', 'dist/c-TTSJ6WRQ.js', 'dist/a-ULCLU234.js', 'dist/c-HAUUGOKE.js', 'dist/c-2L6NXNJ4.js', 'dist/c-X3YF7SZX.js', 'dist/c-7HRYQ4AD.js', 'dist/c-QPKHNTPR.js', 'dist/c-ORS2PK5E.js', 'dist/c-74BCMVFJ.js', 'dist/c-YZX6U4BD.js', 'dist/c-QQ2RMGFF.js', 'dist/c-UPABCG7A.js', 'dist/c-442WLPDJ.js', 'dist/c-FVEYGPNR.js', 'dist/c-RSMSSOYH.js', 'dist/c-QPV7ZREW.js', 'dist/c-6R47PUZL.js', 'dist/c-23AFRZMO.js', 'dist/c-JW77UUZO.js', 'dist/c-SQ4X34LM.js', 'dist/c-3ZQH6GUV.js', 'dist/c-2LP6H3ZW.js', 'dist/c-GCNXDJOQ.js', 'dist/c-362T4B2J.js', 'dist/c-ZUPN5KMH.js', 'dist/c-3JPLCCIZ.js', 'dist/c-S5IDXS44.js', 'dist/c-NVISJZ3K.js', 'dist/c-VZSWSLHE.js', 'dist/c-S5PR7ERQ.js', 'dist/c-TLR73SP2.js', 'dist/c-QPNX565H.js', 'dist/c-6W24L362.js', 'dist/c-KR7RBWZN.js', 'dist/c-FDRPWPHC.js', 'dist/c-Y3AIU6QY.js', 'dist/c-R4GA4TDN.js', 'dist/c-YVXGY7QC.js', 'dist/c-XOLD3CSR.js', 'dist/c-GJORGYG6.js', 'dist/c-QEYLP4QO.js', 'dist/c-T57OOPJ3.js', 'dist/c-NGZ5WWWD.js', 'dist/c-DBBFTSRC.js', 'dist/c-B4PLBQFR.js', 'dist/c-VWB7UVJC.js', 'dist/c-6TZZWJGT.js', 'dist/c-BQZN3X6Q.js', 'dist/c-M4RXOA5H.js', 'dist/c-FFAGYIZK.js', 'dist/c-HX3ZRBUP.js', 'dist/c-5B2CYP56.js', 'dist/c-PC4AWKGL.js', 'dist/c-AHFNKD6M.js', 'dist/c-DO45DBHT.js', 'dist/c-UOORPEKC.js', 'dist/c-MQ5C6TIV.js', 'dist/c-43B2VGX6.js', 'dist/c-NA3UOKHM.js', 'dist/c-472ZIDZH.js', 'dist/c-FLITICJE.js', 'dist/c-QZHKEA2F.js', 'dist/c-IASF2F26.js', 'dist/c-GSNSG6EE.js', 'dist/c-GJPNKGVB.js', 'dist/c-IAV6FSH7.js', 'dist/c-ZUFCU3SS.js', 'dist/c-VIHK4GSN.js', 'dist/c-K5SXHNBV.js', 'dist/c-C5S5O5BZ.js', 'dist/c-6D3J724X.js', 'dist/c-QFLCMX27.js', 'dist/c-6PSXDD4X.js', 'dist/c-GOPVHWDL.js', 'dist/c-GNXAQ7AU.js', 'dist/c-QQK4QOBP.js', 'dist/c-VRVEIWJM.js', 'dist/c-VRYBZO5D.js', 'dist/c-T3A7ZFFH.js', 'dist/c-LKEJO664.js', 'dist/c-HIXCJ5SR.js', 'dist/c-PST527GX.js', 'dist/c-RDOCGJIV.js', 'dist/c-SSZ2V4SE.js', 'dist/c-KCI7IGPA.js', 'dist/c-7QXTTLSE.js', 'dist/c-343ATFDD.js', 'dist/c-RUT4WXAR.js', 'dist/c-MHPKANJ4.js', 'dist/c-RPDKSWAO.js', 'dist/c-XR5PLTGO.js', 'dist/c-F5RNQUFD.js', 'dist/c-YKHKAU2Z.js', 'dist/c-FIA7UUMC.js', 'dist/c-7UTCHNXE.js', 'dist/c-TZKY6UGP.js', 'dist/c-FSJIDKGZ.js', 'dist/c-3CK2IW5D.js', 'dist/c-MTBZRKKV.js', 'dist/c-NETS7BYZ.js', 'dist/c-QAQAEPIO.js', 'dist/c-672LBCW2.js', 'dist/c-VJRYNUNV.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
