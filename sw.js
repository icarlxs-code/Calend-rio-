/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-jv4fz3gv'/*CACHE*/;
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
  /*FILES*/ 'dist/c-QM6HGDOH.js', 'dist/c-VH4S4XBR.js', 'dist/c-6K25PDZC.js', 'dist/c-WAJ2PEOI.js', 'dist/c-55JOBAE4.js', 'dist/c-DEIJF2XZ.js', 'dist/c-SLYQQK3B.js', 'dist/c-GONG7H7C.js', 'dist/c-E6CWDS6I.js', 'dist/c-J7UVI7WD.js', 'dist/c-QV6ZII7H.js', 'dist/c-3E2PW2O5.js', 'dist/c-5O4OQWBK.js', 'dist/c-44LQHQ6R.js', 'dist/c-EUS3NVWF.js', 'dist/c-T6NZNPMR.js', 'dist/c-FZO6TLHS.js', 'dist/c-OVAN4QZQ.js', 'dist/c-PWLMKEWH.js', 'dist/c-H2C7TZUQ.js', 'dist/c-JKHPNL74.js', 'dist/c-JRX6X7AT.js', 'dist/c-QX6S7NZF.js', 'dist/c-YDB7TJQK.js', 'dist/c-CTQFPXOX.js', 'dist/c-VH27K6RE.js', 'dist/c-JYDJPWCG.js', 'dist/c-KTTYNU2S.js', 'dist/c-FRCBHVK6.js', 'dist/c-DJBZI7WK.js', 'dist/c-IO3AKCXN.js', 'dist/c-3OO7CTYB.js', 'dist/c-5ZWSG6CP.js', 'dist/c-3GP5FBPM.js', 'dist/c-PEQ6M75Y.js', 'dist/c-XXUUJVGT.js', 'dist/c-2OISRSAV.js', 'dist/c-K6GRRB2U.js', 'dist/c-PAMO7PHA.js', 'dist/c-4UPZ7ZSO.js', 'dist/c-ME2VYD5C.js', 'dist/c-GJSWEMNO.js', 'dist/c-QFYYDUMG.js', 'dist/c-2GW36WHI.js', 'dist/c-EQWALBND.js', 'dist/c-NEJCTVJQ.js', 'dist/c-3DINGPEP.js', 'dist/c-5TO6KZU6.js', 'dist/c-S5OHNNDE.js', 'dist/c-WGOKL2UL.js', 'dist/c-ZBYX3MPU.js', 'dist/c-6M6WGU3N.js', 'dist/c-EHR3ZP2M.js', 'dist/c-OOSDRPWU.js', 'dist/c-77Z7K5V7.js', 'dist/c-2YUM3Q3Z.js', 'dist/c-GN37UX47.js', 'dist/c-YRJ2P57Z.js', 'dist/c-CUK6MRPX.js', 'dist/c-RQ346RVO.js', 'dist/c-CHXAALKV.js', 'dist/c-BA33FWYB.js', 'dist/c-2FJS7QE4.js', 'dist/c-YNVJOEDS.js', 'dist/c-NQZCLT2Z.js', 'dist/c-AVCP7KCC.js', 'dist/c-N2OQZYKT.js', 'dist/c-R2ZUF7MU.js', 'dist/c-FNXEZUSU.js', 'dist/c-SBJMYBUU.js', 'dist/c-WUNUOW3E.js', 'dist/c-AH44SSX4.js', 'dist/c-WWXKUASM.js', 'dist/c-SIZKH6VX.js', 'dist/c-RN6URDLE.js', 'dist/c-AZ5IFAWJ.js', 'dist/c-D2KODQEQ.js', 'dist/c-PRK2BMQG.js', 'dist/c-Q4YLVFVA.js', 'dist/c-LY5LCYTB.js', 'dist/c-5ZCYRUR7.js', 'dist/c-W7WC6T3B.js', 'dist/c-NYGI4BV4.js', 'dist/c-OS27OBTE.js', 'dist/c-Y5E3RJVW.js', 'dist/c-OSCIZWRJ.js', 'dist/c-RXDZEQDB.js', 'dist/c-7X7V6WSJ.js', 'dist/c-KPKKAA4O.js', 'dist/c-I7WEU5CG.js', 'dist/c-NRXWEYZV.js', 'dist/c-CNPOD74X.js', 'dist/c-URDD4UFT.js', 'dist/c-MF6X2U5X.js', 'dist/c-I7D4E26A.js', 'dist/c-AV5KYXIQ.js', 'dist/c-N7XMIT2I.js', 'dist/c-KRTMBIKJ.js', 'dist/c-PEACBYWR.js', 'dist/c-FK5LZDDY.js', 'dist/c-SJ4JDA6U.js', 'dist/c-VO2KRHLV.js', 'dist/c-KIJQQK7X.js', 'dist/c-4HM2IRF4.js', 'dist/c-LPTBEUMW.js', 'dist/c-JKPBMKVJ.js', 'dist/c-BJGQP7HH.js', 'dist/c-IWSGYVT7.js', 'dist/c-5CYKDEU7.js', 'dist/c-FCIYLX2B.js', 'dist/c-V27MMSVH.js', 'dist/c-O65W4QTV.js', 'dist/c-LANLTVI5.js', 'dist/c-RXEMYQQO.js', 'dist/c-2BJZVRQI.js', 'dist/c-DN2ITLE7.js', 'dist/c-7KK6CMSE.js', 'dist/c-FS4J57GI.js', 'dist/c-TR464TMM.js', 'dist/c-WGHO4O6Z.js', 'dist/c-AGHZPEXD.js', 'dist/c-4LGMRTMO.js', 'dist/c-DOUZ4MSA.js', 'dist/c-DASKKS73.js', 'dist/c-GROCQP34.js', 'dist/c-W3IJXFAD.js', 'dist/c-LTJGHSUX.js', 'dist/c-H7OCARBY.js', 'dist/c-J74VAZF5.js', 'dist/c-UUDN4JEZ.js', 'dist/c-A3MJOOAK.js', 'dist/c-4EBMNBHD.js', 'dist/c-BGEST2Q5.js', 'dist/c-RTMMMGAU.js', 'dist/c-U45QK3Y5.js', 'dist/c-VECI3SJP.js', 'dist/c-67IBCTZG.js', 'dist/c-WENXMCDZ.js', 'dist/c-32YMVJKL.js', 'dist/c-JMP5MYI2.js', 'dist/c-3T5U5JOL.js', 'dist/c-OWJN7VE3.js', 'dist/c-G22HQHKM.js', 'dist/c-IDR6EMC5.js', 'dist/c-UETMWOV4.js', 'dist/c-F5IKOKEE.js', 'dist/c-ZVJUMDFJ.js', 'dist/c-Y7OOHCGA.js', 'dist/c-XWHMSOSA.js', 'dist/c-WQ2D5WO6.js', 'dist/c-X3VP3NNF.js', 'dist/c-SLPJ63VP.js', 'dist/c-ESYRHYBJ.js', 'dist/c-IDAEI44F.js', 'dist/c-FPISA5D4.js', 'dist/c-Y6HCQA3C.js', 'dist/c-2O7OTLD7.js', 'dist/c-Y3JBAZEL.js', 'dist/a-JV4FZ3GV.js', 'dist/c-BWVZMPLN.js', 'dist/c-WHNCBQP7.js', 'dist/c-MBYP6Y4I.js', 'dist/c-IFKCYMEQ.js', 'dist/c-UU7WJCFL.js', 'dist/c-LSNNG7RW.js', 'dist/c-O7NE47IC.js', 'dist/c-CXHHCANK.js', 'dist/c-BUR3NX3R.js', 'dist/c-DORPZNRE.js', 'dist/c-V5LHZKSA.js', 'dist/c-CCNVTRNB.js', 'dist/c-XRWZWWUE.js', 'dist/c-ULOW2QLS.js', 'dist/c-GLWCKROD.js', 'dist/c-T54JVWMH.js', 'dist/c-NHF7AUH3.js', 'dist/c-IA7WNQKH.js', 'dist/c-RE55AF3W.js', 'dist/c-6WQN5K5H.js', 'dist/c-IZ7YJZMB.js', 'dist/c-U7BURPHP.js', 'dist/c-EE5YKKVX.js', 'dist/c-6RBNVDIP.js', 'dist/c-53OMKBYL.js', 'dist/c-YAMOUNSI.js', 'dist/c-AEXKMAPN.js', 'dist/c-JWZ3C6OL.js', 'dist/c-LZON5PIH.js', 'dist/c-ILQRSTZS.js', 'dist/c-7NNJQ6WQ.js', 'dist/c-NC3JL7C7.js', 'dist/c-FG4LDAOF.js', 'dist/c-66HWYPYA.js', 'dist/c-ZCGOOHMW.js', 'dist/c-HCDZSYSJ.js', 'dist/c-TFWKSMGC.js', 'dist/c-OWRLTTHR.js', 'dist/c-KF4EUTMQ.js', 'dist/c-4F4NLX6X.js', 'dist/c-5I5XJ3HU.js', 'dist/c-UEO2FQC5.js', 'dist/c-7G7XGPXR.js', 'dist/c-N7PDKKCL.js', 'dist/c-OG5SZC5G.js', 'dist/c-4UVJTHWC.js', 'dist/c-MBFM7MCZ.js', 'dist/c-IWPHDHTY.js', 'dist/c-IFMHWAUU.js', 'dist/c-WCDNJX6F.js', 'dist/c-HVJP622P.js', 'dist/c-Y3ZO7YNZ.js', 'dist/c-FJ2GWN54.js', 'dist/c-WOXXZTFV.js', 'dist/c-WYG2BLDF.js', 'dist/c-HIERGXYA.js', 'dist/c-KCGYPBTU.js', 'dist/c-F4NB2CMR.js', 'dist/c-UFM7SKBZ.js', 'dist/c-KTRTS7UU.js', 'dist/c-QKNUDWN5.js', 'dist/c-YBXYZL3E.js', 'dist/c-HUHSAAH2.js', 'dist/c-ODRKHNRV.js', 'dist/c-ZW5JVMIJ.js', 'dist/c-AB4ZZP4A.js', 'dist/c-74HD4CRL.js', 'dist/c-TAW6RKAQ.js', 'dist/c-WVNIMQAZ.js', 'dist/c-MA7W2XBV.js', 'dist/c-DOQCWUGX.js', 'dist/c-S54A5EZP.js', 'dist/c-QG5CUDG7.js', 'dist/c-66NK3GGO.js', 'dist/c-N43MVW43.js', 'dist/c-ZMYHVFUW.js', 'dist/c-FCWEXAZW.js', 'dist/c-77JPK6VU.js', 'dist/c-7H74O3DY.js', 'dist/c-4XJNBXST.js', 'dist/c-YQOYFYIK.js', 'dist/c-PZPNW5MB.js', 'dist/c-UNPEF3HI.js', 'dist/c-ETR6KFHD.js', 'dist/c-ARD4PCDS.js', 'dist/c-2FVZCV5B.js', 'dist/c-W4IY3TMD.js', 'dist/c-SPW564M3.js', 'dist/c-LKZI3YAR.js', 'dist/c-IVGNVAYI.js', 'dist/c-NYXGBB2T.js', 'dist/c-KN2X5KLN.js', 'dist/c-3MGPV3G4.js', 'dist/c-K4NFBDCY.js', 'dist/c-5NSEY7NS.js', 'dist/c-SPQAAA4R.js', 'dist/c-MMTSPFNN.js', 'dist/c-XEPIYT3Q.js', 'dist/c-A6IXDUBK.js', 'dist/c-SLIZSU34.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
