/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-ngnmeeav'/*CACHE*/;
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
  /*FILES*/ 'dist/c-PCBC77UI.js', 'dist/c-ANBT2KRX.js', 'dist/c-SVPK75TT.js', 'dist/c-KWCYZCLX.js', 'dist/c-42FID7PJ.js', 'dist/c-VMCKWCTK.js', 'dist/c-EZEELQPP.js', 'dist/c-FPT52LOL.js', 'dist/c-SDAB2GR2.js', 'dist/c-R2D2JVDM.js', 'dist/c-PBB4NVHR.js', 'dist/c-H7VAEQXU.js', 'dist/c-2LSH5NOZ.js', 'dist/c-G2ALIYRW.js', 'dist/c-BPLQDQPQ.js', 'dist/c-ORYK7OPB.js', 'dist/c-OVYRTSH6.js', 'dist/c-TAF2S2YM.js', 'dist/c-7TGB7CUJ.js', 'dist/c-N2HGT4T3.js', 'dist/c-K5GD7KJR.js', 'dist/c-4SMWRDSK.js', 'dist/c-K43Y63M3.js', 'dist/c-DAWU2BLL.js', 'dist/c-3SUY57KK.js', 'dist/c-PFYAM6G3.js', 'dist/c-XMVCP7RD.js', 'dist/c-6MSYP3TV.js', 'dist/c-RMOUMH3H.js', 'dist/c-NT36CUDF.js', 'dist/c-V4DYH5AV.js', 'dist/c-7J2C2MKW.js', 'dist/c-D3OIZGAH.js', 'dist/c-APA77OXY.js', 'dist/c-HT43ET4E.js', 'dist/c-HVRISXRI.js', 'dist/c-5TRWR4GR.js', 'dist/c-5UUOBSHF.js', 'dist/c-B7CCLBWP.js', 'dist/c-BDEQJBQV.js', 'dist/c-W3B2QYYE.js', 'dist/c-6NNFWAWJ.js', 'dist/c-MOKVBQ4B.js', 'dist/c-7N6GIH6Z.js', 'dist/c-DPDTTRNR.js', 'dist/c-GGOKXQDW.js', 'dist/c-6LP2WG6I.js', 'dist/c-5WHUVOW3.js', 'dist/c-CVAKLHLK.js', 'dist/c-MZ63TDRE.js', 'dist/c-EGRXTZY4.js', 'dist/c-ELGIAJOL.js', 'dist/c-3HWHUHJM.js', 'dist/c-DNLZ3RX2.js', 'dist/c-42B7Z6SO.js', 'dist/c-G5CK4AFN.js', 'dist/c-ZZ62NBUO.js', 'dist/c-DOJTFH6T.js', 'dist/c-B42L47LL.js', 'dist/c-RXAJYN2E.js', 'dist/c-27XMFIWL.js', 'dist/c-FTSICMHX.js', 'dist/c-2WACRVNR.js', 'dist/c-64MG52AI.js', 'dist/c-GRDGHCPT.js', 'dist/c-YOQV2XQQ.js', 'dist/c-RV2OFWAD.js', 'dist/c-C5K2OGW2.js', 'dist/c-XGQXRGSM.js', 'dist/c-YQLPQIHW.js', 'dist/c-E72UNFMI.js', 'dist/c-RMYYSDED.js', 'dist/c-5TM6GFNG.js', 'dist/c-LBJ3TPOA.js', 'dist/c-EL5WCBP5.js', 'dist/c-6YBQQUK4.js', 'dist/c-ACPUBMPZ.js', 'dist/c-HVHWTSUZ.js', 'dist/c-6J2FXQDL.js', 'dist/c-KPMBKAYR.js', 'dist/c-CLC2MTYA.js', 'dist/c-MNC6LH5H.js', 'dist/c-JGLD5VVZ.js', 'dist/c-MXZLQGZY.js', 'dist/c-JAW6BGUB.js', 'dist/c-ZHVISADM.js', 'dist/c-VXOR2GV7.js', 'dist/c-YQQY3EMB.js', 'dist/c-YPFJU6R3.js', 'dist/c-OP7XCGOE.js', 'dist/c-GMZZVI4W.js', 'dist/c-LJE5HT2W.js', 'dist/c-NEQKGK4S.js', 'dist/c-I7KLPM7S.js', 'dist/c-WVWYHQ3Y.js', 'dist/c-2CERUNHZ.js', 'dist/c-ORZ7IW4D.js', 'dist/c-QMNBKMHR.js', 'dist/c-J5T3P6RR.js', 'dist/c-KZTKREIW.js', 'dist/c-JOZTOIHP.js', 'dist/c-EOQ2IJ2V.js', 'dist/c-PIWV2WN3.js', 'dist/c-SZXMLFTI.js', 'dist/c-763M4BCB.js', 'dist/c-PTFYTXNN.js', 'dist/c-6VTRVOZE.js', 'dist/c-H7HR4TSN.js', 'dist/c-MIBKEJKH.js', 'dist/c-AIHXSBSK.js', 'dist/c-63CBCP7W.js', 'dist/c-AO7LR2C4.js', 'dist/c-FUZ3L5AW.js', 'dist/c-BK2MRL6H.js', 'dist/c-HRF6VDU7.js', 'dist/c-LZI2HELC.js', 'dist/c-KRZ4JQGM.js', 'dist/c-SKW3MBVH.js', 'dist/c-BUCRTUFQ.js', 'dist/c-OXHRW72I.js', 'dist/c-GK2IPTDI.js', 'dist/c-DIBO6XLN.js', 'dist/c-XHZPLLST.js', 'dist/c-CVBF5GHE.js', 'dist/c-ANMR66RZ.js', 'dist/c-TYZ6YKCP.js', 'dist/c-PJQKRJ5M.js', 'dist/c-65JLBKXR.js', 'dist/c-XPUXFFVY.js', 'dist/c-ICGQBIFO.js', 'dist/c-GDOGRTBG.js', 'dist/c-3TZITA3G.js', 'dist/c-GGDHHMG5.js', 'dist/c-2NSJVBCD.js', 'dist/c-T7Q5YOJM.js', 'dist/c-ZGMP2JZK.js', 'dist/c-TZCB7DMM.js', 'dist/c-45PINHWR.js', 'dist/c-AZ5KBQJI.js', 'dist/c-RIBUA7AJ.js', 'dist/c-72WBJV6T.js', 'dist/c-5E5ZKNQW.js', 'dist/c-EZ7Z6V7Z.js', 'dist/c-FZIUKXDE.js', 'dist/c-QSVJEGUT.js', 'dist/c-OCBRPQ3W.js', 'dist/c-ABKTTEII.js', 'dist/c-A3IZKL2V.js', 'dist/c-6KVWAJ4J.js', 'dist/c-Q6BLVOTG.js', 'dist/c-GWZMWSI3.js', 'dist/c-REX2NKRS.js', 'dist/c-T2E4XOUM.js', 'dist/c-MBV335QO.js', 'dist/c-GDISUBB7.js', 'dist/c-VZQFGN4E.js', 'dist/c-BHWTE772.js', 'dist/c-FEOOMQTG.js', 'dist/c-O6JXK65V.js', 'dist/c-WFSZS3LU.js', 'dist/a-NGNMEEAV.js', 'dist/c-IOCWMBB5.js', 'dist/c-APJGNPCW.js', 'dist/c-FT75GUBQ.js', 'dist/c-3UWO3BR4.js', 'dist/c-BFX5NAQZ.js', 'dist/c-U2WSWZBX.js', 'dist/c-LIVOBYEW.js', 'dist/c-2X7E2FC5.js', 'dist/c-FDR3ZL6Q.js', 'dist/c-BXTQMLH4.js', 'dist/c-ZSZCRQAX.js', 'dist/c-RO4Q7BCV.js', 'dist/c-57J7N3UH.js', 'dist/c-NYFTN7UA.js', 'dist/c-G6VCVSZT.js', 'dist/c-S5ULTNJY.js', 'dist/c-ZQQ46LXJ.js', 'dist/c-2LLRBIOD.js', 'dist/c-XIDDSKG6.js', 'dist/c-ZQN33NQG.js', 'dist/c-K2SKUAI3.js', 'dist/c-DMT7J5IX.js', 'dist/c-P3XHHI4A.js', 'dist/c-RZGIWTFX.js', 'dist/c-BCFO3EHM.js', 'dist/c-LLNVP6TG.js', 'dist/c-WH7RM4FJ.js', 'dist/c-3U2WOHN3.js', 'dist/c-2VFGVSIH.js', 'dist/c-5HX3LHUP.js', 'dist/c-MCILG77H.js', 'dist/c-FCOOWMHK.js', 'dist/c-VGVSLZ5C.js', 'dist/c-RWZVZ3JQ.js', 'dist/c-GMFA4ZUD.js', 'dist/c-QUOSQ32B.js', 'dist/c-5RY4W3PO.js', 'dist/c-TOAGEMFF.js', 'dist/c-X3Q3ZLS7.js', 'dist/c-3IZLUUZS.js', 'dist/c-CB22HZUV.js', 'dist/c-EJPTV5GB.js', 'dist/c-3C5JKPRT.js', 'dist/c-BUVCZBBD.js', 'dist/c-4XVIFIQM.js', 'dist/c-MNQC2AON.js', 'dist/c-VI6M6ZJQ.js', 'dist/c-TUGFE6T5.js', 'dist/c-DH2OE37H.js', 'dist/c-4Q4S72PB.js', 'dist/c-QP3ZHDI7.js', 'dist/c-46IADKVT.js', 'dist/c-U7TOG7XM.js', 'dist/c-T4UQDVWH.js', 'dist/c-R65AICH4.js', 'dist/c-5ZXPJLDJ.js', 'dist/c-K6I5QFTY.js', 'dist/c-QDLFSSX6.js', 'dist/c-6GHGIVVM.js', 'dist/c-ZSWQDUDK.js', 'dist/c-RKZVQLVL.js', 'dist/c-FTBJBLF4.js', 'dist/c-5ZCZHCX2.js', 'dist/c-5END6Y2N.js', 'dist/c-Z4NVSUZH.js', 'dist/c-UXZJZRR6.js', 'dist/c-D7DD4SAB.js', 'dist/c-66SHXVTP.js', 'dist/c-YF6G2DIB.js', 'dist/c-3WM6DAG5.js', 'dist/c-36ZXIXZM.js', 'dist/c-5FNZ647K.js', 'dist/c-VICWKWBS.js', 'dist/c-T52S5RQG.js', 'dist/c-YMORJTMZ.js', 'dist/c-XULZGYBO.js', 'dist/c-BV6FSLRJ.js', 'dist/c-3WAAQPN7.js', 'dist/c-ILJIGBRS.js', 'dist/c-OWUQL7PC.js', 'dist/c-URCRUBM2.js', 'dist/c-5TCVCMQP.js', 'dist/c-D5VTKNEY.js', 'dist/c-V5EYQ6QK.js', 'dist/c-FV6AJPGY.js', 'dist/c-AWVQOCHN.js', 'dist/c-6DOCQ2P7.js', 'dist/c-APUWHKRP.js', 'dist/c-U5OXZAET.js', 'dist/c-TMT5TPYS.js', 'dist/c-4KRYFUO7.js', 'dist/c-I5UONVAX.js', 'dist/c-6WSWWNK4.js', 'dist/c-LTAE45BU.js', 'dist/c-7QZRWNLE.js', 'dist/c-VRGXMBS6.js', 'dist/c-H4HHY7EY.js', 'dist/c-NQ62LC2Z.js', 'dist/c-6T6VKNJM.js', 'dist/c-VMU747XO.js', 'dist/c-WUOHHLRC.js', 'dist/c-2H4ADS35.js', 'dist/c-PEHZ2BTZ.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
