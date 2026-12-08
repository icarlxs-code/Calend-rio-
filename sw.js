/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-64lwmt3y'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-P4PPOVME.js', 'dist/c-XS266B7H.js', 'dist/c-D6GBTDYF.js', 'dist/c-QCMLGLKA.js', 'dist/c-D76MKVEW.js', 'dist/c-LI3OCQEF.js', 'dist/c-PM6AORQ4.js', 'dist/c-C2AFEMPV.js', 'dist/c-QMTQVXRP.js', 'dist/c-VF3JWYAI.js', 'dist/c-2PQKE637.js', 'dist/c-W4LC7KQ4.js', 'dist/c-NJBKNQJE.js', 'dist/c-L2JP2TSF.js', 'dist/c-ESXQTJEL.js', 'dist/c-T32XWDXE.js', 'dist/c-HBWXR2YZ.js', 'dist/c-JLVRETDK.js', 'dist/c-N52K2R5X.js', 'dist/c-J2JYJ2JV.js', 'dist/c-EK472ZMW.js', 'dist/c-RBQ5BXQM.js', 'dist/c-3PNAFGMP.js', 'dist/c-G32RE273.js', 'dist/c-3ZHO5OBN.js', 'dist/c-QD3N6YSX.js', 'dist/c-KBIDNESG.js', 'dist/c-UH4IDWC7.js', 'dist/c-EP4AX42J.js', 'dist/c-ODMVNMK7.js', 'dist/c-ZYKNEXHA.js', 'dist/c-AE7MIAMC.js', 'dist/c-NHATFTNT.js', 'dist/c-VJA6FPMH.js', 'dist/c-ZU3ULXZT.js', 'dist/c-ODGYI27I.js', 'dist/c-XQSSW563.js', 'dist/c-POOVZ4JL.js', 'dist/c-4AJZDPUY.js', 'dist/c-66L5BHWO.js', 'dist/c-ST3XHG7T.js', 'dist/c-OXVWMIS4.js', 'dist/c-FLDTPCNN.js', 'dist/c-6KYFKBXF.js', 'dist/c-644FSCWD.js', 'dist/c-IIXHVN4G.js', 'dist/c-MNWFTSHG.js', 'dist/c-SD5KO6TC.js', 'dist/c-PJSXTR2Y.js', 'dist/c-CZIDGFIP.js', 'dist/c-VHDTUVCH.js', 'dist/c-5S6253AW.js', 'dist/c-2SJT6EUY.js', 'dist/c-XGIHFCPX.js', 'dist/c-I75AAJN7.js', 'dist/c-M4VGAEKI.js', 'dist/c-QGJWX375.js', 'dist/c-URZX3MTZ.js', 'dist/c-SM5DUYQG.js', 'dist/c-AUWMFUWJ.js', 'dist/c-LM74LPL5.js', 'dist/c-JYDFDRLU.js', 'dist/c-3MGFROFM.js', 'dist/c-AVQFWKUI.js', 'dist/c-URPXMR7Y.js', 'dist/c-LFIH2NTQ.js', 'dist/c-LMN6SVAI.js', 'dist/c-GIPJNPEJ.js', 'dist/c-CGM5YEFE.js', 'dist/c-KCYPFDWT.js', 'dist/c-LKKSGMUA.js', 'dist/c-I3JREPEA.js', 'dist/c-INGQTUSQ.js', 'dist/c-3Z5GGOAZ.js', 'dist/c-O2LQ4WIR.js', 'dist/c-7DGOVKW3.js', 'dist/c-MXVKK4ZT.js', 'dist/c-TQQ4K2UC.js', 'dist/c-273G7US4.js', 'dist/c-XXJAQ7DV.js', 'dist/c-RGSLAURO.js', 'dist/c-YHPAI54P.js', 'dist/c-HZRW2NH6.js', 'dist/c-TJXJM6CQ.js', 'dist/c-MFPSWAZO.js', 'dist/c-WDF57ZL3.js', 'dist/c-FF5XM7UX.js', 'dist/c-BCB65TV3.js', 'dist/c-UESTFXYG.js', 'dist/c-5MEGW2NZ.js', 'dist/c-S7YUWHNJ.js', 'dist/c-Z6PXGGG3.js', 'dist/c-NOZBAGRM.js', 'dist/c-RN4IKSIJ.js', 'dist/c-PLY4MNO4.js', 'dist/c-BCLN6J5D.js', 'dist/c-DJBMKYDM.js', 'dist/c-GJYOBGSN.js', 'dist/c-WDRE2G4B.js', 'dist/c-OBIGVPWX.js', 'dist/c-T7MOHC4S.js', 'dist/c-WQPNJN4M.js', 'dist/c-QY4PYTE7.js', 'dist/c-CLEDYXQC.js', 'dist/c-OSLXSLEJ.js', 'dist/c-ZTCECD6H.js', 'dist/c-KOUZLHZZ.js', 'dist/c-3RGX4LCO.js', 'dist/a-64LWMT3Y.js', 'dist/c-B23OFFDU.js', 'dist/c-UPNLWUW5.js', 'dist/c-PN7XRCKR.js', 'dist/c-QJMON3RA.js', 'dist/c-6YNK5XQG.js', 'dist/c-ZSFTFITO.js', 'dist/c-LBX4MIHY.js', 'dist/c-KSNRCBIO.js', 'dist/c-47LV23PX.js', 'dist/c-DISUMO2F.js', 'dist/c-UZRIUVXF.js', 'dist/c-YVBUHYOE.js', 'dist/c-EMXASPOC.js', 'dist/c-GXLEURSU.js', 'dist/c-YH7CTUJ7.js', 'dist/c-KNJ4FHFF.js', 'dist/c-FQ3DTYVO.js', 'dist/c-DDHWRUSC.js', 'dist/c-ZIX3YAA5.js', 'dist/c-3NH2TNDS.js', 'dist/c-C66VJTDH.js', 'dist/c-VCPXPPRQ.js', 'dist/c-G55GALCH.js', 'dist/c-AOFYN6SV.js', 'dist/c-DUWMM3RG.js', 'dist/c-CYEOQWSW.js', 'dist/c-IFNWJNGY.js', 'dist/c-EB6TL7HX.js', 'dist/c-B2T3TXP4.js', 'dist/c-MD223K7U.js', 'dist/c-OQDFNTRV.js', 'dist/c-XLEXKK7T.js', 'dist/c-NLHN3NO5.js', 'dist/c-R6HJUTAV.js', 'dist/c-W2RRVWLQ.js', 'dist/c-WXENI4UP.js', 'dist/c-EWVP3RVS.js', 'dist/c-TEN7NYWZ.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-OVPQFS5E.js', 'dist/c-Q6I7IEDH.js', 'dist/c-PEC6XSSW.js', 'dist/c-TS76R6J6.js', 'dist/c-GMLQD4MW.js', 'dist/c-3DZRQPN6.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-IHDLVPPZ.js', 'dist/c-XJD5UZ3P.js', 'dist/c-QCLEYBBW.js', 'dist/c-FJWD3IX2.js', 'dist/c-NFZHFM24.js', 'dist/c-EZEQCFHV.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-WWZ2OSE7.js', 'dist/c-WYW6MLOI.js', 'dist/c-U2DRCQ4E.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-OZICVKCI.js', 'dist/c-MPVX2BL3.js', 'dist/c-4ZA6UXME.js', 'dist/c-IEC476XV.js', 'dist/c-X5GR5XC4.js', 'dist/c-OBUJVUQY.js', 'dist/c-YJLYD4D5.js', 'dist/c-SWWUT42Z.js', 'dist/c-2EFMH7WI.js', 'dist/c-BZJSZIHW.js', 'dist/c-3YR3BBEZ.js', 'dist/c-GI5KHU5J.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-EISSCW5O.js', 'dist/c-TIOICNZZ.js', 'dist/c-OORQFLPA.js', 'dist/c-ZEPFUWRZ.js', 'js/roupas.js', 'js/mao.js', 'js/utils.js', 'js/lembra/maos.js', 'js/lembra/vivo.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
