/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-wukyjkqj'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-EZI46WRV.js', 'dist/c-KL7V5COI.js', 'dist/c-RMYMXR32.js', 'dist/c-W7AHQTSX.js', 'dist/c-HCEGLOI5.js', 'dist/c-DEFCIC6E.js', 'dist/c-FD4ZCPMZ.js', 'dist/c-DVWRAOFB.js', 'dist/c-YNK45D44.js', 'dist/c-CNTS5WBG.js', 'dist/c-3KMNRHCF.js', 'dist/c-FIVHIQSG.js', 'dist/c-OSSHJSKQ.js', 'dist/c-JMHWECIW.js', 'dist/c-ESXQTJEL.js', 'dist/c-R6IKBFLU.js', 'dist/c-LD5TIO3M.js', 'dist/c-GQJ6VJU6.js', 'dist/c-SSB77CGG.js', 'dist/c-N46TDG76.js', 'dist/c-CBB54NQJ.js', 'dist/c-GYAZ4KO4.js', 'dist/c-TU4XGMAQ.js', 'dist/c-LFNIYHAH.js', 'dist/c-6O7X7C57.js', 'dist/c-NKUY6ZJD.js', 'dist/c-47JNPGCF.js', 'dist/c-HGKM243M.js', 'dist/c-2YO4FZXC.js', 'dist/c-RI6BU724.js', 'dist/c-2FZNMZ2Y.js', 'dist/c-CI5WNKBV.js', 'dist/c-6N2SIPQK.js', 'dist/c-6E5RRYRS.js', 'dist/c-6SDE56EO.js', 'dist/c-6WE6WAOV.js', 'dist/c-6KLDRBQX.js', 'dist/c-XFAEIOIM.js', 'dist/c-BRTOODY5.js', 'dist/c-XNRDP5CP.js', 'dist/c-P7KL37NC.js', 'dist/c-54UNPUW7.js', 'dist/c-ZQYETP3A.js', 'dist/c-MBZ5ULQ4.js', 'dist/c-HCP2CEVN.js', 'dist/c-M5SYVJ2G.js', 'dist/c-IHWG5UBC.js', 'dist/c-GMRDBEX7.js', 'dist/c-L526BB2F.js', 'dist/c-XI24WXGP.js', 'dist/c-ZAIMJN3V.js', 'dist/c-XRGS4XY5.js', 'dist/c-F5AIQWRW.js', 'dist/c-C4PDAONC.js', 'dist/c-I75AAJN7.js', 'dist/c-BO7ZZC3G.js', 'dist/c-HRNCVOXP.js', 'dist/c-XICR2MXU.js', 'dist/c-4SBVB6ZF.js', 'dist/c-7C4A34P3.js', 'dist/c-LM74LPL5.js', 'dist/c-BEN3NWNE.js', 'dist/c-LJLZ34TV.js', 'dist/c-TZZP3WVA.js', 'dist/c-URPXMR7Y.js', 'dist/c-FS5BYJK6.js', 'dist/c-BDQV4UZL.js', 'dist/c-RWSKHL53.js', 'dist/c-54U4ETK3.js', 'dist/c-STPA43FQ.js', 'dist/c-LKKSGMUA.js', 'dist/c-QYLZB622.js', 'dist/c-ODFS4FGF.js', 'dist/c-OC3VE7F4.js', 'dist/c-I4IFOE62.js', 'dist/c-2QUN4WF3.js', 'dist/c-VXRETWFS.js', 'dist/c-RGIOJNQG.js', 'dist/c-STRA3FNR.js', 'dist/c-MAB4CPML.js', 'dist/c-RGSLAURO.js', 'dist/c-ZKSXBWMR.js', 'dist/c-OXHO23B5.js', 'dist/c-MKZU5NNS.js', 'dist/c-IOTV6I2R.js', 'dist/c-PSF4X2VK.js', 'dist/c-VBQ4IDCQ.js', 'dist/c-ZYE37Q7H.js', 'dist/c-25JFVZ46.js', 'dist/c-LA2TSLVW.js', 'dist/c-OMS3TTKD.js', 'dist/c-DO7VUA2Q.js', 'dist/c-PYDI55OL.js', 'dist/c-3B3BXDZ6.js', 'dist/c-SSNZNEWZ.js', 'dist/c-UPOHG2FG.js', 'dist/c-BSNLVVNH.js', 'dist/c-GJYOBGSN.js', 'dist/c-VMVEK6QS.js', 'dist/c-VD7C2GSI.js', 'dist/c-TJA47DO7.js', 'dist/c-MIIZCLGZ.js', 'dist/c-ZNO6X4EB.js', 'dist/c-2XLEELK3.js', 'dist/c-B6J3QIES.js', 'dist/c-IWVW4RZZ.js', 'dist/c-2PBCFFNM.js', 'dist/c-B4ZLXWCF.js', 'dist/a-WUKYJKQJ.js', 'dist/c-DRL7AXTA.js', 'dist/c-U4OGQI3K.js', 'dist/c-TGYBQSUG.js', 'dist/c-QJMON3RA.js', 'dist/c-WLQFWGO6.js', 'dist/c-7H66FKTT.js', 'dist/c-ONL5UHVK.js', 'dist/c-HA6E74BL.js', 'dist/c-6NTWGZEP.js', 'dist/c-EZ3LXUTN.js', 'dist/c-CRE6MHBA.js', 'dist/c-MIYCXTJ6.js', 'dist/c-6LWG7QOG.js', 'dist/c-GXLEURSU.js', 'dist/c-DTH4ESLH.js', 'dist/c-2JM5HB27.js', 'dist/c-FQ3DTYVO.js', 'dist/c-XT4PEEGI.js', 'dist/c-ZIX3YAA5.js', 'dist/c-B7LFZCTC.js', 'dist/c-LFOYZEXT.js', 'dist/c-7YVZRIWH.js', 'dist/c-G55GALCH.js', 'dist/c-FDU7IGNI.js', 'dist/c-RH6XRMCL.js', 'dist/c-NNINHQIB.js', 'dist/c-IFNWJNGY.js', 'dist/c-ZFODDZDO.js', 'dist/c-IGZKUK2M.js', 'dist/c-MD223K7U.js', 'dist/c-IFB4VKJY.js', 'dist/c-XLEXKK7T.js', 'dist/c-YUMGP4RZ.js', 'dist/c-Q2K4VOFS.js', 'dist/c-SQN57GNY.js', 'dist/c-JBG3R6R3.js', 'dist/c-EWVP3RVS.js', 'dist/c-ZVUPOXY4.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-XBAW6VUY.js', 'dist/c-Q6I7IEDH.js', 'dist/c-4XBDKTYZ.js', 'dist/c-DNOIIPRD.js', 'dist/c-PUHEBIYS.js', 'dist/c-BYWAO6CM.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-N5NJTNYS.js', 'dist/c-UD2BKBAV.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-WVSY6W4M.js', 'dist/c-ULY2KGI2.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-OI32ANSO.js', 'dist/c-PQ5YNXST.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-4DZRDF3Z.js', 'dist/c-X4KKAH3Y.js', 'dist/c-ZYMBKCVL.js', 'dist/c-IEC476XV.js', 'dist/c-MCZPY2IF.js', 'dist/c-PXHTCAVC.js', 'dist/c-6VOZKCA5.js', 'dist/c-IDJLCO4Z.js', 'dist/c-53TBZX7R.js', 'dist/c-J6KASP5Z.js', 'dist/c-3YR3BBEZ.js', 'dist/c-Y2MBH4OI.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-EISSCW5O.js', 'dist/c-TIOICNZZ.js', 'dist/c-OORQFLPA.js', 'dist/c-SDKYWPHN.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/lembra/maos.js', 'js/lembra/vivo.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
