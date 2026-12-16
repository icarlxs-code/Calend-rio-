/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-jkhnosxv'/*CACHE*/;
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
  /*FILES*/ 'dist/c-SLCE6MZJ.js', 'dist/c-BZ66XG4U.js', 'dist/c-AM3FRODS.js', 'dist/c-65X2JFO5.js', 'dist/c-4PNU3O5W.js', 'dist/c-OY67ZM3W.js', 'dist/c-7AGNKJOH.js', 'dist/c-FPT52LOL.js', 'dist/c-GEKW7NF6.js', 'dist/c-IUKSR5WY.js', 'dist/c-XE6ZRGG5.js', 'dist/c-3R25CSM2.js', 'dist/c-KJ7D4IOD.js', 'dist/c-5FBYRXXK.js', 'dist/c-WBDM6Y2U.js', 'dist/c-ORYK7OPB.js', 'dist/c-IUTQNYMD.js', 'dist/c-TAF2S2YM.js', 'dist/c-7J76X3HP.js', 'dist/c-YODP3SNJ.js', 'dist/c-SQSHD7SI.js', 'dist/c-GQNUS2LN.js', 'dist/c-4X4HWTWO.js', 'dist/c-DAWU2BLL.js', 'dist/c-XS3ZRXJO.js', 'dist/c-K6JUAGHO.js', 'dist/c-XMVCP7RD.js', 'dist/c-IP5DEBOJ.js', 'dist/c-BNQV4EMT.js', 'dist/c-3VEV7FT4.js', 'dist/c-BJNGS7Q3.js', 'dist/c-RJFCAYIV.js', 'dist/c-7NQW5JDI.js', 'dist/c-WL2BGF22.js', 'dist/c-HT43ET4E.js', 'dist/c-HVRISXRI.js', 'dist/c-QVUQZNBR.js', 'dist/c-3UMBVYBG.js', 'dist/c-HFNYMVG3.js', 'dist/c-3J5X6WO3.js', 'dist/c-FL6EJA3V.js', 'dist/c-H5P4IN7R.js', 'dist/c-ZG4Y42C3.js', 'dist/c-H4G2HNXF.js', 'dist/c-PXEB43NB.js', 'dist/c-GNOVTAHQ.js', 'dist/c-JZSPLBY4.js', 'dist/c-JQDST6HY.js', 'dist/c-CVAKLHLK.js', 'dist/c-MZ63TDRE.js', 'dist/c-3DKV5G3I.js', 'dist/c-IAEQTGE2.js', 'dist/c-3HWHUHJM.js', 'dist/c-GF57T5DC.js', 'dist/c-42B7Z6SO.js', 'dist/c-G5CK4AFN.js', 'dist/c-D6XPNKXY.js', 'dist/c-PHHACGND.js', 'dist/c-MU2AHX5G.js', 'dist/c-GF4YQVUT.js', 'dist/c-GXKOQJPB.js', 'dist/c-XBHRHF4J.js', 'dist/c-RMDCY3GD.js', 'dist/c-VECVRDOH.js', 'dist/c-GRDGHCPT.js', 'dist/c-MH4OKLI4.js', 'dist/c-H77BHJF7.js', 'dist/c-IHEO3OZ6.js', 'dist/c-27CHFSIW.js', 'dist/c-XS2IJXKA.js', 'dist/c-CK6HZUIM.js', 'dist/c-IUVEFTYY.js', 'dist/c-5TM6GFNG.js', 'dist/c-Y633B5CZ.js', 'dist/c-OHIOOEYD.js', 'dist/c-6YBQQUK4.js', 'dist/c-AEEXGMC3.js', 'dist/c-ZYVM32J4.js', 'dist/c-IOXJMFO2.js', 'dist/c-PWLV7HA7.js', 'dist/c-CLC2MTYA.js', 'dist/c-JVJOWTJW.js', 'dist/c-JGLD5VVZ.js', 'dist/c-FK64WYTS.js', 'dist/c-QRJ34L56.js', 'dist/c-KTN3LGJM.js', 'dist/c-VXOR2GV7.js', 'dist/c-YQQY3EMB.js', 'dist/c-YPFJU6R3.js', 'dist/c-LPB22O23.js', 'dist/c-ZIR3L6X4.js', 'dist/c-LJE5HT2W.js', 'dist/c-HVNE6EHK.js', 'dist/c-ZD4YXGP2.js', 'dist/c-KVWH2ARW.js', 'dist/c-IXSG6DRD.js', 'dist/c-TS6HYVVP.js', 'dist/c-BICACJY2.js', 'dist/c-K2QZGFB5.js', 'dist/c-KZTKREIW.js', 'dist/c-JOZTOIHP.js', 'dist/c-EOQ2IJ2V.js', 'dist/c-PIWV2WN3.js', 'dist/c-SZXMLFTI.js', 'dist/c-763M4BCB.js', 'dist/c-PTFYTXNN.js', 'dist/c-6VTRVOZE.js', 'dist/c-ZM7LNVIH.js', 'dist/c-WD4RMVU4.js', 'dist/c-AIHXSBSK.js', 'dist/c-QWJVR7KB.js', 'dist/c-AO7LR2C4.js', 'dist/c-FUZ3L5AW.js', 'dist/c-BK2MRL6H.js', 'dist/c-VLU77JV4.js', 'dist/c-FK76NBH7.js', 'dist/c-XAR6O4HY.js', 'dist/c-BS6ME2GM.js', 'dist/c-E5OBU7GR.js', 'dist/c-OXHRW72I.js', 'dist/c-GK2IPTDI.js', 'dist/c-VHWD5I3H.js', 'dist/c-MCA7B3LT.js', 'dist/c-7YGPCWKE.js', 'dist/c-ANMR66RZ.js', 'dist/c-F6DMELR6.js', 'dist/c-3HSRSMZC.js', 'dist/c-6RL4YXOD.js', 'dist/c-XPUXFFVY.js', 'dist/c-JIKCLVJD.js', 'dist/c-GDOGRTBG.js', 'dist/c-Y5VEZTPA.js', 'dist/c-GGDHHMG5.js', 'dist/c-2NSJVBCD.js', 'dist/c-T7Q5YOJM.js', 'dist/c-ZGMP2JZK.js', 'dist/c-TZCB7DMM.js', 'dist/c-45PINHWR.js', 'dist/c-AZ5KBQJI.js', 'dist/c-Z7BMAQBZ.js', 'dist/c-72WBJV6T.js', 'dist/c-AL2V2VPV.js', 'dist/c-EZ7Z6V7Z.js', 'dist/c-FZIUKXDE.js', 'dist/c-QSVJEGUT.js', 'dist/c-OCBRPQ3W.js', 'dist/c-ABKTTEII.js', 'dist/c-A3IZKL2V.js', 'dist/c-6KVWAJ4J.js', 'dist/c-Q6BLVOTG.js', 'dist/c-GWZMWSI3.js', 'dist/c-REX2NKRS.js', 'dist/c-T2E4XOUM.js', 'dist/c-MBV335QO.js', 'dist/c-GDISUBB7.js', 'dist/c-VZQFGN4E.js', 'dist/c-BHWTE772.js', 'dist/c-FEOOMQTG.js', 'dist/c-O6JXK65V.js', 'dist/c-WFSZS3LU.js', 'dist/a-JKHNOSXV.js', 'dist/c-IOCWMBB5.js', 'dist/c-SOZN5XNP.js', 'dist/c-Y6GQDSJ2.js', 'dist/c-DQIORFGT.js', 'dist/c-BFX5NAQZ.js', 'dist/c-RUMSKCME.js', 'dist/c-VSUN2QXT.js', 'dist/c-MZNF7CZR.js', 'dist/c-ESJXHYRI.js', 'dist/c-BXTQMLH4.js', 'dist/c-YQZDTY5R.js', 'dist/c-RO4Q7BCV.js', 'dist/c-3GSVYM7S.js', 'dist/c-NYFTN7UA.js', 'dist/c-KGV3UQ5N.js', 'dist/c-S5ULTNJY.js', 'dist/c-SUOKE3BI.js', 'dist/c-WY2MUZEX.js', 'dist/c-KRMMULZI.js', 'dist/c-ZQN33NQG.js', 'dist/c-YVQPIUII.js', 'dist/c-RXMRRWQI.js', 'dist/c-LR7LHZ5K.js', 'dist/c-NHR6ZB7L.js', 'dist/c-5BBWINZ6.js', 'dist/c-YYOFNLQU.js', 'dist/c-G4PMQ6OY.js', 'dist/c-R3WRYIF5.js', 'dist/c-2VFGVSIH.js', 'dist/c-5ZFMP5GG.js', 'dist/c-JYMJIMPM.js', 'dist/c-RGOPEKTC.js', 'dist/c-IDXYGHA4.js', 'dist/c-6L4TIXBJ.js', 'dist/c-DLD3EECD.js', 'dist/c-FKEGLIUD.js', 'dist/c-5RY4W3PO.js', 'dist/c-TOAGEMFF.js', 'dist/c-VQEV4HEZ.js', 'dist/c-Z25SUMS7.js', 'dist/c-CB22HZUV.js', 'dist/c-D6XTGDA3.js', 'dist/c-WSACJ4JL.js', 'dist/c-BUVCZBBD.js', 'dist/c-7AQSOHCV.js', 'dist/c-3CJ6GCJ3.js', 'dist/c-VI6M6ZJQ.js', 'dist/c-TUGFE6T5.js', 'dist/c-DH2OE37H.js', 'dist/c-4Q4S72PB.js', 'dist/c-QP3ZHDI7.js', 'dist/c-46IADKVT.js', 'dist/c-U7TOG7XM.js', 'dist/c-CTBOKTH5.js', 'dist/c-5AYCYH2P.js', 'dist/c-FVOGNXBQ.js', 'dist/c-K6I5QFTY.js', 'dist/c-YJD3PBC4.js', 'dist/c-OWCDNWYR.js', 'dist/c-ZSWQDUDK.js', 'dist/c-JHV5EIFG.js', 'dist/c-OPD5FYOT.js', 'dist/c-B2MTLTEW.js', 'dist/c-5END6Y2N.js', 'dist/c-KFA4VRC7.js', 'dist/c-UXZJZRR6.js', 'dist/c-D7DD4SAB.js', 'dist/c-66SHXVTP.js', 'dist/c-HNDB7LWY.js', 'dist/c-36MYGP7W.js', 'dist/c-S35NCSUU.js', 'dist/c-2BXUED5U.js', 'dist/c-VICWKWBS.js', 'dist/c-T52S5RQG.js', 'dist/c-4TSLA4Z4.js', 'dist/c-XULZGYBO.js', 'dist/c-BV6FSLRJ.js', 'dist/c-3WAAQPN7.js', 'dist/c-ILJIGBRS.js', 'dist/c-M3AA257I.js', 'dist/c-4GFQEVVU.js', 'dist/c-PJK7ERT4.js', 'dist/c-D5VTKNEY.js', 'dist/c-V5EYQ6QK.js', 'dist/c-FV6AJPGY.js', 'dist/c-AWVQOCHN.js', 'dist/c-6DOCQ2P7.js', 'dist/c-APUWHKRP.js', 'dist/c-U5OXZAET.js', 'dist/c-TMT5TPYS.js', 'dist/c-4KRYFUO7.js', 'dist/c-I5UONVAX.js', 'dist/c-6WSWWNK4.js', 'dist/c-LTAE45BU.js', 'dist/c-7QZRWNLE.js', 'dist/c-VRGXMBS6.js', 'dist/c-H4HHY7EY.js', 'dist/c-NQ62LC2Z.js', 'dist/c-6T6VKNJM.js', 'dist/c-VMU747XO.js', 'dist/c-WUOHHLRC.js', 'dist/c-2H4ADS35.js', 'dist/c-PEHZ2BTZ.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
