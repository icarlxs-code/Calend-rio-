/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-wcrzmfpa'/*CACHE*/;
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
  /*FILES*/ 'dist/c-D7PFNRQX.js', 'dist/c-PR2W4KIC.js', 'dist/c-CEMN2AEG.js', 'dist/c-YVPWTWT5.js', 'dist/c-4LJPRWR6.js', 'dist/c-2ZBSXT4V.js', 'dist/c-LICS3R4E.js', 'dist/c-GJ5CIBOI.js', 'dist/c-4TAKQJG7.js', 'dist/c-QXDTCVPW.js', 'dist/c-BVOHLVZA.js', 'dist/c-BOCM6TEV.js', 'dist/c-GHS6P7K2.js', 'dist/c-MOLGY27A.js', 'dist/c-RR3IG5ID.js', 'dist/c-XU5GZFUI.js', 'dist/c-ZIV4AVHY.js', 'dist/c-GWPE5SAP.js', 'dist/c-E67NYC5B.js', 'dist/c-3RWIRMVB.js', 'dist/c-M4H32BFA.js', 'dist/c-SXOBVCOW.js', 'dist/c-GFGDU4OP.js', 'dist/c-UBNVLRSU.js', 'dist/c-EJSVK6DY.js', 'dist/c-MG2BFPRU.js', 'dist/c-NJSE7YKL.js', 'dist/c-4NSWDBP4.js', 'dist/c-M7EF356S.js', 'dist/c-C3BAHAAZ.js', 'dist/c-NVAIW666.js', 'dist/c-HQW232LC.js', 'dist/c-SLHDOEMG.js', 'dist/c-3TTEC6NZ.js', 'dist/c-ENMZ5RQX.js', 'dist/c-FM3C7L7U.js', 'dist/c-BKRU7OMX.js', 'dist/c-7U25HCGO.js', 'dist/c-T6C3LPTO.js', 'dist/c-64NCQ3FM.js', 'dist/c-FDQSQSVZ.js', 'dist/c-77SD6UOH.js', 'dist/c-7NCGNPBZ.js', 'dist/c-6YWQ6ULW.js', 'dist/c-HRDHF3WM.js', 'dist/c-SPJQZKMD.js', 'dist/c-EKXQOINK.js', 'dist/c-ABAANK4V.js', 'dist/c-KBJ3TDHS.js', 'dist/c-RZY5UMMH.js', 'dist/c-RGSLAURO.js', 'dist/c-IEC476XV.js', 'dist/c-44ILT4WZ.js', 'dist/c-AFEWKEXN.js', 'dist/c-TPFT4TO7.js', 'dist/c-DMBCU4T4.js', 'dist/c-GQO3ELGM.js', 'dist/c-65PP3E32.js', 'dist/c-46B7XHT4.js', 'dist/c-WN7LPMOD.js', 'dist/c-WWR43E7O.js', 'dist/c-6HCV64ZB.js', 'dist/c-GOW2WR6T.js', 'dist/c-4QDABXMK.js', 'dist/c-QHITACUP.js', 'dist/c-CFLNGOGZ.js', 'dist/c-GJYOBGSN.js', 'dist/c-QKT5L2Y7.js', 'dist/c-SLMPWGF3.js', 'dist/c-GWZCUFVB.js', 'dist/c-PKPVII7E.js', 'dist/c-A44VEU7D.js', 'dist/c-I75AAJN7.js', 'dist/c-LEJB3YT4.js', 'dist/c-ZVM5NGNQ.js', 'dist/c-WHSJHNN5.js', 'dist/c-BGHA7TMP.js', 'dist/c-QPVLK7AP.js', 'dist/c-UOC4EYX3.js', 'dist/c-MYIV4MZS.js', 'dist/c-URPXMR7Y.js', 'dist/c-RRABO5HK.js', 'dist/c-QXVX3O4J.js', 'dist/c-PIFUTSYK.js', 'dist/c-ZFQA5I7F.js', 'dist/c-LOFOPIGF.js', 'dist/c-ZC5HKWZE.js', 'dist/c-PB5C2QHU.js', 'dist/c-S5UEBRJM.js', 'dist/c-TVJNKB2I.js', 'dist/c-IE4BMKSF.js', 'dist/c-5WOERLSW.js', 'dist/c-U5LAUJMB.js', 'dist/c-54SGGJTP.js', 'dist/c-QBBXNJUH.js', 'dist/c-WWP6OZ4U.js', 'dist/c-VHPMMF4N.js', 'dist/c-FWFMFNWN.js', 'dist/c-Y7UJ4UWB.js', 'dist/c-7W76SCGD.js', 'dist/c-RNK7JFHD.js', 'dist/c-UKGPMQ44.js', 'dist/c-DP6VJOF6.js', 'dist/c-BA7BDRWE.js', 'dist/c-YELISQFT.js', 'dist/c-X57ZSRYE.js', 'dist/c-M7SAJXVC.js', 'dist/c-LJOXQ2MC.js', 'dist/c-JULEHKAS.js', 'dist/c-R67ESVA5.js', 'dist/c-Y7FXQIR3.js', 'dist/c-IJOGXOFS.js', 'dist/c-RELNR53A.js', 'dist/c-WDRTBSRY.js', 'dist/c-53BA6EJY.js', 'dist/c-LVLBLOSS.js', 'dist/c-ZYG7JAG5.js', 'dist/c-NOXGY3X4.js', 'dist/c-MWUGPTN5.js', 'dist/c-OEHLGFG7.js', 'dist/c-N3F654CI.js', 'dist/c-FNXBBI36.js', 'dist/c-VDBIW6L4.js', 'dist/c-NAK77DL7.js', 'dist/c-6GSA4FVK.js', 'dist/c-CMDE4EIW.js', 'dist/c-NWITZKU3.js', 'dist/a-WCRZMFPA.js', 'dist/c-QTZ5VCVB.js', 'dist/c-Y4LSS66X.js', 'dist/c-QOJOTZON.js', 'dist/c-4R2LRZLO.js', 'dist/c-4GMDOPCM.js', 'dist/c-GOUPFG7U.js', 'dist/c-7NWULK44.js', 'dist/c-EVW542FL.js', 'dist/c-FQ3DTYVO.js', 'dist/c-NXBECTSC.js', 'dist/c-25KJJXKO.js', 'dist/c-T4PMOZNH.js', 'dist/c-3VXUPSNZ.js', 'dist/c-6NX4VA7H.js', 'dist/c-MIRM4K6U.js', 'dist/c-WG2IBPRP.js', 'dist/c-EZP4RJU6.js', 'dist/c-QXVR47Y5.js', 'dist/c-VDG4UNXW.js', 'dist/c-KYANLZZD.js', 'dist/c-44Z57ZPE.js', 'dist/c-C2NUTSCM.js', 'dist/c-LNJXL6WO.js', 'dist/c-IFNWJNGY.js', 'dist/c-XCH3G57D.js', 'dist/c-QJI5VJTW.js', 'dist/c-MD223K7U.js', 'dist/c-O6YED4IF.js', 'dist/c-JKSCRSKR.js', 'dist/c-IS75T6ES.js', 'dist/c-SGDD4XKI.js', 'dist/c-RVIRNNTQ.js', 'dist/c-Y5A3L5ZR.js', 'dist/c-OJLTTHVJ.js', 'dist/c-G55GALCH.js', 'dist/c-BFUOPL4Z.js', 'dist/c-GXLEURSU.js', 'dist/c-MTWOTAQ5.js', 'dist/c-DHKEIVYR.js', 'dist/c-FLTVK3DW.js', 'dist/c-PPBDSIVS.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-XLEXKK7T.js', 'dist/c-EWVP3RVS.js', 'dist/c-EPEQKN57.js', 'dist/c-MKK4QKQQ.js', 'dist/c-GIMIKZAL.js', 'dist/c-YIHK43HO.js', 'dist/c-Q6I7IEDH.js', 'dist/c-UQW2MLCQ.js', 'dist/c-5FO2PKLZ.js', 'dist/c-JCPL56B4.js', 'dist/c-FOS5HVGU.js', 'dist/c-MQY5WOZI.js', 'dist/c-FJWD3IX2.js', 'dist/c-BOJ34ILL.js', 'dist/c-TNT2WQ7H.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-G7CQO6GE.js', 'dist/c-WWZ2OSE7.js', 'dist/c-BMRNHIJS.js', 'dist/c-UTKF3S5R.js', 'dist/c-IV3QKK7Y.js', 'dist/c-N4DAQMAR.js', 'dist/c-NQDULAB5.js', 'dist/c-T65TAB7E.js', 'dist/c-2KJV6TRI.js', 'dist/c-CIEJVWQB.js', 'dist/c-RICAUSDB.js', 'dist/c-GRVRJIUM.js', 'dist/c-MT7NLNAE.js', 'dist/c-C4ASTMSR.js', 'dist/c-3YR3BBEZ.js', 'dist/c-I6Q3VLII.js', 'dist/c-2WBA5YRS.js', 'dist/c-BR5BDOS2.js', 'dist/c-MTYC5WVO.js', 'dist/c-UOK7EK4R.js', 'dist/c-MNNOH5CT.js', 'dist/c-N4RZIQK2.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-5ABGNDOY.js', 'dist/c-SZ6DXJEA.js', 'dist/c-EYEOPBI3.js', 'dist/c-VHRTINX4.js', 'dist/c-IBSR3HC7.js', 'dist/c-CHKGOPNJ.js', 'dist/c-AGYK2VZL.js', 'dist/c-FCDYVDU5.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
