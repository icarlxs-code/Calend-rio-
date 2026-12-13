/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-l5jxe5vl'/*CACHE*/;
const MEDIA = 'lembra-media-v1';
const SHELL = [
  './', 'index.html', 'css/app.min.css', 'css/arte.min.css', 'css/motion.min.css', 'css/marca.min.css', 'css/social.min.css', 'css/chama.min.css', 'css/clima.min.css', 'css/visual-novo.min.css', 'assets/mascot/rig/corpo-liso.webp', 'assets/mascot/rig/badalo.webp', 'assets/mascot/rig/badalo.json', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2', 'manifest.webmanifest', 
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
  /*FILES*/ 'dist/c-OMV2JRNJ.js', 'dist/c-3DOXHVIG.js', 'dist/c-M573ZTPT.js', 'dist/c-DBK3EZSR.js', 'dist/c-SE7WBQVE.js', 'dist/c-P4WNMH5A.js', 'dist/c-ASQPE7XW.js', 'dist/c-F4GCBYX6.js', 'dist/c-ON7AWNUN.js', 'dist/c-AC4TNTFI.js', 'dist/c-FZLAYQEB.js', 'dist/c-2JOV3UES.js', 'dist/c-5QTSYHWK.js', 'dist/c-PNETLB5N.js', 'dist/c-T3AVPL34.js', 'dist/c-EQTG2JAC.js', 'dist/c-Q45K6V67.js', 'dist/c-56K56X24.js', 'dist/c-QMZTOSQN.js', 'dist/c-AJKFADVN.js', 'dist/c-6DIJ3K5S.js', 'dist/c-CTVWZU6J.js', 'dist/c-R2ZORZSM.js', 'dist/c-CBEEP7CG.js', 'dist/c-EZQYTFX4.js', 'dist/c-H5HJSIYJ.js', 'dist/c-YKOSUKAR.js', 'dist/c-F32NXPVK.js', 'dist/c-SDOPYI4D.js', 'dist/c-3DFIJDOP.js', 'dist/c-G4YIUPFM.js', 'dist/c-I43TPVFM.js', 'dist/c-PEDNWUJI.js', 'dist/c-L664Y6SE.js', 'dist/c-XQLLDDML.js', 'dist/c-5JWALZQD.js', 'dist/c-XDM6AKEB.js', 'dist/c-3I3L4B5A.js', 'dist/c-TW6AXAID.js', 'dist/c-4IYM45GE.js', 'dist/c-5Y3PUI44.js', 'dist/c-KBN4ORDV.js', 'dist/c-5NOVYVNE.js', 'dist/c-6EL7CPGB.js', 'dist/c-ZKIWDTNX.js', 'dist/c-KPC5RBJO.js', 'dist/c-ITTX4HD4.js', 'dist/c-DDPAYLPK.js', 'dist/c-X2ZM32JR.js', 'dist/c-XKVDEHYR.js', 'dist/c-HP2HKLKB.js', 'dist/c-FT3VO4PR.js', 'dist/c-VJDJQG77.js', 'dist/c-EY6YMTAT.js', 'dist/c-EDCQJZUK.js', 'dist/c-3MLDKLN2.js', 'dist/c-R2HU4TPM.js', 'dist/c-VIP3DW4E.js', 'dist/c-CDMXYEXR.js', 'dist/c-UKKCL656.js', 'dist/c-3IWYMERR.js', 'dist/c-L3N4YPKA.js', 'dist/c-3UG7QU2X.js', 'dist/c-NGFMXTBW.js', 'dist/c-PGB4JYYH.js', 'dist/c-TLUKE3KA.js', 'dist/c-F3YZTAKE.js', 'dist/c-6RIUJFPZ.js', 'dist/c-KWJIVFAO.js', 'dist/c-5TJAJI4U.js', 'dist/c-4K6YAGV2.js', 'dist/c-472VIDCC.js', 'dist/c-FNUSPEMV.js', 'dist/c-GXNM4CGO.js', 'dist/c-PB4A4SXA.js', 'dist/c-T3E24UN3.js', 'dist/c-4WTUT46L.js', 'dist/c-SDVKQTJQ.js', 'dist/c-KRMMWIBE.js', 'dist/c-5SSJOSXG.js', 'dist/c-AYBTU77X.js', 'dist/c-MBGWZVMZ.js', 'dist/c-LWFAJBXX.js', 'dist/c-3UQBYLJA.js', 'dist/c-ACD2KXIN.js', 'dist/c-QNYZIGOE.js', 'dist/c-URD3F5NN.js', 'dist/c-XYXGKJIW.js', 'dist/c-SV4DWPOA.js', 'dist/c-VDFK77SL.js', 'dist/c-PN5BRAVO.js', 'dist/c-GFURHO7Y.js', 'dist/c-MLIPZSCK.js', 'dist/c-DO6H2YPH.js', 'dist/c-E7VEUTBX.js', 'dist/c-4Q4WR3K3.js', 'dist/c-UI43AMRS.js', 'dist/c-UD2LCXNO.js', 'dist/c-MQIKLMPX.js', 'dist/c-YX5MVQWG.js', 'dist/c-2CC2GDT3.js', 'dist/c-3V3ZMNCP.js', 'dist/c-RVTSOW4J.js', 'dist/c-PWF3Y5ND.js', 'dist/c-WFFMMLHS.js', 'dist/c-CPZUOGQY.js', 'dist/c-Z7Q7KTVB.js', 'dist/c-G2WMHOEV.js', 'dist/c-BU53JQHO.js', 'dist/c-4SPQOL2E.js', 'dist/c-LP62R4XL.js', 'dist/c-WUSKXP2F.js', 'dist/c-QSLSIKNG.js', 'dist/c-6EXQSUQD.js', 'dist/c-Z24XRI6H.js', 'dist/c-AY24PSP6.js', 'dist/c-5VT3GH7C.js', 'dist/c-CJVLRXLI.js', 'dist/c-WDH7BOBU.js', 'dist/c-JGUMMI5Y.js', 'dist/c-IRTFOITB.js', 'dist/c-DRD77SC6.js', 'dist/c-RQSA5IC2.js', 'dist/c-QTKMXPYF.js', 'dist/c-QZ6IBOPL.js', 'dist/c-YIXWFVXQ.js', 'dist/c-AF36Q4NO.js', 'dist/c-S67TZ2ZC.js', 'dist/c-GM4IHIKU.js', 'dist/c-QKWTAPXU.js', 'dist/c-KYNIGIHJ.js', 'dist/c-7NQQNGH4.js', 'dist/c-K2UZHYHS.js', 'dist/c-NUAZJEA6.js', 'dist/c-FOLDOZ4Z.js', 'dist/c-EXOBPYZZ.js', 'dist/c-7BFBPUJX.js', 'dist/c-MFPSWGHQ.js', 'dist/c-LUMLWHUX.js', 'dist/c-L7HAEWQS.js', 'dist/c-3SRMHJZW.js', 'dist/c-3BNATIPM.js', 'dist/c-Z7SNQY6D.js', 'dist/c-S7C75EIS.js', 'dist/c-3YZLLSJH.js', 'dist/c-MHLJQFJF.js', 'dist/c-6L35J6UG.js', 'dist/c-CYZQOQQG.js', 'dist/c-22OSTZ3F.js', 'dist/c-6DOLEE5H.js', 'dist/c-CDAMFYG3.js', 'dist/c-Q4XAEJ3Z.js', 'dist/c-L4J3QM6N.js', 'dist/c-LO6FEW7K.js', 'dist/c-NX23CT36.js', 'dist/c-7DXGWVXZ.js', 'dist/c-G52WKM45.js', 'dist/a-L5JXE5VL.js', 'dist/c-RGCO3D3S.js', 'dist/c-OPPB4VTS.js', 'dist/c-CX55DWX3.js', 'dist/c-OMUHH6TO.js', 'dist/c-TXILKTXT.js', 'dist/c-DLGRWKQR.js', 'dist/c-S3MZUZYQ.js', 'dist/c-F3UY5M45.js', 'dist/c-52CQKDNS.js', 'dist/c-ZHDAZFLN.js', 'dist/c-NKTCFRBJ.js', 'dist/c-JWFBRGTI.js', 'dist/c-HIAM5N53.js', 'dist/c-JE7TMKJB.js', 'dist/c-3577ALJD.js', 'dist/c-SXCG7SKF.js', 'dist/c-HXZOV4II.js', 'dist/c-TR6NHZRT.js', 'dist/c-BIQOK37O.js', 'dist/c-3CZ6OAOB.js', 'dist/c-LM6RNJYG.js', 'dist/c-NVYDV4DG.js', 'dist/c-EXMD56EU.js', 'dist/c-RO3ZSHB6.js', 'dist/c-RK6CKKMO.js', 'dist/c-EPOLDDQX.js', 'dist/c-ZCAX4V7D.js', 'dist/c-NS3NJ2UC.js', 'dist/c-C3VJFWZZ.js', 'dist/c-2YBKXT47.js', 'dist/c-XTCGS3G7.js', 'dist/c-6XIVK6RG.js', 'dist/c-ONCQSRTP.js', 'dist/c-CPSZK7U6.js', 'dist/c-FL7PAAFT.js', 'dist/c-G26AVFPM.js', 'dist/c-S472XR5K.js', 'dist/c-EAUKTWCD.js', 'dist/c-AWEMHIX6.js', 'dist/c-R7QTELZU.js', 'dist/c-3BWVJUZT.js', 'dist/c-AMDAIXMQ.js', 'dist/c-VCQY4QTL.js', 'dist/c-ADUDZMO6.js', 'dist/c-VP24BVOR.js', 'dist/c-M6JYUS4C.js', 'dist/c-HPJ3DAFZ.js', 'dist/c-QFBVMPRC.js', 'dist/c-CJM45Z2B.js', 'dist/c-Q2IW2M6U.js', 'dist/c-UTFUNZKM.js', 'dist/c-YI2JFAIU.js', 'dist/c-MX32QXGA.js', 'dist/c-3AUHI3YO.js', 'dist/c-U5TVG7GT.js', 'dist/c-WLMDGOQS.js', 'dist/c-24YYJ5GY.js', 'dist/c-U45M3B7S.js', 'dist/c-JF6JZYL6.js', 'dist/c-GGJFMSCV.js', 'dist/c-YL5J3OQI.js', 'dist/c-JA2ZE2UC.js', 'dist/c-SMU4TZIA.js', 'dist/c-WZCRGTIL.js', 'dist/c-F3MS76RA.js', 'dist/c-QIMEJO5R.js', 'dist/c-HSBTQPAD.js', 'dist/c-IRLEJNKH.js', 'dist/c-W2QEIQLC.js', 'dist/c-VUY5FBZG.js', 'dist/c-EIC26L7A.js', 'dist/c-2KZQOJQE.js', 'dist/c-OJFVII2Z.js', 'dist/c-LTSYAOLI.js', 'dist/c-VLAVBA4T.js', 'dist/c-5QZCSUVU.js', 'dist/c-DBLJOUMQ.js', 'dist/c-YZLXN5QE.js', 'dist/c-LFIYOF45.js', 'dist/c-CNYQHY7H.js', 'dist/c-MKIN5LCM.js', 'dist/c-ZIRSXF57.js', 'dist/c-7KHOYV6H.js', 'dist/c-VBGY2Q6H.js', 'dist/c-HQCB3KL3.js', 'dist/c-IKNQKAUH.js', 'dist/c-2RAO6WZV.js', 'dist/c-EJFHRJWM.js', 'dist/c-3WZSCEXE.js', 'dist/c-AQMY2HTI.js', 'dist/c-HQU6AK4B.js', 'dist/c-GDECZ2SB.js', 'dist/c-VVQA4TRX.js', 'dist/c-SHGZ2EON.js', 'dist/c-6DDQYOTV.js', 'dist/c-T4DBXRM7.js', 'dist/c-QCNDU3YJ.js', 'dist/c-YLXHSAKT.js', 'dist/c-PAPQG6EB.js', 'dist/c-KDYI44HO.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
