/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-3qebtcb7'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/visual-novo.min.css', 'css/divertido.min.css', 'media/lp/snh-acena.webp', 'media/lp/snh-surpreso.webp', 'media/lp/snh-comemora.webp', 'media/lp/snh-danca.webp', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-W5D64ODS.js', 'dist/c-FQ3HGIV5.js', 'dist/c-UP7DHHLM.js', 'dist/c-C7E57FWT.js', 'dist/c-K3DDBXL2.js', 'dist/c-227WSAYX.js', 'dist/c-OGQTOCGP.js', 'dist/c-OS4GSSDA.js', 'dist/c-4QSKGVOG.js', 'dist/c-JTULAMDA.js', 'dist/c-VLEV45TM.js', 'dist/c-ALRBTZ6H.js', 'dist/c-3FGZXYVL.js', 'dist/c-KKLVTM3S.js', 'dist/c-GMJBHDG5.js', 'dist/c-G3KUTFTG.js', 'dist/c-IALLDOBO.js', 'dist/c-56RD5GU2.js', 'dist/c-7N4L7SHP.js', 'dist/c-DG6UHC6T.js', 'dist/c-KIZLHWVQ.js', 'dist/c-MIWBJIZV.js', 'dist/c-HFDJZLUQ.js', 'dist/c-5HURSK34.js', 'dist/c-T2E6A5QZ.js', 'dist/c-22QQLMPO.js', 'dist/c-WCEMJ4MV.js', 'dist/c-BLXUJBMS.js', 'dist/c-62FP4O7R.js', 'dist/c-TPEV6IPO.js', 'dist/c-TXS27R6U.js', 'dist/c-VMC6SIGK.js', 'dist/c-ZFOO3XBK.js', 'dist/c-AKYHXNS6.js', 'dist/c-NTTYS7L2.js', 'dist/c-VSFGJQPY.js', 'dist/c-L2BF6Y5P.js', 'dist/c-KQQ5L7KS.js', 'dist/c-EH3F4IQL.js', 'dist/c-RUXJ4AGC.js', 'dist/c-VTEM5BQV.js', 'dist/c-DOYFZIHT.js', 'dist/c-XO6UBWXP.js', 'dist/c-UOA23UWV.js', 'dist/c-ZQR5HIYS.js', 'dist/c-IXKVBTMZ.js', 'dist/c-SBAJYPMI.js', 'dist/c-7BIHAX6A.js', 'dist/c-UI7SKQBJ.js', 'dist/c-RQ5AP63L.js', 'dist/c-L4GN2KPP.js', 'dist/c-Y6GOD6RX.js', 'dist/c-RAMODLM5.js', 'dist/c-E5I54I6O.js', 'dist/c-HJ2QPA2Y.js', 'dist/c-REFKXLL3.js', 'dist/c-SMNPINP2.js', 'dist/c-VHAQO5AE.js', 'dist/c-DXW3KAYT.js', 'dist/c-GMF6SV7J.js', 'dist/c-WMQR3EKN.js', 'dist/c-HUBNT5KW.js', 'dist/c-WI74NIBB.js', 'dist/c-6SXWLVWZ.js', 'dist/c-U4PGGZGI.js', 'dist/c-RZ54NDBR.js', 'dist/c-I6V3UVC6.js', 'dist/c-II6SBDRH.js', 'dist/c-S62JV3AM.js', 'dist/c-EZBKOGXI.js', 'dist/c-53GJM4QL.js', 'dist/c-PTB7MQDC.js', 'dist/c-KDQP5CBU.js', 'dist/c-D4OJNX4H.js', 'dist/c-VUTRAUJB.js', 'dist/c-DSMVH63H.js', 'dist/c-RD6FV23X.js', 'dist/c-7WNL3HTK.js', 'dist/c-GTTTGGPD.js', 'dist/c-DG7N7NU2.js', 'dist/c-TP6WX2RE.js', 'dist/c-EJ3QNZJO.js', 'dist/c-2KARJL4V.js', 'dist/c-HZ37XZSI.js', 'dist/c-WNH7GNSK.js', 'dist/c-ADEHUTIH.js', 'dist/c-VWKJSJN7.js', 'dist/c-ITJZ4JMQ.js', 'dist/c-X2M3PHXD.js', 'dist/c-6R4OGOMH.js', 'dist/c-YQW3L4MJ.js', 'dist/c-4YPH4L75.js', 'dist/c-2VBBAXNQ.js', 'dist/c-PLWAI4DT.js', 'dist/c-NENXZTZA.js', 'dist/c-MPFOHMRT.js', 'dist/c-WUQDTSNE.js', 'dist/c-F6T7ZEZS.js', 'dist/c-7QHVSWBB.js', 'dist/c-UY22XSH7.js', 'dist/c-DOOF32LZ.js', 'dist/c-SCI3WKRN.js', 'dist/c-SLRVNQ4U.js', 'dist/c-ONRCZ4YY.js', 'dist/c-D23TW4TS.js', 'dist/c-2GTXHL7Q.js', 'dist/c-FGGY4POO.js', 'dist/c-LTNHR6HH.js', 'dist/c-IRPNSRRZ.js', 'dist/c-E7SMZ3EG.js', 'dist/c-6P5I74EA.js', 'dist/c-PJV27P3O.js', 'dist/c-IJLCTWCJ.js', 'dist/c-ZY2KBVXN.js', 'dist/c-4XOOQK7V.js', 'dist/c-4SJQIPS3.js', 'dist/c-OOXUXT2T.js', 'dist/c-FFFMABDY.js', 'dist/c-7KRNWD5O.js', 'dist/c-NYUSV4S6.js', 'dist/c-IIHHXRRU.js', 'dist/c-TBN6WSB5.js', 'dist/c-A4SG332T.js', 'dist/c-TZTNJ4QZ.js', 'dist/c-OACHMVI5.js', 'dist/c-3EL2XQ4X.js', 'dist/c-X6JVMOQ3.js', 'dist/c-3BCPZP5T.js', 'dist/c-YHUBPA3A.js', 'dist/c-RNAIY7HE.js', 'dist/c-LLGITXIH.js', 'dist/c-L2WYJ6Z4.js', 'dist/c-B55S7VL5.js', 'dist/c-ZVJKQ5AP.js', 'dist/c-N36PQQ5X.js', 'dist/c-TWAQNUPL.js', 'dist/c-77DDTHGT.js', 'dist/c-375KV3FS.js', 'dist/c-RW627JP6.js', 'dist/c-Y7O5HNWJ.js', 'dist/c-XAFLUIFC.js', 'dist/c-WB6O463R.js', 'dist/c-NMN2M6DP.js', 'dist/c-O73CBP5X.js', 'dist/c-NFUQT7TR.js', 'dist/c-LPCBKCW4.js', 'dist/c-5KHP2BGZ.js', 'dist/c-F3B2YDDQ.js', 'dist/c-IKXXNNFW.js', 'dist/c-74NMWGO6.js', 'dist/c-JM4GLTJ4.js', 'dist/c-X276N7ZH.js', 'dist/c-UXG2MOYE.js', 'dist/c-YIVIWAAX.js', 'dist/c-X7JTZTXH.js', 'dist/c-S5SUTYGB.js', 'dist/c-GAOFRA3X.js', 'dist/c-3IOTPBGS.js', 'dist/a-3QEBTCB7.js', 'dist/c-6CKDT7QA.js', 'dist/c-7WDSU6FA.js', 'dist/c-5GCYCOWR.js', 'dist/c-ZDV3MRR6.js', 'dist/c-67ETSIBA.js', 'dist/c-RYISSNMY.js', 'dist/c-VTRKARZF.js', 'dist/c-4NITFNI2.js', 'dist/c-WC33PBP6.js', 'dist/c-ROFPKDUW.js', 'dist/c-FSEYPWS2.js', 'dist/c-FJPKFMJ5.js', 'dist/c-43GDBDCC.js', 'dist/c-UAW3NWPN.js', 'dist/c-RPE23DYM.js', 'dist/c-CLJOLWI4.js', 'dist/c-SG6TSJBV.js', 'dist/c-WGJV7SAU.js', 'dist/c-5EFI55KE.js', 'dist/c-LEO522FE.js', 'dist/c-RBP27QPH.js', 'dist/c-RXSB35H6.js', 'dist/c-PGYVDASM.js', 'dist/c-U7MCIGX3.js', 'dist/c-PNG6I5PD.js', 'dist/c-7NINCU63.js', 'dist/c-EYS26ZYE.js', 'dist/c-DWVEA46Y.js', 'dist/c-BQ2HJYID.js', 'dist/c-VYKLVQNM.js', 'dist/c-SDYRYD6T.js', 'dist/c-FZWH343I.js', 'dist/c-BJBM3XKI.js', 'dist/c-LOUYHI2Z.js', 'dist/c-BYCBZGUH.js', 'dist/c-HA5D3NXU.js', 'dist/c-OEEYNSCO.js', 'dist/c-C4YQA6Z6.js', 'dist/c-F6MPBTY3.js', 'dist/c-EUFGYJEU.js', 'dist/c-HABHC3IK.js', 'dist/c-UZRP2WVC.js', 'dist/c-DRYWGU2I.js', 'dist/c-WRH4SC75.js', 'dist/c-T3ELEVYT.js', 'dist/c-WIGFT3KB.js', 'dist/c-SBTDGLB6.js', 'dist/c-O5NPQGLV.js', 'dist/c-NWQCEIPY.js', 'dist/c-EKYKYNZN.js', 'dist/c-XA6L3E3V.js', 'dist/c-GVLV3CKM.js', 'dist/c-KD4X4XSJ.js', 'dist/c-VKV2E5S3.js', 'dist/c-H7YKUZFB.js', 'dist/c-HL3LVAZF.js', 'dist/c-NCBNMC3J.js', 'dist/c-CBIFGOIC.js', 'dist/c-7LQ5KTUK.js', 'dist/c-ZBPLLGEQ.js', 'dist/c-K4YJ6LHZ.js', 'dist/c-MHIXU6HD.js', 'dist/c-AS3QFWDJ.js', 'dist/c-AGCPMGAJ.js', 'dist/c-OBZWZITG.js', 'dist/c-VNW66PER.js', 'dist/c-WHAJMNXF.js', 'dist/c-O54RKZFK.js', 'dist/c-E3DKAUTT.js', 'dist/c-UYCWQGEQ.js', 'dist/c-XRIXWBTF.js', 'dist/c-NOTR7ANJ.js', 'dist/c-APJMUMAJ.js', 'dist/c-4526ZQOS.js', 'dist/c-LJKJNWRO.js', 'dist/c-5AJ6OIL4.js', 'dist/c-HBTZDFYF.js', 'dist/c-Y4V2T5QG.js', 'dist/c-3QYMGZNQ.js', 'dist/c-ZUK4WBYP.js', 'dist/c-OR72GOOM.js', 'dist/c-MD4XRWZZ.js', 'dist/c-GYOB4VES.js', 'dist/c-KYOSSF7A.js', 'dist/c-DB7GZYHC.js', 'dist/c-TPWEL3PS.js', 'dist/c-EC5C5DZB.js', 'dist/c-6UYZIV5B.js', 'dist/c-YNJGH2AJ.js', 'dist/c-XKX2O4JO.js', 'dist/c-UFAS5BNW.js', 'dist/c-USBH2DOU.js', 'dist/c-ZBY7TFXO.js', 'dist/c-JDTQMR6D.js', 'dist/c-QQD4FJX3.js', 'dist/c-DOZ56VZK.js', 'dist/c-BZ4T7FOI.js', 'dist/c-T2SBUI6E.js', 'dist/c-HMXIZ7A5.js', 'dist/c-BDJQSGJ4.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
