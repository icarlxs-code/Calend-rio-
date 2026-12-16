/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-7k23yoy5'/*CACHE*/;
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
  /*FILES*/ 'dist/c-SANGYHAK.js', 'dist/c-S6DZVIPL.js', 'dist/c-CSRXQ3ZY.js', 'dist/c-F5U657NI.js', 'dist/c-OLTFXLNO.js', 'dist/c-ADTZ53CY.js', 'dist/c-7ATT567T.js', 'dist/c-XZ6YP6ZU.js', 'dist/c-2PSZ6UZB.js', 'dist/c-S4MVYWBY.js', 'dist/c-TDPSZI3A.js', 'dist/c-7YORII4A.js', 'dist/c-ERXYAJY5.js', 'dist/c-G4VSU5II.js', 'dist/c-DIEXXCUJ.js', 'dist/c-H6ABERVN.js', 'dist/c-RYAGTF2Y.js', 'dist/c-C5JPWQGZ.js', 'dist/c-ZX6RVZ5O.js', 'dist/c-F345DXE5.js', 'dist/c-UOHRXFCG.js', 'dist/c-AVS5BUQY.js', 'dist/c-IH2XH74X.js', 'dist/c-2M5A6B3B.js', 'dist/c-LDQNL6PV.js', 'dist/c-7QPTWCUG.js', 'dist/c-G22PZ4OB.js', 'dist/c-RF44Y776.js', 'dist/c-Q765D4XM.js', 'dist/c-UNQMUV6X.js', 'dist/c-35QK6K22.js', 'dist/c-MIMS7P6Z.js', 'dist/c-EHAOB6JQ.js', 'dist/c-3M5SF4E6.js', 'dist/c-6G4B5A73.js', 'dist/c-34J62M7E.js', 'dist/c-JP67RI7Y.js', 'dist/c-RRBTRJNB.js', 'dist/c-5NQIRU6D.js', 'dist/c-TPMJDIIU.js', 'dist/c-EAGOO4R3.js', 'dist/c-AKNO3CKJ.js', 'dist/c-P7BTGJ4A.js', 'dist/c-HWGXKKPD.js', 'dist/c-EXWSCUXS.js', 'dist/c-4CAJLTYK.js', 'dist/c-3M2SKPT7.js', 'dist/c-3WMJWX2K.js', 'dist/c-JH7SEA36.js', 'dist/c-ZJ2LRBIA.js', 'dist/c-GDUNTVGU.js', 'dist/c-GZLDMV7G.js', 'dist/c-AJV6Y26B.js', 'dist/c-U5FZZYTE.js', 'dist/c-WVIASU3Y.js', 'dist/c-RDYS2OA3.js', 'dist/c-OHB3WDKM.js', 'dist/c-H7KY73YJ.js', 'dist/c-WV5OWSRR.js', 'dist/c-YBVAOK7B.js', 'dist/c-V6AMKTJE.js', 'dist/c-ANS5VCUQ.js', 'dist/c-I7NOS7Y3.js', 'dist/c-VKQAL35F.js', 'dist/c-3XENNA5Q.js', 'dist/c-B5PJYUNS.js', 'dist/c-J6HYDI7Z.js', 'dist/c-JFZ3N3GD.js', 'dist/c-PB5FX5BM.js', 'dist/c-SUZDB6U6.js', 'dist/c-MP52ROF4.js', 'dist/c-7ZFWE5HO.js', 'dist/c-ZZG3BAWG.js', 'dist/c-FBZTL76I.js', 'dist/c-EA25F32R.js', 'dist/c-AHVVB3HE.js', 'dist/c-EWF5S4HL.js', 'dist/c-WHQU4APD.js', 'dist/c-L5XLN734.js', 'dist/c-PK6VOLQJ.js', 'dist/c-ANSM2AJ7.js', 'dist/c-3LS7HIHC.js', 'dist/c-ZYRLFWY5.js', 'dist/c-K25GCLFA.js', 'dist/c-YTT3VUYQ.js', 'dist/c-VKIXXC4I.js', 'dist/c-3NPH3A3S.js', 'dist/c-CMBK3YI3.js', 'dist/c-VFKNNIS6.js', 'dist/c-TPUQF5R5.js', 'dist/c-GHXRXWAC.js', 'dist/c-ROGC7RM6.js', 'dist/c-ADGZFGPF.js', 'dist/c-MRZI2U67.js', 'dist/c-7CSWUKPZ.js', 'dist/c-QK5SVCO7.js', 'dist/c-YVMPQOKD.js', 'dist/c-57252QM4.js', 'dist/c-5RHJIHRB.js', 'dist/c-BL5TCJWC.js', 'dist/c-23MPYIKC.js', 'dist/c-FYSVBFOW.js', 'dist/c-VPUXBIT5.js', 'dist/c-W3ABT5CT.js', 'dist/c-NA5GQ6HL.js', 'dist/c-YPDK2FCW.js', 'dist/c-SXTD2SXA.js', 'dist/c-APULKH7H.js', 'dist/c-BVDCXOTH.js', 'dist/c-LWWNVQTL.js', 'dist/c-EGQ2UXZT.js', 'dist/c-FRKXXX7T.js', 'dist/c-VA3QBBOQ.js', 'dist/c-DRX5AZUD.js', 'dist/c-IMUAPQJY.js', 'dist/c-QRNNL5V6.js', 'dist/c-52N5TBXV.js', 'dist/c-MGPBS7G3.js', 'dist/c-XGN6N72R.js', 'dist/c-57PWZWWQ.js', 'dist/c-OZ66D42M.js', 'dist/c-3LWEPRI4.js', 'dist/c-CMDTQLDX.js', 'dist/c-7FQUKQRS.js', 'dist/c-W6CWJOAQ.js', 'dist/c-GBDSCV4U.js', 'dist/c-BSDWSJAB.js', 'dist/c-VIFNVEJX.js', 'dist/c-M2X2GLZ7.js', 'dist/c-6QHEA22N.js', 'dist/c-5EDZWZ5F.js', 'dist/c-2AHIXLI4.js', 'dist/c-IO5SK4ZF.js', 'dist/c-QWJIVXIX.js', 'dist/c-MEGJUDMX.js', 'dist/c-5MNYEMUZ.js', 'dist/c-JATVVFDR.js', 'dist/c-MMG3YDLJ.js', 'dist/c-KP5KHJGL.js', 'dist/c-KO3TWNTL.js', 'dist/c-QWNWTFPM.js', 'dist/c-6W3RFBZD.js', 'dist/c-EIABPE33.js', 'dist/c-HOOGOAVY.js', 'dist/c-EEMSG5CV.js', 'dist/c-LWB4FFIY.js', 'dist/c-RARCVHIM.js', 'dist/c-KRAJVQ3F.js', 'dist/c-KMNT6F2Z.js', 'dist/c-XEGGTJAQ.js', 'dist/c-UJ44MHAL.js', 'dist/c-R7OG7POH.js', 'dist/c-TWV33TGN.js', 'dist/c-EW5Q22VH.js', 'dist/c-SFPORJJL.js', 'dist/c-HV56IIFZ.js', 'dist/c-NRCVCEOW.js', 'dist/c-ZOTN3RKI.js', 'dist/c-TOPSCGZM.js', 'dist/c-V3IC6RRY.js', 'dist/a-7K23YOY5.js', 'dist/c-45FFMNG5.js', 'dist/c-YNVLXWQX.js', 'dist/c-264NC65V.js', 'dist/c-54LELY63.js', 'dist/c-KXP5X2FP.js', 'dist/c-K65IAO7B.js', 'dist/c-EFYBYGHK.js', 'dist/c-S35GJ5BT.js', 'dist/c-VC5LMDY7.js', 'dist/c-AIUYVRDK.js', 'dist/c-ZGGXH5S5.js', 'dist/c-XZ4VKWA4.js', 'dist/c-TA4O72O6.js', 'dist/c-5M3BV6AK.js', 'dist/c-D74RQFZQ.js', 'dist/c-AIXKIXOS.js', 'dist/c-BYX4P34E.js', 'dist/c-MB5MSRHJ.js', 'dist/c-NYN6S2PV.js', 'dist/c-CUQATOFX.js', 'dist/c-2WGBGPHW.js', 'dist/c-E2GSYN6Y.js', 'dist/c-OTZVUEY7.js', 'dist/c-GCWVJFMF.js', 'dist/c-BX5MWQMT.js', 'dist/c-MIUKRYMU.js', 'dist/c-IIYOWDET.js', 'dist/c-L62USPAM.js', 'dist/c-WADAGJLS.js', 'dist/c-WR2WQ6ZM.js', 'dist/c-OKRRGEDJ.js', 'dist/c-DNQHB2ES.js', 'dist/c-ICYLS4SL.js', 'dist/c-5YT7XK5H.js', 'dist/c-AMMJ7PSQ.js', 'dist/c-AWPCQCF7.js', 'dist/c-GWR6KHWV.js', 'dist/c-TGDFI222.js', 'dist/c-XB2TFCCS.js', 'dist/c-2EYHGFGQ.js', 'dist/c-3VCTGIK5.js', 'dist/c-OXTELMUK.js', 'dist/c-H2H7TCYD.js', 'dist/c-4O5HW2PW.js', 'dist/c-6B73GE2J.js', 'dist/c-PI6HVCJD.js', 'dist/c-A4QPYBUP.js', 'dist/c-JNAYK22J.js', 'dist/c-K4IGOALT.js', 'dist/c-BR6GIX7Y.js', 'dist/c-GAMYB57O.js', 'dist/c-ANDGON45.js', 'dist/c-WAMGB26T.js', 'dist/c-UA7NWR3C.js', 'dist/c-FO2BUW4Q.js', 'dist/c-UR6U4EPY.js', 'dist/c-XKYG34WZ.js', 'dist/c-TMPPC727.js', 'dist/c-LMGFMSQN.js', 'dist/c-N7MHTMLN.js', 'dist/c-ANTPUOSW.js', 'dist/c-GCNAW6OF.js', 'dist/c-VCA72KOM.js', 'dist/c-EOVI2QE3.js', 'dist/c-VIQLZQ6R.js', 'dist/c-XG7H52OJ.js', 'dist/c-2CZPU3YC.js', 'dist/c-7MONE3WD.js', 'dist/c-KJ4QUNDM.js', 'dist/c-BVTK7JYL.js', 'dist/c-B6NVUNLK.js', 'dist/c-T34LHQJO.js', 'dist/c-6OFEYU2O.js', 'dist/c-4MNAEJDE.js', 'dist/c-4LWPVI7G.js', 'dist/c-MBZPYJZA.js', 'dist/c-XOYUN3RF.js', 'dist/c-6JRLGOIR.js', 'dist/c-ZEBBGV3K.js', 'dist/c-2YPH7JXY.js', 'dist/c-L5O4USN5.js', 'dist/c-5NMA6756.js', 'dist/c-W2VGAAZG.js', 'dist/c-DT2BFRVH.js', 'dist/c-HNFVMIO5.js', 'dist/c-Z5RPFSI6.js', 'dist/c-CRPYEAIH.js', 'dist/c-CICUXWYL.js', 'dist/c-OHVX7FLE.js', 'dist/c-2XTNOYFI.js', 'dist/c-7VDDKWRE.js', 'dist/c-MWBDLRKW.js', 'dist/c-VEMA4Z3Z.js', 'dist/c-LP72BCKE.js', 'dist/c-VSFE3ZEY.js', 'dist/c-3VGBTXSA.js', 'dist/c-OJ4723SR.js', 'dist/c-NZWVAAO3.js', 'dist/c-BAC4YVBB.js', 'dist/c-XYZ64YLR.js', 'dist/c-XTMTBA4Y.js', 'dist/c-VL3KDUBJ.js', 'dist/c-RP5GMFHT.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
