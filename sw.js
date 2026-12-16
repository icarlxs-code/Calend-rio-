/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-dpfo6pvm'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/sobrio.min.css', 'media/lp/snh-acena.webp', 'media/lp/snh-surpreso.webp', 'media/lp/snh-comemora.webp', 'media/lp/snh-danca.webp', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-FHZNWWMG.js', 'dist/c-LPOASJS3.js', 'dist/c-C4RCC4QV.js', 'dist/c-OVMAV2NC.js', 'dist/c-A5SGSACH.js', 'dist/c-UQFRXLF2.js', 'dist/c-ALHPELKH.js', 'dist/c-II7I4ZLB.js', 'dist/c-FCLMF4SS.js', 'dist/c-FSO23FPY.js', 'dist/c-KZK37MBW.js', 'dist/c-PVYZ6DRO.js', 'dist/c-ZSNI6XRW.js', 'dist/c-4QOM6H7Z.js', 'dist/c-QQN4LNLY.js', 'dist/c-2CNBG6QP.js', 'dist/c-QLTPMXPD.js', 'dist/c-A3JA4KEX.js', 'dist/c-INNWHGF7.js', 'dist/c-WLBXSVP4.js', 'dist/c-OYBLNLNT.js', 'dist/c-BTOWJ7BO.js', 'dist/c-BK4PNCJF.js', 'dist/c-AFHPXHUC.js', 'dist/c-7IVQVJJZ.js', 'dist/c-7NCUQJQC.js', 'dist/c-LX5AXX6Q.js', 'dist/c-PK7QHC7M.js', 'dist/c-2QXWSVJY.js', 'dist/c-RIDZ3IX3.js', 'dist/c-62KLXCXW.js', 'dist/c-4JAWENCM.js', 'dist/c-UTHTWDG5.js', 'dist/c-QH7ZXY66.js', 'dist/c-6MVHIV7K.js', 'dist/c-7E2GOFJL.js', 'dist/c-FMKYIP4F.js', 'dist/c-JBK7CHCH.js', 'dist/c-SA5N54BX.js', 'dist/c-L3IGTSSD.js', 'dist/c-5SRDXXLZ.js', 'dist/c-EVJ72M4E.js', 'dist/c-WEOV3NZT.js', 'dist/c-DAMMWHTY.js', 'dist/c-64WXAAY3.js', 'dist/c-I5X4QVIG.js', 'dist/c-QRYBLLHE.js', 'dist/c-SB3WFX56.js', 'dist/c-OCHINGDL.js', 'dist/c-6WLPB3ER.js', 'dist/c-QSDS7SS2.js', 'dist/c-EXHDFASN.js', 'dist/c-3A5O5OO4.js', 'dist/c-XOVPUW6E.js', 'dist/c-DGBLAMGK.js', 'dist/c-FFRDO7LS.js', 'dist/c-KJLGEF6S.js', 'dist/c-T6Y7UGTS.js', 'dist/c-6FZG4GFS.js', 'dist/c-BZZS5JVM.js', 'dist/c-SMKTNN63.js', 'dist/c-BJQZRSGJ.js', 'dist/c-SX3PLOKE.js', 'dist/c-R2TQ5KFX.js', 'dist/c-ZIWEBGDK.js', 'dist/c-EMHARVEB.js', 'dist/c-G2B5IHVZ.js', 'dist/c-Q5SYUTRE.js', 'dist/c-AIWFYFLU.js', 'dist/c-PMPTHUXP.js', 'dist/c-D35JEGRF.js', 'dist/c-ZPT6CXIT.js', 'dist/c-BA5ZGFJF.js', 'dist/c-BZ2GFVBU.js', 'dist/c-VK7VEYKR.js', 'dist/c-45QWM335.js', 'dist/c-XPXL3UV4.js', 'dist/c-5BX4LMM7.js', 'dist/c-3BVI6DWD.js', 'dist/c-DICFF344.js', 'dist/c-OKZJWKEF.js', 'dist/c-524M4YJM.js', 'dist/c-YZ5P5LWJ.js', 'dist/c-OH7LXWNC.js', 'dist/c-7XL6GOEQ.js', 'dist/c-M547LWG3.js', 'dist/c-KQG4DLX7.js', 'dist/c-DCNFH6JN.js', 'dist/c-RZHPUEVK.js', 'dist/c-77VUJAI5.js', 'dist/c-WTTYTSMW.js', 'dist/c-EGTBUL6K.js', 'dist/c-DLZAKQ6U.js', 'dist/c-MOVTR7IG.js', 'dist/c-J6EDVLGT.js', 'dist/c-7DWSTGQV.js', 'dist/c-S24BBF56.js', 'dist/c-IRXUA2O5.js', 'dist/c-D7EYZOMJ.js', 'dist/c-IWEGN2RL.js', 'dist/c-ZPE6HKJ7.js', 'dist/c-OLJ64SRT.js', 'dist/c-LWVOHPKJ.js', 'dist/c-O5Y2F7X5.js', 'dist/c-Q6J3HNBO.js', 'dist/c-2J5H5ZM6.js', 'dist/c-3QD3EV6U.js', 'dist/c-TCQWNAHI.js', 'dist/c-4LI2QM6R.js', 'dist/c-JXN4GM6I.js', 'dist/c-ABYS4HUA.js', 'dist/c-VCLG2AQH.js', 'dist/c-W64TEVSR.js', 'dist/c-U4UKKFAQ.js', 'dist/c-MCX7HWEJ.js', 'dist/c-GXTOP5YK.js', 'dist/c-WRIUMLAJ.js', 'dist/c-7C5UQNMR.js', 'dist/c-SLPHOOTB.js', 'dist/c-FOVS7KVR.js', 'dist/c-RXFRQ4J6.js', 'dist/c-5K2XHOWK.js', 'dist/c-6JU7W2IU.js', 'dist/c-D77HGKJS.js', 'dist/c-637JA7WI.js', 'dist/c-WJ2TERTN.js', 'dist/c-NV7GQM7R.js', 'dist/c-YVWPGDMJ.js', 'dist/c-DL5MFAJG.js', 'dist/c-K5YNSTSM.js', 'dist/c-HCMZ7CUK.js', 'dist/c-MZBTUHTY.js', 'dist/c-43AYRH3F.js', 'dist/c-B5UP3I37.js', 'dist/c-HGWSBVWI.js', 'dist/c-NPYOUJCW.js', 'dist/c-X52RXZOU.js', 'dist/c-AOORF2V4.js', 'dist/c-LYPEAJJS.js', 'dist/c-E62UIP6N.js', 'dist/c-PFFJ3PTE.js', 'dist/c-6P2Q5UZX.js', 'dist/c-JJE7LPPY.js', 'dist/c-F4OB3TVY.js', 'dist/c-K4BJYXDW.js', 'dist/c-EIPURZVP.js', 'dist/c-AZZBLUMO.js', 'dist/c-6KPIMALF.js', 'dist/c-QFYECQQZ.js', 'dist/c-EBUI5UO6.js', 'dist/c-IGJHZYBH.js', 'dist/c-TS5QZSZU.js', 'dist/c-J3ANTP5H.js', 'dist/c-II5F3GEI.js', 'dist/c-3MAOQ52Q.js', 'dist/c-RF5FRARR.js', 'dist/c-OWAU5FMU.js', 'dist/c-WXC6YR4U.js', 'dist/c-NS6VSC63.js', 'dist/c-CBT34WHD.js', 'dist/c-JFAYMERZ.js', 'dist/c-ARTSM7QR.js', 'dist/a-DPFO6PVM.js', 'dist/c-D5Y56QIP.js', 'dist/c-NF5J65JU.js', 'dist/c-ZULDSUKJ.js', 'dist/c-7XXW3GDX.js', 'dist/c-NSVTUD5K.js', 'dist/c-T4ECFFCZ.js', 'dist/c-ZR54G3YF.js', 'dist/c-KTRDPW6W.js', 'dist/c-3EDUP6PJ.js', 'dist/c-3JQHOCYI.js', 'dist/c-VXC3ACUA.js', 'dist/c-AB5UUM5I.js', 'dist/c-TE7VBTWX.js', 'dist/c-7DPXLS3Z.js', 'dist/c-UNQJZBSB.js', 'dist/c-AWWOAYD2.js', 'dist/c-KELDYXVC.js', 'dist/c-OSRJOOV2.js', 'dist/c-4ATE3T3K.js', 'dist/c-3FIZJDYD.js', 'dist/c-YCE4WEXV.js', 'dist/c-NVIH7QWI.js', 'dist/c-TO5RATPA.js', 'dist/c-GRPZVWTJ.js', 'dist/c-Y4665JXM.js', 'dist/c-K4PHHQVI.js', 'dist/c-6BZXELG4.js', 'dist/c-6GKEB2IF.js', 'dist/c-MXEB6QHY.js', 'dist/c-R2QE456Q.js', 'dist/c-ARF2R2BR.js', 'dist/c-WC2GFULM.js', 'dist/c-QTW44XNV.js', 'dist/c-DX7UO5XB.js', 'dist/c-SRYVVIQJ.js', 'dist/c-LSTF6GGV.js', 'dist/c-FWWO23BX.js', 'dist/c-S6IWDCKF.js', 'dist/c-OLDGCHEP.js', 'dist/c-73RIJ7U5.js', 'dist/c-JRKGH7B6.js', 'dist/c-N7VTXES3.js', 'dist/c-4QDIQNOT.js', 'dist/c-BDYVWKZW.js', 'dist/c-Z57FPGL3.js', 'dist/c-726PZQSD.js', 'dist/c-EBHXZJW2.js', 'dist/c-PT5FNVBN.js', 'dist/c-TRCPPMUW.js', 'dist/c-6BJBUBCD.js', 'dist/c-2EE54QYI.js', 'dist/c-TYRU33BM.js', 'dist/c-FEN7ZPN3.js', 'dist/c-PJBEXBD5.js', 'dist/c-XHLBMFQ6.js', 'dist/c-HXDBDLGZ.js', 'dist/c-X76NIECX.js', 'dist/c-DDTJPGDH.js', 'dist/c-43OPOWEB.js', 'dist/c-3TNLXPBB.js', 'dist/c-GC6W6RA6.js', 'dist/c-QJGOJCL2.js', 'dist/c-X2DOSPB6.js', 'dist/c-3ZVCR7ZC.js', 'dist/c-WM4TR6TW.js', 'dist/c-4DXFEX5D.js', 'dist/c-DIE5NK4G.js', 'dist/c-3H5GLMOU.js', 'dist/c-RCZA4QRS.js', 'dist/c-KDE3FLMP.js', 'dist/c-XTPFAWBW.js', 'dist/c-345UDJPC.js', 'dist/c-VXQTP5DD.js', 'dist/c-2W47H4T2.js', 'dist/c-2H7OWP4R.js', 'dist/c-JU4FHUSE.js', 'dist/c-YCCBRWYW.js', 'dist/c-PRLQGXNL.js', 'dist/c-CYQY2V2G.js', 'dist/c-4HQUFBKE.js', 'dist/c-LSHB75XZ.js', 'dist/c-ROA4XS6P.js', 'dist/c-IO6TTC2W.js', 'dist/c-CYFB56WR.js', 'dist/c-FW6VFK3X.js', 'dist/c-LKIECUXE.js', 'dist/c-6LY5ETMA.js', 'dist/c-SK6D2IYI.js', 'dist/c-MXYBPXCS.js', 'dist/c-WDYLAVWC.js', 'dist/c-ZABWB4SV.js', 'dist/c-RBGDS634.js', 'dist/c-TZUC32IJ.js', 'dist/c-3PGBYRM6.js', 'dist/c-EEVJ7QIB.js', 'dist/c-BG4ELLDM.js', 'dist/c-TOWYTWG3.js', 'dist/c-GB2HK2P4.js', 'dist/c-PNWBPZNI.js', 'dist/c-BK4OJA5N.js', 'dist/c-OVMGEZJ3.js', 'dist/c-INPWJFGW.js', 'dist/c-MSYEDGDZ.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
