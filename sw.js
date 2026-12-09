/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-grar2wlg'/*CACHE*/;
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
  /*FILES*/ 'dist/c-TEZQN3RX.js', 'dist/c-TMWYJUHW.js', 'dist/c-FW5IV5MD.js', 'dist/c-IQWSTOZT.js', 'dist/c-2SSAELOL.js', 'dist/c-YHVHB256.js', 'dist/c-KXPDURCW.js', 'dist/c-QXQO3BGW.js', 'dist/c-5REY2YGZ.js', 'dist/c-3NHZSB7F.js', 'dist/c-NFANDAAO.js', 'dist/c-RIJUMPHP.js', 'dist/c-BQDOS7GD.js', 'dist/c-GKOQRP3B.js', 'dist/c-NJFTJ6ST.js', 'dist/c-5BHJPCWU.js', 'dist/c-SVAHZNYV.js', 'dist/c-VIA5CN7S.js', 'dist/c-U2HEZUBP.js', 'dist/c-W3KEOS6J.js', 'dist/c-23X64BCE.js', 'dist/c-IG3CRHVW.js', 'dist/c-KOD6BG5W.js', 'dist/c-BRRQIWJY.js', 'dist/c-BJGSDG5H.js', 'dist/c-OKPY52LD.js', 'dist/c-NOX2TEYW.js', 'dist/c-HK35FVSQ.js', 'dist/c-BO4AHJF6.js', 'dist/c-76QUFETC.js', 'dist/c-B6YZRTW5.js', 'dist/c-NZOZ2P3O.js', 'dist/c-GMFMELIM.js', 'dist/c-ZT3DKPZ5.js', 'dist/c-C7PFIAHX.js', 'dist/c-D7LLG6ZP.js', 'dist/c-INVXZBEO.js', 'dist/c-MXGNGSM7.js', 'dist/c-UZXU5IAJ.js', 'dist/c-JQJYTFVT.js', 'dist/c-M5HPMDU5.js', 'dist/c-32AH22AY.js', 'dist/c-VQFKCDDL.js', 'dist/c-FV2DMKS6.js', 'dist/c-ER5LT4U7.js', 'dist/c-IL5JGEYZ.js', 'dist/c-5OCFP4QN.js', 'dist/c-WFIY5WQ7.js', 'dist/c-U6JE6V7M.js', 'dist/c-RDRKTAPJ.js', 'dist/c-JPXRDJ5X.js', 'dist/c-LB2GBFGF.js', 'dist/c-YFKRH3JP.js', 'dist/c-ACLS77PC.js', 'dist/c-2D26VEOR.js', 'dist/c-H72CQ3UO.js', 'dist/c-PHWLHSSZ.js', 'dist/c-GU2N2657.js', 'dist/c-EY3DTS7K.js', 'dist/c-MBJSO6GM.js', 'dist/c-CXLISOX4.js', 'dist/c-43QJPLL7.js', 'dist/c-VQNHOIQI.js', 'dist/c-RNHVH6R4.js', 'dist/c-EZFSU5UW.js', 'dist/c-XHLQB264.js', 'dist/c-ZVNBQ5AP.js', 'dist/c-ZVQBXDLO.js', 'dist/c-SADVVXKR.js', 'dist/c-QHMW4T46.js', 'dist/c-XYXMC3Q4.js', 'dist/c-DBVJZM4S.js', 'dist/c-WC7VIP3M.js', 'dist/c-MIKJZPGM.js', 'dist/c-CU62PTBL.js', 'dist/c-HNIXNPWE.js', 'dist/c-FOUEU5KU.js', 'dist/c-MJD6HPKS.js', 'dist/c-DRFDX2NL.js', 'dist/c-YHRNR7YR.js', 'dist/c-3S3BWC25.js', 'dist/c-FUQYGPSJ.js', 'dist/c-6DKH64MA.js', 'dist/c-BXASQNSC.js', 'dist/c-YYNKGLB7.js', 'dist/c-LDSENQJC.js', 'dist/c-JLFPQBFR.js', 'dist/c-ZVTG73YM.js', 'dist/c-64KHU2AP.js', 'dist/c-7WZ7CSJM.js', 'dist/c-Z62CUZMA.js', 'dist/c-PAMNP43M.js', 'dist/c-VE6ALUWM.js', 'dist/c-NLAKMZ45.js', 'dist/c-NQEEAI5R.js', 'dist/c-NURQEBZE.js', 'dist/c-TSPQWCDQ.js', 'dist/c-LVY575GT.js', 'dist/c-ZHAAJ3SF.js', 'dist/c-JJWZTLPN.js', 'dist/c-3J5W6A7V.js', 'dist/c-J6CBL6IA.js', 'dist/c-PNJDRV6G.js', 'dist/c-2426OQDI.js', 'dist/c-4XSQASSI.js', 'dist/c-YZQ4HLAQ.js', 'dist/c-ZPHX6CMM.js', 'dist/c-7FBNNVJM.js', 'dist/c-FAKZMDWZ.js', 'dist/c-QWEB376Q.js', 'dist/c-VGMD2FLY.js', 'dist/c-5NRQBAS6.js', 'dist/c-DPV6L4EW.js', 'dist/c-CMQLHSSW.js', 'dist/c-LZ5G3VUP.js', 'dist/c-U3SOT6GP.js', 'dist/c-ETR5XOBI.js', 'dist/c-HSTEGJLR.js', 'dist/c-C2X36FBJ.js', 'dist/c-UNBRGH4V.js', 'dist/c-I6TTLULR.js', 'dist/c-ECKTSUD2.js', 'dist/c-YLBFXCJ7.js', 'dist/c-2I23ECJW.js', 'dist/c-A2WZNC6F.js', 'dist/c-KJBV2PRJ.js', 'dist/c-4VZD6D7X.js', 'dist/c-6436ENZT.js', 'dist/c-XZH34A52.js', 'dist/c-XEMEGTCX.js', 'dist/c-UDXL62PB.js', 'dist/c-NO4IVSED.js', 'dist/c-VX3POK3U.js', 'dist/c-T453MWZE.js', 'dist/c-YDYFNYYM.js', 'dist/c-RNGHC2LM.js', 'dist/c-6JM5SW5L.js', 'dist/c-2B6B7IF5.js', 'dist/c-EKFUKWJA.js', 'dist/c-TZQH3V2A.js', 'dist/c-F7FA2EWO.js', 'dist/c-HE7PN3E7.js', 'dist/c-7ZY2N74V.js', 'dist/c-2ZS3CXOP.js', 'dist/c-N3N2AO7N.js', 'dist/c-G5DJ2JCV.js', 'dist/c-OR2QO4AJ.js', 'dist/a-GRAR2WLG.js', 'dist/c-GS5HYKW4.js', 'dist/c-ZQPXDD3P.js', 'dist/c-JM6GDYHC.js', 'dist/c-SDUKQX4A.js', 'dist/c-EG2T4WYE.js', 'dist/c-N62MZMH6.js', 'dist/c-PK7WWHZ3.js', 'dist/c-6UHCWK3N.js', 'dist/c-XYAQY4QT.js', 'dist/c-7XERNZPC.js', 'dist/c-QNKFVDQ4.js', 'dist/c-AX6JRPBN.js', 'dist/c-YXDA6OOB.js', 'dist/c-H5JGE7LR.js', 'dist/c-ANFXYHBY.js', 'dist/c-CGW23GEF.js', 'dist/c-H5M7SOEE.js', 'dist/c-CF6F7CR4.js', 'dist/c-73CFFNTV.js', 'dist/c-YKQXCZIO.js', 'dist/c-2IJD5KHE.js', 'dist/c-OIOPXYCA.js', 'dist/c-2TH6LFGH.js', 'dist/c-WDMP7S7W.js', 'dist/c-GRRYPFPC.js', 'dist/c-GVVB2L3A.js', 'dist/c-JQ4FZM4V.js', 'dist/c-Z72JYH2Z.js', 'dist/c-7HOKJMSA.js', 'dist/c-FMTZMHH4.js', 'dist/c-AGJP3ULZ.js', 'dist/c-VMW22U5U.js', 'dist/c-QYSXC5ND.js', 'dist/c-SVLW2SKR.js', 'dist/c-YPAMU3QR.js', 'dist/c-XTFMTXRD.js', 'dist/c-PTOCIWXP.js', 'dist/c-ZKXEEWUN.js', 'dist/c-7GDHVJFF.js', 'dist/c-JMEGUM63.js', 'dist/c-TOGEX55R.js', 'dist/c-SP5V5OBA.js', 'dist/c-TH24ILGS.js', 'dist/c-S2RBC2XK.js', 'dist/c-4I24YRUX.js', 'dist/c-IP5Q5GZK.js', 'dist/c-6WFYYS5B.js', 'dist/c-OF62PNA6.js', 'dist/c-6C5S64QB.js', 'dist/c-AMTFLYBZ.js', 'dist/c-R7D632SR.js', 'dist/c-GAK7BZAX.js', 'dist/c-UPDKLJKM.js', 'dist/c-Q3ILZ3TB.js', 'dist/c-RAWSLJTP.js', 'dist/c-HLI2D6PQ.js', 'dist/c-P2I7QO4O.js', 'dist/c-CK5QE5GP.js', 'dist/c-JEOOQGXG.js', 'dist/c-5PBSTPAN.js', 'dist/c-BXMLEZX2.js', 'dist/c-KHKPHBLR.js', 'dist/c-SJA2RGAD.js', 'dist/c-VVMWXTQW.js', 'dist/c-VMBK2A5E.js', 'dist/c-3FO4GQVF.js', 'dist/c-KOOAIBCP.js', 'dist/c-F3KY3ARF.js', 'dist/c-T6BHKCCD.js', 'dist/c-MP5PICY3.js', 'dist/c-YUSPQDB7.js', 'dist/c-76INFA4G.js', 'dist/c-6CY45YST.js', 'dist/c-YYQNIDRG.js', 'dist/c-U523DFQD.js', 'dist/c-7YWHF3CM.js', 'dist/c-HYK5DXNX.js', 'dist/c-665R4KGL.js', 'dist/c-JMEXKTV3.js', 'dist/c-5RVRIKO6.js', 'dist/c-KBW3L2JN.js', 'dist/c-GJBRZGHR.js', 'dist/c-WOVVKFA3.js', 'dist/c-5PNIXUK6.js', 'dist/c-4EGXLHIM.js', 'dist/c-KWZYON5J.js', 'dist/c-INTWZFUU.js', 'dist/c-OHVZEFGF.js', 'dist/c-VO4RXAOZ.js', 'dist/c-RYJJFZDV.js', 'dist/c-2CBK3ZDC.js', 'dist/c-ZHPGUWVY.js', 'dist/c-ZSPEYPPW.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
