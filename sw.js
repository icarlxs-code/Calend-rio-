/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-3fovwpg2'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-NZUGQE6O.js', 'dist/c-PDK2LO3E.js', 'dist/c-7JPJTN5C.js', 'dist/c-P2PR6MTY.js', 'dist/c-XBJ3HTUL.js', 'dist/c-6J4DCLN6.js', 'dist/c-IKR7M36T.js', 'dist/c-NDPSSPBP.js', 'dist/c-2S3JH3NG.js', 'dist/c-ULLUL7O6.js', 'dist/c-LRFSQG54.js', 'dist/c-24NLWAZK.js', 'dist/c-7LFK2ZZI.js', 'dist/c-HKQZYR2Q.js', 'dist/c-V4DBOCB5.js', 'dist/c-MLK2LVHG.js', 'dist/c-MKYISB6S.js', 'dist/c-3PZS4HLW.js', 'dist/c-5VVVZ5NU.js', 'dist/c-EFW7J6YQ.js', 'dist/c-FMTFHDAG.js', 'dist/c-5KLPDNDN.js', 'dist/c-S66PPGVU.js', 'dist/c-EGT4LW6B.js', 'dist/c-B5SXBVZG.js', 'dist/c-R2KG3EJF.js', 'dist/c-TZOTG6MC.js', 'dist/c-EKMKYRTL.js', 'dist/c-4QXCSTS4.js', 'dist/c-6R3TX7ZA.js', 'dist/c-N3XILYOF.js', 'dist/c-GAM2LPRO.js', 'dist/c-SMVQXQX3.js', 'dist/c-MO47JTUO.js', 'dist/c-VCJRD5J7.js', 'dist/c-JMUZUYTH.js', 'dist/c-W3VGXY7B.js', 'dist/c-NEEDMEYW.js', 'dist/c-HX3MLIUV.js', 'dist/c-7MD252OV.js', 'dist/c-ETWJMLIU.js', 'dist/c-OISXNN5T.js', 'dist/c-VJQZIWP4.js', 'dist/c-5BGJOVQV.js', 'dist/c-CHFQQYLI.js', 'dist/c-7GTWVJAM.js', 'dist/c-PP3IBODG.js', 'dist/c-W45KKHY2.js', 'dist/c-2O5YPF7T.js', 'dist/c-BFNHIGHK.js', 'dist/c-7HTR6PTV.js', 'dist/c-BXOTQ2M5.js', 'dist/c-AHOBGBDZ.js', 'dist/c-G7HJUMOZ.js', 'dist/c-RZMMKP3Y.js', 'dist/c-IMOEIIAQ.js', 'dist/c-WSULJG6Y.js', 'dist/c-LNUKNUQ3.js', 'dist/c-QWK7WYC5.js', 'dist/c-A5EWWNVU.js', 'dist/c-632QCILS.js', 'dist/c-4A5UHPXI.js', 'dist/c-CCVSNJJC.js', 'dist/c-WALEQZNI.js', 'dist/c-WZIG5FVN.js', 'dist/c-KCN6NUXD.js', 'dist/c-MEEET23W.js', 'dist/c-V6TEOOFQ.js', 'dist/c-2RSSPK5A.js', 'dist/c-P54Z7D6M.js', 'dist/c-RZMW7XSP.js', 'dist/c-3JUPROZC.js', 'dist/c-NZH6GIRP.js', 'dist/c-D2TJCWW6.js', 'dist/c-UH3RVDXK.js', 'dist/c-ZH7O6OVN.js', 'dist/c-WRD4IKKO.js', 'dist/c-7NN4YVYE.js', 'dist/c-ZSHE33KA.js', 'dist/c-XUYDSNSG.js', 'dist/c-RQZYSYEK.js', 'dist/c-CHFV2GQ4.js', 'dist/c-25LTLWL3.js', 'dist/c-PJGKV3G5.js', 'dist/c-JB4XWOHA.js', 'dist/c-VWOOAAZQ.js', 'dist/c-RRGN56YH.js', 'dist/c-CFEWUZLL.js', 'dist/c-YGMIPBLM.js', 'dist/c-ZO3ETBBB.js', 'dist/c-YX22Q7RD.js', 'dist/c-RM6VU4WM.js', 'dist/c-KS4QTGCQ.js', 'dist/c-JGLT4AT5.js', 'dist/c-K4ZXR5QO.js', 'dist/c-KJFWEO4P.js', 'dist/c-W4N45ZWD.js', 'dist/c-YFJUJ66C.js', 'dist/c-UTL23R2N.js', 'dist/c-RTIMPGNH.js', 'dist/c-4IBNPJT4.js', 'dist/c-T4F657Z3.js', 'dist/c-WU2S372T.js', 'dist/c-EAMCZYP6.js', 'dist/c-DV2FUSDX.js', 'dist/c-ZY7RV2M4.js', 'dist/c-P7PF7RHN.js', 'dist/c-OUBYY3RI.js', 'dist/c-OAG6DT2Z.js', 'dist/c-CQUEB74G.js', 'dist/c-FVG4SNPR.js', 'dist/c-BQN5ICME.js', 'dist/c-YJELXSQB.js', 'dist/c-SV36MDB7.js', 'dist/c-VQWD6XKS.js', 'dist/c-ZY3JJQHN.js', 'dist/c-3Q6JHBXM.js', 'dist/c-IYFVF3ZJ.js', 'dist/c-UMUGISCY.js', 'dist/c-VAZNP2DQ.js', 'dist/c-UM6DHWTL.js', 'dist/c-DIVEUEUF.js', 'dist/c-YSYVEWYW.js', 'dist/c-AQFUUYO6.js', 'dist/c-KFLNWO72.js', 'dist/c-7TIGVXAG.js', 'dist/c-VYZO4HPZ.js', 'dist/c-S7522TRG.js', 'dist/c-CW64XG2S.js', 'dist/c-SXKRCN5S.js', 'dist/c-E6DEQZLH.js', 'dist/c-TVGZUGQK.js', 'dist/c-TF3N4WMD.js', 'dist/c-Q42N3I3S.js', 'dist/c-DTNF2TVI.js', 'dist/c-YLEFABXR.js', 'dist/c-LAHTEGMY.js', 'dist/c-QAQT6675.js', 'dist/c-HSDC22LV.js', 'dist/c-DPPRJ3BE.js', 'dist/c-TVHXDOXP.js', 'dist/c-VVXNW6CP.js', 'dist/c-3WEXW7TM.js', 'dist/c-TR36WZII.js', 'dist/c-FARSNPNP.js', 'dist/c-ZJGCH7S5.js', 'dist/c-UINA6J2A.js', 'dist/c-DA7ILHOM.js', 'dist/c-MBBPQTKR.js', 'dist/c-5LNY4QY3.js', 'dist/c-DE4A7FBD.js', 'dist/c-CF3LYY5V.js', 'dist/c-UK27SGWU.js', 'dist/c-UA2ICFNN.js', 'dist/c-XAC3BY54.js', 'dist/c-L6DOGH7Q.js', 'dist/a-3FOVWPG2.js', 'dist/c-HSVSYQSW.js', 'dist/c-FKX3UML3.js', 'dist/c-GP46LYMM.js', 'dist/c-OOWYKRAH.js', 'dist/c-GCQWJ2YH.js', 'dist/c-GOEWMHVY.js', 'dist/c-YDH5JJ6I.js', 'dist/c-SGIGTTDH.js', 'dist/c-YMHPIHMX.js', 'dist/c-XYGMO36L.js', 'dist/c-RGOBS6RT.js', 'dist/c-INAUKFG4.js', 'dist/c-WUSLKYJM.js', 'dist/c-F3AY2VG6.js', 'dist/c-LZKES6UO.js', 'dist/c-IPULXXRM.js', 'dist/c-ZMO4NISA.js', 'dist/c-R5OJJ64N.js', 'dist/c-GDAL6O66.js', 'dist/c-356ZW6HY.js', 'dist/c-UTYKH4YL.js', 'dist/c-5CMYJHCM.js', 'dist/c-PGMHNXHK.js', 'dist/c-BAOYO3US.js', 'dist/c-RDC7CCEW.js', 'dist/c-7NZLOZ6P.js', 'dist/c-XZDIAZNE.js', 'dist/c-SRWWKVTV.js', 'dist/c-IQVPDXB5.js', 'dist/c-QOCKCUUT.js', 'dist/c-YIOMBAO2.js', 'dist/c-CSGXJKPP.js', 'dist/c-BVUXR7UI.js', 'dist/c-EYSHW7OY.js', 'dist/c-YZZK2PET.js', 'dist/c-5ZH62JW3.js', 'dist/c-W75MQZ3T.js', 'dist/c-QIHLEOA3.js', 'dist/c-V5VTAJ2O.js', 'dist/c-4W7XMRNA.js', 'dist/c-ZPSTYDEI.js', 'dist/c-MJ7WVS3G.js', 'dist/c-EH2MRKFL.js', 'dist/c-UBVG5OXV.js', 'dist/c-HSEJF245.js', 'dist/c-4KS4R6SU.js', 'dist/c-CNVO2JAB.js', 'dist/c-P6NSVYDR.js', 'dist/c-JHJFLNSZ.js', 'dist/c-Q6FW7GZN.js', 'dist/c-GBJ3SIK7.js', 'dist/c-EEBCJBAF.js', 'dist/c-AMCTEYHM.js', 'dist/c-QQEYY7SZ.js', 'dist/c-PVNA2T7A.js', 'dist/c-CV2S5RIP.js', 'dist/c-PXVZ73TA.js', 'dist/c-YXQF6DPY.js', 'dist/c-2X3PSPA6.js', 'dist/c-TY3BHISO.js', 'dist/c-MR43VTN5.js', 'dist/c-RO54SZCV.js', 'dist/c-UPQA7KM3.js', 'dist/c-FGMTNT6Z.js', 'dist/c-GQ3OQT4F.js', 'dist/c-QY3RUA3G.js', 'dist/c-XZGAIQQC.js', 'dist/c-NUEMXEEB.js', 'dist/c-O2JVLR66.js', 'dist/c-DVKJM5NL.js', 'dist/c-QEC7U2TD.js', 'dist/c-4R7DAZ74.js', 'dist/c-VDATHPAY.js', 'dist/c-AFT37RTF.js', 'dist/c-EAEIXRHF.js', 'dist/c-3C7TRXSI.js', 'dist/c-QBZ7NW4P.js', 'dist/c-LPN3EITL.js', 'dist/c-2UYFPPGQ.js', 'dist/c-WZV3T3JS.js', 'dist/c-TDMQQV32.js', 'dist/c-RLJOISPZ.js', 'dist/c-NK6YF5XJ.js', 'dist/c-XZIYA4DZ.js', 'dist/c-HWGEMIAE.js', 'dist/c-RRZULCI4.js', 'dist/c-TJ37LD6X.js', 'dist/c-7WLSFRCX.js', 'dist/c-PD62INVB.js', 'dist/c-4OFVYE2P.js', 'dist/c-BA3RECJF.js', 'dist/c-Y6EOS4EB.js', 'dist/c-QO5IUWIN.js', 'dist/c-KUQCWR23.js', 'dist/c-OXTNKCXE.js', 'dist/c-X6IQOTC7.js', 'dist/c-R65WYM4L.js', 'dist/c-OYQH6FOC.js', 'dist/c-YQHGVCV4.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
