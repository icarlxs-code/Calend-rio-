/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-addyojmg'/*CACHE*/;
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
  /*FILES*/ 'dist/c-ILSM7TBK.js', 'dist/c-5WLGDCCC.js', 'dist/c-524CNAVJ.js', 'dist/c-JCSU3T2X.js', 'dist/c-ZSNJUGT6.js', 'dist/c-XANKCETI.js', 'dist/c-5WTXJD4X.js', 'dist/c-IMOZQ3IQ.js', 'dist/c-U54ZMNRU.js', 'dist/c-LY7IYEWZ.js', 'dist/c-2QID3ELD.js', 'dist/c-VTEXEDVT.js', 'dist/c-GIUD5GG5.js', 'dist/c-TFOQ4RU2.js', 'dist/c-V4DBOCB5.js', 'dist/c-MLK2LVHG.js', 'dist/c-JGPVKR37.js', 'dist/c-LLPFGRR6.js', 'dist/c-AUYVTRAM.js', 'dist/c-PICUB56N.js', 'dist/c-FTEHAHWW.js', 'dist/c-U2V3IRCX.js', 'dist/c-U47FHFXB.js', 'dist/c-GQWUSJQE.js', 'dist/c-CIGFPBRY.js', 'dist/c-ONJ73VWC.js', 'dist/c-2C6BHHSW.js', 'dist/c-EKMKYRTL.js', 'dist/c-4QXCSTS4.js', 'dist/c-4Q7YY3WY.js', 'dist/c-WYSCO5S3.js', 'dist/c-7NCFLC4D.js', 'dist/c-XZONCFD7.js', 'dist/c-BQ6FRNJJ.js', 'dist/c-KQDQCJB6.js', 'dist/c-NCX7YP5N.js', 'dist/c-DRKZGHI2.js', 'dist/c-Z63RG2W3.js', 'dist/c-3AX5ZXID.js', 'dist/c-TRLRDDLR.js', 'dist/c-OZP2F6Q4.js', 'dist/c-CXD6ABPN.js', 'dist/c-F3QMDX7S.js', 'dist/c-P5QZ5UXQ.js', 'dist/c-HX3BF7KE.js', 'dist/c-7GTWVJAM.js', 'dist/c-7HZYALAO.js', 'dist/c-7XZRXHWR.js', 'dist/c-UTUZ5Q2C.js', 'dist/c-7Y3U3QRC.js', 'dist/c-UKWV22IK.js', 'dist/c-UKBJCENK.js', 'dist/c-ASLMD4MK.js', 'dist/c-X3FOVE6A.js', 'dist/c-CREY5FH7.js', 'dist/c-IMOEIIAQ.js', 'dist/c-LWOK56YB.js', 'dist/c-E4LXWOUN.js', 'dist/c-GZSRSMHM.js', 'dist/c-A5EWWNVU.js', 'dist/c-632QCILS.js', 'dist/c-4A5UHPXI.js', 'dist/c-CCVSNJJC.js', 'dist/c-WALEQZNI.js', 'dist/c-R57RNGJL.js', 'dist/c-RQSF7NRV.js', 'dist/c-6JGABMKQ.js', 'dist/c-53N2DHKP.js', 'dist/c-2RSSPK5A.js', 'dist/c-HDB4WXF7.js', 'dist/c-2MFFPWGV.js', 'dist/c-3JUPROZC.js', 'dist/c-5QZ4O46R.js', 'dist/c-7MCKNFFH.js', 'dist/c-WKYCJ244.js', 'dist/c-ZH7O6OVN.js', 'dist/c-WRD4IKKO.js', 'dist/c-B6POE6B7.js', 'dist/c-AOFQZDLH.js', 'dist/c-ILM3HUHW.js', 'dist/c-RQZYSYEK.js', 'dist/c-BK2KUFB6.js', 'dist/c-UNKSQA3K.js', 'dist/c-CPQONMNP.js', 'dist/c-JB4XWOHA.js', 'dist/c-DP2FTPLV.js', 'dist/c-RRGN56YH.js', 'dist/c-N32MKFDM.js', 'dist/c-EUDLOCNQ.js', 'dist/c-ZM2WDURV.js', 'dist/c-ZUYFJWHH.js', 'dist/c-BMAET3LQ.js', 'dist/c-BH7B5RAQ.js', 'dist/c-JGLT4AT5.js', 'dist/c-K4ZXR5QO.js', 'dist/c-2XS5QV2W.js', 'dist/c-W4N45ZWD.js', 'dist/c-YFJUJ66C.js', 'dist/c-UTL23R2N.js', 'dist/c-RTIMPGNH.js', 'dist/c-4IBNPJT4.js', 'dist/c-MAZBZEAS.js', 'dist/c-ZG3XRA3Y.js', 'dist/c-EAMCZYP6.js', 'dist/c-BAA5UCUR.js', 'dist/c-W6EOUSBI.js', 'dist/c-P7PF7RHN.js', 'dist/c-OUBYY3RI.js', 'dist/c-OAG6DT2Z.js', 'dist/c-YFYEABXH.js', 'dist/c-FVG4SNPR.js', 'dist/c-AWM4QVPQ.js', 'dist/c-PIDTT7VG.js', 'dist/c-SV36MDB7.js', 'dist/c-GHW3REPC.js', 'dist/c-7JGT3DJI.js', 'dist/c-RXOWQAZH.js', 'dist/c-SNYQ43EK.js', 'dist/c-W4NHTLMP.js', 'dist/c-7Z25VLYX.js', 'dist/c-UM6DHWTL.js', 'dist/c-7MGOHBUM.js', 'dist/c-ALQAT5LV.js', 'dist/c-XPJFDRL2.js', 'dist/c-KFLNWO72.js', 'dist/c-VKDG5523.js', 'dist/c-VYZO4HPZ.js', 'dist/c-KRMUCLKU.js', 'dist/c-CW64XG2S.js', 'dist/c-SXKRCN5S.js', 'dist/c-E6DEQZLH.js', 'dist/c-TVGZUGQK.js', 'dist/c-TF3N4WMD.js', 'dist/c-SW27RTAU.js', 'dist/c-Y4YAOEFI.js', 'dist/c-AALDKPJO.js', 'dist/c-LAHTEGMY.js', 'dist/c-ES5PIDLY.js', 'dist/c-HSDC22LV.js', 'dist/c-DPPRJ3BE.js', 'dist/c-TVHXDOXP.js', 'dist/c-VVXNW6CP.js', 'dist/c-3WEXW7TM.js', 'dist/c-TR36WZII.js', 'dist/c-FARSNPNP.js', 'dist/c-ZJGCH7S5.js', 'dist/c-UINA6J2A.js', 'dist/c-DA7ILHOM.js', 'dist/c-MBBPQTKR.js', 'dist/c-5LNY4QY3.js', 'dist/c-DE4A7FBD.js', 'dist/c-CF3LYY5V.js', 'dist/c-UK27SGWU.js', 'dist/c-UA2ICFNN.js', 'dist/c-XAC3BY54.js', 'dist/c-L6DOGH7Q.js', 'dist/a-ADDYOJMG.js', 'dist/c-66C756AF.js', 'dist/c-2LQRQEOP.js', 'dist/c-2O2GJZVG.js', 'dist/c-AB3V3CWC.js', 'dist/c-DFVXKMSS.js', 'dist/c-7FRQRZYZ.js', 'dist/c-JKL2L37A.js', 'dist/c-SGIGTTDH.js', 'dist/c-YMHPIHMX.js', 'dist/c-ARNP4GCW.js', 'dist/c-RAMTTNYG.js', 'dist/c-INAUKFG4.js', 'dist/c-3WWRFV3S.js', 'dist/c-F3AY2VG6.js', 'dist/c-UBXF5WHR.js', 'dist/c-SO5JPKAJ.js', 'dist/c-ZMO4NISA.js', 'dist/c-MEPHRCGH.js', 'dist/c-CG54RZS7.js', 'dist/c-5T5U4HSF.js', 'dist/c-CPA74WF4.js', 'dist/c-4VMTAWYC.js', 'dist/c-RV7CZ52M.js', 'dist/c-BEPKBOG2.js', 'dist/c-JOOXDMZG.js', 'dist/c-P4EO5AS3.js', 'dist/c-WO7U4RAS.js', 'dist/c-J4DBZ54C.js', 'dist/c-MWXMCZ4I.js', 'dist/c-MROTIA6E.js', 'dist/c-OH7OZKBF.js', 'dist/c-CSGXJKPP.js', 'dist/c-C7UUPFPE.js', 'dist/c-VFCNUVK6.js', 'dist/c-N3OZM4N7.js', 'dist/c-5ZH62JW3.js', 'dist/c-W75MQZ3T.js', 'dist/c-LMLKTL4L.js', 'dist/c-FYMHWJJ2.js', 'dist/c-YXW27QN7.js', 'dist/c-ZPSTYDEI.js', 'dist/c-VLXJXJYR.js', 'dist/c-EH2MRKFL.js', 'dist/c-OGRQK2NR.js', 'dist/c-PELVZHG5.js', 'dist/c-4KS4R6SU.js', 'dist/c-CNVO2JAB.js', 'dist/c-P6NSVYDR.js', 'dist/c-JHJFLNSZ.js', 'dist/c-Q6FW7GZN.js', 'dist/c-GBJ3SIK7.js', 'dist/c-7IDCLQTD.js', 'dist/c-OTL5CPHT.js', 'dist/c-ZYF75RKO.js', 'dist/c-Q3AJ3LTU.js', 'dist/c-5BF6U6OT.js', 'dist/c-L77X724C.js', 'dist/c-7IPZXAGK.js', 'dist/c-4FRHW3RI.js', 'dist/c-TY3BHISO.js', 'dist/c-KMYMK2XT.js', 'dist/c-RO54SZCV.js', 'dist/c-UPQA7KM3.js', 'dist/c-FGMTNT6Z.js', 'dist/c-SHAOL772.js', 'dist/c-N2H3J56Y.js', 'dist/c-KILZ3RIQ.js', 'dist/c-T6QGD3EA.js', 'dist/c-O2JVLR66.js', 'dist/c-DVKJM5NL.js', 'dist/c-JNOWOTVT.js', 'dist/c-4R7DAZ74.js', 'dist/c-VDATHPAY.js', 'dist/c-AFT37RTF.js', 'dist/c-EAEIXRHF.js', 'dist/c-5RUSJ7BO.js', 'dist/c-52LD6P3F.js', 'dist/c-OLHN3QQQ.js', 'dist/c-2UYFPPGQ.js', 'dist/c-WZV3T3JS.js', 'dist/c-TDMQQV32.js', 'dist/c-RLJOISPZ.js', 'dist/c-F7ALBCWM.js', 'dist/c-QYHJZSBD.js', 'dist/c-HWGEMIAE.js', 'dist/c-UDP5MRKJ.js', 'dist/c-TJ37LD6X.js', 'dist/c-7WLSFRCX.js', 'dist/c-PD62INVB.js', 'dist/c-4OFVYE2P.js', 'dist/c-BA3RECJF.js', 'dist/c-Y6EOS4EB.js', 'dist/c-QO5IUWIN.js', 'dist/c-KUQCWR23.js', 'dist/c-OXTNKCXE.js', 'dist/c-X6IQOTC7.js', 'dist/c-R65WYM4L.js', 'dist/c-OYQH6FOC.js', 'dist/c-YQHGVCV4.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
