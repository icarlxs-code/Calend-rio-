/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-vovd4k32'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-YRVXWR7Z.js', 'dist/c-NCN5BETH.js', 'dist/c-AFNJXGXB.js', 'dist/c-4UOGREDI.js', 'dist/c-O7SUKCQC.js', 'dist/c-WHIJKHKR.js', 'dist/c-5CKVY4PN.js', 'dist/c-LOVDH6NC.js', 'dist/c-4IVJV76O.js', 'dist/c-L6PFS4TN.js', 'dist/c-XTBOP557.js', 'dist/c-E5TIRI56.js', 'dist/c-22C2YQYR.js', 'dist/c-DMI3ZQNR.js', 'dist/c-ESXQTJEL.js', 'dist/c-NQLDUC2T.js', 'dist/c-6NAYCWSU.js', 'dist/c-TEZ5N3V3.js', 'dist/c-VRAW7RJC.js', 'dist/c-NFMPVDXC.js', 'dist/c-O5DEGU6R.js', 'dist/c-POJYYOH3.js', 'dist/c-T5NPIXBJ.js', 'dist/c-U4QENN6F.js', 'dist/c-Q2NNCC5W.js', 'dist/c-7F3KI6D6.js', 'dist/c-QTD5DN2M.js', 'dist/c-N4J2655L.js', 'dist/c-D34XIN2B.js', 'dist/c-RLPIDDNF.js', 'dist/c-YWSBEFIY.js', 'dist/c-NJB7IQUS.js', 'dist/c-UWIIOMNW.js', 'dist/c-PC4BAXNF.js', 'dist/c-7LJXE2U6.js', 'dist/c-JXUBBQ42.js', 'dist/c-CRPJL2BZ.js', 'dist/c-5BFHNIFT.js', 'dist/c-354MSTZY.js', 'dist/c-KX77X5TR.js', 'dist/c-2M3WBR7V.js', 'dist/c-KHQXUICA.js', 'dist/c-5MTM5D7W.js', 'dist/c-VXMOHZGP.js', 'dist/c-ZBS2AE6T.js', 'dist/c-4QHFBQPA.js', 'dist/c-G7YYJ2TS.js', 'dist/c-7M2YZKYX.js', 'dist/c-HDGJ2CT2.js', 'dist/c-Z36HDJSA.js', 'dist/c-24EFDOBS.js', 'dist/c-E6DBUZOQ.js', 'dist/c-QMQ23YQG.js', 'dist/c-AWZ5SD72.js', 'dist/c-I75AAJN7.js', 'dist/c-SCBZ7ZY5.js', 'dist/c-4R4MVEAQ.js', 'dist/c-V6BCLDXB.js', 'dist/c-E3APA4GM.js', 'dist/c-GUTORX2S.js', 'dist/c-LM74LPL5.js', 'dist/c-4IWCUMHV.js', 'dist/c-QE6KIBJH.js', 'dist/c-FK5XI3AZ.js', 'dist/c-URPXMR7Y.js', 'dist/c-GZ3MGEWF.js', 'dist/c-ZQ745WTR.js', 'dist/c-LQRYTOTW.js', 'dist/c-4IS6XSGO.js', 'dist/c-H76ILCCX.js', 'dist/c-LKKSGMUA.js', 'dist/c-3BD3LLG4.js', 'dist/c-264Y27JA.js', 'dist/c-SQ7LDYBK.js', 'dist/c-5M4EATXK.js', 'dist/c-UGKEJEY6.js', 'dist/c-ZKIO2VKU.js', 'dist/c-BJETX24I.js', 'dist/c-NH42H6MY.js', 'dist/c-ZB7ALNFE.js', 'dist/c-RGSLAURO.js', 'dist/c-DEFING3B.js', 'dist/c-3AN5CTBH.js', 'dist/c-4ZELIX22.js', 'dist/c-KPN52RKI.js', 'dist/c-ZZKZLA6P.js', 'dist/c-O6H3ILBN.js', 'dist/c-PY4LHXRS.js', 'dist/c-K4IUI5SC.js', 'dist/c-FJHJ323B.js', 'dist/c-MD36Z7MX.js', 'dist/c-2VPBYXSS.js', 'dist/c-KQ2EHQKF.js', 'dist/c-ZHCA357C.js', 'dist/c-VWQC2TA5.js', 'dist/c-FON66VL4.js', 'dist/c-SFFEL7NN.js', 'dist/c-GJYOBGSN.js', 'dist/c-BPTDRL2O.js', 'dist/c-NNUPR5ZN.js', 'dist/c-CXZ4JZLG.js', 'dist/c-J6AJCDK7.js', 'dist/c-RRLCUP56.js', 'dist/c-2WVDOTSM.js', 'dist/c-ASFC35QN.js', 'dist/c-BC66NT5K.js', 'dist/c-ACU6OLPP.js', 'dist/c-2MKI6QUC.js', 'dist/a-VOVD4K32.js', 'dist/c-TQ4ZJZNV.js', 'dist/c-N5IFFJRP.js', 'dist/c-A3RXXOP5.js', 'dist/c-QJMON3RA.js', 'dist/c-6N6KQIBJ.js', 'dist/c-TLDPOLUQ.js', 'dist/c-2BQSYVJ6.js', 'dist/c-JHRIRWQU.js', 'dist/c-Z44576HR.js', 'dist/c-PMPBVUC2.js', 'dist/c-WY2LAZY5.js', 'dist/c-YX4XIG4Q.js', 'dist/c-HOUT2VDL.js', 'dist/c-GXLEURSU.js', 'dist/c-3ZFT3URS.js', 'dist/c-DCPRAR6W.js', 'dist/c-FQ3DTYVO.js', 'dist/c-DGTCRJNO.js', 'dist/c-ZIX3YAA5.js', 'dist/c-HPKDMEFC.js', 'dist/c-DR3O4Z3A.js', 'dist/c-3UI6HFWI.js', 'dist/c-G55GALCH.js', 'dist/c-VMURO4SS.js', 'dist/c-BPX33OMN.js', 'dist/c-26DEH5TD.js', 'dist/c-IFNWJNGY.js', 'dist/c-IAXG5YZY.js', 'dist/c-SLPJJVRK.js', 'dist/c-MD223K7U.js', 'dist/c-JEIUJ64N.js', 'dist/c-XLEXKK7T.js', 'dist/c-ECTAKBHP.js', 'dist/c-F34OJQBL.js', 'dist/c-JERUKULW.js', 'dist/c-YJX63EVJ.js', 'dist/c-EWVP3RVS.js', 'dist/c-V6M2BFYN.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-5VQ3VOPH.js', 'dist/c-Q6I7IEDH.js', 'dist/c-MWGA7MJN.js', 'dist/c-MIKBK5VZ.js', 'dist/c-D27UGGXD.js', 'dist/c-3I3DYHWZ.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-423YN4IE.js', 'dist/c-AUXI5KIF.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-7Y6XHC74.js', 'dist/c-UMPQGLNA.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-THGCQDQ5.js', 'dist/c-LYXL6TIP.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-LYDJ5LOJ.js', 'dist/c-TBF6LU4A.js', 'dist/c-E3OV7G7V.js', 'dist/c-IEC476XV.js', 'dist/c-TCXWU5PN.js', 'dist/c-T7DYGRVM.js', 'dist/c-UP6M3FWJ.js', 'dist/c-SHLOETMZ.js', 'dist/c-G57YB67D.js', 'dist/c-FFI2YQSI.js', 'dist/c-3YR3BBEZ.js', 'dist/c-TJXTSOQ6.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-EISSCW5O.js', 'dist/c-TIOICNZZ.js', 'dist/c-OORQFLPA.js', 'dist/c-6G2ONG7V.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/lembra/maos.js', 'js/lembra/vivo.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
