/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-vs4jctws'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'assets/mascot/3d/acena.webp', 'assets/mascot/3d/voa.webp', 'assets/mascot/3d/joia.webp', 'assets/mascot/3d/aponta.webp', 'assets/mascot/3d/pensa.webp', 'assets/mascot/3d/amor.webp', 'assets/mascot/3d/festa.webp', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-QSENQ773.js', 'dist/c-3VKH47ZG.js', 'dist/c-7EJ4NQKL.js', 'dist/c-QFJZCVSC.js', 'dist/c-WIBO43DK.js', 'dist/c-ILO7IFVD.js', 'dist/c-OQEYE534.js', 'dist/c-RLSQJST2.js', 'dist/c-A552VYA4.js', 'dist/c-F6DLJ7EK.js', 'dist/c-6SBJH752.js', 'dist/c-DBXYHTRD.js', 'dist/c-QUWD2J2T.js', 'dist/c-XUA44A5G.js', 'dist/c-JA7JTFHL.js', 'dist/c-F6RAJCFL.js', 'dist/c-RTTKUVSU.js', 'dist/c-2MKTB3GK.js', 'dist/c-4LKNSDPU.js', 'dist/c-AIBASXSQ.js', 'dist/c-DXUVIRSC.js', 'dist/c-ZE4VXT6E.js', 'dist/c-OAQUHYAP.js', 'dist/c-L3JYDNJZ.js', 'dist/c-YGP3VCJV.js', 'dist/c-AVZPPGFU.js', 'dist/c-PJEXBLAM.js', 'dist/c-TIYWGBYU.js', 'dist/c-TMPDI3FQ.js', 'dist/c-AL3IH5YH.js', 'dist/c-YKN3AXIY.js', 'dist/c-R5J7KTVW.js', 'dist/c-5JZLAWZV.js', 'dist/c-BVQ5SQUC.js', 'dist/c-OEFHYBQD.js', 'dist/c-PPLRBIWI.js', 'dist/c-J37GCIQW.js', 'dist/c-C4NGO6VH.js', 'dist/c-LSJPY7HB.js', 'dist/c-VF7R3HGA.js', 'dist/c-VUX7SYPL.js', 'dist/c-4ZXGQTOF.js', 'dist/c-NZXCVDE3.js', 'dist/c-SUA7CXHG.js', 'dist/c-I75AAJN7.js', 'dist/c-EC5ELB52.js', 'dist/c-GT6NRVDY.js', 'dist/c-BEDZKSLM.js', 'dist/c-BUWAFZGP.js', 'dist/c-JER3XFFH.js', 'dist/c-LRSGYHPP.js', 'dist/c-B2AB6YSJ.js', 'dist/c-KZN4WO6V.js', 'dist/c-5QUQBLQ2.js', 'dist/c-ISSRBC4H.js', 'dist/c-OREOJYRF.js', 'dist/c-JX624MGI.js', 'dist/c-TMWEDPFC.js', 'dist/c-3HIILR5Y.js', 'dist/c-XAOVCXJ2.js', 'dist/c-K3SQV32X.js', 'dist/c-6SVWI526.js', 'dist/c-YVE5BT6H.js', 'dist/c-Z275RHXA.js', 'dist/c-P63SYAV4.js', 'dist/c-LSI3ARY3.js', 'dist/c-LDJBKZBQ.js', 'dist/c-4HZSUKEA.js', 'dist/c-T5L53EWT.js', 'dist/c-GNKSG4EP.js', 'dist/c-SHC6GNKI.js', 'dist/c-FSTUUU2M.js', 'dist/c-RGSLAURO.js', 'dist/c-VKWCRT6L.js', 'dist/c-6345QJGC.js', 'dist/c-42LTUQYM.js', 'dist/c-HBQQSV7O.js', 'dist/c-SK4MPQVK.js', 'dist/c-GUZRXCYE.js', 'dist/c-2PBSTUYR.js', 'dist/c-Y7TBCP4F.js', 'dist/a-VS4JCTWS.js', 'dist/c-VLVYVL4I.js', 'dist/c-PDBITXBN.js', 'dist/c-AY7WGWGC.js', 'dist/c-NALMEEYP.js', 'dist/c-UF7W3PA4.js', 'dist/c-MUSO4KYU.js', 'dist/c-GT4LEZE4.js', 'dist/c-DFU3FCDV.js', 'dist/c-L6CEGZJE.js', 'dist/c-P6RCB3HE.js', 'dist/c-A463YG2Q.js', 'dist/c-FQ3DTYVO.js', 'dist/c-EJ33PL5E.js', 'dist/c-OIAX5JBD.js', 'dist/c-UJZPQNRM.js', 'dist/c-3OASPHKA.js', 'dist/c-7JHULJFH.js', 'dist/c-V7Q6MFEL.js', 'dist/c-IWX7BGJF.js', 'dist/c-XDIB3IPW.js', 'dist/c-IBPPJOKE.js', 'dist/c-2ZIQEBNI.js', 'dist/c-DPXNWMP2.js', 'dist/c-HNRZ5MAW.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-K5VQUGSV.js', 'dist/c-W7CG4MGU.js', 'dist/c-HSMC4KOB.js', 'dist/c-GP6PN3GE.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-6HS43F5R.js', 'dist/c-6KLVQZAK.js', 'dist/c-HRPLYFM2.js', 'dist/c-FJWD3IX2.js', 'dist/c-6HGKK3JP.js', 'dist/c-AVR3RVI6.js', 'dist/c-CGJNU7FD.js', 'dist/c-5IK4ATAS.js', 'dist/c-MK5P5OJN.js', 'dist/c-J4THXWV2.js', 'dist/c-MPQC26Q2.js', 'dist/c-V3RRGVRC.js', 'dist/c-HFXRKRLG.js', 'dist/c-OXZDLWNZ.js', 'dist/c-SPWTJNPW.js', 'dist/c-IEC476XV.js', 'dist/c-QT6MXKKX.js', 'dist/c-FFBFWAHL.js', 'dist/c-NPGAITGW.js', 'dist/c-JCAZ5V7G.js', 'dist/c-XRINLBF3.js', 'dist/c-IVYBCIU3.js', 'dist/c-6LZWOCXP.js', 'dist/c-2TLHA5WI.js', 'dist/c-CIEJVWQB.js', 'dist/c-AQ2ADUWO.js', 'dist/c-RICAUSDB.js', 'dist/c-5PVYAXQB.js', 'dist/c-JRZKGWYQ.js', 'dist/c-S22CTDX7.js', 'dist/c-CXNY7VRY.js', 'dist/c-MPTN5RTT.js', 'dist/c-S3CUES7U.js', 'dist/c-HOGYJA7E.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2',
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
      icon: 'icons/icon-192.png',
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
