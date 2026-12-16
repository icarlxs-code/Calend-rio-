/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-ywpbxe24'/*CACHE*/;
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
  /*FILES*/ 'dist/c-LN6X2L6U.js', 'dist/c-RFFEHQIF.js', 'dist/c-FP4D34HB.js', 'dist/c-7CJCJWBM.js', 'dist/c-SIQ5WCG4.js', 'dist/c-EVNZHP7U.js', 'dist/c-HFMIGXPW.js', 'dist/c-2KW537PX.js', 'dist/c-J6X5BCO3.js', 'dist/c-K7I2KBSN.js', 'dist/c-3EQFXTID.js', 'dist/c-OCLAV3CD.js', 'dist/c-DRBKKSY5.js', 'dist/c-62ZIBTEM.js', 'dist/c-FSF5TNJL.js', 'dist/c-W6C6BV6J.js', 'dist/c-6TEXNCCD.js', 'dist/c-PPFAGS4E.js', 'dist/c-RUUUTLGY.js', 'dist/c-NVOSXELP.js', 'dist/c-FWJI46IK.js', 'dist/c-TTIIBP22.js', 'dist/c-XJFGTJE4.js', 'dist/c-SUN3DBQF.js', 'dist/c-FEXSDLNL.js', 'dist/c-KJN5U4LV.js', 'dist/c-NWM56FAY.js', 'dist/c-UGKHCQJZ.js', 'dist/c-ZST4KDG7.js', 'dist/c-LPVPCEKJ.js', 'dist/c-2FZTWERW.js', 'dist/c-BJ5SMW6J.js', 'dist/c-QFAA2QZV.js', 'dist/c-OMZDKBK4.js', 'dist/c-EIYL7SXV.js', 'dist/c-FMTXPUMU.js', 'dist/c-7VO2SEHA.js', 'dist/c-I3WBJRZI.js', 'dist/c-LLAAPAU3.js', 'dist/c-EJH6RNV7.js', 'dist/c-J5SZUVJW.js', 'dist/c-VZST5X2N.js', 'dist/c-LGL3IZRH.js', 'dist/c-AVR7KMCM.js', 'dist/c-BSXXGZZJ.js', 'dist/c-3QZRJIPB.js', 'dist/c-5G4H6CZ3.js', 'dist/c-UCLDP7QQ.js', 'dist/c-FQAYJLKK.js', 'dist/c-7HA7BNFM.js', 'dist/c-XZBQ5EAF.js', 'dist/c-CDNIA7WR.js', 'dist/c-7ZE2HRLI.js', 'dist/c-LSE7BPFG.js', 'dist/c-TJDFPEPN.js', 'dist/c-XTCONC3L.js', 'dist/c-JT4QDKLG.js', 'dist/c-COLFU5PM.js', 'dist/c-L2HJYKYS.js', 'dist/c-RUJKF5PH.js', 'dist/c-ZQQA7HF6.js', 'dist/c-O43HETYJ.js', 'dist/c-TGX5GRRD.js', 'dist/c-IH4YUXA4.js', 'dist/c-PLCP2NWQ.js', 'dist/c-FPSNAQ3I.js', 'dist/c-XXQMOWLR.js', 'dist/c-XFFJE37N.js', 'dist/c-ZFT6BKAD.js', 'dist/c-OW3RYHVT.js', 'dist/c-UUEI2OUN.js', 'dist/c-T5MSZHSO.js', 'dist/c-JLHQHFIG.js', 'dist/c-7TNYZCMC.js', 'dist/c-GB57ZSVI.js', 'dist/c-MYKRMBQF.js', 'dist/c-DX56UUKV.js', 'dist/c-NHEW442C.js', 'dist/c-NSZ6DKVD.js', 'dist/c-VDWRJLQT.js', 'dist/c-OMQXI5K2.js', 'dist/c-D7FQLAJE.js', 'dist/c-7XUL6TU3.js', 'dist/c-CVDIKJZG.js', 'dist/c-YFO6CMMW.js', 'dist/c-36JMN7IX.js', 'dist/c-W3MWZXIF.js', 'dist/c-DO7UGHDN.js', 'dist/c-AQSG3T22.js', 'dist/c-VYYBTBM7.js', 'dist/c-UXSXNZRV.js', 'dist/c-XIVCETPE.js', 'dist/c-WIZVZA5F.js', 'dist/c-HMAHB5SQ.js', 'dist/c-LNDOFMZY.js', 'dist/c-PTPGAFY2.js', 'dist/c-3HNKV3G7.js', 'dist/c-ILS2WWUE.js', 'dist/c-JQCML5D5.js', 'dist/c-IXID4H5T.js', 'dist/c-AEARIKYC.js', 'dist/c-JIMEVFJX.js', 'dist/c-Q6F5NMZZ.js', 'dist/c-PX6OJLKQ.js', 'dist/c-QEE63A7Y.js', 'dist/c-O7IK6EQX.js', 'dist/c-Y5URGHXQ.js', 'dist/c-LHOENJ3H.js', 'dist/c-W3T2UHMM.js', 'dist/c-IHD32B2S.js', 'dist/c-F2AXZL7M.js', 'dist/c-UMKRTXKU.js', 'dist/c-BGAOBG54.js', 'dist/c-ITUD5UG4.js', 'dist/c-UFVMOZXO.js', 'dist/c-BMWF6MHK.js', 'dist/c-MFPFUIXR.js', 'dist/c-WXUI5YPF.js', 'dist/c-5PQ55GEX.js', 'dist/c-DFC7JD76.js', 'dist/c-LD552TQP.js', 'dist/c-HDEQOHIH.js', 'dist/c-TQPU3K7H.js', 'dist/c-O27SEMPT.js', 'dist/c-R4TJ4VHQ.js', 'dist/c-4FW2SOIS.js', 'dist/c-GKXQGEZD.js', 'dist/c-4CFJPBBZ.js', 'dist/c-YZLPAM7K.js', 'dist/c-54JCYCSJ.js', 'dist/c-BDVFW2XC.js', 'dist/c-ITQ5LRWB.js', 'dist/c-4VN6Y6P6.js', 'dist/c-3H2DBILZ.js', 'dist/c-DXUDYTVJ.js', 'dist/c-KCF6V4S7.js', 'dist/c-QSEOZP5R.js', 'dist/c-UIAEOOXC.js', 'dist/c-BYFPPLX2.js', 'dist/c-7CD7H5M2.js', 'dist/c-3MYUBICU.js', 'dist/c-HLWNGMHV.js', 'dist/c-SN3VWVTL.js', 'dist/c-TK4DI2EL.js', 'dist/c-A45IG274.js', 'dist/c-CP3N4AHV.js', 'dist/c-IZWDOZ6T.js', 'dist/c-S5GH6TE4.js', 'dist/c-IQCF6M26.js', 'dist/c-T3U4UJE7.js', 'dist/c-CZB7WLJY.js', 'dist/c-EI7KQIEF.js', 'dist/c-HI3HDLQY.js', 'dist/c-E5OORS46.js', 'dist/c-IF53S2SE.js', 'dist/c-SMO7G6MS.js', 'dist/c-EZZN2WXH.js', 'dist/c-LZ366KQZ.js', 'dist/c-JRYALCV7.js', 'dist/c-F54VBNEO.js', 'dist/c-CKZKLSFC.js', 'dist/c-GHABV5WH.js', 'dist/c-5DRMXI2C.js', 'dist/c-EJGNRTOW.js', 'dist/c-HDUKYDAI.js', 'dist/c-4V5EI5HF.js', 'dist/a-YWPBXE24.js', 'dist/c-IGB3ZOVJ.js', 'dist/c-DCUAGXW3.js', 'dist/c-DZNFB5PL.js', 'dist/c-LSTIZC7A.js', 'dist/c-VA3DJROF.js', 'dist/c-LJ7V6EVL.js', 'dist/c-2YOYY3XY.js', 'dist/c-XMITUPBV.js', 'dist/c-PPFLOGFY.js', 'dist/c-SP5FER4T.js', 'dist/c-C4VM3RSP.js', 'dist/c-CNQCUJLH.js', 'dist/c-7UDVMQTU.js', 'dist/c-G2G5E6SM.js', 'dist/c-HXAPB73L.js', 'dist/c-DNQYMTTD.js', 'dist/c-VRLWAPRU.js', 'dist/c-A6UDUKET.js', 'dist/c-RDEDMHGO.js', 'dist/c-RYIPJRPV.js', 'dist/c-JMK65FMM.js', 'dist/c-LJXUHKYQ.js', 'dist/c-2J3BAEBG.js', 'dist/c-JU2ORVX6.js', 'dist/c-KJ3GTHNG.js', 'dist/c-A3C4UVI5.js', 'dist/c-OK5WQCCQ.js', 'dist/c-RK5H5CEA.js', 'dist/c-3CBRDD4N.js', 'dist/c-TVD47MRU.js', 'dist/c-ZKKU2LAM.js', 'dist/c-DKQGL7FW.js', 'dist/c-HUNLOCE4.js', 'dist/c-MXAI362R.js', 'dist/c-B323R5TE.js', 'dist/c-PL3AXPTM.js', 'dist/c-HUPTSW4I.js', 'dist/c-2TOVNAW3.js', 'dist/c-YUAVN6VU.js', 'dist/c-3TBYHYK5.js', 'dist/c-XGLV3HGF.js', 'dist/c-RPC4YKBG.js', 'dist/c-SE4ALBWM.js', 'dist/c-CHR3HS2L.js', 'dist/c-2WQGC6US.js', 'dist/c-62RJWF66.js', 'dist/c-WBV55FOU.js', 'dist/c-BFLZDSU6.js', 'dist/c-PHCQ4S6H.js', 'dist/c-TQUCNLBJ.js', 'dist/c-P6DXIAAG.js', 'dist/c-JZWXN6DW.js', 'dist/c-3NXE7XYU.js', 'dist/c-CVAICYED.js', 'dist/c-XAWCP7U6.js', 'dist/c-4L5F4ABZ.js', 'dist/c-N4A3P5KS.js', 'dist/c-RM3MGBPB.js', 'dist/c-I25FW22A.js', 'dist/c-YAYEHVSA.js', 'dist/c-M2KL5A5X.js', 'dist/c-G73JXKCV.js', 'dist/c-PJKK3S6Q.js', 'dist/c-YFWZFBJP.js', 'dist/c-4YYKW27G.js', 'dist/c-6QH43UKT.js', 'dist/c-DBRXEQR5.js', 'dist/c-BJQ2MUFC.js', 'dist/c-BK4JTXXD.js', 'dist/c-AUC2QZ4S.js', 'dist/c-DJLFGKJ3.js', 'dist/c-H3ALVW7C.js', 'dist/c-DWE2UBOZ.js', 'dist/c-EE7BGQYD.js', 'dist/c-OVEOE6LZ.js', 'dist/c-HNAOUQAB.js', 'dist/c-KTQWO6VU.js', 'dist/c-AN67KRPS.js', 'dist/c-VTDIEGTU.js', 'dist/c-6UOGCQU4.js', 'dist/c-LCKUZASA.js', 'dist/c-4V3KZUYO.js', 'dist/c-NPZQU5MB.js', 'dist/c-HFJRMZLA.js', 'dist/c-ERHX2MTL.js', 'dist/c-7MTMW6FC.js', 'dist/c-RIYNUPIF.js', 'dist/c-FAXLCONE.js', 'dist/c-MQ4SDLYW.js', 'dist/c-AWMP3ITD.js', 'dist/c-GR7WMJWN.js', 'dist/c-OH3BUXDF.js', 'dist/c-RKN7ENKG.js', 'dist/c-KQIG4G32.js', 'dist/c-J2EJX5XO.js', 'dist/c-Z5ZNKGJW.js', 'dist/c-VEXJAEWT.js', 'dist/c-N5ASXJNG.js', 'dist/c-GEHERGPJ.js', 'dist/c-36CO2TSU.js', 'dist/c-CJQATMZS.js', 'dist/c-FJOFN2OI.js', 'dist/c-H2OLAXKG.js', 'dist/c-7AONIL5F.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
