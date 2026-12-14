/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-fftzewwx'/*CACHE*/;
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
  /*FILES*/ 'dist/c-MW5KJPXN.js', 'dist/c-47HGXQGQ.js', 'dist/c-P644MN4L.js', 'dist/c-RZJGF4CF.js', 'dist/c-63YJT6MA.js', 'dist/c-F7IQN4FA.js', 'dist/c-DGUBROGE.js', 'dist/c-PCLDZSMS.js', 'dist/c-AQ3PCRRV.js', 'dist/c-IG4RSPMY.js', 'dist/c-KIBPQU6L.js', 'dist/c-BPH53MHF.js', 'dist/c-UX5UDGHE.js', 'dist/c-7XW6JDXL.js', 'dist/c-3AS4DG4G.js', 'dist/c-7MM3QLCH.js', 'dist/c-YKR3SZSO.js', 'dist/c-APA33LAX.js', 'dist/c-BVZZHO4L.js', 'dist/c-CLIVPS3M.js', 'dist/c-J5U4A2GS.js', 'dist/c-T33LNBZU.js', 'dist/c-V45RJNKW.js', 'dist/c-Y55RGLTL.js', 'dist/c-7KTUIDKR.js', 'dist/c-75BVISX5.js', 'dist/c-EDFUERJN.js', 'dist/c-6EDZQICU.js', 'dist/c-KUQ4SDU6.js', 'dist/c-2KRTPFEY.js', 'dist/c-Z7BOJX7Y.js', 'dist/c-3Y7BFNVP.js', 'dist/c-KTBTLWNI.js', 'dist/c-UX42BV4Z.js', 'dist/c-T6XGAMAM.js', 'dist/c-G3VJBJML.js', 'dist/c-EXBA7AHV.js', 'dist/c-GSSMRTQ6.js', 'dist/c-JYD4JH4P.js', 'dist/c-DN7QN5GL.js', 'dist/c-MYX6HM6X.js', 'dist/c-3UZ7EA52.js', 'dist/c-NVH47D5H.js', 'dist/c-XKC7IJLM.js', 'dist/c-ZNS6WUKT.js', 'dist/c-ATX7VNF4.js', 'dist/c-5MRLXMBG.js', 'dist/c-DYBWVA46.js', 'dist/c-FFZTL23A.js', 'dist/c-FJSAZWGK.js', 'dist/c-LWCD5CWG.js', 'dist/c-FHIT4WEU.js', 'dist/c-A2YA3HRB.js', 'dist/c-JZDKDTAE.js', 'dist/c-LC4KGNCF.js', 'dist/c-R4MWCMG3.js', 'dist/c-RMXN4F4R.js', 'dist/c-7VFOJNWT.js', 'dist/c-WIXFDF7P.js', 'dist/c-IRGWAKJ4.js', 'dist/c-NVH2DS2S.js', 'dist/c-LSC5KB7Q.js', 'dist/c-KRTC2MIR.js', 'dist/c-RMUJSCRM.js', 'dist/c-KV7VMG2X.js', 'dist/c-EWNDZF2S.js', 'dist/c-JKTJFMUZ.js', 'dist/c-NVAONUI6.js', 'dist/c-UOJ5Y3JQ.js', 'dist/c-2SPC55RT.js', 'dist/c-H6XXJTST.js', 'dist/c-XKC6UBOG.js', 'dist/c-TM26S6C3.js', 'dist/c-EVXOE3DE.js', 'dist/c-DQNARVQI.js', 'dist/c-MSQ4QPLF.js', 'dist/c-656FAMGY.js', 'dist/c-CN5D7FSQ.js', 'dist/c-DE5ARSCS.js', 'dist/c-Z33MCNV6.js', 'dist/c-N66JRDB7.js', 'dist/c-QU3EPUMZ.js', 'dist/c-A5I5GALI.js', 'dist/c-4C4TJJ6Z.js', 'dist/c-6R3TN3MH.js', 'dist/c-EPEG5MUU.js', 'dist/c-KY5JAFLS.js', 'dist/c-KS73M7T7.js', 'dist/c-KVTGQTRS.js', 'dist/c-HMRM6ZUV.js', 'dist/c-SI2GER3C.js', 'dist/c-FYD76IUS.js', 'dist/c-XPRF5KR3.js', 'dist/c-OUGUXMLF.js', 'dist/c-ITCV3KZM.js', 'dist/c-BKZDZ2QL.js', 'dist/c-CON3POBP.js', 'dist/c-IJOZ2RCN.js', 'dist/c-VOGSBM6A.js', 'dist/c-NXOKFN4F.js', 'dist/c-6A2M5PWJ.js', 'dist/c-5Q23WYGA.js', 'dist/c-QQLXIVJC.js', 'dist/c-MDRBSS7F.js', 'dist/c-LVLLJYJP.js', 'dist/c-EMQXLNRL.js', 'dist/c-MVBFBCWZ.js', 'dist/c-KH5LJGNZ.js', 'dist/c-3MAR45Z4.js', 'dist/c-EJIIHU5J.js', 'dist/c-NWGWCXB7.js', 'dist/c-BHQO37UN.js', 'dist/c-T4OITPT5.js', 'dist/c-EENVBZ3R.js', 'dist/c-4KRJ75B5.js', 'dist/c-T6KQHL5C.js', 'dist/c-CHEOQHAE.js', 'dist/c-7G45YSVE.js', 'dist/c-V7ACTHM6.js', 'dist/c-5JC6I4EV.js', 'dist/c-LIQIMPH7.js', 'dist/c-V3O5FIHT.js', 'dist/c-CNNHSFVU.js', 'dist/c-P45NJAWY.js', 'dist/c-4GJMFGDI.js', 'dist/c-RTUXAZUA.js', 'dist/c-PNQAD7WA.js', 'dist/c-W4KMN2FU.js', 'dist/c-JAXQJPUH.js', 'dist/c-VCTDTRYM.js', 'dist/c-PG4SRZ4O.js', 'dist/c-LBWN2DXV.js', 'dist/c-M4OU3GRY.js', 'dist/c-K7LJTPWC.js', 'dist/c-L7WOIJP7.js', 'dist/c-THEMHPB4.js', 'dist/c-SXWKT3AB.js', 'dist/c-J55YXAYV.js', 'dist/c-6KEDEA56.js', 'dist/c-3MXMRKHL.js', 'dist/c-6YGUXFM7.js', 'dist/c-4FMZY377.js', 'dist/c-LKWR7WS7.js', 'dist/c-4B5ICXI5.js', 'dist/c-J7HY3LYB.js', 'dist/c-T5OLUR6B.js', 'dist/c-4G2RJHDA.js', 'dist/c-NH7CBLWP.js', 'dist/c-K4WHGKPO.js', 'dist/c-JTYPCQVI.js', 'dist/c-YH22UZTK.js', 'dist/c-3WM56SXE.js', 'dist/c-SGBQQ6F3.js', 'dist/c-6JDHQ5J6.js', 'dist/c-IDPMFNOZ.js', 'dist/c-U4C7CG7Y.js', 'dist/c-DR7BEA3H.js', 'dist/c-S2LMCNVD.js', 'dist/c-HHV7FY3T.js', 'dist/c-7C6PP6TV.js', 'dist/a-FFTZEWWX.js', 'dist/c-B6IGBGXU.js', 'dist/c-JKWI3OKN.js', 'dist/c-OYCHVXPP.js', 'dist/c-KWUFZXVS.js', 'dist/c-HGVTNYHG.js', 'dist/c-53OYFKJQ.js', 'dist/c-PBE3J7EY.js', 'dist/c-PMT2Y63D.js', 'dist/c-MEPZUZPB.js', 'dist/c-42E5ETOL.js', 'dist/c-27H4VH57.js', 'dist/c-IVWVDISK.js', 'dist/c-JZWLGGDR.js', 'dist/c-H52AUMKA.js', 'dist/c-5TERD5JE.js', 'dist/c-6KO3MDAI.js', 'dist/c-MVA6YZDK.js', 'dist/c-EXU42SFY.js', 'dist/c-3SZIYWCA.js', 'dist/c-E3SSVNUV.js', 'dist/c-F3U7YKJP.js', 'dist/c-7WLZ36XU.js', 'dist/c-PSKAA5OQ.js', 'dist/c-KXQX5TIN.js', 'dist/c-TZPWCOHR.js', 'dist/c-MT2OWIHJ.js', 'dist/c-TTULWBDS.js', 'dist/c-DVSSCBLM.js', 'dist/c-BAK2GR7T.js', 'dist/c-SOBAJYYM.js', 'dist/c-DDZQZ4S7.js', 'dist/c-NS3IBHQO.js', 'dist/c-IGV4HBPG.js', 'dist/c-QUGSXSDL.js', 'dist/c-B3CMOTSD.js', 'dist/c-CY35QYKN.js', 'dist/c-3SK23DPB.js', 'dist/c-K2PPAGLF.js', 'dist/c-TXBELRDC.js', 'dist/c-IGRZVQD7.js', 'dist/c-K4A7DUSU.js', 'dist/c-GODPMPKH.js', 'dist/c-DAQUKAAO.js', 'dist/c-GLSAO3RW.js', 'dist/c-ATB57BGN.js', 'dist/c-ZBY4CHV2.js', 'dist/c-MYDVENHC.js', 'dist/c-A33DTQH7.js', 'dist/c-774JXOVG.js', 'dist/c-5WLTHVEA.js', 'dist/c-KHLNIOG6.js', 'dist/c-E44E7MU5.js', 'dist/c-5O4UOLXI.js', 'dist/c-P4A64UF4.js', 'dist/c-LWZJZIOF.js', 'dist/c-544BBEFV.js', 'dist/c-MNCVPXIW.js', 'dist/c-X3BU44MQ.js', 'dist/c-TT7P545I.js', 'dist/c-WTAT4TZT.js', 'dist/c-CLAUWRSW.js', 'dist/c-QR35CZHY.js', 'dist/c-4YTWB74O.js', 'dist/c-U3BCDXB2.js', 'dist/c-SCWCKARL.js', 'dist/c-4FIZ57KF.js', 'dist/c-PJ4MY7SU.js', 'dist/c-KTYETFX4.js', 'dist/c-ZP3EBBCV.js', 'dist/c-MHZ5H5IM.js', 'dist/c-XCDUEFKZ.js', 'dist/c-NX7NHUWU.js', 'dist/c-WICLPFJW.js', 'dist/c-ZBMQ7UAM.js', 'dist/c-XXJTEES2.js', 'dist/c-YEMHZ5OY.js', 'dist/c-K4AUYY7K.js', 'dist/c-55THJX3C.js', 'dist/c-335VXTED.js', 'dist/c-EPCREREH.js', 'dist/c-BIOUHIW3.js', 'dist/c-O5PXRK6V.js', 'dist/c-M2KZHDTA.js', 'dist/c-TQRNXSJP.js', 'dist/c-QXD6RPXV.js', 'dist/c-RZKKWBYW.js', 'dist/c-VMXN4HDO.js', 'dist/c-JFRYK7Z3.js', 'dist/c-N3EOPJUG.js', 'dist/c-YMTEE7QG.js', 'dist/c-FQBY64HR.js', 'dist/c-2NJ6UULW.js', 'dist/c-QVA2EJRX.js', 'dist/c-AR7KUEYZ.js', 'dist/c-I4FZIUOO.js', 'dist/c-5PRXY5RE.js', 'dist/c-DVZFVOAQ.js', 'dist/c-DUGLYVYV.js', 'dist/c-JUX2OBQ6.js', 'dist/c-WCEBFPQM.js', 'dist/c-2A4Q2XEP.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
