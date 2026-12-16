/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-wnvhs3h4'/*CACHE*/;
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
  /*FILES*/ 'dist/c-2JFWAQXC.js', 'dist/c-3KUHFGW2.js', 'dist/c-755CTTF5.js', 'dist/c-EGKGGLUK.js', 'dist/c-GEYJ3CCE.js', 'dist/c-EYPEIMH7.js', 'dist/c-I6UBVFBM.js', 'dist/c-4MQKLEKD.js', 'dist/c-QP2RLUCP.js', 'dist/c-6NNWF4VX.js', 'dist/c-PMDH5FDM.js', 'dist/c-7K7RXBAL.js', 'dist/c-KQCKSDWF.js', 'dist/c-NSHJFDL3.js', 'dist/c-63SRBP5W.js', 'dist/c-35FDOMMB.js', 'dist/c-MOHS6PBB.js', 'dist/c-Y36EPAHP.js', 'dist/c-ATB3GXTQ.js', 'dist/c-6HQ3R7I3.js', 'dist/c-QDKGEBZA.js', 'dist/c-5KBX7REG.js', 'dist/c-XJ3MX2WC.js', 'dist/c-OMENICUK.js', 'dist/c-ECYW2NGX.js', 'dist/c-VYKMBPQR.js', 'dist/c-Q2HZQOWV.js', 'dist/c-I3NYB2UB.js', 'dist/c-WI6NJMKN.js', 'dist/c-H3L3T3EF.js', 'dist/c-TBVZ5Y3O.js', 'dist/c-UNJ5BATW.js', 'dist/c-XUOPVBXG.js', 'dist/c-6UE6UCIP.js', 'dist/c-5UIFTQUS.js', 'dist/c-ONWBJOY6.js', 'dist/c-DS75TJET.js', 'dist/c-RHWLW4B3.js', 'dist/c-TLFQSPM5.js', 'dist/c-6N5BJMJY.js', 'dist/c-JWJXGG5X.js', 'dist/c-HXFPHBZA.js', 'dist/c-KRLQUYRY.js', 'dist/c-A3UV66MT.js', 'dist/c-7HAKEZRM.js', 'dist/c-5FXNNYLE.js', 'dist/c-42OM3B4V.js', 'dist/c-5OMGULCT.js', 'dist/c-ZWQ6SPNN.js', 'dist/c-DWVSYNF7.js', 'dist/c-3CTAWNGT.js', 'dist/c-FPHHWCST.js', 'dist/c-I266PZ2A.js', 'dist/c-DL53SEZ3.js', 'dist/c-GPABE4DD.js', 'dist/c-IZCLKTPV.js', 'dist/c-JWSM3CBF.js', 'dist/c-IMIN4SHO.js', 'dist/c-Y7HMXRL4.js', 'dist/c-X5GOEH6B.js', 'dist/c-C7HY3M6W.js', 'dist/c-ZR3JEDL7.js', 'dist/c-JC4UK5LO.js', 'dist/c-3UONQITF.js', 'dist/c-BCQI3XIW.js', 'dist/c-AG4HM56B.js', 'dist/c-5WHERBMO.js', 'dist/c-MML3B4LJ.js', 'dist/c-KBSCEQ6S.js', 'dist/c-WUH3LDTK.js', 'dist/c-F6AAAL27.js', 'dist/c-2UJE6JFE.js', 'dist/c-FCSNMLAG.js', 'dist/c-KNGAUWP3.js', 'dist/c-UB2LAQC7.js', 'dist/c-P3BEGA5F.js', 'dist/c-5GNNPDYG.js', 'dist/c-2GNC5SVH.js', 'dist/c-LJ64RJPN.js', 'dist/c-OWJRUF3O.js', 'dist/c-ZNC6XBVX.js', 'dist/c-SRNU3M3A.js', 'dist/c-VJ3PE3JZ.js', 'dist/c-ARW5X3DZ.js', 'dist/c-3AV4DEWP.js', 'dist/c-6XN7USSG.js', 'dist/c-VLF6RXFL.js', 'dist/c-2N7TYDRC.js', 'dist/c-6D6RJIOQ.js', 'dist/c-DRRH5ELC.js', 'dist/c-K6FSZYL6.js', 'dist/c-KWC5OLVE.js', 'dist/c-57KPQI6A.js', 'dist/c-TPGR557R.js', 'dist/c-SPYGI2FD.js', 'dist/c-PJAWVIKB.js', 'dist/c-MKP5S2IN.js', 'dist/c-BKIVS55F.js', 'dist/c-V3DZOA2W.js', 'dist/c-2GRLETN7.js', 'dist/c-VOU7FUFJ.js', 'dist/c-2JMIEQSC.js', 'dist/c-Z5VF3K5O.js', 'dist/c-SX5INHTE.js', 'dist/c-74ACVKMO.js', 'dist/c-D6BTJ3VO.js', 'dist/c-CNX5DQJ4.js', 'dist/c-7YB267IO.js', 'dist/c-ZK7DQBNF.js', 'dist/c-5RV6RXAT.js', 'dist/c-IZANBTJ6.js', 'dist/c-ACYTMCQ3.js', 'dist/c-D6JN6YH5.js', 'dist/c-ZUH534U3.js', 'dist/c-KYYTX2SC.js', 'dist/c-WWFZ37FI.js', 'dist/c-3IGKDB4A.js', 'dist/c-CJKOSALN.js', 'dist/c-25HFJ6F4.js', 'dist/c-YN3DYY27.js', 'dist/c-FNSAMJQH.js', 'dist/c-R7SJBQJV.js', 'dist/c-UVKZU7IW.js', 'dist/c-23JPJGLH.js', 'dist/c-GWQUNGM4.js', 'dist/c-VKU2QAOW.js', 'dist/c-QLCPEYSI.js', 'dist/c-MBV63LB5.js', 'dist/c-ZZ6SKN5Z.js', 'dist/c-DHWJ2F5J.js', 'dist/c-O3O6N2ZO.js', 'dist/c-D7LC65BF.js', 'dist/c-WCDHTEUQ.js', 'dist/c-2NE7T2S3.js', 'dist/c-43KDTM6W.js', 'dist/c-3QZQG2LF.js', 'dist/c-HYWKIH5E.js', 'dist/c-2WBIKDFN.js', 'dist/c-QWOAC4SQ.js', 'dist/c-AFSJJPQG.js', 'dist/c-AUN2R6GK.js', 'dist/c-IE33PZT5.js', 'dist/c-T5PRCRLQ.js', 'dist/c-SJ5JIZXA.js', 'dist/c-4WUQJG43.js', 'dist/c-U25LLNZN.js', 'dist/c-YF6WUZKB.js', 'dist/c-4H4EDXRI.js', 'dist/c-3IN7G6WK.js', 'dist/c-SKF2T4JT.js', 'dist/c-ELIZKFOL.js', 'dist/c-PNQND3FZ.js', 'dist/c-BYE5KL5V.js', 'dist/c-ADSJRXYD.js', 'dist/c-DKV7N236.js', 'dist/c-6QCQMPUO.js', 'dist/c-34AHSFHG.js', 'dist/c-VJCU2CSW.js', 'dist/c-Y4UF4WQO.js', 'dist/c-W2WQHN5S.js', 'dist/c-KX22C447.js', 'dist/a-WNVHS3H4.js', 'dist/c-5FWEYARE.js', 'dist/c-AIFT5SC7.js', 'dist/c-EMBBZVKA.js', 'dist/c-UUKLGV5K.js', 'dist/c-2YG34Z4K.js', 'dist/c-5IGXMDYF.js', 'dist/c-QLZTQP23.js', 'dist/c-SBHE6OYH.js', 'dist/c-AXOMIJ7F.js', 'dist/c-OOBFO264.js', 'dist/c-U2TVOI3S.js', 'dist/c-E2AGN5TM.js', 'dist/c-YWRA7QJD.js', 'dist/c-C2OSVIVW.js', 'dist/c-KYHV7ZIS.js', 'dist/c-DLEVR2CN.js', 'dist/c-Z7MWNN6E.js', 'dist/c-GFWRUF7Z.js', 'dist/c-AKVA4CFP.js', 'dist/c-XRREMFQR.js', 'dist/c-6QFMG5Y7.js', 'dist/c-WD36M2HE.js', 'dist/c-FOWOHWD3.js', 'dist/c-HS2DCRMG.js', 'dist/c-RJCJ3LPU.js', 'dist/c-W7PUX4M5.js', 'dist/c-P56SAD7I.js', 'dist/c-TC637CAW.js', 'dist/c-QW7CS4MV.js', 'dist/c-TWHCRYOQ.js', 'dist/c-4FP425I4.js', 'dist/c-ENWV4FTH.js', 'dist/c-7LAQ3DUW.js', 'dist/c-EOGB7B3U.js', 'dist/c-FVRN2UDW.js', 'dist/c-SK7HRY6V.js', 'dist/c-YDYG6NTI.js', 'dist/c-KTF7BGQ7.js', 'dist/c-5RXJ6ZJY.js', 'dist/c-65G5YETJ.js', 'dist/c-3HEJDLVQ.js', 'dist/c-LSBY27BD.js', 'dist/c-LEY4UN6I.js', 'dist/c-HHEZBNWE.js', 'dist/c-QSOYVHYM.js', 'dist/c-3FJG65XA.js', 'dist/c-2PSHKSX2.js', 'dist/c-RPAYGVWY.js', 'dist/c-TWFJEMGL.js', 'dist/c-SYQIN3NQ.js', 'dist/c-X5CLM2QV.js', 'dist/c-HVMSXSLH.js', 'dist/c-2ZUMS6PN.js', 'dist/c-W2EQLA23.js', 'dist/c-ZATI7EDG.js', 'dist/c-34WBIXC4.js', 'dist/c-QTHXOY57.js', 'dist/c-6N7RKTAS.js', 'dist/c-ISFMI3SU.js', 'dist/c-CTP6RGEI.js', 'dist/c-62BOS4EX.js', 'dist/c-BFPGR2RY.js', 'dist/c-FZHG6HLK.js', 'dist/c-VJLJQMO3.js', 'dist/c-QYQKFJMU.js', 'dist/c-YZ5EGHSH.js', 'dist/c-ZAYNSADC.js', 'dist/c-CU32YMSL.js', 'dist/c-M7COE3BY.js', 'dist/c-GBXOYVNR.js', 'dist/c-GU52EIE6.js', 'dist/c-WNLO4ZFX.js', 'dist/c-6LKU7JEY.js', 'dist/c-TMNJTNFB.js', 'dist/c-5CX7TJGK.js', 'dist/c-HOW7RLZY.js', 'dist/c-VUAKHFGE.js', 'dist/c-XVFFCOVQ.js', 'dist/c-GXIGWMA4.js', 'dist/c-GVTIP5KM.js', 'dist/c-SJB7YF3T.js', 'dist/c-ENKWOP7F.js', 'dist/c-X7H6SYDI.js', 'dist/c-N2V5BBEA.js', 'dist/c-QHBK2VYJ.js', 'dist/c-ARRJTMT3.js', 'dist/c-JGDNY2OV.js', 'dist/c-BNTNAKLZ.js', 'dist/c-QP3KR737.js', 'dist/c-JNR2OV2U.js', 'dist/c-A3VQV5CW.js', 'dist/c-CR7G7QAC.js', 'dist/c-A3BADPDC.js', 'dist/c-BZUKF2JW.js', 'dist/c-DFHG3ELT.js', 'dist/c-GHZI5QRJ.js', 'dist/c-H6Z52LZI.js', 'dist/c-I46G5IDQ.js', 'dist/c-P4JLPZO6.js', 'dist/c-TEE6KH6P.js', 'dist/c-EKKOKHCV.js', 'dist/c-X53OUQ66.js', 'dist/c-EOV42TPW.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
