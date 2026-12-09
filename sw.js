/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-kl3kqtfq'/*CACHE*/;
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
  /*FILES*/ 'dist/c-4LHLBGPI.js', 'dist/c-HV7KGOXW.js', 'dist/c-Y4BXMMPO.js', 'dist/c-FK44M5VQ.js', 'dist/c-CPKG4MN7.js', 'dist/c-RPFKCM76.js', 'dist/c-3KU5LQLE.js', 'dist/c-SEORXIFS.js', 'dist/c-PJHVX7Y5.js', 'dist/c-F7ITIMIA.js', 'dist/c-FBOHL22P.js', 'dist/c-YV6ZUA7R.js', 'dist/c-ZPEWGBLS.js', 'dist/c-CAOEH7AL.js', 'dist/c-M4LYXVDB.js', 'dist/c-2IW4Z62G.js', 'dist/c-G6DRSDA4.js', 'dist/c-XVH7QERV.js', 'dist/c-V6Z5PWBO.js', 'dist/c-77JLDCY6.js', 'dist/c-RPAPBNU2.js', 'dist/c-DK2KHNM6.js', 'dist/c-PHU7XAPM.js', 'dist/c-4JAURYNX.js', 'dist/c-X73CB4JT.js', 'dist/c-T2PTGKYR.js', 'dist/c-SZBR75ZU.js', 'dist/c-OKRTHLHA.js', 'dist/c-JNAOJQZZ.js', 'dist/c-66ZTQ4Z2.js', 'dist/c-OFQ24MWX.js', 'dist/c-44J4FONG.js', 'dist/c-JT2B3P2O.js', 'dist/c-3BIDKHJG.js', 'dist/c-2MC4SXJ5.js', 'dist/c-5UUUUVO4.js', 'dist/c-N6DYZRYB.js', 'dist/c-IN3BOHEB.js', 'dist/c-IXBOWSQ2.js', 'dist/c-MWQVMSAH.js', 'dist/c-D6XF5WTT.js', 'dist/c-73V4XRNF.js', 'dist/c-DWFF65MP.js', 'dist/c-ERL6CPDU.js', 'dist/c-LN5GHT4F.js', 'dist/c-WTWT7AZK.js', 'dist/c-GZDGKS3M.js', 'dist/c-LTHVRLDQ.js', 'dist/c-HZ3LEILQ.js', 'dist/c-NGR4MF2S.js', 'dist/c-RGSLAURO.js', 'dist/c-IEC476XV.js', 'dist/c-MK6X2SOU.js', 'dist/c-JT5BENMC.js', 'dist/c-QJBK77UV.js', 'dist/c-RMAPWWKX.js', 'dist/c-ISPWIWPA.js', 'dist/c-2GLAYFRR.js', 'dist/c-7MZHAPSN.js', 'dist/c-E3LRRJW4.js', 'dist/c-VIDK5CZK.js', 'dist/c-PKCA7M7W.js', 'dist/c-7S5FNXOL.js', 'dist/c-CRARY7LQ.js', 'dist/c-3A5KBOVN.js', 'dist/c-L77E74IL.js', 'dist/c-GJYOBGSN.js', 'dist/c-TL5JDXVD.js', 'dist/c-GAT6CKE6.js', 'dist/c-AQIOKFCS.js', 'dist/c-PKPVII7E.js', 'dist/c-TMCKHRNX.js', 'dist/c-I75AAJN7.js', 'dist/c-JRKYOTDL.js', 'dist/c-YHKE2BCZ.js', 'dist/c-JVIWQPKV.js', 'dist/c-6V2SOYIE.js', 'dist/c-M2KQDKPJ.js', 'dist/c-65EOBPVR.js', 'dist/c-VQKHAKFN.js', 'dist/c-URPXMR7Y.js', 'dist/c-XVYUHNK2.js', 'dist/c-XPP7AXQH.js', 'dist/c-GNUOOXG5.js', 'dist/c-WBTD3ITL.js', 'dist/c-4UOR3TJF.js', 'dist/c-6D52YXAI.js', 'dist/c-TSFACL6E.js', 'dist/c-CYONSTIL.js', 'dist/c-EEAGDYM7.js', 'dist/c-ISCKDQSY.js', 'dist/c-VVV57P6T.js', 'dist/c-KTEUF7EX.js', 'dist/c-IIIZ5J6H.js', 'dist/c-CZDMJXHD.js', 'dist/c-NSGKLHDV.js', 'dist/c-2YENTKBT.js', 'dist/c-NKL2PZIT.js', 'dist/c-R6RXJ7M3.js', 'dist/c-ZXOB6EM6.js', 'dist/c-VD7XUDEM.js', 'dist/c-UKGPMQ44.js', 'dist/c-7A4TG3UU.js', 'dist/c-IZ5AUGKR.js', 'dist/c-NJAAF2SC.js', 'dist/c-NJQQCZBO.js', 'dist/c-HHXBZ3XQ.js', 'dist/c-7FZY3W42.js', 'dist/c-75I7P5SA.js', 'dist/c-G45DVBAI.js', 'dist/c-UDMCIGEQ.js', 'dist/c-4ARNUWS3.js', 'dist/c-ARHKADWR.js', 'dist/c-6XEP5EFC.js', 'dist/c-R66R2BJP.js', 'dist/c-7V3V3SDX.js', 'dist/c-2GHWPPCS.js', 'dist/c-3PVTEQ2Z.js', 'dist/c-TYQ6G44Z.js', 'dist/c-2UB42FCM.js', 'dist/c-QZCPOK6X.js', 'dist/c-PE3EVAKI.js', 'dist/c-B34VTEIY.js', 'dist/c-CO5M7HJN.js', 'dist/c-WPZ5C2SQ.js', 'dist/c-N3GKV44W.js', 'dist/c-KTO422Q2.js', 'dist/a-KL3KQTFQ.js', 'dist/c-S3UWTLVY.js', 'dist/c-ERARMY5L.js', 'dist/c-MNN7747S.js', 'dist/c-IMQLW5AU.js', 'dist/c-HMQ7PMZD.js', 'dist/c-GOUPFG7U.js', 'dist/c-5ZFJDTRQ.js', 'dist/c-UFAJY7EF.js', 'dist/c-FQ3DTYVO.js', 'dist/c-JZZX3U2X.js', 'dist/c-25KJJXKO.js', 'dist/c-52S5R5VC.js', 'dist/c-UNX5WUTQ.js', 'dist/c-4KGFWWUV.js', 'dist/c-3S2MOUB3.js', 'dist/c-J2HWYJ62.js', 'dist/c-7GIJVG4O.js', 'dist/c-GTNGLWLZ.js', 'dist/c-KRZXW4D7.js', 'dist/c-X7SSHRVO.js', 'dist/c-G5AMRIXT.js', 'dist/c-EAZOURZE.js', 'dist/c-A3I35QW4.js', 'dist/c-IFNWJNGY.js', 'dist/c-IQIPQCVN.js', 'dist/c-4WEPM6G3.js', 'dist/c-MD223K7U.js', 'dist/c-3ETKNW7C.js', 'dist/c-JKSCRSKR.js', 'dist/c-YLIHVMRM.js', 'dist/c-Y2ZRGOU7.js', 'dist/c-WBLKHSPE.js', 'dist/c-2MTOSDHH.js', 'dist/c-D6RUIK43.js', 'dist/c-G55GALCH.js', 'dist/c-ZWWICDAV.js', 'dist/c-GXLEURSU.js', 'dist/c-LFWU5DL7.js', 'dist/c-JL6GMLCR.js', 'dist/c-4VDS74WI.js', 'dist/c-PPBDSIVS.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-XLEXKK7T.js', 'dist/c-EWVP3RVS.js', 'dist/c-EPEQKN57.js', 'dist/c-3PA5OFOT.js', 'dist/c-ZMQOAXNE.js', 'dist/c-YIHK43HO.js', 'dist/c-Q6I7IEDH.js', 'dist/c-QHEYHTMM.js', 'dist/c-CUOXW2YD.js', 'dist/c-ZKL6PN2M.js', 'dist/c-VO2ULS7X.js', 'dist/c-BXYIQIFX.js', 'dist/c-FJWD3IX2.js', 'dist/c-ZFX6E7PC.js', 'dist/c-Y6C5HOVB.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-G7CQO6GE.js', 'dist/c-WWZ2OSE7.js', 'dist/c-VLVOGWO2.js', 'dist/c-IVYZBDQF.js', 'dist/c-GB6RM262.js', 'dist/c-R3K6VOOC.js', 'dist/c-TFS5P2PN.js', 'dist/c-T65TAB7E.js', 'dist/c-VKQPOM4N.js', 'dist/c-CIEJVWQB.js', 'dist/c-RICAUSDB.js', 'dist/c-GRVRJIUM.js', 'dist/c-ZCJ4HJOA.js', 'dist/c-C4ASTMSR.js', 'dist/c-3YR3BBEZ.js', 'dist/c-ULGBCSMY.js', 'dist/c-2WBA5YRS.js', 'dist/c-BR5BDOS2.js', 'dist/c-MTYC5WVO.js', 'dist/c-SRVJFTH5.js', 'dist/c-FGXDFUG3.js', 'dist/c-TKB5PIO5.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-LQSMBHDU.js', 'dist/c-B3SUTPVM.js', 'dist/c-LCKX3NIL.js', 'dist/c-SDGX6XLI.js', 'dist/c-IBSR3HC7.js', 'dist/c-632C5ERP.js', 'dist/c-AGYK2VZL.js', 'dist/c-IV6RDSAT.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
