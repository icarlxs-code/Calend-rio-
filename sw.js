/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-auheteih'/*CACHE*/;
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
  /*FILES*/ 'dist/c-AQ3HVL73.js', 'dist/c-HI6EHXBB.js', 'dist/c-GAW4GU5L.js', 'dist/c-PAMXCXNX.js', 'dist/c-PREL4KYY.js', 'dist/c-NX6M635I.js', 'dist/c-DO2KF4I6.js', 'dist/c-MRPYJZNM.js', 'dist/c-ME4VFQPJ.js', 'dist/c-W4WNJLPZ.js', 'dist/c-XP6ZIXVE.js', 'dist/c-6NLDHKYM.js', 'dist/c-O3JYI5DM.js', 'dist/c-VEI6RZFT.js', 'dist/c-Q6TBDSQO.js', 'dist/c-R3VAV57R.js', 'dist/c-Y72TFVCN.js', 'dist/c-P77PI4SX.js', 'dist/c-RBM5VTBW.js', 'dist/c-GNK6B7ZC.js', 'dist/c-BORVIMLF.js', 'dist/c-QV4C74J3.js', 'dist/c-ZFNWD4OM.js', 'dist/c-LDZ6POWZ.js', 'dist/c-SG42ZX3V.js', 'dist/c-E2YOGVPM.js', 'dist/c-YP3QTCG3.js', 'dist/c-4D3AB3HG.js', 'dist/c-FTSGDCNJ.js', 'dist/c-AMXWMNXV.js', 'dist/c-MBL5RDEQ.js', 'dist/c-EAHC7RUN.js', 'dist/c-ZMUD72RT.js', 'dist/c-MU5YNPAS.js', 'dist/c-CW3BF24A.js', 'dist/c-VDOX5XWM.js', 'dist/c-S72FE5UN.js', 'dist/c-6TF3MRUO.js', 'dist/c-OHNUI2FP.js', 'dist/c-LLZMUKBO.js', 'dist/c-DPIM6OUS.js', 'dist/c-T63MOIFN.js', 'dist/c-DNJ3GPUY.js', 'dist/c-LBTPSGHB.js', 'dist/c-SKNHOLVN.js', 'dist/c-GHKCGMNK.js', 'dist/c-BJL5VE27.js', 'dist/c-RR4ITJKH.js', 'dist/c-AR7ZSYQR.js', 'dist/c-DW3Q4EKA.js', 'dist/c-RJIMW6UP.js', 'dist/c-5SWSP42S.js', 'dist/c-LYGO3ZCU.js', 'dist/c-4MF5YO5D.js', 'dist/c-J66EOHOA.js', 'dist/c-YWHJU73T.js', 'dist/c-7A6QHF5J.js', 'dist/c-3DQJSCYE.js', 'dist/c-2ILANDQH.js', 'dist/c-KDZRENIW.js', 'dist/c-5NRBXBNF.js', 'dist/c-A25RODIZ.js', 'dist/c-M7ZP6VET.js', 'dist/c-V6PZUDPR.js', 'dist/c-S5VPHJIV.js', 'dist/c-IPYL7W3D.js', 'dist/c-WSUKCKGH.js', 'dist/c-QBVXYYRE.js', 'dist/c-4TAMCZP4.js', 'dist/c-MMAIVRCZ.js', 'dist/c-PR4IEGBQ.js', 'dist/c-2GLVBZO5.js', 'dist/c-FXEXSM47.js', 'dist/c-EEUKGSTV.js', 'dist/c-Z4PS4FBU.js', 'dist/c-AQ7XP44Q.js', 'dist/c-GI4TWEBX.js', 'dist/c-7LFSPW6Y.js', 'dist/c-ON2YXQ2E.js', 'dist/c-GPPUGHKD.js', 'dist/c-PNYYVJY7.js', 'dist/c-BRRNEAMH.js', 'dist/c-QB6C2AAF.js', 'dist/c-PGYF4BYU.js', 'dist/c-WJR4YW4G.js', 'dist/c-TGK6CIZV.js', 'dist/c-GWVTG6YG.js', 'dist/c-WGSUVWTE.js', 'dist/c-VBRO5SNR.js', 'dist/c-FIVBFKJJ.js', 'dist/c-WC4U6WXM.js', 'dist/c-C7LBDXTP.js', 'dist/c-KTRZ7PRV.js', 'dist/c-LB2JYQJO.js', 'dist/c-UGEQGYF5.js', 'dist/c-U42DRIEC.js', 'dist/c-ZZKEDI6J.js', 'dist/c-5XJZE5ZV.js', 'dist/c-OAE4JYXZ.js', 'dist/c-G2BXI7T3.js', 'dist/c-ZQNJC6ZL.js', 'dist/c-NBTEU3PB.js', 'dist/c-7FZMQBQD.js', 'dist/c-3QVIFD5O.js', 'dist/c-KH6MZYML.js', 'dist/c-7324WXO4.js', 'dist/c-GZP2LWAY.js', 'dist/c-AGYHY6LM.js', 'dist/c-S32BL7W2.js', 'dist/c-FKDEA45N.js', 'dist/c-GOMV7WKW.js', 'dist/c-VNKIS6QG.js', 'dist/c-JWJPKH5O.js', 'dist/c-XK4QIUAN.js', 'dist/c-Y7RMQWYU.js', 'dist/c-LKTOBVWK.js', 'dist/c-EA26EDYZ.js', 'dist/c-GD7DNXI2.js', 'dist/c-P5VOPE42.js', 'dist/c-TF677EGV.js', 'dist/c-ZKZTMNK4.js', 'dist/c-JZS6F5BG.js', 'dist/c-AWI3TVJ4.js', 'dist/c-D3INAUTW.js', 'dist/c-RSG7O7TL.js', 'dist/c-CTHSOIGW.js', 'dist/c-6LP76SPX.js', 'dist/c-7GESBU2K.js', 'dist/c-QSBUNN6H.js', 'dist/c-VZAWHGBG.js', 'dist/c-Q4O6JFFV.js', 'dist/c-OMHNWNSG.js', 'dist/c-XR7CU77F.js', 'dist/c-IK4SBKIV.js', 'dist/c-5PG3Z4YU.js', 'dist/c-SVSM5TDO.js', 'dist/c-DUK22X3Y.js', 'dist/c-Q3HSLCTB.js', 'dist/c-OBEBEM76.js', 'dist/c-YLQNGKHF.js', 'dist/c-SQ3523FW.js', 'dist/c-M3WHB2QI.js', 'dist/c-IKH7ATVV.js', 'dist/c-NVZ6P5MF.js', 'dist/c-RKWQSSRV.js', 'dist/c-ZP4NCHNL.js', 'dist/c-PQHJ25ZV.js', 'dist/c-NZWBBVH3.js', 'dist/c-JIOPVHK4.js', 'dist/c-JYLTC7DP.js', 'dist/c-DZDZMNPP.js', 'dist/c-5HOMMURY.js', 'dist/c-IPEGCHVW.js', 'dist/c-ELMKT3M5.js', 'dist/c-MQFASVAM.js', 'dist/a-AUHETEIH.js', 'dist/c-3UH2USHO.js', 'dist/c-6U34GH2P.js', 'dist/c-FJJXAZEZ.js', 'dist/c-3WDYMVPL.js', 'dist/c-2CHHJIGR.js', 'dist/c-ILXYBWCH.js', 'dist/c-LFIWCC47.js', 'dist/c-KHLWC3LF.js', 'dist/c-A4WOKSMC.js', 'dist/c-DQGOMWWB.js', 'dist/c-Z5WIVH5I.js', 'dist/c-24P4WU22.js', 'dist/c-JFE4T6OT.js', 'dist/c-7GKHDKYN.js', 'dist/c-MT4VSRQP.js', 'dist/c-VFBZFAXJ.js', 'dist/c-PY6EXXSA.js', 'dist/c-IG6RFADM.js', 'dist/c-RQLP3UWC.js', 'dist/c-USZL27ZA.js', 'dist/c-GWIG2HJP.js', 'dist/c-OYI6HZBU.js', 'dist/c-VQAON3E2.js', 'dist/c-YDUZ6DHM.js', 'dist/c-ISWEPTRG.js', 'dist/c-UYE5T6FP.js', 'dist/c-SAYH6YAK.js', 'dist/c-3AXHFCOR.js', 'dist/c-3M6FNPKL.js', 'dist/c-CGURGGN3.js', 'dist/c-XIJO6WPH.js', 'dist/c-IOHNAIO5.js', 'dist/c-QQ4PODPU.js', 'dist/c-ZOXUOUNO.js', 'dist/c-SSWBAJQA.js', 'dist/c-IZTIOVTV.js', 'dist/c-N57L5LGL.js', 'dist/c-CS4OVSBB.js', 'dist/c-DQM5JVOP.js', 'dist/c-Z4J6FQVD.js', 'dist/c-HPLDQ55L.js', 'dist/c-F57AWE7G.js', 'dist/c-3O2V3SD5.js', 'dist/c-XNLJYUJL.js', 'dist/c-QOFZ25MO.js', 'dist/c-KKKNTF5O.js', 'dist/c-C4MDHUVS.js', 'dist/c-C25WFL3A.js', 'dist/c-AUR5K5OB.js', 'dist/c-YBGJDHVM.js', 'dist/c-IWNPARSQ.js', 'dist/c-VGFUF5YA.js', 'dist/c-AAAIB6H5.js', 'dist/c-MEX45HYL.js', 'dist/c-HLTBRCAP.js', 'dist/c-XI2JFXOS.js', 'dist/c-4MV3SLIA.js', 'dist/c-MRBV3GJE.js', 'dist/c-MLK3RH26.js', 'dist/c-ZGHR6GU4.js', 'dist/c-DYEE3GKB.js', 'dist/c-V2K7WDIF.js', 'dist/c-SQNJJILW.js', 'dist/c-AE4ZBM7V.js', 'dist/c-D57KRLAR.js', 'dist/c-XUGHLXNK.js', 'dist/c-FNPCZBJY.js', 'dist/c-SFMLKLGT.js', 'dist/c-HTBJPZ6Y.js', 'dist/c-ZHHJGBOY.js', 'dist/c-3EIKU5C4.js', 'dist/c-VFCINNTN.js', 'dist/c-E3CUVHSC.js', 'dist/c-63ROWNVH.js', 'dist/c-7ZBJ6UCJ.js', 'dist/c-B2DL3I7E.js', 'dist/c-SJCXG4ZB.js', 'dist/c-NMTQJ3UE.js', 'dist/c-JXDZHNYT.js', 'dist/c-L5NFVBLF.js', 'dist/c-3TP5557I.js', 'dist/c-Y2KU3YLH.js', 'dist/c-RZZ3MVZP.js', 'dist/c-36CF6QTW.js', 'dist/c-BQXON37P.js', 'dist/c-FQMQ7AGO.js', 'dist/c-TDKRPGZK.js', 'dist/c-P3UABJR7.js', 'dist/c-VKVE4LGJ.js', 'dist/c-WLUDVEER.js', 'dist/c-D3ZVNAJH.js', 'dist/c-WUMLGF4V.js', 'dist/c-TJC2I7PC.js', 'dist/c-JXJQL4AC.js', 'dist/c-LY3Z7CN3.js', 'dist/c-PCWMWVDG.js', 'dist/c-2WILQEYQ.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
