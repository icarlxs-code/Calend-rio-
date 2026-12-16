/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-xnr6rhlq'/*CACHE*/;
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
  /*FILES*/ 'dist/c-SUO5G7IW.js', 'dist/c-LVFJANPX.js', 'dist/c-V5MPQ4I2.js', 'dist/c-ZGSV4STC.js', 'dist/c-D3N5F6Y7.js', 'dist/c-LZYTUQ6E.js', 'dist/c-GTGQNIAX.js', 'dist/c-VHBIJXK7.js', 'dist/c-B4AKJL5J.js', 'dist/c-CX6Y6KJV.js', 'dist/c-NBEGNUIY.js', 'dist/c-2DA6V3UT.js', 'dist/c-NOQJ2K2E.js', 'dist/c-J4YWWQ63.js', 'dist/c-2FQEAIQA.js', 'dist/c-EQK724SX.js', 'dist/c-D3HGOXRZ.js', 'dist/c-CD6LLU65.js', 'dist/c-N6A6FAB2.js', 'dist/c-XPSKIBIV.js', 'dist/c-BIHHSBXE.js', 'dist/c-TP3MUITM.js', 'dist/c-6NUCQDCZ.js', 'dist/c-C4MH76Q2.js', 'dist/c-O5FXKVUG.js', 'dist/c-UZJED7OM.js', 'dist/c-LV5VHZGL.js', 'dist/c-FNDCVLB6.js', 'dist/c-JBXX52K6.js', 'dist/c-KOXLYEOT.js', 'dist/c-32YJ4XXF.js', 'dist/c-WHKMXQ5I.js', 'dist/c-RO7TZB4B.js', 'dist/c-MTXSVYVR.js', 'dist/c-PN6CD744.js', 'dist/c-UPYZYKLY.js', 'dist/c-RISL4DQJ.js', 'dist/c-ZVYMNOIK.js', 'dist/c-M4PKOGXD.js', 'dist/c-TNQ3FPGS.js', 'dist/c-EWARHEOF.js', 'dist/c-QCTLE7TC.js', 'dist/c-YTZGPCZK.js', 'dist/c-C3VAT3TJ.js', 'dist/c-XNQANCJN.js', 'dist/c-EKKC6H3Z.js', 'dist/c-T7WB4S7W.js', 'dist/c-SH7VS6AL.js', 'dist/c-FRSATMIW.js', 'dist/c-ATDP225Y.js', 'dist/c-6MCFPJUB.js', 'dist/c-KVP6KGKX.js', 'dist/c-F42RUVP5.js', 'dist/c-KBCCRIJG.js', 'dist/c-UY4NWN7G.js', 'dist/c-YU7ZOMCP.js', 'dist/c-MDSHUA7U.js', 'dist/c-RAKUNBWQ.js', 'dist/c-F34BV7J2.js', 'dist/c-HP62DVM6.js', 'dist/c-J3QGVB3C.js', 'dist/c-HHWHODUY.js', 'dist/c-OPDQ3YEF.js', 'dist/c-GGGLBLV5.js', 'dist/c-G44SJATL.js', 'dist/c-KHTGG2WK.js', 'dist/c-HC2QTFSN.js', 'dist/c-WSAFII4X.js', 'dist/c-PEY7CIJL.js', 'dist/c-Q72RPOXU.js', 'dist/c-FVEISCT2.js', 'dist/c-PNUFJWYL.js', 'dist/c-ZHQTKN3M.js', 'dist/c-5N5AOXD3.js', 'dist/c-7TTSAK6D.js', 'dist/c-SNX7XRSY.js', 'dist/c-LKDLBRV3.js', 'dist/c-LQZQSXBE.js', 'dist/c-YTDDASVG.js', 'dist/c-VB3PZK65.js', 'dist/c-Y2GBQZPW.js', 'dist/c-B33TWBUO.js', 'dist/c-XGGG6V2N.js', 'dist/c-4IEB6G2D.js', 'dist/c-VISXEH2F.js', 'dist/c-AJOK6IP3.js', 'dist/c-QVR5M67K.js', 'dist/c-KMJBYL7Y.js', 'dist/c-BA75B3QU.js', 'dist/c-GAUXQR4Q.js', 'dist/c-ZTOB7WRE.js', 'dist/c-ZL5XMRB5.js', 'dist/c-C4D3EDSW.js', 'dist/c-MMA6CT6F.js', 'dist/c-M4DQPCXP.js', 'dist/c-N6HDXVZW.js', 'dist/c-MUC6SJLA.js', 'dist/c-7D66IKLM.js', 'dist/c-GYLPW7BY.js', 'dist/c-QKLRZRSU.js', 'dist/c-WYQ5BIQ3.js', 'dist/c-YDWWG232.js', 'dist/c-ZVKHLFK4.js', 'dist/c-ES5VHG23.js', 'dist/c-HEFVNPBU.js', 'dist/c-5BPOMMLR.js', 'dist/c-CAL4IIOS.js', 'dist/c-B35L7CFQ.js', 'dist/c-VAVHFD3Z.js', 'dist/c-ENRALPW4.js', 'dist/c-WZEEL7VH.js', 'dist/c-G3SHZ5KG.js', 'dist/c-4BQMSTEI.js', 'dist/c-4X2JSJTZ.js', 'dist/c-7K2XXCPN.js', 'dist/c-ZKFQP53Q.js', 'dist/c-7J2KTUX7.js', 'dist/c-2NJCIFUM.js', 'dist/c-244JLGWA.js', 'dist/c-WXYSGK54.js', 'dist/c-7FZFYRJR.js', 'dist/c-S6YYYJZM.js', 'dist/c-BQ5IHUPU.js', 'dist/c-IB4YM57X.js', 'dist/c-Z25S6TOD.js', 'dist/c-7LYHIHER.js', 'dist/c-XRC6DWEL.js', 'dist/c-RU4UJSSE.js', 'dist/c-NJDJFLAE.js', 'dist/c-2ND2HOYT.js', 'dist/c-CAJ6XCHL.js', 'dist/c-FL3CP3JS.js', 'dist/c-QWLNFDD7.js', 'dist/c-ZLKP6PYE.js', 'dist/c-QRFD6ZPN.js', 'dist/c-WSIOVYVT.js', 'dist/c-QPOREJ75.js', 'dist/c-HO46OJJJ.js', 'dist/c-VKV5ASGC.js', 'dist/c-PYQFS3QF.js', 'dist/c-D55HFEN7.js', 'dist/c-DHGDCG2O.js', 'dist/c-5RHAY65O.js', 'dist/c-TUP57RRS.js', 'dist/c-N3I67HWD.js', 'dist/c-EOR2YUCR.js', 'dist/c-UEKFOFME.js', 'dist/c-KIKMZX2E.js', 'dist/c-O7AKFWZZ.js', 'dist/c-A2WWJ6K7.js', 'dist/c-UJANFHLZ.js', 'dist/c-JDRENIRE.js', 'dist/c-R6IOL6LS.js', 'dist/c-BAAXPSYQ.js', 'dist/c-4ZOPTUF7.js', 'dist/c-AVW2BUGH.js', 'dist/c-E37CMXUZ.js', 'dist/c-SFZXYJQB.js', 'dist/c-OZW7QXVD.js', 'dist/c-XKJ4US72.js', 'dist/c-T63SAZCG.js', 'dist/c-LNEWMMB5.js', 'dist/c-N5MYQRTT.js', 'dist/c-K6G7PI3J.js', 'dist/c-BVHQDB6U.js', 'dist/c-5WLX6SNQ.js', 'dist/a-XNR6RHLQ.js', 'dist/c-MD3GKBZK.js', 'dist/c-VC36HAB3.js', 'dist/c-OKNEICPG.js', 'dist/c-4V545DMX.js', 'dist/c-BOMN74D6.js', 'dist/c-JSTDWCQU.js', 'dist/c-4PZHQTIH.js', 'dist/c-QZ7BJBK3.js', 'dist/c-WISJNKEK.js', 'dist/c-VNE43XMN.js', 'dist/c-3ZWJGXNX.js', 'dist/c-27A5T47B.js', 'dist/c-ZCUMI4HF.js', 'dist/c-EKQP6Q5C.js', 'dist/c-Y43DDDZ5.js', 'dist/c-XR2W4V2G.js', 'dist/c-3ZDBPDM5.js', 'dist/c-U7PZRDH2.js', 'dist/c-ESO6YT3G.js', 'dist/c-LY5JB3TS.js', 'dist/c-N6YIVNP6.js', 'dist/c-LI3EECNH.js', 'dist/c-6III5VEZ.js', 'dist/c-7OAID7MC.js', 'dist/c-N4T2XNQT.js', 'dist/c-EMQNLQX3.js', 'dist/c-67GBJNWR.js', 'dist/c-W6BIXN5H.js', 'dist/c-NOZFZIZL.js', 'dist/c-W6V2L5VS.js', 'dist/c-X6GRM36M.js', 'dist/c-D72WAKAH.js', 'dist/c-QOGOY3ZC.js', 'dist/c-CQACX3DW.js', 'dist/c-JKQCR6EB.js', 'dist/c-FNN6GUMP.js', 'dist/c-IAY2SQ2M.js', 'dist/c-HQDUYP4G.js', 'dist/c-KD2ELN2A.js', 'dist/c-7OBYUBU4.js', 'dist/c-YAOBFBL5.js', 'dist/c-5J37PJOW.js', 'dist/c-KFW7IYOH.js', 'dist/c-KYN5USXE.js', 'dist/c-MCWKKREC.js', 'dist/c-26ETZZAM.js', 'dist/c-NBUXL2Z4.js', 'dist/c-L4CKXIDE.js', 'dist/c-XUGNZVHM.js', 'dist/c-NFOYWQQU.js', 'dist/c-EKZJ5QXL.js', 'dist/c-5GOXAPFD.js', 'dist/c-Z7DOXUJ2.js', 'dist/c-VHGIHTCB.js', 'dist/c-2S3Y5FIF.js', 'dist/c-FJ2DOMO4.js', 'dist/c-KH57QZ7G.js', 'dist/c-T2NTS5PV.js', 'dist/c-262LVGSC.js', 'dist/c-7IDZGPNU.js', 'dist/c-JGIMIHMV.js', 'dist/c-4PU7C3IG.js', 'dist/c-QGDMWINI.js', 'dist/c-XGSM2TPR.js', 'dist/c-Y3CKLY2Z.js', 'dist/c-BF66GV3W.js', 'dist/c-3C2AZWEL.js', 'dist/c-7UOQAQMX.js', 'dist/c-LF5ASUQ3.js', 'dist/c-YZKM2XT5.js', 'dist/c-353FUXOB.js', 'dist/c-7XOMZCM7.js', 'dist/c-DR5P4G6Y.js', 'dist/c-FYULUTOF.js', 'dist/c-AZMWBNON.js', 'dist/c-GEM3TJZW.js', 'dist/c-A2VRTRCI.js', 'dist/c-W5SFSFBV.js', 'dist/c-YYMCWFCH.js', 'dist/c-KNRS6YPT.js', 'dist/c-QYR6ZJKG.js', 'dist/c-RBMRW62X.js', 'dist/c-FHDQ3WP7.js', 'dist/c-NM7NRL3W.js', 'dist/c-FWRTPZCT.js', 'dist/c-GRPJZ2QO.js', 'dist/c-6I7R4YVG.js', 'dist/c-WARSB3OB.js', 'dist/c-VGZCKVFS.js', 'dist/c-OY7WX6KA.js', 'dist/c-CLLW7LMM.js', 'dist/c-SOYNAUIA.js', 'dist/c-R4LSQCF3.js', 'dist/c-N73S6ULD.js', 'dist/c-SLFWEPAG.js', 'dist/c-4B2VQTL7.js', 'dist/c-XRXEJKWA.js', 'dist/c-AHJ2ZNIL.js', 'dist/c-RRYLOZLD.js', 'dist/c-OSQ4GGWT.js', 'dist/c-UEEP7IX5.js', 'dist/c-KX5IVLHC.js', 'dist/c-5IQSDFHV.js', 'dist/c-XL5LDMZQ.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
