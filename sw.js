/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-o5qaffgr'/*CACHE*/;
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
  /*FILES*/ 'dist/c-4SOASQNA.js', 'dist/c-ICVBECPC.js', 'dist/c-IC3ACYEF.js', 'dist/c-MT7X3MUA.js', 'dist/c-X2LEKLLW.js', 'dist/c-XBLBLNGV.js', 'dist/c-MV75C54O.js', 'dist/c-325PNKW6.js', 'dist/c-Y5QRI4ZL.js', 'dist/c-GUNTKWPU.js', 'dist/c-SBAU3B4Z.js', 'dist/c-JYWU3IL5.js', 'dist/c-4ELA7RCW.js', 'dist/c-BLRB5HDR.js', 'dist/c-XMPABXH3.js', 'dist/c-ZJIC2AO5.js', 'dist/c-IKXAW74X.js', 'dist/c-X2WIBEIX.js', 'dist/c-7RPSJ476.js', 'dist/c-FZ57T3X4.js', 'dist/c-ZGWYQ3UU.js', 'dist/c-23LLQ2AY.js', 'dist/c-G5DLA26R.js', 'dist/c-CBUZD35A.js', 'dist/c-AXY2Z4DY.js', 'dist/c-7KDHOA7B.js', 'dist/c-BLRQ4XVT.js', 'dist/c-ZYSSHPJG.js', 'dist/c-HVKO5KVM.js', 'dist/c-CI2GOC2Q.js', 'dist/c-ZQITRWQH.js', 'dist/c-JOVKZCNT.js', 'dist/c-H2XIP6VL.js', 'dist/c-CKC5CFT3.js', 'dist/c-6EL2A5S2.js', 'dist/c-3RFQVEK5.js', 'dist/c-O7SFQMVW.js', 'dist/c-RT3JUFX7.js', 'dist/c-SDLQNJKB.js', 'dist/c-NGGABPXD.js', 'dist/c-ODT2JY3J.js', 'dist/c-PXMKN2AP.js', 'dist/c-JJDK6ZYO.js', 'dist/c-5LBN2YRH.js', 'dist/c-ILNUWKOA.js', 'dist/c-32KEDAUW.js', 'dist/c-D4TAKBEV.js', 'dist/c-FL3KVLN3.js', 'dist/c-OX5W5SQP.js', 'dist/c-WP2HEXPX.js', 'dist/c-XCVJ6DPQ.js', 'dist/c-CSO3J2ZL.js', 'dist/c-TMW75RFF.js', 'dist/c-A2M4NCOO.js', 'dist/c-TFY46AXE.js', 'dist/c-XJW7ZWLX.js', 'dist/c-ZGKKERPH.js', 'dist/c-BVGWYP3Z.js', 'dist/c-AJQ7MJ35.js', 'dist/c-Q54T3OI2.js', 'dist/c-PDW5B4AT.js', 'dist/c-FAKPWLPD.js', 'dist/c-UBBFBBR5.js', 'dist/c-V2XNEOLV.js', 'dist/c-ZHJPZT53.js', 'dist/c-DOHZYFMJ.js', 'dist/c-SV4BEE4V.js', 'dist/c-QLFYS27K.js', 'dist/c-4UTDDZVF.js', 'dist/c-DFNHA3TR.js', 'dist/c-C5E4AFZ3.js', 'dist/c-II6SIDHM.js', 'dist/c-56Z2AEAQ.js', 'dist/c-VB3QX6Q6.js', 'dist/c-IKGCZSE2.js', 'dist/c-6V2GDQGS.js', 'dist/c-6LGKJQI7.js', 'dist/c-Y3JI2W42.js', 'dist/c-H7WUCLWQ.js', 'dist/c-W3R5KIYB.js', 'dist/c-4EPJTBVA.js', 'dist/c-R4LM3IWL.js', 'dist/c-I5ECEYBA.js', 'dist/c-QSELMM3F.js', 'dist/c-NEFYJSSA.js', 'dist/c-NDPMMGSS.js', 'dist/c-6Q3KUFTT.js', 'dist/c-CTKQSGCP.js', 'dist/c-QSQKL56S.js', 'dist/c-OVUC7XGY.js', 'dist/c-BLHZE7PL.js', 'dist/c-4RAZZ5G3.js', 'dist/c-VQB7UVIU.js', 'dist/c-6CUILSZA.js', 'dist/c-EVHVMNS6.js', 'dist/c-RLMEOJBZ.js', 'dist/c-XUDA7PBL.js', 'dist/c-ZJM7IAWA.js', 'dist/c-T2D5ROBL.js', 'dist/c-KBMGPBXH.js', 'dist/c-RGRFPURI.js', 'dist/c-GD6GOGXC.js', 'dist/c-5CLPGUTK.js', 'dist/c-XXKZAKDW.js', 'dist/c-LMUGPIDZ.js', 'dist/c-QIVBHIR6.js', 'dist/c-EUK7SDMO.js', 'dist/c-ZFQ25RJZ.js', 'dist/c-SMQKBI3L.js', 'dist/c-LLSL4TCN.js', 'dist/c-ESH66PBI.js', 'dist/c-ZETJ4V3O.js', 'dist/c-F2BAB5XY.js', 'dist/c-7TOZMYPO.js', 'dist/c-XOKNK3JI.js', 'dist/c-WLFZEY4T.js', 'dist/c-BHLVWLQR.js', 'dist/c-JO3FZZ52.js', 'dist/c-UMZIN42N.js', 'dist/c-XP6S2VFA.js', 'dist/c-PZTKV5NT.js', 'dist/c-EP35WPVS.js', 'dist/c-MMJL2PRE.js', 'dist/c-6E5BL2DG.js', 'dist/c-SLJ7UU4K.js', 'dist/c-KH2JLOVJ.js', 'dist/c-DFR6BE2X.js', 'dist/c-XL7PCQUB.js', 'dist/c-GRG4B4I7.js', 'dist/c-SGZF7Y6G.js', 'dist/c-YZOG5SS3.js', 'dist/c-KJBPN6DP.js', 'dist/c-AP54VR25.js', 'dist/c-C27ZGYTA.js', 'dist/c-4C3PSM7L.js', 'dist/c-UE5FDQEZ.js', 'dist/c-7Q3NS5BF.js', 'dist/c-OXGMR4JT.js', 'dist/c-XPK6ALEP.js', 'dist/c-4NCVITS5.js', 'dist/c-U4USHF6G.js', 'dist/c-Z6ZUVTC7.js', 'dist/c-GTTRBVDV.js', 'dist/c-A3JTRZDH.js', 'dist/c-ZDWLLNBJ.js', 'dist/c-MSOTLTET.js', 'dist/c-DMOFAKCF.js', 'dist/c-CJKLABSY.js', 'dist/c-CDX7FF4L.js', 'dist/c-5GKJSE5Y.js', 'dist/c-UQ57QDY2.js', 'dist/c-YGE26VNF.js', 'dist/c-OB7RQJZP.js', 'dist/c-4NFZ6GW7.js', 'dist/c-M273FKSR.js', 'dist/c-MT5R6TGD.js', 'dist/c-TVXZRQR6.js', 'dist/c-ZYFJ5AX4.js', 'dist/c-W3CMDFSG.js', 'dist/a-O5QAFFGR.js', 'dist/c-J7JJK73Q.js', 'dist/c-OHCX6FMK.js', 'dist/c-GSIJ4VIY.js', 'dist/c-MBZLD6YJ.js', 'dist/c-AT6HROSU.js', 'dist/c-L2IORKMW.js', 'dist/c-EMRZUQ7Y.js', 'dist/c-P3SGD7LR.js', 'dist/c-NGS5GDEL.js', 'dist/c-QU72XMK3.js', 'dist/c-MR2XVVEP.js', 'dist/c-RSDJ6KVC.js', 'dist/c-XOOVLPSC.js', 'dist/c-5OVGBN52.js', 'dist/c-KW2BUPXV.js', 'dist/c-A7AGF327.js', 'dist/c-ZKGDU36G.js', 'dist/c-S7USQ3SF.js', 'dist/c-RTGC6DME.js', 'dist/c-ERH5CXOJ.js', 'dist/c-IM7EAXYS.js', 'dist/c-LJENMJRT.js', 'dist/c-KBYV63KF.js', 'dist/c-IMZQWSQ4.js', 'dist/c-ZNKQ2375.js', 'dist/c-FKWIPZXM.js', 'dist/c-GTGIMCJD.js', 'dist/c-Z7VGBXSX.js', 'dist/c-6ONY74EX.js', 'dist/c-FVMUMNDJ.js', 'dist/c-BSOTXV3J.js', 'dist/c-3YSX37VZ.js', 'dist/c-Y562XZNB.js', 'dist/c-IBA5Y6B4.js', 'dist/c-YD3XJV3X.js', 'dist/c-R3DEFRMC.js', 'dist/c-X7PBANPF.js', 'dist/c-PVSW2P2O.js', 'dist/c-K6OOCPON.js', 'dist/c-MPH2MQ26.js', 'dist/c-EEWSCYS2.js', 'dist/c-TTQGT3HW.js', 'dist/c-Y3Q64EB7.js', 'dist/c-DZIR74J7.js', 'dist/c-QO7VCXWA.js', 'dist/c-EWBRUHBO.js', 'dist/c-5FVG7JPK.js', 'dist/c-J5OYTDE7.js', 'dist/c-B7D7SLFA.js', 'dist/c-6AM7HOBL.js', 'dist/c-UZUDAFV7.js', 'dist/c-D7Z66NMC.js', 'dist/c-66YGNHUO.js', 'dist/c-5QJA5GCV.js', 'dist/c-7FHPLNET.js', 'dist/c-3HGWJQL6.js', 'dist/c-67QHC6UR.js', 'dist/c-PRX55DCL.js', 'dist/c-JBFHV4OM.js', 'dist/c-6I5VLZ3K.js', 'dist/c-G5EQMUDA.js', 'dist/c-NATJLQ5M.js', 'dist/c-BBT4FJXH.js', 'dist/c-KE5J3Y6W.js', 'dist/c-ZDAUS5MK.js', 'dist/c-34TUJN7A.js', 'dist/c-PKZM7LEM.js', 'dist/c-VOI36OFR.js', 'dist/c-ROALXKLO.js', 'dist/c-4TXJIHNZ.js', 'dist/c-45GSZ6FI.js', 'dist/c-LS3YYXXJ.js', 'dist/c-4PWN2D42.js', 'dist/c-3CZ7W5IQ.js', 'dist/c-LUBFHKD6.js', 'dist/c-6GDCD7AH.js', 'dist/c-FCNK4J3F.js', 'dist/c-2DCIMWNN.js', 'dist/c-KK2KFIGQ.js', 'dist/c-3QY5ZN6J.js', 'dist/c-GWVG5R2E.js', 'dist/c-XPGUDKR3.js', 'dist/c-GGLVB4FT.js', 'dist/c-4WLYL5YV.js', 'dist/c-FVE4LSKG.js', 'dist/c-JTCWOCDI.js', 'dist/c-AS5L6SOE.js', 'dist/c-LQYLETF4.js', 'dist/c-6YJ454H3.js', 'dist/c-4SASNPYA.js', 'dist/c-NONSMWYJ.js', 'dist/c-UXT2JQSK.js', 'dist/c-RGEMGHGP.js', 'dist/c-XL4SYXDL.js', 'dist/c-DUW5DKCR.js', 'dist/c-GNUR4TYU.js', 'dist/c-OOQHE75L.js', 'dist/c-5BFJFJJK.js', 'dist/c-L5URPT56.js', 'dist/c-BQJJLN5I.js', 'dist/c-JKB4YOXC.js', 'dist/c-QPIPIYUU.js', 'dist/c-GPXW6UHJ.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
