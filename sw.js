/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-a4r3373x'/*CACHE*/;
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
  /*FILES*/ 'dist/c-I7FDNFBC.js', 'dist/c-NN7Z2SP2.js', 'dist/c-S2XSW4LG.js', 'dist/c-JLGEHHO4.js', 'dist/c-L6JUECAZ.js', 'dist/c-5T2JOT2P.js', 'dist/c-EDDJL22U.js', 'dist/c-ZYXO4MAC.js', 'dist/c-YO52KDFP.js', 'dist/c-YMX4HHPA.js', 'dist/c-BOXSLA4O.js', 'dist/c-EERRVONM.js', 'dist/c-QDZ7YF2Z.js', 'dist/c-ADLT7EK7.js', 'dist/c-NZ4O7ZA7.js', 'dist/c-GLKN3ARE.js', 'dist/c-OPY33LGL.js', 'dist/c-32U4SQLN.js', 'dist/c-34TMNWCC.js', 'dist/c-3HPF52OT.js', 'dist/c-IWEYMKCV.js', 'dist/c-FE64YW2R.js', 'dist/c-YU4M3BC3.js', 'dist/c-YEM7XLLP.js', 'dist/c-TUSHY625.js', 'dist/c-H42XXZDK.js', 'dist/c-VSXNWTGS.js', 'dist/c-3SMTSZGT.js', 'dist/c-RRAGBSDH.js', 'dist/c-UQKCAX4J.js', 'dist/c-SAH6C5Z5.js', 'dist/c-TWLZ5TYR.js', 'dist/c-M6I5GJ7Y.js', 'dist/c-A5G2ZILQ.js', 'dist/c-MOXTV4MF.js', 'dist/c-JG54YOSA.js', 'dist/c-YTIPIGVT.js', 'dist/c-JL23VFD6.js', 'dist/c-UV3DW4A2.js', 'dist/c-5JWFJH7P.js', 'dist/c-Q5EWMGHN.js', 'dist/c-GJ4D7MUE.js', 'dist/c-PAPAMKZY.js', 'dist/c-NOJLTV46.js', 'dist/c-ICF7QPGT.js', 'dist/c-VGIUNA6V.js', 'dist/c-732CAH6B.js', 'dist/c-PKQOWLSX.js', 'dist/c-GLZJIBS7.js', 'dist/c-6FOX2QAH.js', 'dist/c-LVBDRMNF.js', 'dist/c-A6QSAX5Y.js', 'dist/c-5UJZ57ZJ.js', 'dist/c-BCI2Y3W3.js', 'dist/c-3QS25ZF7.js', 'dist/c-UFTKY42E.js', 'dist/c-YO74PD3P.js', 'dist/c-JDVHXCF5.js', 'dist/c-YZZJKYL2.js', 'dist/c-RH6QRRKU.js', 'dist/c-IAYKQ3CK.js', 'dist/c-XABJQLKS.js', 'dist/c-5MSB6KP4.js', 'dist/c-FNFDQPMJ.js', 'dist/c-TTGGNKYH.js', 'dist/c-ARWT4UBR.js', 'dist/c-7HDX6NDM.js', 'dist/c-KQEZXUQD.js', 'dist/c-L5IVLV7E.js', 'dist/c-IYYCSSEA.js', 'dist/c-H3IKEM2V.js', 'dist/c-TGD4SS7G.js', 'dist/c-HZY6CQLC.js', 'dist/c-D3UCFLLA.js', 'dist/c-HKRWPH4L.js', 'dist/c-UWVAP2R3.js', 'dist/c-WF4VYY5Y.js', 'dist/c-KSH6TSDW.js', 'dist/c-WD7HCHG6.js', 'dist/c-CSTETIUX.js', 'dist/c-QHWXVMEA.js', 'dist/c-C6HYZ2NE.js', 'dist/c-5TA5S4BH.js', 'dist/c-VLQVSBV2.js', 'dist/c-NKYO4K7W.js', 'dist/c-EETCBCLQ.js', 'dist/c-WWAIEHZC.js', 'dist/c-GJIG4JF3.js', 'dist/c-L5HWB5JT.js', 'dist/c-YLVGWMWM.js', 'dist/c-HOVO3ZR6.js', 'dist/c-VHYBSXNC.js', 'dist/c-CSIHKLMX.js', 'dist/c-ZPTOII4P.js', 'dist/c-PG7WJ6GC.js', 'dist/c-2LSXKBE2.js', 'dist/c-DIGXMMG4.js', 'dist/c-M74KHXSU.js', 'dist/c-PX7HE7BU.js', 'dist/c-XVCJTHAD.js', 'dist/c-LZ3FQC5S.js', 'dist/c-LTRJQ4HP.js', 'dist/c-5OWHUWEZ.js', 'dist/c-SXFULEU2.js', 'dist/c-GT5UUIHV.js', 'dist/c-ZEV6D5XZ.js', 'dist/c-2CJKEWD3.js', 'dist/c-6TU3ZTPU.js', 'dist/c-HKIFHSHN.js', 'dist/c-2BNZVACH.js', 'dist/c-XK6NBBBC.js', 'dist/c-ADIWTLIE.js', 'dist/c-XETWJWF3.js', 'dist/c-MWWE6NTE.js', 'dist/c-5TA4PBJS.js', 'dist/c-MVLK4PGI.js', 'dist/c-2R625TSN.js', 'dist/c-ZVTPFOTA.js', 'dist/c-HV3TQKVB.js', 'dist/c-OOVK6MEZ.js', 'dist/c-GFJIGZ4X.js', 'dist/c-3TSMZ3D2.js', 'dist/c-GCNTLKQ2.js', 'dist/c-JSORNHN7.js', 'dist/c-BTZTQ76U.js', 'dist/c-LUI43ALA.js', 'dist/c-KVC3YRV4.js', 'dist/c-RESHPNFP.js', 'dist/c-WDUKTEEW.js', 'dist/c-2JHPG67F.js', 'dist/c-5W6YCDLE.js', 'dist/c-M2N34KJL.js', 'dist/c-TNF57C3V.js', 'dist/c-DYRGHDCV.js', 'dist/c-77SAVU7L.js', 'dist/c-BWG6TEGE.js', 'dist/c-4FV3VRUI.js', 'dist/c-BFO5TVEG.js', 'dist/c-M4L5RMDH.js', 'dist/c-N45EF7KL.js', 'dist/c-I77LLXF5.js', 'dist/c-UFCT72WV.js', 'dist/c-6UAZRLTZ.js', 'dist/c-QO7SXJBV.js', 'dist/a-A4R3373X.js', 'dist/c-RGGTD6QJ.js', 'dist/c-CJKBK7NH.js', 'dist/c-74ETQWYQ.js', 'dist/c-LVEBP3OK.js', 'dist/c-3BKRCYZ7.js', 'dist/c-3SB5TUJA.js', 'dist/c-6GCIA5ZM.js', 'dist/c-A7VMSHU4.js', 'dist/c-27DPAYMO.js', 'dist/c-3MQJPAU3.js', 'dist/c-MBIRY5TQ.js', 'dist/c-53NEHMRB.js', 'dist/c-F2WH3NB3.js', 'dist/c-VMVLH55U.js', 'dist/c-6IAECKX5.js', 'dist/c-WCHAIYNI.js', 'dist/c-KKDC3IKZ.js', 'dist/c-UKIVZET3.js', 'dist/c-RYGMDSXI.js', 'dist/c-XKZCOJWZ.js', 'dist/c-UZQVBOYU.js', 'dist/c-6XD4HGEE.js', 'dist/c-5PI5633X.js', 'dist/c-2ZQQLZF7.js', 'dist/c-SBGEV3FA.js', 'dist/c-JGB2UYUY.js', 'dist/c-UU5ZDSOL.js', 'dist/c-LB7TTFB7.js', 'dist/c-4UQVOHOQ.js', 'dist/c-UBNXORQ7.js', 'dist/c-QYAYH5PA.js', 'dist/c-A4PEL52Y.js', 'dist/c-QFFUU2VD.js', 'dist/c-J26CCKKV.js', 'dist/c-NWLCWH6O.js', 'dist/c-ZDNYYU6S.js', 'dist/c-RTFHBVZQ.js', 'dist/c-5P6LJD4I.js', 'dist/c-Y2OG7QIU.js', 'dist/c-TGVW4OEJ.js', 'dist/c-R5ADXVLR.js', 'dist/c-IF67NZM4.js', 'dist/c-G7XGFJTF.js', 'dist/c-3RRSMAR7.js', 'dist/c-AWOUO2JE.js', 'dist/c-RET63K37.js', 'dist/c-DLPSIFOK.js', 'dist/c-FQFFGGWL.js', 'dist/c-4ZI4OFJB.js', 'dist/c-XMKBI2E3.js', 'dist/c-YJJJ2G7M.js', 'dist/c-BSRG2STV.js', 'dist/c-WDP2PXA6.js', 'dist/c-FQOZM7HK.js', 'dist/c-K6XGD6RP.js', 'dist/c-DDWS2UHL.js', 'dist/c-25QTLIY2.js', 'dist/c-ZD5RLEW6.js', 'dist/c-HEG2D3NQ.js', 'dist/c-5LO6SBJY.js', 'dist/c-UWMSPBEX.js', 'dist/c-XEOZ3RAM.js', 'dist/c-VI3IB4AX.js', 'dist/c-K2BHYKQN.js', 'dist/c-L5JL4AUY.js', 'dist/c-J4S5XDQB.js', 'dist/c-MPCWQW64.js', 'dist/c-7LMDNGHN.js', 'dist/c-FSCM3OUU.js', 'dist/c-SHTAIZHH.js', 'dist/c-XBZNR4W4.js', 'dist/c-MDPB4AG4.js', 'dist/c-C3QGYHFQ.js', 'dist/c-6BJ2LEXS.js', 'dist/c-QQ454RZ6.js', 'dist/c-LFVTRRJ6.js', 'dist/c-LDC3BZO5.js', 'dist/c-P4KSE2EZ.js', 'dist/c-QDWM3ZNW.js', 'dist/c-JBUPHOSX.js', 'dist/c-BDNJIO7H.js', 'dist/c-FWWAQTTW.js', 'dist/c-OUJT5IDJ.js', 'dist/c-MIABISWN.js', 'dist/c-3XLFIJ5P.js', 'dist/c-GZK645RW.js', 'dist/c-P4IIW77I.js', 'dist/c-7YCEXFLX.js', 'dist/c-KUBJICK7.js', 'dist/c-UHR5WJ6N.js', 'dist/c-M6HUYXQE.js', 'dist/c-ELH7FIJE.js', 'dist/c-MLALUX52.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
