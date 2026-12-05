/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-vsjnlr66'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 'media/intro-poster5.jpg',
  ...Array.from({ length: 67 }, (_, i) => `media/intro5/f${String(i + 1).padStart(3, '0')}.webp`),
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-EN544JI2.js', 'dist/c-LFZ3E4R2.js', 'dist/c-542RGCPT.js', 'dist/c-JUQOGN3X.js', 'dist/c-TH54GNRC.js', 'dist/c-I7UCUSTI.js', 'dist/c-ELRQWICW.js', 'dist/c-FPO42HD4.js', 'dist/c-LUJCVL3Z.js', 'dist/c-TQVEMGR7.js', 'dist/c-U3WFRUUO.js', 'dist/c-EX65W2YQ.js', 'dist/c-WYH4UP42.js', 'dist/c-KVI24MQZ.js', 'dist/c-CEKRYW77.js', 'dist/c-QGZ7MYJ3.js', 'dist/c-QQTMNCRC.js', 'dist/c-4NCBVB2L.js', 'dist/c-OR253UUO.js', 'dist/c-ZZUOVIGL.js', 'dist/c-5IOK2JDT.js', 'dist/c-TUU5TCCC.js', 'dist/c-GORL5VSR.js', 'dist/c-S32RCRQJ.js', 'dist/c-VUSCMHO4.js', 'dist/c-QUWTH6FA.js', 'dist/c-QNDNTZTX.js', 'dist/c-TTT5D74I.js', 'dist/c-ZSC3NRLC.js', 'dist/c-PR5ZA7MW.js', 'dist/c-YBEFU3WK.js', 'dist/c-QV2PHXPJ.js', 'dist/c-FXX2HKZW.js', 'dist/c-NXGAV7FO.js', 'dist/c-UAGVU66N.js', 'dist/c-KNG43NFH.js', 'dist/c-Z4JRRTFO.js', 'dist/c-J322QCZD.js', 'dist/c-XONM46X7.js', 'dist/c-BG3OLAN2.js', 'dist/c-DK6GRTUQ.js', 'dist/c-AB6YKDFP.js', 'dist/c-TO5BHCVA.js', 'dist/c-S7UIEUR3.js', 'dist/c-WFVRXI73.js', 'dist/c-2PKHGCRC.js', 'dist/c-CKCFX6II.js', 'dist/c-4IDXDU43.js', 'dist/c-I75AAJN7.js', 'dist/c-AHFDB7BA.js', 'dist/c-YOQZXIXZ.js', 'dist/c-Z7LZP2IW.js', 'dist/c-D6ZAPOW3.js', 'dist/c-FYTTJDSK.js', 'dist/c-B374U35E.js', 'dist/c-GXDRMG55.js', 'dist/c-VHQGJH3T.js', 'dist/c-AVBXCKNW.js', 'dist/c-GLKNWAQA.js', 'dist/c-PLW5IZ7E.js', 'dist/c-S6VXENTQ.js', 'dist/c-PDEFTQZ7.js', 'dist/c-F66HWKHX.js', 'dist/c-BRO3W3ZD.js', 'dist/c-A3HYJMQ4.js', 'dist/c-JCFLQCDG.js', 'dist/c-RP5RZQ3D.js', 'dist/c-7DAXX3FV.js', 'dist/c-LBSWXF7Q.js', 'dist/c-SIUBHBCA.js', 'dist/c-X55W6JAU.js', 'dist/c-YLPXURYY.js', 'dist/c-T5L53EWT.js', 'dist/c-5KLIOW2C.js', 'dist/c-VHDMFQWI.js', 'dist/c-F2R7YJXV.js', 'dist/c-RGSLAURO.js', 'dist/c-S2TGHUUQ.js', 'dist/c-DG5UDWSG.js', 'dist/c-W7MJXZIM.js', 'dist/c-P332CI7U.js', 'dist/c-24VCPYBJ.js', 'dist/c-VU2LL6MS.js', 'dist/c-PECCGFY7.js', 'dist/c-A2GR73KC.js', 'dist/a-VSJNLR66.js', 'dist/c-73FJ3ATK.js', 'dist/c-N7E5WLX6.js', 'dist/c-4SPKTLMY.js', 'dist/c-RWCJHVDY.js', 'dist/c-5RLU2T7Q.js', 'dist/c-SCTIBBIY.js', 'dist/c-IJGF2R6X.js', 'dist/c-QAZK2FPM.js', 'dist/c-SQLOGLDU.js', 'dist/c-4R4CGWPH.js', 'dist/c-5LYSQN2U.js', 'dist/c-NR4JE3WA.js', 'dist/c-NSFO3K5C.js', 'dist/c-Y2YX3ZLS.js', 'dist/c-564UV2IF.js', 'dist/c-5LK2R7AV.js', 'dist/c-2FW5T6GO.js', 'dist/c-FQ3DTYVO.js', 'dist/c-FM46TMAM.js', 'dist/c-GK7LQ7KV.js', 'dist/c-GYFMVHTC.js', 'dist/c-CGUZZYHL.js', 'dist/c-EBZA5NG7.js', 'dist/c-SF2D2UU6.js', 'dist/c-ZIX3YAA5.js', 'dist/c-YLP52HWC.js', 'dist/c-NPLP6B34.js', 'dist/c-XLEXKK7T.js', 'dist/c-GXLEURSU.js', 'dist/c-Q6I7IEDH.js', 'dist/c-XP7B5LRL.js', 'dist/c-HFXRLFS2.js', 'dist/c-O2EJZGZL.js', 'dist/c-O7AE33IJ.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-HBF65G6E.js', 'dist/c-3XYBLVYF.js', 'dist/c-2UCMWGOH.js', 'dist/c-FJWD3IX2.js', 'dist/c-YKILKVQL.js', 'dist/c-VTTLD4AE.js', 'dist/c-4EBO4VSF.js', 'dist/c-5IK4ATAS.js', 'dist/c-BDD7S7EE.js', 'dist/c-L5EYJEAQ.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-BTTL5LUE.js', 'dist/c-SWIPTCR5.js', 'dist/c-5S25JJ2C.js', 'dist/c-IEC476XV.js', 'dist/c-PZ62TC64.js', 'dist/c-B46RO42B.js', 'dist/c-4SLNWUBP.js', 'dist/c-JVKTYGSM.js', 'dist/c-GSDV5TEJ.js', 'dist/c-GZEHXEHC.js', 'dist/c-PX7GAL3W.js', 'dist/c-KIKMRQNO.js', 'dist/c-CIEJVWQB.js', 'dist/c-AQ2ADUWO.js', 'dist/c-RICAUSDB.js', 'dist/c-RCQXRD33.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VUE2TLYE.js', 'dist/c-TIOICNZZ.js', 'dist/c-S3CUES7U.js', 'dist/c-VUVZWH5D.js', 'js/roupas.js', 'js/utils.js', 'js/sininho.js', 'js/sfx.js', 'js/abertura.js', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
