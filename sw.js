/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-xbze4aqp'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-N4FEE6Y6.js', 'dist/c-KJCBWHIM.js', 'dist/c-VJSOCBZX.js', 'dist/c-3R34GEEM.js', 'dist/c-VK5K43IH.js', 'dist/c-QJDUBHE5.js', 'dist/c-HPFU5EEY.js', 'dist/c-7G4J267L.js', 'dist/c-NTWRPFXL.js', 'dist/c-N5FSQAUI.js', 'dist/c-U7R3FNIF.js', 'dist/c-KOOJPYRB.js', 'dist/c-JBBHKOKQ.js', 'dist/c-5RH2U346.js', 'dist/c-56G2RYFW.js', 'dist/c-VALYTBYB.js', 'dist/c-XJYCH55V.js', 'dist/c-Y2EI5WU2.js', 'dist/c-SZ3A3MBM.js', 'dist/c-LCYYGPTR.js', 'dist/c-6JXWCV6A.js', 'dist/c-DKZXO7YK.js', 'dist/c-67EKP4LQ.js', 'dist/c-RX4JHHYI.js', 'dist/c-ACPB4EO3.js', 'dist/c-SINVZ6GB.js', 'dist/c-V3SRU2GU.js', 'dist/c-VWKMHWNG.js', 'dist/c-2V55DQP2.js', 'dist/c-6VFNIDTV.js', 'dist/c-7ZCBN37U.js', 'dist/c-WMPSJHXQ.js', 'dist/c-VBYEB4LL.js', 'dist/c-Y5JWAEV7.js', 'dist/c-S2PHD2JW.js', 'dist/c-4P4KGZBH.js', 'dist/c-AYT3GT2H.js', 'dist/c-ZGAGGA3B.js', 'dist/c-NZMFMZSS.js', 'dist/c-IC24UQ4P.js', 'dist/c-55SQINTK.js', 'dist/c-2QDVQQGS.js', 'dist/c-EIMWBCWL.js', 'dist/c-OJ42F7X4.js', 'dist/c-UAD5KFBL.js', 'dist/c-UG45F4SB.js', 'dist/c-DULMVQAH.js', 'dist/c-GZ3NLHJ7.js', 'dist/c-GKTV24TU.js', 'dist/c-ZIK6K4XG.js', 'dist/c-SVPZZJSC.js', 'dist/c-BLRGBP6F.js', 'dist/c-O6Q5XCCV.js', 'dist/c-G2EW25OK.js', 'dist/c-I75AAJN7.js', 'dist/c-FLBREJIM.js', 'dist/c-EE7B2XAH.js', 'dist/c-EYEIP6X2.js', 'dist/c-IRDYNRLL.js', 'dist/c-FANNVWM3.js', 'dist/c-LM74LPL5.js', 'dist/c-MRUFGA6P.js', 'dist/c-EHXPGMRA.js', 'dist/c-KJZKTYAZ.js', 'dist/c-URPXMR7Y.js', 'dist/c-4BDLXCI5.js', 'dist/c-BJTBH45K.js', 'dist/c-RCZS4ETU.js', 'dist/c-BEWQWPPC.js', 'dist/c-RWRPPAYI.js', 'dist/c-LKKSGMUA.js', 'dist/c-SFCHL3BJ.js', 'dist/c-WUAGVVGH.js', 'dist/c-WL4NGZSY.js', 'dist/c-O4TLUPET.js', 'dist/c-YYE4Q2AH.js', 'dist/c-3WV64FUA.js', 'dist/c-JPPWVMWQ.js', 'dist/c-2TTVSZOU.js', 'dist/c-RYNJQWXU.js', 'dist/c-RGSLAURO.js', 'dist/c-EJQGXUTJ.js', 'dist/c-W2YMIZTO.js', 'dist/c-4LS4GBE5.js', 'dist/c-5VZV7ITF.js', 'dist/c-7ZOTJQXR.js', 'dist/c-7DSFH2O7.js', 'dist/c-DHFGZQSL.js', 'dist/c-ANFWMSRC.js', 'dist/c-326KFS64.js', 'dist/c-D7JPPAAJ.js', 'dist/c-JJTO7C4B.js', 'dist/c-HFWPBCBQ.js', 'dist/c-GFJIDNM4.js', 'dist/c-FSVVI5OB.js', 'dist/c-JYVUV3EK.js', 'dist/c-SVUHX6JL.js', 'dist/c-GJYOBGSN.js', 'dist/c-6K5N42F4.js', 'dist/c-3RQ4IOTM.js', 'dist/c-EMO2ZC4U.js', 'dist/c-R5VOX5KU.js', 'dist/c-BBBW7IR6.js', 'dist/c-IR77JQ2F.js', 'dist/c-H7AEWVGL.js', 'dist/c-LZ7IWLU5.js', 'dist/c-EWPQJGY4.js', 'dist/c-Z5ALHTHT.js', 'dist/a-XBZE4AQP.js', 'dist/c-6GJGLPXK.js', 'dist/c-I2F5ALQX.js', 'dist/c-I5Q7EEI5.js', 'dist/c-QJMON3RA.js', 'dist/c-FTTIFFVJ.js', 'dist/c-5DJWNLPS.js', 'dist/c-SDYWXH32.js', 'dist/c-UT5FSKZN.js', 'dist/c-5GURCSGY.js', 'dist/c-I4UQSUEY.js', 'dist/c-25N43XCP.js', 'dist/c-NIPPLPFJ.js', 'dist/c-Q223BJCM.js', 'dist/c-GXLEURSU.js', 'dist/c-YGRYO5JT.js', 'dist/c-2IC5IWD2.js', 'dist/c-FQ3DTYVO.js', 'dist/c-DUGI5NUV.js', 'dist/c-ZIX3YAA5.js', 'dist/c-JER3N63O.js', 'dist/c-GOB3VPD6.js', 'dist/c-IBXJG7SO.js', 'dist/c-G55GALCH.js', 'dist/c-K7Y2GV33.js', 'dist/c-HPQKVJLI.js', 'dist/c-RPWZAY3K.js', 'dist/c-IFNWJNGY.js', 'dist/c-TCPUEJJG.js', 'dist/c-CNF7VZRJ.js', 'dist/c-MD223K7U.js', 'dist/c-B24QSNAZ.js', 'dist/c-XLEXKK7T.js', 'dist/c-RUVTDPLV.js', 'dist/c-57FX26TD.js', 'dist/c-26NQIJ3Q.js', 'dist/c-6BWMWNJF.js', 'dist/c-EWVP3RVS.js', 'dist/c-UEUDKCYP.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-ZS52DDHW.js', 'dist/c-Q6I7IEDH.js', 'dist/c-X3HWOZ76.js', 'dist/c-ASDQOCF7.js', 'dist/c-KC2KVDAI.js', 'dist/c-77G7L6N3.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-PXRGEPBT.js', 'dist/c-TMVKQ25C.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-Q3T6Z64O.js', 'dist/c-MW6TV3VR.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-54AYNENM.js', 'dist/c-MXSJTJ3D.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-KJOKAUSC.js', 'dist/c-MN2BJOUY.js', 'dist/c-6J3X4CNS.js', 'dist/c-IEC476XV.js', 'dist/c-OSN7VV6B.js', 'dist/c-7I7E2775.js', 'dist/c-DSXSOT4R.js', 'dist/c-53XZRAV4.js', 'dist/c-QUI4GS6J.js', 'dist/c-Q5LBGMGU.js', 'dist/c-3YR3BBEZ.js', 'dist/c-JUJEZRAD.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-P5L6NY7S.js', 'dist/c-TIOICNZZ.js', 'dist/c-OORQFLPA.js', 'dist/c-3YD7IUJH.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/lembra/maos.js', 'js/lembra/vivo.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
  if (/\/(media\/emblemas|assets\/mascot|assets\/fundos|assets\/stories|media\/marca)\//.test(url.pathname)) {
    e.respondWith(caches.open(MEDIA).then((c) => c.match(e.request, { ignoreSearch: true }).then((hit) => {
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
