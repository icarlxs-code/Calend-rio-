/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-sdu4qrx7'/*CACHE*/;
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
  /*FILES*/ 'dist/c-3U2SLLZI.js', 'dist/c-WTZ3XOXE.js', 'dist/c-DMTE75P6.js', 'dist/c-AT6DQ2NB.js', 'dist/c-QORDT4AP.js', 'dist/c-ZFOAJFRX.js', 'dist/c-P74VD4FE.js', 'dist/c-FE3GX5T2.js', 'dist/c-NVOSXELP.js', 'dist/c-FWJI46IK.js', 'dist/c-6O4YKVKJ.js', 'dist/c-5DCBOI53.js', 'dist/c-MHRJ3WW7.js', 'dist/c-EXOZUXJN.js', 'dist/c-7XPD5UAZ.js', 'dist/c-IS4ZQUUQ.js', 'dist/c-OCLAV3CD.js', 'dist/c-RQK7WLFM.js', 'dist/c-JJZQT4VO.js', 'dist/c-ZST4KDG7.js', 'dist/c-IFZUNIZ6.js', 'dist/c-DM5TOFUD.js', 'dist/c-J7MWXW2D.js', 'dist/c-XXEQP7LU.js', 'dist/c-XIXO6WRF.js', 'dist/c-FE4G36CF.js', 'dist/c-7WUHJDHG.js', 'dist/c-7VO2SEHA.js', 'dist/c-TPNVMQGZ.js', 'dist/c-XJFGTJE4.js', 'dist/c-6D5UGY6F.js', 'dist/c-Z4B2SFQ6.js', 'dist/c-RBMTIIEP.js', 'dist/c-B5EW4ZCI.js', 'dist/c-DRRX232Q.js', 'dist/c-BSXXGZZJ.js', 'dist/c-3QZRJIPB.js', 'dist/c-NTSMDMUG.js', 'dist/c-I6YN247W.js', 'dist/c-PZJ6GUX3.js', 'dist/c-X4YVABCD.js', 'dist/c-PGOVQQPA.js', 'dist/c-2GLQ5LME.js', 'dist/c-VSMC5VEC.js', 'dist/c-IBVWWRUM.js', 'dist/c-MRIMJN7W.js', 'dist/c-PGTNG5QI.js', 'dist/c-ICE3LEH6.js', 'dist/c-OOZFPKUX.js', 'dist/c-6ETZNXJ7.js', 'dist/c-RUJKF5PH.js', 'dist/c-ZQQA7HF6.js', 'dist/c-2DSCNUWR.js', 'dist/c-HGMIMDDH.js', 'dist/c-5G4H6CZ3.js', 'dist/c-H2KQQQFU.js', 'dist/c-O43HETYJ.js', 'dist/c-TGX5GRRD.js', 'dist/c-OW55NEBP.js', 'dist/c-MMX4ST6T.js', 'dist/c-SMDTXHBU.js', 'dist/c-OW3RYHVT.js', 'dist/c-IBOYEJ7Z.js', 'dist/c-WWE7A62D.js', 'dist/c-TYO5357B.js', 'dist/c-FPOSFRS5.js', 'dist/c-XTCONC3L.js', 'dist/c-DZE7TNOF.js', 'dist/c-2H3VHIO5.js', 'dist/c-LMCCJMNF.js', 'dist/c-O65ALUNW.js', 'dist/c-2JNWC5L3.js', 'dist/c-CMKKX52E.js', 'dist/c-OAQPUNQF.js', 'dist/c-D7FQLAJE.js', 'dist/c-PYQSWFDD.js', 'dist/c-6W2UY3Z6.js', 'dist/c-JBQMIFE2.js', 'dist/c-AQSG3T22.js', 'dist/c-6PN26NQC.js', 'dist/c-LXBVVFUD.js', 'dist/c-WWTCZCC7.js', 'dist/c-PG2MGF6T.js', 'dist/c-XIVCETPE.js', 'dist/c-WIZVZA5F.js', 'dist/c-MWCXXSVJ.js', 'dist/c-EZFV6IZX.js', 'dist/c-YKDYHGL4.js', 'dist/c-CUJSNEWT.js', 'dist/c-L3A6USTD.js', 'dist/c-MYKRMBQF.js', 'dist/c-36JMN7IX.js', 'dist/c-DX56UUKV.js', 'dist/c-DO7UGHDN.js', 'dist/c-2DOT77FV.js', 'dist/c-AEARIKYC.js', 'dist/c-5GC7UPCP.js', 'dist/c-3TSIQCJL.js', 'dist/c-T5KKRYKF.js', 'dist/c-AVZUYNYZ.js', 'dist/c-FUU2OEHU.js', 'dist/c-ZJLZHI27.js', 'dist/c-LHOENJ3H.js', 'dist/c-W3T2UHMM.js', 'dist/c-IHD32B2S.js', 'dist/c-F2AXZL7M.js', 'dist/c-UMKRTXKU.js', 'dist/c-BGAOBG54.js', 'dist/c-VAZWAH4V.js', 'dist/c-3HV6NEL3.js', 'dist/c-BMWF6MHK.js', 'dist/c-INTYGIEF.js', 'dist/c-WXUI5YPF.js', 'dist/c-5PQ55GEX.js', 'dist/c-DFC7JD76.js', 'dist/c-PPP46JAE.js', 'dist/c-R4HJYGEC.js', 'dist/c-HWXMIP7F.js', 'dist/c-ITKCKTX6.js', 'dist/c-XX7VIWIP.js', 'dist/c-4FW2SOIS.js', 'dist/c-GKXQGEZD.js', 'dist/c-QZTR3AGU.js', 'dist/c-DHLEIK7J.js', 'dist/c-CE3ILWR7.js', 'dist/c-BDVFW2XC.js', 'dist/c-JTAABLQS.js', 'dist/c-ZUJVRUXN.js', 'dist/c-T33FF4EX.js', 'dist/c-DXUDYTVJ.js', 'dist/c-PEFFF4AU.js', 'dist/c-QSEOZP5R.js', 'dist/c-3Q2OQTVV.js', 'dist/c-BYFPPLX2.js', 'dist/c-7CD7H5M2.js', 'dist/c-3MYUBICU.js', 'dist/c-HLWNGMHV.js', 'dist/c-SN3VWVTL.js', 'dist/c-TK4DI2EL.js', 'dist/c-A45IG274.js', 'dist/c-MNDCPOSJ.js', 'dist/c-IZWDOZ6T.js', 'dist/c-DTZRHY5U.js', 'dist/c-IQCF6M26.js', 'dist/c-T3U4UJE7.js', 'dist/c-CZB7WLJY.js', 'dist/c-EI7KQIEF.js', 'dist/c-HI3HDLQY.js', 'dist/c-E5OORS46.js', 'dist/c-IF53S2SE.js', 'dist/c-SMO7G6MS.js', 'dist/c-EZZN2WXH.js', 'dist/c-LZ366KQZ.js', 'dist/c-JRYALCV7.js', 'dist/c-F54VBNEO.js', 'dist/c-CKZKLSFC.js', 'dist/c-GHABV5WH.js', 'dist/c-5DRMXI2C.js', 'dist/c-EJGNRTOW.js', 'dist/c-HDUKYDAI.js', 'dist/c-4V5EI5HF.js', 'dist/a-SDU4QRX7.js', 'dist/c-DCUAGXW3.js', 'dist/c-4WVAGC6R.js', 'dist/c-AU5OIP3B.js', 'dist/c-WHTKLDLE.js', 'dist/c-2YOYY3XY.js', 'dist/c-SPSKZMR4.js', 'dist/c-H7XNCDUS.js', 'dist/c-A2LJZCCW.js', 'dist/c-57UC6ST7.js', 'dist/c-SP5FER4T.js', 'dist/c-C4VM3RSP.js', 'dist/c-EXY5U3CQ.js', 'dist/c-5SWCDRPX.js', 'dist/c-G2G5E6SM.js', 'dist/c-B3BM5HQV.js', 'dist/c-HDYJ7I4F.js', 'dist/c-ODPY4GCZ.js', 'dist/c-2AWFIAZC.js', 'dist/c-46RRB3IZ.js', 'dist/c-RYIPJRPV.js', 'dist/c-ES6DKLAC.js', 'dist/c-PKMAPPHQ.js', 'dist/c-WBCXT4FM.js', 'dist/c-OMCCZOP5.js', 'dist/c-IENENIJD.js', 'dist/c-CFMG6JVQ.js', 'dist/c-USKRQWPS.js', 'dist/c-ONF554O5.js', 'dist/c-3CBRDD4N.js', 'dist/c-2KTLVP2F.js', 'dist/c-DK4PP467.js', 'dist/c-DKQGL7FW.js', 'dist/c-KBDBJNHT.js', 'dist/c-BW5ICH5G.js', 'dist/c-2XASQ4YA.js', 'dist/c-XWPFBW24.js', 'dist/c-MQ7E45GW.js', 'dist/c-2TOVNAW3.js', 'dist/c-YUAVN6VU.js', 'dist/c-L6QUUE3K.js', 'dist/c-IMQOZVNB.js', 'dist/c-RPC4YKBG.js', 'dist/c-3IBXDRXL.js', 'dist/c-CHR3HS2L.js', 'dist/c-SDVVZZBN.js', 'dist/c-ZDOEZXJI.js', 'dist/c-OID3LTAB.js', 'dist/c-BFLZDSU6.js', 'dist/c-PHCQ4S6H.js', 'dist/c-TQUCNLBJ.js', 'dist/c-P6DXIAAG.js', 'dist/c-JZWXN6DW.js', 'dist/c-3NXE7XYU.js', 'dist/c-CVAICYED.js', 'dist/c-7ZIN5FA7.js', 'dist/c-P5NKOPUB.js', 'dist/c-KMZYZ6DN.js', 'dist/c-RM3MGBPB.js', 'dist/c-VHXY6RM3.js', 'dist/c-32QGERRT.js', 'dist/c-M2KL5A5X.js', 'dist/c-JKO6BAJ7.js', 'dist/c-M4ML62JJ.js', 'dist/c-SADZ6FYA.js', 'dist/c-4YYKW27G.js', 'dist/c-YQCD22RA.js', 'dist/c-DBRXEQR5.js', 'dist/c-BJQ2MUFC.js', 'dist/c-BK4JTXXD.js', 'dist/c-EA4HZLE6.js', 'dist/c-BCQM6JHP.js', 'dist/c-NSVHKL2Y.js', 'dist/c-3S5MNXWK.js', 'dist/c-EE7BGQYD.js', 'dist/c-OVEOE6LZ.js', 'dist/c-UKOKCUGH.js', 'dist/c-KTQWO6VU.js', 'dist/c-AN67KRPS.js', 'dist/c-VTDIEGTU.js', 'dist/c-6UOGCQU4.js', 'dist/c-P67H4UHM.js', 'dist/c-FKNXZKJR.js', 'dist/c-LJLFUQIG.js', 'dist/c-HFJRMZLA.js', 'dist/c-ERHX2MTL.js', 'dist/c-7MTMW6FC.js', 'dist/c-RIYNUPIF.js', 'dist/c-FAXLCONE.js', 'dist/c-MQ4SDLYW.js', 'dist/c-AWMP3ITD.js', 'dist/c-GR7WMJWN.js', 'dist/c-OH3BUXDF.js', 'dist/c-RKN7ENKG.js', 'dist/c-KQIG4G32.js', 'dist/c-J2EJX5XO.js', 'dist/c-Z5ZNKGJW.js', 'dist/c-VEXJAEWT.js', 'dist/c-N5ASXJNG.js', 'dist/c-GEHERGPJ.js', 'dist/c-36CO2TSU.js', 'dist/c-CJQATMZS.js', 'dist/c-FJOFN2OI.js', 'dist/c-H2OLAXKG.js', 'dist/c-7AONIL5F.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
