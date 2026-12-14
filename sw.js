/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-qbnx5pko'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/visual-novo.min.css', 'css/futuro.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
  'assets/mascot/vivo/corpo-refinado-sdf.bin',
  ...['arte-aprovada.png','olhos.png','expressoes.png','placa.webp','repouso.webp','mao-solta.webp','repouso-com-rosto.webp','rig.json',...Array.from({length:6},(_,n)=>'mao-v1-'+n+'.mesh')].map((p) => 'assets/mascot/original/' + p), 'assets/mascot/rig/layout.json',
  ...['corpo','olho-l','olho-r','pupila-l','pupila-r','sob-l','sob-r','pe-l','pe-r',
    ...['fechada','aberta','riso','a','e','o','oo','beijo','tristinha','choro','grito','lingua','dentes','cerrado','canto'].map((m) => 'boca-' + m),
    ...['baixo','cima','aberto'].flatMap((p) => ['l','r'].map((l) => 'braco-' + p + '-' + l)),
  ].map((p) => `assets/mascot/rig/${p}.webp`),
  ...['corpo', 'olho', 'pupila', 'sob-l', 'sob-r'].map((p) => `assets/mascot/refinado/${p}.webp`),
  ...['base', 'olho-l', 'olho-r', 'pupila-l', 'pupila-r', 'sob-l', 'sob-r', 'boca'].map((p) => `assets/mascot/icone/${p}.png`),
  'assets/mascot/icone/layout.json',
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-GMJ4WCBC.js', 'dist/c-UJVKGECT.js', 'dist/c-N6Z6WLPZ.js', 'dist/c-6LC2YKAA.js', 'dist/c-DRVTUNYN.js', 'dist/c-ONW457IX.js', 'dist/c-L7PIBQ2D.js', 'dist/c-SRBIMJZZ.js', 'dist/c-JG4TJEQA.js', 'dist/c-3IU7HORH.js', 'dist/c-IVZV567E.js', 'dist/c-KHLH4GRV.js', 'dist/c-ORHTGJ63.js', 'dist/c-ANYDBS7P.js', 'dist/c-GRL5ONHI.js', 'dist/c-YTOC65SQ.js', 'dist/c-HYHMFFYV.js', 'dist/c-L2ZKOIQP.js', 'dist/c-XID4IEF4.js', 'dist/c-7OQ2QMC4.js', 'dist/c-TAS4AYTZ.js', 'dist/c-LKQCD27Y.js', 'dist/c-L5LZ5YRB.js', 'dist/c-DW2KC7FE.js', 'dist/c-6E5KLLCS.js', 'dist/c-CNIBULQA.js', 'dist/c-T5ZH57ZE.js', 'dist/c-ZLD46WSU.js', 'dist/c-Z625MZCG.js', 'dist/c-OEQS4IUC.js', 'dist/c-P3ETZL2P.js', 'dist/c-UC5ZHB26.js', 'dist/c-TGPXIGYT.js', 'dist/c-4WERCCRW.js', 'dist/c-UNWKGTZY.js', 'dist/c-FGLWYHF5.js', 'dist/c-WQFV6IC3.js', 'dist/c-OWAWSHAZ.js', 'dist/c-COSO3RQ6.js', 'dist/c-6BQF2MTV.js', 'dist/c-3FMDVF77.js', 'dist/c-X3GW2EP5.js', 'dist/c-MHFVIEU5.js', 'dist/c-NHUEDYRB.js', 'dist/c-YK7EGCJL.js', 'dist/c-NBTY7VFI.js', 'dist/c-R3HNRJIK.js', 'dist/c-GSCIWHQI.js', 'dist/c-OYEMCMOT.js', 'dist/c-DD5QBXZ2.js', 'dist/c-LX6BVOH5.js', 'dist/c-MBQ63JJR.js', 'dist/c-MJBJOACZ.js', 'dist/c-HS3JE6D6.js', 'dist/c-NBCA2MOX.js', 'dist/c-722D7VQG.js', 'dist/c-6BJ6KTMI.js', 'dist/c-FOQW7KTG.js', 'dist/c-YJPKDTCE.js', 'dist/c-23S4NO5I.js', 'dist/c-4EKMCCIJ.js', 'dist/c-5VG2Q5JH.js', 'dist/c-GMW6HVBN.js', 'dist/c-YDBLBCKC.js', 'dist/c-HICKYV7H.js', 'dist/c-ZWELZXJC.js', 'dist/c-FU2WPUI6.js', 'dist/c-6METX57E.js', 'dist/c-7IUOSX66.js', 'dist/c-EGT3WMLG.js', 'dist/c-UBMYUMNL.js', 'dist/c-OJJJ54VT.js', 'dist/c-7SYQV4UV.js', 'dist/c-XVRZOOVA.js', 'dist/c-L5GS4M2Y.js', 'dist/c-XIWHWKJD.js', 'dist/c-VOBCTB6J.js', 'dist/c-LBYRDUBH.js', 'dist/c-QSSTQK4V.js', 'dist/c-P5KQX3PL.js', 'dist/c-IBSVV3CM.js', 'dist/c-RPO5PGLQ.js', 'dist/c-HCVMOGFY.js', 'dist/c-R7CTOFBL.js', 'dist/c-R2WE7YXB.js', 'dist/c-F32SRIUO.js', 'dist/c-V7A7473V.js', 'dist/c-E6MKZ36K.js', 'dist/c-X4FWMF6U.js', 'dist/c-RSJO22OM.js', 'dist/c-QVZVNBVQ.js', 'dist/c-6IRCUQN2.js', 'dist/c-FNIBTVNS.js', 'dist/c-45C36IPY.js', 'dist/c-67RYJVLC.js', 'dist/c-PZSIBIE4.js', 'dist/c-KGTALZ7F.js', 'dist/c-OBCYCPAV.js', 'dist/c-P4HCWLN5.js', 'dist/c-WBTB5TS5.js', 'dist/c-AUPLKKCA.js', 'dist/c-3H7RHTUR.js', 'dist/c-6VVVGEJH.js', 'dist/c-IAD3TVAU.js', 'dist/c-QIMXNLUI.js', 'dist/c-OJVYL4OK.js', 'dist/c-IJQUX4MW.js', 'dist/c-6HB6ECFR.js', 'dist/c-FNQVLYU3.js', 'dist/c-ZCV5BFU6.js', 'dist/c-G7QNVRA2.js', 'dist/c-TTC4AML4.js', 'dist/c-YHAEOZG4.js', 'dist/c-ONSAJTAF.js', 'dist/c-JYBM6R54.js', 'dist/c-IPX7ZDEQ.js', 'dist/c-2HQ5X66B.js', 'dist/c-KUK26HDT.js', 'dist/c-BM6ZG3WR.js', 'dist/c-DHKPK7BQ.js', 'dist/c-PWPNEVB3.js', 'dist/c-PL23FSCZ.js', 'dist/c-JQX7OD2S.js', 'dist/c-67S3SI4F.js', 'dist/c-7O5TESNQ.js', 'dist/c-Q7YYN74D.js', 'dist/c-JYHGR3R2.js', 'dist/c-4VFT3H5T.js', 'dist/c-DSCCJBLH.js', 'dist/c-MLWXE6KL.js', 'dist/c-G6Y43DUG.js', 'dist/c-GGOT6HF7.js', 'dist/c-6K6S3CCJ.js', 'dist/c-Z6SAJRK3.js', 'dist/c-MYMWGCAK.js', 'dist/c-UFXKCMM2.js', 'dist/c-I6SNICWJ.js', 'dist/c-RK3T4Z32.js', 'dist/c-F4G2MKB6.js', 'dist/c-6O5SHFO2.js', 'dist/c-ZNKQBTT7.js', 'dist/c-C7GFGIR2.js', 'dist/c-4YEXCQTX.js', 'dist/c-Z3MKG7UI.js', 'dist/c-KD33LSN4.js', 'dist/c-BWIVHM5G.js', 'dist/c-HR7QZL3I.js', 'dist/c-SYH5FIJW.js', 'dist/c-MWA53XII.js', 'dist/c-EDYGI7MC.js', 'dist/c-VRXSOUMD.js', 'dist/c-FMM54JPZ.js', 'dist/c-4OV4NNRD.js', 'dist/c-NKYSE7HC.js', 'dist/c-LZ4WHMEB.js', 'dist/c-O4NUCLXX.js', 'dist/c-QGKVKYND.js', 'dist/a-QBNX5PKO.js', 'dist/c-ETXEPJDW.js', 'dist/c-FM7RUMZK.js', 'dist/c-IAEEKV4K.js', 'dist/c-YOIDUC7H.js', 'dist/c-BDE3IRXB.js', 'dist/c-2KLJYANG.js', 'dist/c-MDCSJNXO.js', 'dist/c-VLKSZMQF.js', 'dist/c-B5ALHFPQ.js', 'dist/c-WZLHQ5WD.js', 'dist/c-N5GYBMML.js', 'dist/c-T76THWMQ.js', 'dist/c-VEM3B5DT.js', 'dist/c-35TJUMLL.js', 'dist/c-NKC5TH23.js', 'dist/c-RBEJGECE.js', 'dist/c-5VMNGL3N.js', 'dist/c-O7QT5FOK.js', 'dist/c-7JS7533W.js', 'dist/c-OWMO6CYA.js', 'dist/c-HDCUYRGM.js', 'dist/c-CHFRZ6XJ.js', 'dist/c-3D7527E7.js', 'dist/c-HQIK4Y6H.js', 'dist/c-FJSQAPZM.js', 'dist/c-3GETJYXP.js', 'dist/c-DTGIV3YA.js', 'dist/c-QJAQ34HV.js', 'dist/c-3GGQFQUM.js', 'dist/c-CJNF2JRS.js', 'dist/c-Z4FXBBKM.js', 'dist/c-MIWIGGKU.js', 'dist/c-A3BGJYF3.js', 'dist/c-DAFFAVDH.js', 'dist/c-KTKGHEWL.js', 'dist/c-DL2TKIMI.js', 'dist/c-CMQTBJ7V.js', 'dist/c-K2N4ZBZJ.js', 'dist/c-IAUKTZL2.js', 'dist/c-RK2S5LLQ.js', 'dist/c-KNAEW2D6.js', 'dist/c-CCJON4UU.js', 'dist/c-UJTVR6ZK.js', 'dist/c-I5X2IGBY.js', 'dist/c-4SZNZMZA.js', 'dist/c-MVQJHLF2.js', 'dist/c-3ZQ5F4N2.js', 'dist/c-J3XA3W4O.js', 'dist/c-H3H763NF.js', 'dist/c-OTHL4FPC.js', 'dist/c-TN7V67QD.js', 'dist/c-PLEFO564.js', 'dist/c-UX2EEPKO.js', 'dist/c-MF5H6F3J.js', 'dist/c-RNODUER6.js', 'dist/c-B2DD42ZM.js', 'dist/c-GBCFTUXS.js', 'dist/c-O34ALHFX.js', 'dist/c-JHSOCTEW.js', 'dist/c-ZZXPMGR3.js', 'dist/c-PDKTBJ3R.js', 'dist/c-I7HROPDW.js', 'dist/c-5YPYMEQX.js', 'dist/c-MNFII3W2.js', 'dist/c-5ZV5MTGE.js', 'dist/c-SK5HK2ML.js', 'dist/c-TJRFJT4Z.js', 'dist/c-HG2KJG7F.js', 'dist/c-B2SDS5OV.js', 'dist/c-AEG2CTM7.js', 'dist/c-SO5Z2RXA.js', 'dist/c-72X34TAZ.js', 'dist/c-RGI3EF3D.js', 'dist/c-5J2XJWR4.js', 'dist/c-ME7BD45G.js', 'dist/c-W2SMHPZL.js', 'dist/c-XAPYCA6L.js', 'dist/c-QPQERX4C.js', 'dist/c-FRXUJSYB.js', 'dist/c-TZJBTG4J.js', 'dist/c-4GU7YS7A.js', 'dist/c-QPHQPXBO.js', 'dist/c-PBHQWL6K.js', 'dist/c-67VRQ7VD.js', 'dist/c-MISRMA54.js', 'dist/c-YEBC7QPI.js', 'dist/c-IFTWKZ2A.js', 'dist/c-6IUFPOFP.js', 'dist/c-XM7IQRHR.js', 'dist/c-JVYLP3RP.js', 'dist/c-KGZ7KCFS.js', 'dist/c-JXN5K5UU.js', 'dist/c-RMROUPU7.js', 'dist/c-KXB2FP3D.js', 'dist/c-7YO4DFAF.js', 'dist/c-HAG4OUMP.js', 'dist/c-2D5YUQLX.js', 'dist/c-IQ5EXEFT.js', 'dist/c-W4ELVQAO.js', 'dist/c-AYLVVZXI.js', 'dist/c-5VGM53MR.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/inter-latin-wght-normal.woff2', 'media/fonts/jetbrains-mono-latin-wght-normal.woff2', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'media/fonts/space-grotesk-latin-wght-normal.woff2',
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
