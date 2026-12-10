/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-z5cs2lek'/*CACHE*/;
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
  /*FILES*/ 'dist/c-R3CDFRTT.js', 'dist/c-J4TJ2KCU.js', 'dist/c-WT6653E5.js', 'dist/c-2B2JTBGA.js', 'dist/c-L3RAL65Q.js', 'dist/c-VKNA3GLU.js', 'dist/c-RZ5KYMLQ.js', 'dist/c-UBOJAVMR.js', 'dist/c-3LPEHLB7.js', 'dist/c-CUI6M36N.js', 'dist/c-IPTF3WKC.js', 'dist/c-7NRG7BCM.js', 'dist/c-O5XWENMC.js', 'dist/c-TM5GRZJX.js', 'dist/c-JV7LFNTS.js', 'dist/c-6BA7O3LO.js', 'dist/c-LV4SCESU.js', 'dist/c-2ACHKU5F.js', 'dist/c-AKWNTM5X.js', 'dist/c-77ZCX75O.js', 'dist/c-IZ7BANNT.js', 'dist/c-4ZFCNLJS.js', 'dist/c-YFI6BP5G.js', 'dist/c-QZ5UFUDL.js', 'dist/c-QJE3F7AZ.js', 'dist/c-CF6LQRMN.js', 'dist/c-WK22K3XV.js', 'dist/c-72YMN4A7.js', 'dist/c-MRB3WAH4.js', 'dist/c-XKOH4F2K.js', 'dist/c-6LEG7RBW.js', 'dist/c-GKAB4CBF.js', 'dist/c-PFDGZNQZ.js', 'dist/c-P24XSOAK.js', 'dist/c-7YHYXN4O.js', 'dist/c-ZKS2UNKZ.js', 'dist/c-P5IN4KTN.js', 'dist/c-E6HFMSF4.js', 'dist/c-ESWSGNLH.js', 'dist/c-5BN5YBM2.js', 'dist/c-YT7HHLAX.js', 'dist/c-NPC6GCYV.js', 'dist/c-A5AK3ZHK.js', 'dist/c-T42MUDIP.js', 'dist/c-SCHV6Z5Y.js', 'dist/c-R5XIDEFT.js', 'dist/c-C4FWUXWV.js', 'dist/c-HVANJMF5.js', 'dist/c-BA37KTGD.js', 'dist/c-5NDHB2H5.js', 'dist/c-JLQZTSKB.js', 'dist/c-OJCSQMDB.js', 'dist/c-MW3DL6JM.js', 'dist/c-HDRNNIXK.js', 'dist/c-CVHTO2OE.js', 'dist/c-ZBT4JKII.js', 'dist/c-TBEC35EA.js', 'dist/c-FKIPKU76.js', 'dist/c-JUSXIX5Y.js', 'dist/c-RORRLQWX.js', 'dist/c-26MAX664.js', 'dist/c-QS7B2GF2.js', 'dist/c-LMXSHU32.js', 'dist/c-O2O6LDPA.js', 'dist/c-OCWBZE5T.js', 'dist/c-2LZ3APEY.js', 'dist/c-OK563BWC.js', 'dist/c-OMDDQDXF.js', 'dist/c-NVAKVU36.js', 'dist/c-JVVLU5GI.js', 'dist/c-YD5FHSY2.js', 'dist/c-Y4B2HKEY.js', 'dist/c-4CUBAZ5W.js', 'dist/c-X3VDSDPO.js', 'dist/c-NLQNRH5D.js', 'dist/c-Q6UC43J6.js', 'dist/c-4FDGDWYI.js', 'dist/c-5UDZJ3DO.js', 'dist/c-3ZWU4QTY.js', 'dist/c-KV4YB5KU.js', 'dist/c-AFUM7DZP.js', 'dist/c-YXTXMNHR.js', 'dist/c-XNWWWJPU.js', 'dist/c-RRA6LMFE.js', 'dist/c-RXXOLIEE.js', 'dist/c-YKOT6OXV.js', 'dist/c-GP4DIH77.js', 'dist/c-MMGQOQJL.js', 'dist/c-IADFO2JS.js', 'dist/c-UIM4IHBI.js', 'dist/c-VDWLGF2P.js', 'dist/c-LXMXTDGW.js', 'dist/c-JYZAIPGN.js', 'dist/c-V7H4K2TY.js', 'dist/c-3JROI4WZ.js', 'dist/c-K7APRMTP.js', 'dist/c-FS4CIWI2.js', 'dist/c-I6NSWYV6.js', 'dist/c-KRIGMEA2.js', 'dist/c-OCZM4I2C.js', 'dist/c-GGM43MSW.js', 'dist/c-JIND6MNI.js', 'dist/c-TDUYNXCZ.js', 'dist/c-GWG2LZGE.js', 'dist/c-FW655YL2.js', 'dist/c-PY6KIQMC.js', 'dist/c-HMMGM4BF.js', 'dist/c-GQ7W2XN3.js', 'dist/c-RQH4OJJU.js', 'dist/c-O4INNC7V.js', 'dist/c-ZMBXV7AI.js', 'dist/c-JEOVTUY2.js', 'dist/c-UGOKCCP5.js', 'dist/c-TMRDHIJV.js', 'dist/c-7R7UGEBC.js', 'dist/c-VMR7A4ID.js', 'dist/c-LOULHS6T.js', 'dist/c-FYJIKZPR.js', 'dist/c-IX2NE3AO.js', 'dist/c-QCFY3CP2.js', 'dist/c-6TWJRT5H.js', 'dist/c-2SHUOXNP.js', 'dist/c-PFEW6NMC.js', 'dist/c-JKVZOX3F.js', 'dist/c-5YY5OLD5.js', 'dist/c-4YCK5UP6.js', 'dist/c-YV77VJ4O.js', 'dist/c-LC7VAWVT.js', 'dist/c-L62V7VMP.js', 'dist/c-U4HZILTH.js', 'dist/c-CBD3RKVC.js', 'dist/c-QVJAHWQW.js', 'dist/c-4Z7ZVT6E.js', 'dist/c-OJW5PCMS.js', 'dist/c-S4JYZ6XX.js', 'dist/c-CA35JZ6M.js', 'dist/c-UG2UYMH7.js', 'dist/c-3DBFFZC5.js', 'dist/c-ITP6JYW7.js', 'dist/c-5RUXJCPP.js', 'dist/c-QTFGMUNH.js', 'dist/c-JQTJXB4C.js', 'dist/c-CN4E4DGT.js', 'dist/c-QS3UOTFL.js', 'dist/c-P6WJYYGT.js', 'dist/c-54QJHUSO.js', 'dist/c-IUC4ULC5.js', 'dist/c-NGQSOYIW.js', 'dist/c-A2IKAZD7.js', 'dist/c-VYO2ZTQE.js', 'dist/c-NEN7FYEO.js', 'dist/c-XEPNHXLI.js', 'dist/c-KJMSM3IT.js', 'dist/c-PYIPFYSN.js', 'dist/a-Z5CS2LEK.js', 'dist/c-IRBUJSEM.js', 'dist/c-LQYTBWIY.js', 'dist/c-H3G22KWN.js', 'dist/c-V7THNDZ6.js', 'dist/c-T4MOIX2T.js', 'dist/c-QEQ2X3PG.js', 'dist/c-VWKZC76N.js', 'dist/c-4EH6ZWBV.js', 'dist/c-DS424E3C.js', 'dist/c-NT7A25CQ.js', 'dist/c-7PYYDB3A.js', 'dist/c-J25YFDKP.js', 'dist/c-7VVBE2LP.js', 'dist/c-SOECVES7.js', 'dist/c-RZRVFATY.js', 'dist/c-NYNUWX42.js', 'dist/c-RVY3CUT3.js', 'dist/c-3ZDRWEGH.js', 'dist/c-UK7UZNV5.js', 'dist/c-B2HIYSJY.js', 'dist/c-BJB3N435.js', 'dist/c-XI5IND5A.js', 'dist/c-STJCKZQK.js', 'dist/c-2RSN4HQF.js', 'dist/c-SCCXP7E2.js', 'dist/c-BQADGSQZ.js', 'dist/c-WYELAQNF.js', 'dist/c-5MBW24QG.js', 'dist/c-USPWHFWJ.js', 'dist/c-BDEXYC4K.js', 'dist/c-BSBNESXE.js', 'dist/c-GX4N6RFN.js', 'dist/c-DWHOHW52.js', 'dist/c-3UCTZVAD.js', 'dist/c-XKKTVR66.js', 'dist/c-5BY2SSFK.js', 'dist/c-NTW45MRX.js', 'dist/c-3EGHP4C2.js', 'dist/c-3IRUFQJR.js', 'dist/c-KUL2ILO5.js', 'dist/c-VRJYGWU6.js', 'dist/c-EWW765TS.js', 'dist/c-VBBPV5OL.js', 'dist/c-QBTZMJDE.js', 'dist/c-3SYXFDTC.js', 'dist/c-JMOKZZU5.js', 'dist/c-ZAYLWNLL.js', 'dist/c-5EA2BM7D.js', 'dist/c-MAFWY6H5.js', 'dist/c-WYJ6ESER.js', 'dist/c-AZP7BIK7.js', 'dist/c-ODN3ODM3.js', 'dist/c-THPUBJBO.js', 'dist/c-UMJFOGPI.js', 'dist/c-LGCCFOBV.js', 'dist/c-O4S4VNJN.js', 'dist/c-A7JYHMYL.js', 'dist/c-H6IPPMYY.js', 'dist/c-ZOENOV4T.js', 'dist/c-IO2YCPLS.js', 'dist/c-K7VVLQND.js', 'dist/c-TLSWGV55.js', 'dist/c-YQRGWB5W.js', 'dist/c-COEEATZJ.js', 'dist/c-QEIOAI3M.js', 'dist/c-OMYK5ZLH.js', 'dist/c-QAYK66DM.js', 'dist/c-Y6TZNDKR.js', 'dist/c-GKNKMO4N.js', 'dist/c-XPFHDHPR.js', 'dist/c-DZNEFKU7.js', 'dist/c-26DFIUML.js', 'dist/c-SQ2NLWHY.js', 'dist/c-QR3U2755.js', 'dist/c-RXJQC372.js', 'dist/c-RECJFKHD.js', 'dist/c-QWUSTP7Y.js', 'dist/c-R2JCPDRZ.js', 'dist/c-Q7YUVHMD.js', 'dist/c-46FGFAQL.js', 'dist/c-7QBVXB3Y.js', 'dist/c-65BYWYVW.js', 'dist/c-YFKMYAG3.js', 'dist/c-WFPG6CVL.js', 'dist/c-FOMVONOK.js', 'dist/c-RHTXO3GF.js', 'dist/c-CFKWHXYB.js', 'dist/c-EYZDYPHP.js', 'dist/c-V33NCIE3.js', 'dist/c-LSQXEBV7.js', 'dist/c-KVGDQW5M.js', 'dist/c-NXEZYAJX.js', 'dist/c-6ZE6XU3E.js', 'dist/c-3JMX2DRO.js', 'dist/c-F7T4TESI.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
