/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-yy52gzft'/*CACHE*/;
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
  /*FILES*/ 'dist/c-UAGMZKTW.js', 'dist/c-DL42UXOM.js', 'dist/c-OXNAP3YL.js', 'dist/c-ILO5KP3S.js', 'dist/c-PTC7PXBU.js', 'dist/c-F5LSNA3B.js', 'dist/c-X3MTRODF.js', 'dist/c-XDNW7PFV.js', 'dist/c-56JJXNQO.js', 'dist/c-QWBKG3LR.js', 'dist/c-KOJOKDEC.js', 'dist/c-W7WM5HF7.js', 'dist/c-MUEKHSW4.js', 'dist/c-OC6UTTFO.js', 'dist/c-KYOAMRA7.js', 'dist/c-LTRQAKGI.js', 'dist/c-4LQA6AXB.js', 'dist/c-ZIFKSUT6.js', 'dist/c-OFEC3A57.js', 'dist/c-QAW4Y657.js', 'dist/c-YOXMXFUA.js', 'dist/c-CZJUCCYF.js', 'dist/c-GS3THOMN.js', 'dist/c-T7V5O4HO.js', 'dist/c-VSG7UQCF.js', 'dist/c-XVIZHH3V.js', 'dist/c-DIZVZ6W2.js', 'dist/c-CM6565US.js', 'dist/c-X53KGXSS.js', 'dist/c-AZIGVU7E.js', 'dist/c-CAV2HKB5.js', 'dist/c-GJ42U4R4.js', 'dist/c-57OY2H2X.js', 'dist/c-LEKTAQHL.js', 'dist/c-5MPHTZCN.js', 'dist/c-XMGTGYKR.js', 'dist/c-PBKV3DGQ.js', 'dist/c-OHENO2J7.js', 'dist/c-DPHSHIFQ.js', 'dist/c-QWSDGSAA.js', 'dist/c-MIEDKIAF.js', 'dist/c-363NSH5L.js', 'dist/c-VBVD7QET.js', 'dist/c-XOZXXAUE.js', 'dist/c-ACO2KOQ5.js', 'dist/c-KJIITDOU.js', 'dist/c-7BJ477ZO.js', 'dist/c-WXLL7G35.js', 'dist/c-VSXZ6UMI.js', 'dist/c-JESUTF2D.js', 'dist/c-22TXUY6V.js', 'dist/c-XM5QIB3T.js', 'dist/c-TI6MJUDP.js', 'dist/c-MI6RB6AW.js', 'dist/c-DACV36F4.js', 'dist/c-4KNSZCX2.js', 'dist/c-FSX7HLS5.js', 'dist/c-BADYTKK2.js', 'dist/c-SDEGBQZQ.js', 'dist/c-NYTX4SL5.js', 'dist/c-PB46R6WA.js', 'dist/c-POHECDQB.js', 'dist/c-WYWMJ5JQ.js', 'dist/c-RGXCF5XI.js', 'dist/c-TRY23RLU.js', 'dist/c-TCV2WFXO.js', 'dist/c-GHOFEHMW.js', 'dist/c-5DL4MPBG.js', 'dist/c-AI34ZROP.js', 'dist/c-WL7GGFJ5.js', 'dist/c-TUQ47ZTE.js', 'dist/c-JMQNWOLO.js', 'dist/c-WGAR2S5F.js', 'dist/c-VWRKSUFO.js', 'dist/c-QSBENWWN.js', 'dist/c-NH2GGJQO.js', 'dist/c-EPUL76YQ.js', 'dist/c-ROPO2GQG.js', 'dist/c-5UD3JYLH.js', 'dist/c-Y2UFXQW3.js', 'dist/c-RPD44CNN.js', 'dist/c-PJBLTJEI.js', 'dist/c-7ZWPJJEI.js', 'dist/c-XYFMEK4A.js', 'dist/c-PGQMLDE3.js', 'dist/c-ZFRRGEEN.js', 'dist/c-75UNAAHT.js', 'dist/c-AMUCNVGT.js', 'dist/c-M6OSHO5W.js', 'dist/c-MIZIDYJZ.js', 'dist/c-3FEAJ7FA.js', 'dist/c-5OIEYQPK.js', 'dist/c-NPENJCV3.js', 'dist/c-EBAI3T3Y.js', 'dist/c-SUV76JDB.js', 'dist/c-DG4NNCWK.js', 'dist/c-6FI4L7O7.js', 'dist/c-LU2M6ULF.js', 'dist/c-6LK3FN2O.js', 'dist/c-BITIATFV.js', 'dist/c-D27BFIHA.js', 'dist/c-CXAVSPTS.js', 'dist/c-5SWBWGT2.js', 'dist/c-7A3HGUKD.js', 'dist/c-PHL6WXWO.js', 'dist/c-SPGYSNL4.js', 'dist/c-JLKUCVFT.js', 'dist/c-ZOUXZ4GA.js', 'dist/c-YQKTM4SS.js', 'dist/c-HR65MXH4.js', 'dist/c-MSPD5OK4.js', 'dist/c-C45K3TPR.js', 'dist/c-2TQC64NQ.js', 'dist/c-WEP4KNEZ.js', 'dist/c-C4JIWMSY.js', 'dist/c-JS6TNRJE.js', 'dist/c-YZWUWHVY.js', 'dist/c-732X4TT7.js', 'dist/c-R4GUZRBX.js', 'dist/c-WUCD5ZQE.js', 'dist/c-QIJKMB67.js', 'dist/c-NFNEBEZE.js', 'dist/c-BXBGLQ2D.js', 'dist/c-HILPT5P4.js', 'dist/c-OYJD6GNQ.js', 'dist/c-GB6QDJAP.js', 'dist/c-54ACFYEG.js', 'dist/c-KI3HQOH7.js', 'dist/c-N4XCBJ2V.js', 'dist/c-HGLKVSEY.js', 'dist/c-FVXZZSTG.js', 'dist/c-SZPWEL3X.js', 'dist/c-CEPXTP4S.js', 'dist/c-ZRO5ZI5D.js', 'dist/c-64GDAOLY.js', 'dist/c-GLI75TZJ.js', 'dist/c-Q6RJWJ7O.js', 'dist/c-VXCWGMWE.js', 'dist/c-EFIDRD4E.js', 'dist/c-PS6WAHE2.js', 'dist/c-CJWQBKSM.js', 'dist/c-DHI3IZ6O.js', 'dist/c-5FCJ7K6J.js', 'dist/c-Y2JZFMPF.js', 'dist/c-R546CWPI.js', 'dist/c-BRRIMUDC.js', 'dist/c-SLCBEWBV.js', 'dist/c-44NJLPOK.js', 'dist/c-YWUSAQLL.js', 'dist/c-DN55AKQ6.js', 'dist/c-U4XGVBGO.js', 'dist/c-I55KBZY2.js', 'dist/c-256L4KNX.js', 'dist/c-ZO7OOSSQ.js', 'dist/c-6TRP3VIV.js', 'dist/c-YPYMWSBP.js', 'dist/c-ZUTIPU3E.js', 'dist/c-YOVPHMBS.js', 'dist/c-PMRY4KOQ.js', 'dist/c-LZPMY3AC.js', 'dist/a-YY52GZFT.js', 'dist/c-TYGQHUEC.js', 'dist/c-2S46GXUA.js', 'dist/c-U2QJLES6.js', 'dist/c-WV5NJ22J.js', 'dist/c-F73MWYNC.js', 'dist/c-I34UZ5RW.js', 'dist/c-GSGSLNS5.js', 'dist/c-OPU52ZOA.js', 'dist/c-P2DOQUFO.js', 'dist/c-MYKGMGV3.js', 'dist/c-FJ4JRZMZ.js', 'dist/c-IS6ZQ63U.js', 'dist/c-HUWEHNWB.js', 'dist/c-2COXURHQ.js', 'dist/c-77QCYWY5.js', 'dist/c-2YFJSVJQ.js', 'dist/c-TQWLJB5O.js', 'dist/c-B4UVT2M4.js', 'dist/c-4NZNDLMZ.js', 'dist/c-KDXAMQWR.js', 'dist/c-HYOMTQKN.js', 'dist/c-IBLLREET.js', 'dist/c-7EEO4QQU.js', 'dist/c-LOR63CWM.js', 'dist/c-VK7GFXRA.js', 'dist/c-PEKLNISB.js', 'dist/c-4Q5NOY25.js', 'dist/c-6EMA737Q.js', 'dist/c-V4O2HUYE.js', 'dist/c-NB2XYE4M.js', 'dist/c-DJ5EQB6P.js', 'dist/c-IIB76WIU.js', 'dist/c-FPJRNYE2.js', 'dist/c-W3SU2FXD.js', 'dist/c-CLJKZWN6.js', 'dist/c-W23F7OJH.js', 'dist/c-UWKU3JT3.js', 'dist/c-GD32VZID.js', 'dist/c-UKVH7QCQ.js', 'dist/c-UJHNYBAO.js', 'dist/c-LPTHSOAE.js', 'dist/c-HX36HAXW.js', 'dist/c-LBDLBOYD.js', 'dist/c-C2WLM5VG.js', 'dist/c-PMDAAJAI.js', 'dist/c-VN6WLZWY.js', 'dist/c-EXYC7Z3R.js', 'dist/c-3Q6TO765.js', 'dist/c-X5LLY7MT.js', 'dist/c-7CYJKNBL.js', 'dist/c-OCITSD2B.js', 'dist/c-ZB74LIJO.js', 'dist/c-VRECGDV4.js', 'dist/c-SV2FNPTJ.js', 'dist/c-YIZXDVCV.js', 'dist/c-CRU3Q5AF.js', 'dist/c-NTBY5MP5.js', 'dist/c-FCHRQ7RY.js', 'dist/c-L2BRLDWJ.js', 'dist/c-MUUSNEQO.js', 'dist/c-ED6QN3WN.js', 'dist/c-2WR5FMW3.js', 'dist/c-6PWFP5IW.js', 'dist/c-A3PFS7X2.js', 'dist/c-APUPQZIN.js', 'dist/c-JWPP37TH.js', 'dist/c-EYZ73VHS.js', 'dist/c-IXCPCQK4.js', 'dist/c-DBJPTDDS.js', 'dist/c-HNOTJFSV.js', 'dist/c-TDPGACXB.js', 'dist/c-DPTQIHMY.js', 'dist/c-5UEEK42U.js', 'dist/c-GQ5J6R47.js', 'dist/c-OL7KKL3X.js', 'dist/c-IPYYPHPH.js', 'dist/c-PP76W6D5.js', 'dist/c-DXEGISVL.js', 'dist/c-YTMAOGS4.js', 'dist/c-65OUUKAI.js', 'dist/c-EXSTRNZF.js', 'dist/c-NAMPG2HG.js', 'dist/c-QDAU5VLO.js', 'dist/c-ZPC3MXYN.js', 'dist/c-IJHA7JRU.js', 'dist/c-GFKYRF4R.js', 'dist/c-KBNVLD2N.js', 'dist/c-JZTD5IZM.js', 'dist/c-6AHIRZ7X.js', 'dist/c-EK62OLKU.js', 'dist/c-7WTLZPF4.js', 'dist/c-7JIS56X2.js', 'dist/c-63LAJ7X2.js', 'dist/c-VMNDKNM5.js', 'dist/c-GU4HLWYO.js', 'dist/c-4WP73IXZ.js', 'dist/c-5DXC36KW.js', 'dist/c-YIY2KUTM.js', 'dist/c-BMO57MW3.js', 'dist/c-27UV5T6K.js', 'dist/c-S72Z7CLT.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
