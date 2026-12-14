/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-6dju4vva'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/visual-novo.min.css', 'css/divertido.min.css', 'css/v4.min.css', 'media/lp/snh-acena.webp', 'media/lp/snh-surpreso.webp', 'media/lp/snh-comemora.webp', 'media/lp/snh-danca.webp', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-DM2M6265.js', 'dist/c-HYQRMGMZ.js', 'dist/c-VNZY7GHH.js', 'dist/c-4WKWKC6I.js', 'dist/c-AI743IPW.js', 'dist/c-4OJTCAS7.js', 'dist/c-KGWHEFOU.js', 'dist/c-5S2DXNCH.js', 'dist/c-ES4H5S73.js', 'dist/c-7AWIS2LM.js', 'dist/c-CY7PPXUY.js', 'dist/c-7XBCRLNH.js', 'dist/c-UX5UDGHE.js', 'dist/c-I6DSMURO.js', 'dist/c-3Q4QMKIE.js', 'dist/c-Y6WD3SN5.js', 'dist/c-PR62ZS7M.js', 'dist/c-LSIHWPCD.js', 'dist/c-ECKOLRTO.js', 'dist/c-75SEVQU4.js', 'dist/c-J5U4A2GS.js', 'dist/c-T33LNBZU.js', 'dist/c-UJXAH52T.js', 'dist/c-2VTIKMP4.js', 'dist/c-7KTUIDKR.js', 'dist/c-GLHQ4RG2.js', 'dist/c-W3CY5HFE.js', 'dist/c-KDBXRULN.js', 'dist/c-7KQDT4NW.js', 'dist/c-LDPTP6RU.js', 'dist/c-6EHQORQK.js', 'dist/c-HVRUFZGI.js', 'dist/c-PINZEMUG.js', 'dist/c-UX42BV4Z.js', 'dist/c-T6XGAMAM.js', 'dist/c-G44HD5AT.js', 'dist/c-C56ZMSI3.js', 'dist/c-KHQDULUK.js', 'dist/c-TWXIGIGZ.js', 'dist/c-DTCOHT7W.js', 'dist/c-DISQU7YJ.js', 'dist/c-SZDTNTTN.js', 'dist/c-QKPAQEPL.js', 'dist/c-PZUW2NIV.js', 'dist/c-CWPEU4EI.js', 'dist/c-H4NJZ52Y.js', 'dist/c-DKFCKOBM.js', 'dist/c-5BQMQKYG.js', 'dist/c-SA77BJMX.js', 'dist/c-FJSAZWGK.js', 'dist/c-LWCD5CWG.js', 'dist/c-P6CBLFEG.js', 'dist/c-N723VCWV.js', 'dist/c-JZDKDTAE.js', 'dist/c-SR37IQGV.js', 'dist/c-R4MWCMG3.js', 'dist/c-RMXN4F4R.js', 'dist/c-MSXMYS3H.js', 'dist/c-X5KVMUUE.js', 'dist/c-IRGWAKJ4.js', 'dist/c-H3UYDHYX.js', 'dist/c-DN6Q2MXP.js', 'dist/c-NLBM4BE4.js', 'dist/c-T536EDEE.js', 'dist/c-KV7VMG2X.js', 'dist/c-DJEGPNUQ.js', 'dist/c-JKTJFMUZ.js', 'dist/c-PUIC5AF3.js', 'dist/c-2LWJRKJF.js', 'dist/c-NMLY24T3.js', 'dist/c-TQPSHPK6.js', 'dist/c-KHYYO3XI.js', 'dist/c-TM26S6C3.js', 'dist/c-W54TGYR7.js', 'dist/c-UII2ZQ5H.js', 'dist/c-WPIS3WQE.js', 'dist/c-656FAMGY.js', 'dist/c-CN5D7FSQ.js', 'dist/c-E4W54LQH.js', 'dist/c-DPEQ6DFL.js', 'dist/c-HOJ3V63P.js', 'dist/c-7JDNS72E.js', 'dist/c-A5I5GALI.js', 'dist/c-4C4TJJ6Z.js', 'dist/c-ONRHWBQZ.js', 'dist/c-EPEG5MUU.js', 'dist/c-5MSPE74C.js', 'dist/c-WLUFOQFM.js', 'dist/c-A7AQBRCR.js', 'dist/c-HMRM6ZUV.js', 'dist/c-SI2GER3C.js', 'dist/c-VKU6BADR.js', 'dist/c-XPRF5KR3.js', 'dist/c-LNTIIYVL.js', 'dist/c-UMGSLAF6.js', 'dist/c-DULVRLDP.js', 'dist/c-JKSBJQNZ.js', 'dist/c-2UWUUTOX.js', 'dist/c-5U3WT6E5.js', 'dist/c-HE2K6ENL.js', 'dist/c-6AJVVEGT.js', 'dist/c-5Q23WYGA.js', 'dist/c-QQLXIVJC.js', 'dist/c-MDRBSS7F.js', 'dist/c-LVLLJYJP.js', 'dist/c-EMQXLNRL.js', 'dist/c-MVBFBCWZ.js', 'dist/c-P3YMRLZV.js', 'dist/c-3MAR45Z4.js', 'dist/c-24EL5PDL.js', 'dist/c-4GCU5U6E.js', 'dist/c-BHQO37UN.js', 'dist/c-T4OITPT5.js', 'dist/c-EENVBZ3R.js', 'dist/c-ZQD5T3EK.js', 'dist/c-T6KQHL5C.js', 'dist/c-RMO73GBO.js', 'dist/c-BDIUUEMG.js', 'dist/c-V7ACTHM6.js', 'dist/c-7DFMSSCK.js', 'dist/c-LIQIMPH7.js', 'dist/c-V3O5FIHT.js', 'dist/c-I4JESOM5.js', 'dist/c-YYT5BITY.js', 'dist/c-I2CSCR3U.js', 'dist/c-UHYRRK6Z.js', 'dist/c-BPFBM7IH.js', 'dist/c-KFIHYWHL.js', 'dist/c-JAXQJPUH.js', 'dist/c-KLLAQX3S.js', 'dist/c-7DSXF7JE.js', 'dist/c-LBWN2DXV.js', 'dist/c-UFQWV6AF.js', 'dist/c-K7LJTPWC.js', 'dist/c-L7WOIJP7.js', 'dist/c-THEMHPB4.js', 'dist/c-SXWKT3AB.js', 'dist/c-J55YXAYV.js', 'dist/c-6KEDEA56.js', 'dist/c-AHDPKNB5.js', 'dist/c-6YGUXFM7.js', 'dist/c-4FMZY377.js', 'dist/c-LKWR7WS7.js', 'dist/c-4B5ICXI5.js', 'dist/c-J7HY3LYB.js', 'dist/c-T5OLUR6B.js', 'dist/c-4G2RJHDA.js', 'dist/c-NH7CBLWP.js', 'dist/c-K4WHGKPO.js', 'dist/c-JTYPCQVI.js', 'dist/c-YH22UZTK.js', 'dist/c-3WM56SXE.js', 'dist/c-SGBQQ6F3.js', 'dist/c-6JDHQ5J6.js', 'dist/c-IDPMFNOZ.js', 'dist/c-U4C7CG7Y.js', 'dist/c-DR7BEA3H.js', 'dist/c-S2LMCNVD.js', 'dist/c-HHV7FY3T.js', 'dist/c-7C6PP6TV.js', 'dist/a-6DJU4VVA.js', 'dist/c-O3M2TVP7.js', 'dist/c-YLPISG7G.js', 'dist/c-GXDXFKVX.js', 'dist/c-KAJR463M.js', 'dist/c-3RRELKMN.js', 'dist/c-KMOR6TMD.js', 'dist/c-PBE3J7EY.js', 'dist/c-PMT2Y63D.js', 'dist/c-AMXTYM6K.js', 'dist/c-FK3ML4V3.js', 'dist/c-27H4VH57.js', 'dist/c-2PCW5ITC.js', 'dist/c-JZWLGGDR.js', 'dist/c-DW3US2UO.js', 'dist/c-GZWQUTRO.js', 'dist/c-DMSMY5IA.js', 'dist/c-MVA6YZDK.js', 'dist/c-ATFZW75C.js', 'dist/c-CXPOMMHB.js', 'dist/c-BXYGJKX2.js', 'dist/c-UN3OOPDU.js', 'dist/c-63YDSL4H.js', 'dist/c-HORHFYKV.js', 'dist/c-PD7WVL2W.js', 'dist/c-UGJ4V4JO.js', 'dist/c-MT2OWIHJ.js', 'dist/c-CFU2OAAV.js', 'dist/c-DVSSCBLM.js', 'dist/c-NBMPXFHI.js', 'dist/c-MMHDGUU5.js', 'dist/c-C5N5DRE6.js', 'dist/c-CBWFBFWK.js', 'dist/c-ZRAHP77R.js', 'dist/c-YWAGJF6O.js', 'dist/c-B3CMOTSD.js', 'dist/c-HI6PPMP4.js', 'dist/c-3SK23DPB.js', 'dist/c-2OINAW3Q.js', 'dist/c-SJWBMV4P.js', 'dist/c-YFP7DDD5.js', 'dist/c-K4A7DUSU.js', 'dist/c-HMPJAVUT.js', 'dist/c-DAQUKAAO.js', 'dist/c-34S6IEVL.js', 'dist/c-GRYWLEQN.js', 'dist/c-4GKAKMBJ.js', 'dist/c-FCJZ23IK.js', 'dist/c-A33DTQH7.js', 'dist/c-774JXOVG.js', 'dist/c-5WLTHVEA.js', 'dist/c-KHLNIOG6.js', 'dist/c-E44E7MU5.js', 'dist/c-5O4UOLXI.js', 'dist/c-ZVEM7WUW.js', 'dist/c-FRVEII65.js', 'dist/c-544BBEFV.js', 'dist/c-3ZMXEBAV.js', 'dist/c-X3BU44MQ.js', 'dist/c-KBOFP7AS.js', 'dist/c-WTAT4TZT.js', 'dist/c-573YLT2X.js', 'dist/c-UDYTWAJD.js', 'dist/c-JEQPUGDG.js', 'dist/c-C27Y3NFC.js', 'dist/c-SCWCKARL.js', 'dist/c-6RFRIZMM.js', 'dist/c-J7QY32W2.js', 'dist/c-KTYETFX4.js', 'dist/c-ZP3EBBCV.js', 'dist/c-MHZ5H5IM.js', 'dist/c-7LSD4FHS.js', 'dist/c-FW5VQCI3.js', 'dist/c-J22SNUYN.js', 'dist/c-RUCZUSQA.js', 'dist/c-FE4TELZY.js', 'dist/c-YEMHZ5OY.js', 'dist/c-K4AUYY7K.js', 'dist/c-4VXYDOWF.js', 'dist/c-VGRJ4LTM.js', 'dist/c-EPCREREH.js', 'dist/c-BIOUHIW3.js', 'dist/c-O5PXRK6V.js', 'dist/c-M2KZHDTA.js', 'dist/c-TQRNXSJP.js', 'dist/c-QXD6RPXV.js', 'dist/c-RZKKWBYW.js', 'dist/c-VMXN4HDO.js', 'dist/c-JFRYK7Z3.js', 'dist/c-N3EOPJUG.js', 'dist/c-YMTEE7QG.js', 'dist/c-FQBY64HR.js', 'dist/c-2NJ6UULW.js', 'dist/c-QVA2EJRX.js', 'dist/c-AR7KUEYZ.js', 'dist/c-I4FZIUOO.js', 'dist/c-5PRXY5RE.js', 'dist/c-DVZFVOAQ.js', 'dist/c-DUGLYVYV.js', 'dist/c-JUX2OBQ6.js', 'dist/c-WCEBFPQM.js', 'dist/c-2A4Q2XEP.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
