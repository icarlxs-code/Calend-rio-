/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-tict4kxz'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
  ...['arte-aprovada.png','olhos.png','expressoes.png','placa.webp','repouso.webp','mao-solta.webp','repouso-com-rosto.webp','rig.json',...Array.from({length:6},(_,n)=>'mao-v1-'+n+'.mesh')].map((p) => 'assets/mascot/original/' + p), 'assets/mascot/rig/layout.json',
  ...['corpo','olho-l','olho-r','pupila-l','pupila-r','sob-l','sob-r','pe-l','pe-r',
    ...['fechada','aberta','riso','a','e','o','oo','beijo','tristinha','choro','grito','lingua','dentes','cerrado','canto'].map((m) => 'boca-' + m),
    ...['baixo','cima','aberto'].flatMap((p) => ['l','r'].map((l) => 'braco-' + p + '-' + l)),
  ].map((p) => `assets/mascot/rig/${p}.webp`),
  ...['corpo', 'olho', 'pupila', 'sob-l', 'sob-r'].map((p) => `assets/mascot/refinado/${p}.webp`),
  ...['base', 'olho-l', 'olho-r', 'pupila-l', 'pupila-r', 'sob-l', 'sob-r', 'boca'].map((p) => `assets/mascot/icone/${p}.png`),
  'assets/mascot/icone/layout.json',
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-QJUWMPIU.js', 'dist/c-D3BA23KL.js', 'dist/c-ZWFRMSNB.js', 'dist/c-7MYZBM2G.js', 'dist/c-VO6MSEXG.js', 'dist/c-XX2WONNL.js', 'dist/c-GC6B3YQU.js', 'dist/c-HJN4C6JE.js', 'dist/c-KXSUCWFC.js', 'dist/c-IYQAUUEG.js', 'dist/c-XBV6OU4E.js', 'dist/c-KCFMMA2D.js', 'dist/c-2DOQBW33.js', 'dist/c-YOG6D72F.js', 'dist/c-ET7IUTSK.js', 'dist/c-46TNKG33.js', 'dist/c-IYGBKJIP.js', 'dist/c-YBF5HY4I.js', 'dist/c-ZBGCNMY3.js', 'dist/c-77NSDIL7.js', 'dist/c-ENZTT5N5.js', 'dist/c-BSTGRJI5.js', 'dist/c-NAMMWQ7P.js', 'dist/c-BPVA4HSB.js', 'dist/c-HLFQGMHH.js', 'dist/c-KOYGYDK4.js', 'dist/c-KKOFSK4T.js', 'dist/c-GBSTET6M.js', 'dist/c-VJ3CSPVR.js', 'dist/c-ON2I3R35.js', 'dist/c-XKW7YG6D.js', 'dist/c-LVAOTBOG.js', 'dist/c-W263URZR.js', 'dist/c-RWPV4DLO.js', 'dist/c-DYKSBRTI.js', 'dist/c-7JHUYM2O.js', 'dist/c-RZW4TVYF.js', 'dist/c-P37AZX7H.js', 'dist/c-K36ZQPCV.js', 'dist/c-QDFBXYHY.js', 'dist/c-EAUTYPHA.js', 'dist/c-ITMNTKTW.js', 'dist/c-VLRQDYZL.js', 'dist/c-T4MST4HN.js', 'dist/c-TZF75KIG.js', 'dist/c-5JIHV5SJ.js', 'dist/c-3EHDTYK7.js', 'dist/c-WIABRLAA.js', 'dist/c-UCDV5WBJ.js', 'dist/c-NG3BSTLP.js', 'dist/c-XR2I3L52.js', 'dist/c-7GAJJQ2C.js', 'dist/c-EFMZXGNE.js', 'dist/c-NSW6IEU5.js', 'dist/c-JYFF75SJ.js', 'dist/c-VWBGF3OQ.js', 'dist/c-M3T72YJR.js', 'dist/c-CXRNEIFE.js', 'dist/c-QBU7O73W.js', 'dist/c-NTZOR72A.js', 'dist/c-JPZTBIL6.js', 'dist/c-M7ECGA4A.js', 'dist/c-5NYMBGU2.js', 'dist/c-MUTPFOS5.js', 'dist/c-TTM7ALS4.js', 'dist/c-2SPPIXKS.js', 'dist/c-S42AOQXM.js', 'dist/c-SKPUNCQQ.js', 'dist/c-CB6VWAQE.js', 'dist/c-CIQ7QPVA.js', 'dist/c-YBR5XNXN.js', 'dist/c-RIGQOCLB.js', 'dist/c-5SAIWRCM.js', 'dist/c-LKPOQPUH.js', 'dist/c-HJHQVWT7.js', 'dist/c-DSKESBTO.js', 'dist/c-O33TGZXK.js', 'dist/c-XI56DCYS.js', 'dist/c-YCAWT46O.js', 'dist/c-ORWTBB5Q.js', 'dist/c-6GQMRDEQ.js', 'dist/c-BDCOFOKK.js', 'dist/c-NNAV3ZC2.js', 'dist/c-GBBET3OL.js', 'dist/c-YKECMBHF.js', 'dist/c-C77SSCAS.js', 'dist/c-WWTFKG66.js', 'dist/c-LFPJZOFK.js', 'dist/c-XIYTKEIH.js', 'dist/c-IRFSVPFM.js', 'dist/c-PYIQ4B7J.js', 'dist/c-NWUTH7XD.js', 'dist/c-I2BIB7AM.js', 'dist/c-TJCF4ZEL.js', 'dist/c-PFGF75HM.js', 'dist/c-Z7VGFM3F.js', 'dist/c-LKJUPR44.js', 'dist/c-IEHQGFGN.js', 'dist/c-VNORC3VO.js', 'dist/c-ENBYMIRX.js', 'dist/c-7FGI7ING.js', 'dist/c-ECKQ7DP3.js', 'dist/c-LFRJXXFW.js', 'dist/c-Y5ARVMGJ.js', 'dist/c-RUXJXOMU.js', 'dist/c-UVP5364Q.js', 'dist/c-GPBWRKOX.js', 'dist/c-UYA7EIMH.js', 'dist/c-KWFJKRW5.js', 'dist/c-WJRIZ3ME.js', 'dist/c-YWSKSBDE.js', 'dist/c-ASXXDNMB.js', 'dist/c-HO5TKBGT.js', 'dist/c-ANGHU6QI.js', 'dist/c-3NHODIRC.js', 'dist/c-RMSEDTHJ.js', 'dist/c-QEEITITE.js', 'dist/c-JP5X6FQD.js', 'dist/c-N5U547RM.js', 'dist/c-4P6FMTN2.js', 'dist/c-HDCSKOO3.js', 'dist/c-GJOQL2SW.js', 'dist/c-3ZG5EN3N.js', 'dist/c-QT77B5ER.js', 'dist/c-EDDLYNIL.js', 'dist/c-X2RIST5B.js', 'dist/c-THVJGPGH.js', 'dist/c-UAGDU2EP.js', 'dist/c-XYRVWYU4.js', 'dist/c-6U7RA237.js', 'dist/c-UFZ5ECFV.js', 'dist/c-W67P7LO4.js', 'dist/c-PRU6Z7XP.js', 'dist/c-OGO32UMQ.js', 'dist/c-VVVEMVD4.js', 'dist/c-S346PYNO.js', 'dist/c-Y4ZA756Z.js', 'dist/c-DO5MPAXQ.js', 'dist/c-MEETEQS2.js', 'dist/c-RIS2WCFD.js', 'dist/c-7WC5DSSN.js', 'dist/c-KBQOBRQ6.js', 'dist/a-TICT4KXZ.js', 'dist/c-S4UEBNJK.js', 'dist/c-ASTP6XGN.js', 'dist/c-XVK5R2NK.js', 'dist/c-P7RBEMF6.js', 'dist/c-BGKATJN4.js', 'dist/c-YYZXQWD3.js', 'dist/c-IOJGUQFA.js', 'dist/c-DUBNCHVC.js', 'dist/c-ZSXTSFBF.js', 'dist/c-IGPYFRLT.js', 'dist/c-LUUMXF7W.js', 'dist/c-EFZBJAJS.js', 'dist/c-S2Z2F6UT.js', 'dist/c-4HP3O5TE.js', 'dist/c-5WYK54R5.js', 'dist/c-MJFGDOTH.js', 'dist/c-Y46E2JVQ.js', 'dist/c-H6XSUZ2Q.js', 'dist/c-JRX7UH5I.js', 'dist/c-THSL4YMT.js', 'dist/c-QKDHXHRB.js', 'dist/c-E6GJN5U5.js', 'dist/c-SYF52FFR.js', 'dist/c-4DMOFBBX.js', 'dist/c-O7INNHLV.js', 'dist/c-EX5EI55H.js', 'dist/c-SN7BAUKD.js', 'dist/c-SXRZLACZ.js', 'dist/c-JUSZYBPS.js', 'dist/c-XOVC5J6J.js', 'dist/c-3B7QIAW4.js', 'dist/c-DNAZ2FHL.js', 'dist/c-EJEUJM3J.js', 'dist/c-KKN2HR4N.js', 'dist/c-67AJF36I.js', 'dist/c-42FNWLJP.js', 'dist/c-LLV5NIUM.js', 'dist/c-J3KVXCO2.js', 'dist/c-KKHEVFWX.js', 'dist/c-NH3U7ZSM.js', 'dist/c-ZLHVQM32.js', 'dist/c-3LPAZXVO.js', 'dist/c-T4KDE3WP.js', 'dist/c-U57OARQK.js', 'dist/c-BFSDLV4Y.js', 'dist/c-QW24I4JS.js', 'dist/c-ONEBCTYF.js', 'dist/c-TZQNRDOU.js', 'dist/c-QMGEIFQC.js', 'dist/c-KEWZ422Q.js', 'dist/c-I7WCOYA6.js', 'dist/c-J6A6R3GM.js', 'dist/c-3ZQA4TYQ.js', 'dist/c-QGR5LFOZ.js', 'dist/c-FPX4X7VH.js', 'dist/c-AK7DMCA5.js', 'dist/c-VYXOY76A.js', 'dist/c-2HGPWLLP.js', 'dist/c-HYCEMHJJ.js', 'dist/c-CUYTAQYK.js', 'dist/c-WQEIAKT2.js', 'dist/c-XMZMZOVI.js', 'dist/c-PD3TETGT.js', 'dist/c-ICIDBS6M.js', 'dist/c-JVACJJYE.js', 'dist/c-7ASQ73XF.js', 'dist/c-7Y5SVDHZ.js', 'dist/c-XNAHDKPH.js', 'dist/c-7JVSCSYP.js', 'dist/c-ILSDGPC2.js', 'dist/c-ZCMPDGD6.js', 'dist/c-NXCWRUB6.js', 'dist/c-62AKLB2V.js', 'dist/c-EMJHR7NR.js', 'dist/c-DLAPEETZ.js', 'dist/c-NOFXXMNC.js', 'dist/c-WBGQJRQ7.js', 'dist/c-YQHKXEOJ.js', 'dist/c-XW5UALT3.js', 'dist/c-NUEATG5E.js', 'dist/c-OHLPFVN2.js', 'dist/c-IQYQVKO7.js', 'dist/c-7YVAYFBM.js', 'dist/c-HUYCDAZ2.js', 'dist/c-OMBF3RGF.js', 'dist/c-6EX4L2CP.js', 'dist/c-Q2HDB6I4.js', 'dist/c-A4SK6RWI.js', 'dist/c-E7S57WGP.js', 'dist/c-RDQIOPFG.js', 'dist/c-D63XUTT3.js', 'dist/c-BFXW6EZ3.js', 'dist/c-R7IKXU7N.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
