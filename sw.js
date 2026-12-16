/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-3af5ul6x'/*CACHE*/;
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
  'assets/intel/modelo.json', // Lembra Intelligence: classificador local (opcional; sem ele as regras seguem)
  'media/logos/pura-vida.jpg', 'media/lembra-logo.jpg', 'media/marca/completa-preto.png', 'assets/fundos/raios.webp', 'assets/fundos/leque.webp', 'media/marca/completa-branco.png', 'media/marca/simbolo-preto.png', 'media/marca/simbolo-branco.png', 'media/marca/palavra-preto.png', 'media/marca/palavra-branco.png', 'media/marca/letra-preto.png', 'media/marca/letra-branco.png', 'version.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon-64.png',
  /*FILES*/ 'dist/c-PPD4PWL6.js', 'dist/c-BHQFZBJ2.js', 'dist/c-XGCWYAJM.js', 'dist/c-6GZUOWW5.js', 'dist/c-3O57VFMU.js', 'dist/c-AEHOU6FY.js', 'dist/c-JNQKTY6O.js', 'dist/c-GDQGZKF3.js', 'dist/c-FJQU4VD6.js', 'dist/c-RTHXLCJI.js', 'dist/c-5J5YPCWJ.js', 'dist/c-2BFVJ6ZY.js', 'dist/c-PJSNPWWN.js', 'dist/c-AGX3TJT4.js', 'dist/c-SODLPLAS.js', 'dist/c-COBBX6SH.js', 'dist/c-2662LPNF.js', 'dist/c-G3BDG76A.js', 'dist/c-55TMM7HA.js', 'dist/c-5YZVFGDE.js', 'dist/c-ODLIBCPR.js', 'dist/c-AFZVKCEE.js', 'dist/c-4EP733EA.js', 'dist/c-SKN7YLKH.js', 'dist/c-532S357K.js', 'dist/c-FWNKWJO2.js', 'dist/c-OX26YR2K.js', 'dist/c-GJNOP4KV.js', 'dist/c-2BNJTHNR.js', 'dist/c-WL3IQPMI.js', 'dist/c-CCYOZM55.js', 'dist/c-7AJSYIHQ.js', 'dist/c-SPWJWNVP.js', 'dist/c-HBNQWB2H.js', 'dist/c-OPQYRA3W.js', 'dist/c-OEMDXODC.js', 'dist/c-SFKLSBUF.js', 'dist/c-O75ELDX3.js', 'dist/c-R3XIWOIU.js', 'dist/c-PYZ67XN6.js', 'dist/c-7B2XGNWN.js', 'dist/c-PBJN73I7.js', 'dist/c-6BKHNP2W.js', 'dist/c-JUE33IHX.js', 'dist/c-S3XI2Q6C.js', 'dist/c-VRXV2JNF.js', 'dist/c-26Y2TBL2.js', 'dist/c-6V36GT5B.js', 'dist/c-SIHC5T4K.js', 'dist/c-RZ6SHLFA.js', 'dist/c-OULBOFTU.js', 'dist/c-NHOLFJ5K.js', 'dist/c-DN36INWV.js', 'dist/c-U6F2PA4A.js', 'dist/c-N5QNMKCP.js', 'dist/c-DHODLVZJ.js', 'dist/c-T4WJNGNA.js', 'dist/c-FQBL3PUS.js', 'dist/c-JFHEVT7A.js', 'dist/c-ZVOOLDUL.js', 'dist/c-HU4RFOZR.js', 'dist/c-QS6XO5IP.js', 'dist/c-NN3T5XNY.js', 'dist/c-ODWRK37L.js', 'dist/c-ATX6SL6J.js', 'dist/c-4B4XVNEK.js', 'dist/c-7ZCZ7MRR.js', 'dist/c-M2VWU2WH.js', 'dist/c-43YU3O7B.js', 'dist/c-WMZGPMLF.js', 'dist/c-FDQTKPOK.js', 'dist/c-O2HJIXEF.js', 'dist/c-SO56L6LD.js', 'dist/c-2G72SSAH.js', 'dist/c-JK62NJQ4.js', 'dist/c-DVU536RT.js', 'dist/c-D4JHRYE4.js', 'dist/c-EY4XUNPM.js', 'dist/c-BSKTP4O3.js', 'dist/c-2YCDBV62.js', 'dist/c-XSZEU2WG.js', 'dist/c-XCOMB6CM.js', 'dist/c-NLA5NAHB.js', 'dist/c-N45BMMC2.js', 'dist/c-O2UFGJOZ.js', 'dist/c-HIJGI3Q7.js', 'dist/c-OIXXYOVN.js', 'dist/c-PY5HCYDD.js', 'dist/c-3F6OUZK4.js', 'dist/c-DNFYUMD2.js', 'dist/c-3YELKF4F.js', 'dist/c-46Z4AVTO.js', 'dist/c-Y3RJLREM.js', 'dist/c-MUUGHPQP.js', 'dist/c-ESR37XXU.js', 'dist/c-6MYEBBNQ.js', 'dist/c-JWSRCC4C.js', 'dist/c-WS27RWWK.js', 'dist/c-XYWGNAFW.js', 'dist/c-DBLBDBND.js', 'dist/c-DESCG2LU.js', 'dist/c-ACDIVOQX.js', 'dist/c-DLV72AVA.js', 'dist/c-IGU4MGVV.js', 'dist/c-IG7KOD7H.js', 'dist/c-QZJC74WI.js', 'dist/c-FD45INZ3.js', 'dist/c-SGDKPX4S.js', 'dist/c-2IW4XVNR.js', 'dist/c-3D2G2HKU.js', 'dist/c-H7AJ6RQA.js', 'dist/c-Z52TNSBV.js', 'dist/c-7MBARF6H.js', 'dist/c-6ZC27Y42.js', 'dist/c-IIBKUMNL.js', 'dist/c-WCUR7RSK.js', 'dist/c-JZ7Z737J.js', 'dist/c-OP4YCMYO.js', 'dist/c-KAZSA27C.js', 'dist/c-PPE7RH7R.js', 'dist/c-WYW3ETJ5.js', 'dist/c-6DN7XBX2.js', 'dist/c-O6KXPPV2.js', 'dist/c-4BESU6PR.js', 'dist/c-42WQXAVW.js', 'dist/c-UUNP7SY5.js', 'dist/c-TKYWLZIA.js', 'dist/c-IPECCYXP.js', 'dist/c-SKBYBTOU.js', 'dist/c-4QEHWGIC.js', 'dist/c-YKQS3C73.js', 'dist/c-YDMADMPD.js', 'dist/c-3ZA6YUD6.js', 'dist/c-RZBOQL7C.js', 'dist/c-FIQTFORM.js', 'dist/c-ZIS57GWR.js', 'dist/c-MIZKB3ZM.js', 'dist/c-AIAA5WXO.js', 'dist/c-HR7JLGCP.js', 'dist/c-FWBQGRLF.js', 'dist/c-MLQST5QG.js', 'dist/c-6W5G3P6O.js', 'dist/c-2IYL5AJ3.js', 'dist/c-QQELDOWY.js', 'dist/c-WXZR7H3O.js', 'dist/c-LSVDJZ7M.js', 'dist/c-4BWYSTY4.js', 'dist/c-TN5WSSOD.js', 'dist/c-BIHQKQI6.js', 'dist/c-IHJQIBOK.js', 'dist/c-LOFQODDV.js', 'dist/c-KVAUEVF6.js', 'dist/c-FM43JNAL.js', 'dist/c-FMHZKNE5.js', 'dist/c-JJUUJ5MI.js', 'dist/c-ZRKTSMAR.js', 'dist/c-4YHCCU6M.js', 'dist/c-EJTMDBJV.js', 'dist/c-YLRBQSD4.js', 'dist/c-GVIK2EDD.js', 'dist/c-HOE7JYT3.js', 'dist/c-BPJTE7AE.js', 'dist/c-J3NKGHAB.js', 'dist/c-VCIIXEF7.js', 'dist/c-2CG4GI2T.js', 'dist/c-T6WHS7WC.js', 'dist/a-3AF5UL6X.js', 'dist/c-W6BCBXEI.js', 'dist/c-M4Q4KIXS.js', 'dist/c-TQB6WQTR.js', 'dist/c-DDU25HW4.js', 'dist/c-2P7VAILT.js', 'dist/c-OFVKY66V.js', 'dist/c-U2V2JGLS.js', 'dist/c-TP27XYZJ.js', 'dist/c-2DGIXCSD.js', 'dist/c-U4Z3N67X.js', 'dist/c-WVSRGZPF.js', 'dist/c-KVKPDEOE.js', 'dist/c-GTKI3AJR.js', 'dist/c-K3JHT362.js', 'dist/c-HUHFAJN4.js', 'dist/c-6AACHAPS.js', 'dist/c-SKHA3WKE.js', 'dist/c-6ZURLJT3.js', 'dist/c-PKCTTHU2.js', 'dist/c-BLAC5EEJ.js', 'dist/c-4LG2ITU6.js', 'dist/c-3DN74W37.js', 'dist/c-3POOKYMP.js', 'dist/c-VOPFKRQO.js', 'dist/c-V5UE2UH3.js', 'dist/c-IKQGMIC2.js', 'dist/c-RLXQXWTI.js', 'dist/c-XZBXKAHN.js', 'dist/c-2VOOYA2Z.js', 'dist/c-7EK5WSPM.js', 'dist/c-4ZW65PFC.js', 'dist/c-BR3UGZKL.js', 'dist/c-NF6Y6ADO.js', 'dist/c-HJH7KG6D.js', 'dist/c-QN7TBK4K.js', 'dist/c-RUTOA6KK.js', 'dist/c-2NYG2QYG.js', 'dist/c-U2BQJ6WI.js', 'dist/c-JSCGQYW3.js', 'dist/c-GK5FT5V7.js', 'dist/c-PRYKNFND.js', 'dist/c-MQA7MCUJ.js', 'dist/c-BDID3624.js', 'dist/c-4FEB4UCY.js', 'dist/c-52GYTRSL.js', 'dist/c-HF6OALDJ.js', 'dist/c-QBKIJTSJ.js', 'dist/c-A33EG6AU.js', 'dist/c-BLQWOE4Y.js', 'dist/c-GL5NGQPR.js', 'dist/c-MFKOBF74.js', 'dist/c-MOK2ULDQ.js', 'dist/c-7HIHUEVD.js', 'dist/c-7MFEQ5JZ.js', 'dist/c-7JQKJRNQ.js', 'dist/c-OR6PZTI4.js', 'dist/c-FHJY2LAQ.js', 'dist/c-V2JYLKMD.js', 'dist/c-5JRTSXVK.js', 'dist/c-X4QGC5X3.js', 'dist/c-37MVDUJ4.js', 'dist/c-E7CD6O7T.js', 'dist/c-DG3U4L3H.js', 'dist/c-XI3727IO.js', 'dist/c-6DTP74K2.js', 'dist/c-YMDCORHC.js', 'dist/c-HTKYNGGM.js', 'dist/c-ZV2XTDAA.js', 'dist/c-5Y3ZA6HU.js', 'dist/c-UY4HPZNG.js', 'dist/c-LQMVPMZX.js', 'dist/c-BPDU33PW.js', 'dist/c-JRXTGSKV.js', 'dist/c-42GRTVZX.js', 'dist/c-XWMVDCKW.js', 'dist/c-5SC6WA5Y.js', 'dist/c-2TMBTOVX.js', 'dist/c-6UEHFGJQ.js', 'dist/c-2NVB4LWU.js', 'dist/c-T5IKUMFH.js', 'dist/c-T7XUZMJD.js', 'dist/c-VAEAJVSE.js', 'dist/c-UI65UP3Z.js', 'dist/c-B7IPMOPZ.js', 'dist/c-ZCRVAC4L.js', 'dist/c-4H25LZVT.js', 'dist/c-ODJSSGNA.js', 'dist/c-QPBOWMXG.js', 'dist/c-HNHIKYKG.js', 'dist/c-YJTDZFBG.js', 'dist/c-UDCUKHNG.js', 'dist/c-Z5VCOM6A.js', 'dist/c-OYKQORCC.js', 'dist/c-4DQCRGJX.js', 'dist/c-EY64FZUJ.js', 'dist/c-TW5RF36R.js', 'dist/c-G2MHKRRX.js', 'dist/c-DDKYS2QH.js', 'dist/c-NEPWWKED.js', 'dist/c-PQXALDSN.js', 'dist/c-MM5DPDBK.js', 'dist/c-LM5VS2OW.js', 'dist/c-TXSZUO7W.js', 'dist/c-ZHILO2J5.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
  // cartaz de filme (TMDB / Ingresso.com): guardado no celular na primeira vez e servido daqui para sempre,
  // com ou sem internet (a capa do ingresso não some mais). Resposta opaca serve para <img>.
  if (e.request.method === 'GET' && /^(image\.tmdb\.org|ingresso-a\.akamaihd\.net)$/.test(url.hostname)) {
    e.respondWith(caches.open(MEDIA).then((c) => c.match(e.request.url).then((memo) => memo || fetch(e.request.url, { mode: 'no-cors' }).then((res) => { if (res.type === 'opaque' || res.ok) c.put(e.request.url, res.clone()); return res; }).catch(() => Response.error()))));
    return;
  }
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
