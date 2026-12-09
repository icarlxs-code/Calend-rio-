/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-jbbz3xup'/*CACHE*/;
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
  /*FILES*/ 'dist/c-CPL4DLIX.js', 'dist/c-YV2BDMR6.js', 'dist/c-LLYVVD47.js', 'dist/c-55EAZMZT.js', 'dist/c-5QNXBVGF.js', 'dist/c-OZHQXRUP.js', 'dist/c-627UBIGN.js', 'dist/c-KW3M4ULH.js', 'dist/c-XGT7UGSX.js', 'dist/c-OVHUOJHO.js', 'dist/c-7IGVF2CP.js', 'dist/c-JXJTGMLD.js', 'dist/c-FHAR6V5E.js', 'dist/c-GUUIWJ4T.js', 'dist/c-DBB7WM4L.js', 'dist/c-RX4CD5KK.js', 'dist/c-7GOIHERC.js', 'dist/c-W4IGRMIK.js', 'dist/c-7TD4GHP6.js', 'dist/c-AL66P533.js', 'dist/c-MI3SL7DP.js', 'dist/c-KLOZ47SI.js', 'dist/c-LPW7XXDI.js', 'dist/c-L2HJKVGK.js', 'dist/c-PR5SGNPX.js', 'dist/c-7NPQQF34.js', 'dist/c-NFRRVC64.js', 'dist/c-VNUFP4H2.js', 'dist/c-ZZLPDPJI.js', 'dist/c-XML6PFRG.js', 'dist/c-VLMZGGJ4.js', 'dist/c-LDVLHSP7.js', 'dist/c-A3PRTMAW.js', 'dist/c-YRJ4ICI4.js', 'dist/c-UNXNR7QO.js', 'dist/c-6ICFMDDF.js', 'dist/c-G5EN6ADY.js', 'dist/c-6CEVBYPB.js', 'dist/c-STEJBE64.js', 'dist/c-2XEO3WER.js', 'dist/c-5CYIEA3Q.js', 'dist/c-G5AU7XBO.js', 'dist/c-PCEW6HZU.js', 'dist/c-M4GZD7GJ.js', 'dist/c-CJGAYQ2C.js', 'dist/c-YJPGVMBR.js', 'dist/c-NGE7MOQN.js', 'dist/c-T4BLBQCS.js', 'dist/c-LOCMWDXW.js', 'dist/c-R274ABDJ.js', 'dist/c-2PKTDUKW.js', 'dist/c-XM2PPJAJ.js', 'dist/c-KE5OCNWZ.js', 'dist/c-AOHNIXXP.js', 'dist/c-6Z72SN5A.js', 'dist/c-LM74LPL5.js', 'dist/c-72UPR2L2.js', 'dist/c-2U4E2CWK.js', 'dist/c-4ZBFNDHN.js', 'dist/c-3M7KKSDS.js', 'dist/c-ZNYG7SKP.js', 'dist/c-OY3KOVCC.js', 'dist/c-QZDFR2XP.js', 'dist/c-CCZLBA6K.js', 'dist/c-LKKSGMUA.js', 'dist/c-L3BIIJ4G.js', 'dist/c-THSOE45A.js', 'dist/c-TROHIDBF.js', 'dist/c-I75AAJN7.js', 'dist/c-7VOTSTPP.js', 'dist/c-GD6CTUPE.js', 'dist/c-3ZZJ2VL2.js', 'dist/c-LV3BFNNM.js', 'dist/c-YHKM2CGL.js', 'dist/c-VHMAHRMN.js', 'dist/c-STEAARPG.js', 'dist/c-OMXLOD5G.js', 'dist/c-URPXMR7Y.js', 'dist/c-VEGV2WFE.js', 'dist/c-RD5PPY2Y.js', 'dist/c-NXFRQQXJ.js', 'dist/c-2L6WJOPX.js', 'dist/c-O66M7V75.js', 'dist/c-LQ66D2DO.js', 'dist/c-HF2ZZQO2.js', 'dist/c-SVAINLPP.js', 'dist/c-HWM3YRI3.js', 'dist/c-KTBQA52M.js', 'dist/c-F4F2I3HP.js', 'dist/c-GJYOBGSN.js', 'dist/c-6WBVN7IO.js', 'dist/c-BV4PBHS6.js', 'dist/c-36S7GCT2.js', 'dist/c-RGSLAURO.js', 'dist/c-QFQODNMI.js', 'dist/c-RYKAMKEE.js', 'dist/c-PND2FNH5.js', 'dist/c-5L63RZQZ.js', 'dist/c-UEE6JLPU.js', 'dist/c-KSJAXCTI.js', 'dist/c-IMJVM2V2.js', 'dist/c-6FBIRKNF.js', 'dist/c-KMLYGKMS.js', 'dist/c-2LWD3OHN.js', 'dist/c-WMCYZCDC.js', 'dist/c-HB35LWJS.js', 'dist/c-D5EUJTM7.js', 'dist/c-QNO4V45I.js', 'dist/c-3H4WPKEH.js', 'dist/c-S5ZIY6RT.js', 'dist/c-DBHMGO4F.js', 'dist/c-MIZVB7DW.js', 'dist/c-UGNB7VPN.js', 'dist/c-7ZKRBDVZ.js', 'dist/c-KPPKJYGT.js', 'dist/a-JBBZ3XUP.js', 'dist/c-TQ3EWSIJ.js', 'dist/c-CLO6FH5K.js', 'dist/c-QJMON3RA.js', 'dist/c-EMXDIXGL.js', 'dist/c-HMZ7ANLT.js', 'dist/c-TPCSJA2S.js', 'dist/c-OSK33CGN.js', 'dist/c-KH7D25SW.js', 'dist/c-WSTG4H2R.js', 'dist/c-SKPMIMYM.js', 'dist/c-TDUVK4MM.js', 'dist/c-BNZOZY5A.js', 'dist/c-GXLEURSU.js', 'dist/c-6WO5L2WB.js', 'dist/c-F3A4VFRT.js', 'dist/c-FQ3DTYVO.js', 'dist/c-4EU7VYFK.js', 'dist/c-BTFLEIIA.js', 'dist/c-ZIX3YAA5.js', 'dist/c-7CZK53OY.js', 'dist/c-SB5JCHRA.js', 'dist/c-XLEXKK7T.js', 'dist/c-KK4UWGV5.js', 'dist/c-IIEBXBDV.js', 'dist/c-YPR6U3GY.js', 'dist/c-QBVD6B7O.js', 'dist/c-CK2GAQXZ.js', 'dist/c-JKSCRSKR.js', 'dist/c-4CHJJMPE.js', 'dist/c-SIEUQGQY.js', 'dist/c-LNASHPCD.js', 'dist/c-QEGZVDWF.js', 'dist/c-G55GALCH.js', 'dist/c-MIYDMNAM.js', 'dist/c-VBASDV4X.js', 'dist/c-OFLPDWJM.js', 'dist/c-IFNWJNGY.js', 'dist/c-6JSRN5MA.js', 'dist/c-VFWPEYLM.js', 'dist/c-MD223K7U.js', 'dist/c-BMWF67GM.js', 'dist/c-WNXCFMXQ.js', 'dist/c-WRZ5XALW.js', 'dist/c-6PVVLET6.js', 'dist/c-5KDN44MS.js', 'dist/c-DTPSETJN.js', 'dist/c-OOSGUFYJ.js', 'dist/c-JTOUZR7W.js', 'dist/c-EWVP3RVS.js', 'dist/c-QJ5SQTRQ.js', 'dist/c-QUL5MLJS.js', 'dist/c-X4JYASI2.js', 'dist/c-74ZRMZDL.js', 'dist/c-G7CQO6GE.js', 'dist/c-WWZ2OSE7.js', 'dist/c-MF45JSTZ.js', 'dist/c-ENT343GB.js', 'dist/c-Q6I7IEDH.js', 'dist/c-4MYXPVFP.js', 'dist/c-YIHK43HO.js', 'dist/c-FJWD3IX2.js', 'dist/c-CEUKC7PW.js', 'dist/c-XJJJ3FBK.js', 'dist/c-722N4T6F.js', 'dist/c-MYK4JWFM.js', 'dist/c-MPQC26Q2.js', 'dist/c-T65TAB7E.js', 'dist/c-IQP4OBXI.js', 'dist/c-3YR3BBEZ.js', 'dist/c-X5PTYXOP.js', 'dist/c-F5D3ATUD.js', 'dist/c-M2KXFIEO.js', 'dist/c-IEC476XV.js', 'dist/c-HZEKAE3L.js', 'dist/c-623XGKF7.js', 'dist/c-DLVTAYIM.js', 'dist/c-CIEJVWQB.js', 'dist/c-GRVRJIUM.js', 'dist/c-RICAUSDB.js', 'dist/c-ZJJ6IDMA.js', 'dist/c-KQWVQMBI.js', 'dist/c-S22CTDX7.js', 'dist/c-VDC34HQW.js', 'dist/c-7O7ZFSIR.js', 'dist/c-XLH27JAQ.js', 'dist/c-VA4QP4LO.js', 'dist/c-2WBA5YRS.js', 'dist/c-TIOICNZZ.js', 'dist/c-MTYC5WVO.js', 'dist/c-DPVUSU3S.js', 'dist/c-ENBANXJM.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
