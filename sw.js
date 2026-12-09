/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-rsgzgsqo'/*CACHE*/;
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
  /*FILES*/ 'dist/c-PDCHT4G3.js', 'dist/c-GE4VFFRX.js', 'dist/c-3G7EF6BC.js', 'dist/c-6OAEQLA2.js', 'dist/c-BP3DBYWD.js', 'dist/c-PSW7JAPO.js', 'dist/c-WQVXO4F3.js', 'dist/c-PHCS42SE.js', 'dist/c-55JUMJGJ.js', 'dist/c-G7MUSLNT.js', 'dist/c-Q3FOJU2R.js', 'dist/c-TVGK2FLC.js', 'dist/c-ITSYJRHN.js', 'dist/c-CEKVKC3T.js', 'dist/c-53QUMLGH.js', 'dist/c-2D6SAYE3.js', 'dist/c-C5TF5USF.js', 'dist/c-HVHMZPWF.js', 'dist/c-BLBCLMKS.js', 'dist/c-6XZPKTUF.js', 'dist/c-HZH7C3EH.js', 'dist/c-R5BUQAZB.js', 'dist/c-HRYGPNOH.js', 'dist/c-JTRGF3MB.js', 'dist/c-AXAOINRD.js', 'dist/c-NWCOAN4W.js', 'dist/c-EUV2AOKR.js', 'dist/c-3FEXME46.js', 'dist/c-EFCMUHYF.js', 'dist/c-WDDEEIVR.js', 'dist/c-6ZOZHGQK.js', 'dist/c-O7BIM4MN.js', 'dist/c-PTTQPQEG.js', 'dist/c-H4RKINLG.js', 'dist/c-EWCJIG5T.js', 'dist/c-Z6AO3A7B.js', 'dist/c-XRZH6PSU.js', 'dist/c-R2SUJL3Z.js', 'dist/c-E2HF27OU.js', 'dist/c-PCXS2I7N.js', 'dist/c-YFP5JLFA.js', 'dist/c-YRARRIKX.js', 'dist/c-VGQBOGU2.js', 'dist/c-VLRWZYEK.js', 'dist/c-MG63A5CR.js', 'dist/c-J2ZXPH7T.js', 'dist/c-5NMPUX34.js', 'dist/c-QAOENXA7.js', 'dist/c-TPXEFOPS.js', 'dist/c-ANC6ENYZ.js', 'dist/c-667H74JF.js', 'dist/c-43HKU3WP.js', 'dist/c-LWH3Y4GR.js', 'dist/c-LDE4UB73.js', 'dist/c-4NEG2VG4.js', 'dist/c-LM74LPL5.js', 'dist/c-F7SM3JTK.js', 'dist/c-KQTVQUQQ.js', 'dist/c-WALNNS5R.js', 'dist/c-VFNUFSLA.js', 'dist/c-AMUSMTAM.js', 'dist/c-FIFVUC5T.js', 'dist/c-ZUXX6GYV.js', 'dist/c-4RFLLW47.js', 'dist/c-LKKSGMUA.js', 'dist/c-IA4I2TIN.js', 'dist/c-5JGWCQWZ.js', 'dist/c-VN5NFQOZ.js', 'dist/c-I75AAJN7.js', 'dist/c-I6CHJE24.js', 'dist/c-VPEUMNEA.js', 'dist/c-PRO3JHAR.js', 'dist/c-3ZHUWVNJ.js', 'dist/c-J62IRUZN.js', 'dist/c-MZRICXFQ.js', 'dist/c-S2DFDK5P.js', 'dist/c-QYGQO7UE.js', 'dist/c-URPXMR7Y.js', 'dist/c-PZ5VNZ2I.js', 'dist/c-DDQ2BJIL.js', 'dist/c-WRKEQ3SE.js', 'dist/c-HX7KB47E.js', 'dist/c-S7KZRD7Q.js', 'dist/c-QZBTZTDY.js', 'dist/c-K5XCE7KD.js', 'dist/c-GVE753GZ.js', 'dist/c-GQF4ZVXT.js', 'dist/c-FQKODOA3.js', 'dist/c-I4EPK2FX.js', 'dist/c-GJYOBGSN.js', 'dist/c-MHBIUX5L.js', 'dist/c-PO6ESMLM.js', 'dist/c-WSHEI2CY.js', 'dist/c-RGSLAURO.js', 'dist/c-FTY3NMYU.js', 'dist/c-EA3ZGAWZ.js', 'dist/c-WRCDIXH3.js', 'dist/c-JHWGSBSA.js', 'dist/c-N4ABJ56G.js', 'dist/c-KD34X5QR.js', 'dist/c-DBNOEZRC.js', 'dist/c-QIJWMA5L.js', 'dist/c-BDFID4SA.js', 'dist/c-46TYVQ4B.js', 'dist/c-KOPZRPN3.js', 'dist/c-E3HQZI7H.js', 'dist/c-3LOQY3BM.js', 'dist/c-O3JIRVYP.js', 'dist/c-3HTVAPX6.js', 'dist/c-MJTZUF52.js', 'dist/c-VNO5XXDQ.js', 'dist/c-DKDQXFCB.js', 'dist/c-LHIBRUAZ.js', 'dist/c-HBFO3TMP.js', 'dist/c-UGC5LYZN.js', 'dist/a-RSGZGSQO.js', 'dist/c-422VKCYC.js', 'dist/c-MQPKP6MF.js', 'dist/c-QJMON3RA.js', 'dist/c-KDX5W7RQ.js', 'dist/c-OKFXE4OL.js', 'dist/c-PMU324AS.js', 'dist/c-VWLGXGVP.js', 'dist/c-2MIY4RBD.js', 'dist/c-YA7MSMFZ.js', 'dist/c-RXILBGCS.js', 'dist/c-FUKXRBOL.js', 'dist/c-CUS6W726.js', 'dist/c-GXLEURSU.js', 'dist/c-ZMYYRGKS.js', 'dist/c-XXLJYFU6.js', 'dist/c-FQ3DTYVO.js', 'dist/c-PK5WBXJO.js', 'dist/c-BTFLEIIA.js', 'dist/c-ZIX3YAA5.js', 'dist/c-DW5E2Q2R.js', 'dist/c-EGTI2FS7.js', 'dist/c-XLEXKK7T.js', 'dist/c-BNQJYKNS.js', 'dist/c-AVNUELM6.js', 'dist/c-L6EU6237.js', 'dist/c-W6CPKGES.js', 'dist/c-LLTUOZTX.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-HGHSIMIL.js', 'dist/c-VM75K2HV.js', 'dist/c-XYPHPGKC.js', 'dist/c-G55GALCH.js', 'dist/c-KCGVHP3O.js', 'dist/c-ZGZTYRYO.js', 'dist/c-M2ZOLEKG.js', 'dist/c-IFNWJNGY.js', 'dist/c-TC45G3W3.js', 'dist/c-V6SZEFGD.js', 'dist/c-MD223K7U.js', 'dist/c-YS4ZJNI2.js', 'dist/c-YUIT56SC.js', 'dist/c-WRTHUN72.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-42W5M432.js', 'dist/c-HRVOVHU7.js', 'dist/c-HA4HAHFU.js', 'dist/c-EWVP3RVS.js', 'dist/c-JBL76EZO.js', 'dist/c-IU7PYQOJ.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-G7CQO6GE.js', 'dist/c-WWZ2OSE7.js', 'dist/c-6AUYNZQ3.js', 'dist/c-XFFTUIHJ.js', 'dist/c-Q6I7IEDH.js', 'dist/c-YDIOHUNB.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-L5WZ3DXF.js', 'dist/c-NV6QIIUR.js', 'dist/c-5G5P24K6.js', 'dist/c-OIWBROWJ.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-3YR3BBEZ.js', 'dist/c-Q7QZN6S7.js', 'dist/c-F6WMJYFO.js', 'dist/c-2JYIEPHH.js', 'dist/c-IEC476XV.js', 'dist/c-CBR56EIG.js', 'dist/c-HM44FDRM.js', 'dist/c-YBFGSTXK.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-SACQNMQI.js', 'dist/c-ENYQMENU.js', 'dist/c-FJU4UQW3.js', 'dist/c-DHG52JN6.js', 'dist/c-2WBA5YRS.js', 'dist/c-TIOICNZZ.js', 'dist/c-MTYC5WVO.js', 'dist/c-76CNAODL.js', 'dist/c-BJBD2AY6.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
