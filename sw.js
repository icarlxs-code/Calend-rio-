/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-g2ytxkci'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...['arte-aprovada.png','olhos.png','expressoes.png','placa.webp','repouso.webp','mao-solta.webp','repouso-com-rosto.webp','rig.json',...Array.from({length:6},(_,n)=>'mao-v1-'+n+'.mesh')].map((p) => 'assets/mascot/original/' + p), 'assets/mascot/rig/layout.json',
  ...['corpo','olho-l','olho-r','pupila-l','pupila-r','sob-l','sob-r','pe-l','pe-r',
    ...['fechada','aberta','riso','a','e','o','oo','beijo','tristinha','choro','grito','lingua','dentes','cerrado','canto'].map((m) => 'boca-' + m),
    ...['baixo','cima','aberto'].flatMap((p) => ['l','r'].map((l) => 'braco-' + p + '-' + l)),
  ].map((p) => `assets/mascot/rig/${p}.webp`),
  ...['corpo', 'olho', 'pupila', 'sob-l', 'sob-r'].map((p) => `assets/mascot/refinado/${p}.webp`),
  ...['base', 'olho-l', 'olho-r', 'pupila-l', 'pupila-r', 'sob-l', 'sob-r', 'boca'].map((p) => `assets/mascot/icone/${p}.png`),
  'assets/mascot/icone/layout.json',
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-V55BM6FM.js', 'dist/c-KUHP6G54.js', 'dist/c-SKLX5MQE.js', 'dist/c-WZ6PJKKA.js', 'dist/c-6FDJOMTT.js', 'dist/c-B7B5AJ2H.js', 'dist/c-OWFTUSNX.js', 'dist/c-WACM4JW7.js', 'dist/c-TF655CI3.js', 'dist/c-HJPK5WVV.js', 'dist/c-DE3UAQGY.js', 'dist/c-C6XSWM26.js', 'dist/c-CHTLZHUY.js', 'dist/c-T7RBWDCA.js', 'dist/c-YR2PIMJK.js', 'dist/c-6X5FODFC.js', 'dist/c-BHCJ44PC.js', 'dist/c-G4C3XL3K.js', 'dist/c-VNWOKB7B.js', 'dist/c-HF5AJFVW.js', 'dist/c-GDIQ7HLQ.js', 'dist/c-S7CJ7ORD.js', 'dist/c-UUW3Y7XN.js', 'dist/c-6FMCW4WB.js', 'dist/c-O7NA3OQA.js', 'dist/c-DYUUX4HD.js', 'dist/c-YUND56LX.js', 'dist/c-RJJ23GZK.js', 'dist/c-EKXEW3NR.js', 'dist/c-XWKQ6VUR.js', 'dist/c-XARIZXMQ.js', 'dist/c-MFGTCLMV.js', 'dist/c-LXEZGJGU.js', 'dist/c-FT26MBE4.js', 'dist/c-AUG6JZ6B.js', 'dist/c-YHBTHFK7.js', 'dist/c-O4UYN7DZ.js', 'dist/c-FQ6GPPJ7.js', 'dist/c-WX45Y2AE.js', 'dist/c-J2HVGXST.js', 'dist/c-SSLZDLCP.js', 'dist/c-TXEBWKIE.js', 'dist/c-2WZX64RK.js', 'dist/c-7CE4VNOX.js', 'dist/c-ESL5JOU6.js', 'dist/c-3JJHNY5P.js', 'dist/c-JQHNEGQF.js', 'dist/c-UPYXR4SC.js', 'dist/c-V2LHE2Z7.js', 'dist/c-CHCDCJW2.js', 'dist/c-V7B4CUQS.js', 'dist/c-W5NF626K.js', 'dist/c-MCTBPCEY.js', 'dist/c-4Z7A6PF5.js', 'dist/c-I75AAJN7.js', 'dist/c-ZLJKPEGV.js', 'dist/c-EW67SBJI.js', 'dist/c-5CUKB5EJ.js', 'dist/c-7W2Z4NQO.js', 'dist/c-PPH6C2IN.js', 'dist/c-LM74LPL5.js', 'dist/c-FHDM5HGW.js', 'dist/c-RMWJFQEP.js', 'dist/c-AK3RKYXK.js', 'dist/c-URPXMR7Y.js', 'dist/c-JFG5WEKQ.js', 'dist/c-GWEXYULZ.js', 'dist/c-S6TI37C3.js', 'dist/c-SWN5EBOK.js', 'dist/c-LUEAZUHU.js', 'dist/c-LKKSGMUA.js', 'dist/c-RWITV2XG.js', 'dist/c-6RNASYQA.js', 'dist/c-QTSM6R6G.js', 'dist/c-DVRVQQYQ.js', 'dist/c-4UGUEIV5.js', 'dist/c-2QUOIC7S.js', 'dist/c-CAXW5AN2.js', 'dist/c-LFLSIHYR.js', 'dist/c-O5QZTFBM.js', 'dist/c-RGSLAURO.js', 'dist/c-4HN4KXMC.js', 'dist/c-UB5WUCHJ.js', 'dist/c-6X3FHFCL.js', 'dist/c-L42KPBO4.js', 'dist/c-TFLNG6S5.js', 'dist/c-TDWVTRW6.js', 'dist/c-IEQ2MZS3.js', 'dist/c-U6P2WJX4.js', 'dist/c-ROGFKDFX.js', 'dist/c-P5QHSLHI.js', 'dist/c-XW4WRJTX.js', 'dist/c-WTWLW4RC.js', 'dist/c-3KFRMEP5.js', 'dist/c-HCMNEVAG.js', 'dist/c-ABGP3BAU.js', 'dist/c-BJZZUYMP.js', 'dist/c-GJYOBGSN.js', 'dist/c-YC6ED2ZU.js', 'dist/c-HFT2T4GG.js', 'dist/c-FA2X22UN.js', 'dist/c-RN2A3LX3.js', 'dist/c-KVQNYZBA.js', 'dist/c-CGJ6SQC2.js', 'dist/c-HRBEBLYH.js', 'dist/c-T6JIBN45.js', 'dist/c-UAPZIYN5.js', 'dist/c-5ZYSTC6W.js', 'dist/a-G2YTXKCI.js', 'dist/c-RKZU7YKE.js', 'dist/c-YO6ISZYD.js', 'dist/c-H3KEUHZ5.js', 'dist/c-QJMON3RA.js', 'dist/c-QYFRBYOL.js', 'dist/c-W7QT7RCN.js', 'dist/c-IH3MMIZA.js', 'dist/c-BSDSH4NB.js', 'dist/c-YKPDUHRH.js', 'dist/c-TJVDBLIT.js', 'dist/c-IVF4C2LI.js', 'dist/c-RDCK2DFJ.js', 'dist/c-NOIKA5RN.js', 'dist/c-GXLEURSU.js', 'dist/c-XGK22QCP.js', 'dist/c-DAUMES2D.js', 'dist/c-FQ3DTYVO.js', 'dist/c-RCYN4B3I.js', 'dist/c-ZIX3YAA5.js', 'dist/c-NNR3INTD.js', 'dist/c-3MDRZBYN.js', 'dist/c-5POX7LF4.js', 'dist/c-G55GALCH.js', 'dist/c-EUT5D6HL.js', 'dist/c-QMKKCBTL.js', 'dist/c-XYARYTBE.js', 'dist/c-IFNWJNGY.js', 'dist/c-FUQCWECW.js', 'dist/c-VUCNCNH3.js', 'dist/c-MD223K7U.js', 'dist/c-DDRHSFDO.js', 'dist/c-XLEXKK7T.js', 'dist/c-WGNCE5KA.js', 'dist/c-X3MTA5YL.js', 'dist/c-472ZGVUR.js', 'dist/c-USTCPCWL.js', 'dist/c-EWVP3RVS.js', 'dist/c-FCTLCLE7.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-AKYTEZSQ.js', 'dist/c-Q6I7IEDH.js', 'dist/c-4YYNUUQK.js', 'dist/c-7XBANITS.js', 'dist/c-3GYRQRYU.js', 'dist/c-QTPAINSC.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-POMDRGUV.js', 'dist/c-4BUBZSTT.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-ZOPWICBS.js', 'dist/c-ZRGU342K.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-LWS5CQYU.js', 'dist/c-UJWH5ZM2.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-5PPQBV4H.js', 'dist/c-UXGMFHLN.js', 'dist/c-QIEEJV4Z.js', 'dist/c-IEC476XV.js', 'dist/c-HLNHGPXW.js', 'dist/c-546XLB4Q.js', 'dist/c-ZFGQPXW7.js', 'dist/c-EA2CJ42L.js', 'dist/c-SZNA35FC.js', 'dist/c-RYCSG4DG.js', 'dist/c-3YR3BBEZ.js', 'dist/c-EWJ6IDRD.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-DUKZZMA5.js', 'dist/c-TIOICNZZ.js', 'dist/c-LWLGXJCY.js', 'dist/c-4GBEXAXR.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/lembra/maos.js', 'js/lembra/vivo.js', 'js/lembra/atuacao.js', 'js/lembra/face-natural.js', 'js/lembra/pele-volumetrica.js', 'js/lembra/bracos-pose.js', 'js/lembra/bracos-gpu.js', 'js/lembra/original.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
  if (/\/(media\/emblemas|assets\/mascot|assets\/fundos|assets\/stories|media\/marca|media\/org)\//.test(url.pathname)) {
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
