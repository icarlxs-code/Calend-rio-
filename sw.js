/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-lno662cj'/*CACHE*/;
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
  /*FILES*/ 'dist/c-ZQUQQJBP.js', 'dist/c-ISP4YKCR.js', 'dist/c-CRZL2XH5.js', 'dist/c-XBWG4W3B.js', 'dist/c-6R6DURQN.js', 'dist/c-EVI3UHS5.js', 'dist/c-RS5ZPXSM.js', 'dist/c-4EFAXE6H.js', 'dist/c-WXV7EF5B.js', 'dist/c-ZO7YXDFE.js', 'dist/c-LPHYMGV7.js', 'dist/c-2AEHHGGV.js', 'dist/c-WWHALZR3.js', 'dist/c-VYQYK6RS.js', 'dist/c-WBI5WIIP.js', 'dist/c-JDLEHGL6.js', 'dist/c-AS7P6QW5.js', 'dist/c-3TVI6DAB.js', 'dist/c-LLPIV2WV.js', 'dist/c-K2NQF6SK.js', 'dist/c-3WTLHKQZ.js', 'dist/c-BYJQS2YQ.js', 'dist/c-2BFM4ROU.js', 'dist/c-Y5FVJDMT.js', 'dist/c-5UO4ZYJC.js', 'dist/c-6RZNMHZI.js', 'dist/c-AMU6P5RV.js', 'dist/c-RDYWCHHX.js', 'dist/c-G72DAY4L.js', 'dist/c-YMPFOVCK.js', 'dist/c-RASL2AHA.js', 'dist/c-LF2O56MN.js', 'dist/c-5MT2R7LO.js', 'dist/c-GW774QU2.js', 'dist/c-N5T6NDB2.js', 'dist/c-4ZHWYJ4U.js', 'dist/c-25DVXITX.js', 'dist/c-BHQWU6T6.js', 'dist/c-Q72UZ3SE.js', 'dist/c-ZRSV2DGZ.js', 'dist/c-JXC42SJE.js', 'dist/c-FSYCHUQ7.js', 'dist/c-U2KKTDCG.js', 'dist/c-2NV7OS2B.js', 'dist/c-MO5A4GWC.js', 'dist/c-FZST4SSM.js', 'dist/c-MVWUHRFI.js', 'dist/c-TVIWM7TF.js', 'dist/c-UBLXG2TD.js', 'dist/c-HUIUYMEB.js', 'dist/c-WBXMF6YY.js', 'dist/c-7X6JLYYR.js', 'dist/c-ZMGSFS22.js', 'dist/c-AFAM3VZQ.js', 'dist/c-2EPI3GAC.js', 'dist/c-VDRB5DXV.js', 'dist/c-LL42HC33.js', 'dist/c-D66EK6ZR.js', 'dist/c-YMLKB4NW.js', 'dist/c-ACNBYCA4.js', 'dist/c-TRIT7S3V.js', 'dist/c-XMPXCGLU.js', 'dist/c-2OTJAXR4.js', 'dist/c-LSVQ3PC7.js', 'dist/c-CAGDDDET.js', 'dist/c-CYK4HUAC.js', 'dist/c-36IL73UC.js', 'dist/c-RPVCOODQ.js', 'dist/c-M43R5NIJ.js', 'dist/c-RI4S7MQE.js', 'dist/c-SE4DZZ4J.js', 'dist/c-SDYDHHPK.js', 'dist/c-TA4EGC7E.js', 'dist/c-ZBQBZOX5.js', 'dist/c-I5B5NOOH.js', 'dist/c-JQTLEBVE.js', 'dist/c-QH34L6VA.js', 'dist/c-ZR3ATMBX.js', 'dist/c-LSZRNJTX.js', 'dist/c-TYAAMLB2.js', 'dist/c-DURL5LMA.js', 'dist/c-I7DOHHXL.js', 'dist/c-2Q7S3XBM.js', 'dist/c-N53YGK2Y.js', 'dist/c-B4YVTA7O.js', 'dist/c-PVTR4LZS.js', 'dist/c-IMFHQR2K.js', 'dist/c-YQ2FWZQW.js', 'dist/c-EOV6JG3I.js', 'dist/c-DMYWVVWE.js', 'dist/c-5NIYRFQY.js', 'dist/c-7JKZXFJN.js', 'dist/c-7Q6UXWSQ.js', 'dist/c-IR32L33L.js', 'dist/c-O5J2TDWG.js', 'dist/c-X3IC3B3A.js', 'dist/c-Z75P5CAH.js', 'dist/c-35AR4725.js', 'dist/c-VI36Z4YT.js', 'dist/c-GYV647FA.js', 'dist/c-5XKPUYGA.js', 'dist/c-X6XQYSV7.js', 'dist/c-B4XHOOFF.js', 'dist/c-A5JPMZSK.js', 'dist/c-TO4LK6KA.js', 'dist/c-DPMRLRSK.js', 'dist/c-2VW6V4EC.js', 'dist/c-VKLKRSKE.js', 'dist/c-55O5EN6C.js', 'dist/c-XWUWKTNO.js', 'dist/c-I2CCX2U6.js', 'dist/c-QTDVVC55.js', 'dist/c-TCKTWB7H.js', 'dist/c-NZVEZILC.js', 'dist/c-AHCXRZXF.js', 'dist/c-KSXJRUUH.js', 'dist/c-CTZNTUQL.js', 'dist/c-NH7IFXAD.js', 'dist/c-5W27EQU2.js', 'dist/c-Q2ZMV6O7.js', 'dist/c-KHE6XQQM.js', 'dist/c-T45KJU24.js', 'dist/c-D4ZOCIUQ.js', 'dist/c-43Y2LR77.js', 'dist/c-RFFV4RWB.js', 'dist/c-BD5EOO5C.js', 'dist/c-GAOGQXV3.js', 'dist/c-5NVJBQ7C.js', 'dist/c-65WO23F2.js', 'dist/c-3ZXFRXI5.js', 'dist/c-T5XVSFC6.js', 'dist/c-YBCBUHHQ.js', 'dist/c-W2JO25RI.js', 'dist/c-GIAOP4D5.js', 'dist/c-G4VPATX6.js', 'dist/c-ONV4VIYB.js', 'dist/c-Y7X6YPF2.js', 'dist/c-5E5DQRBL.js', 'dist/c-VUI43TUW.js', 'dist/c-OHEXJVF3.js', 'dist/c-E6OBMHBX.js', 'dist/c-EUUE2NID.js', 'dist/c-VA2IGFHY.js', 'dist/c-WN3HN5EB.js', 'dist/c-2AS6DPYX.js', 'dist/c-2JCRL5GR.js', 'dist/c-PXURUDPC.js', 'dist/c-W24W4ET4.js', 'dist/c-NI2CW7KE.js', 'dist/c-5FIPWNP2.js', 'dist/c-IMOS64RD.js', 'dist/c-QVKBTULS.js', 'dist/c-2XWKUD2F.js', 'dist/c-VHI2GRQV.js', 'dist/c-VEKKCQGX.js', 'dist/c-TXMFBYF7.js', 'dist/c-ZADIRBKY.js', 'dist/c-SPBODIJ4.js', 'dist/c-EP7HCLSS.js', 'dist/c-JFYWQ3O5.js', 'dist/c-JGYZUNQ5.js', 'dist/c-SOKYU7CM.js', 'dist/c-WPVO4KLR.js', 'dist/c-B7IU3Q3K.js', 'dist/c-ZJUBEAIP.js', 'dist/c-FCANWORC.js', 'dist/c-BATRT54P.js', 'dist/c-SFAXYK6T.js', 'dist/c-7AL7M6QN.js', 'dist/c-7BX6NGXK.js', 'dist/c-SY7EJKLE.js', 'dist/a-LNO662CJ.js', 'dist/c-QCBPWQ7G.js', 'dist/c-534ZZMTB.js', 'dist/c-PTL2L7J2.js', 'dist/c-2TOVFUVH.js', 'dist/c-AHMKDRZ7.js', 'dist/c-DP2VF5U2.js', 'dist/c-WFUH63YZ.js', 'dist/c-N6RVUCQU.js', 'dist/c-AMIV7DZN.js', 'dist/c-Y247DUUH.js', 'dist/c-OCBCVUVJ.js', 'dist/c-B22UGWVO.js', 'dist/c-VZGCYCM6.js', 'dist/c-6RHZPBOQ.js', 'dist/c-W56DM3WL.js', 'dist/c-PIIDPRD2.js', 'dist/c-TON7QOKK.js', 'dist/c-YHKMV2UJ.js', 'dist/c-PW3EO6V2.js', 'dist/c-SUFZEZWM.js', 'dist/c-3GH5NQ67.js', 'dist/c-CO5ATY7T.js', 'dist/c-VD66UJDN.js', 'dist/c-JBM6IGNW.js', 'dist/c-NWM5UMBG.js', 'dist/c-OO7DLBIL.js', 'dist/c-7I2W7DSE.js', 'dist/c-YC7MQZ3Y.js', 'dist/c-5TZBYWKH.js', 'dist/c-SMGAV7JB.js', 'dist/c-XJVMY7RU.js', 'dist/c-VGQPN7YY.js', 'dist/c-JLGRFX4B.js', 'dist/c-QJQBN5XC.js', 'dist/c-Z5KKO4CH.js', 'dist/c-6IDQ3J3X.js', 'dist/c-26UMV7C6.js', 'dist/c-PCZAO2HQ.js', 'dist/c-DH7VCOL5.js', 'dist/c-4PDLIPVF.js', 'dist/c-RPXFCZNG.js', 'dist/c-23OY5YOX.js', 'dist/c-3OJ6UXRB.js', 'dist/c-UIX5WHYV.js', 'dist/c-TEIHA6DV.js', 'dist/c-NTUUPLUW.js', 'dist/c-2XIVHYJK.js', 'dist/c-WBPAACGR.js', 'dist/c-CPZXHDBI.js', 'dist/c-2KN4EZXD.js', 'dist/c-5OHQNOQW.js', 'dist/c-6LR53ZOF.js', 'dist/c-GEUGYTTY.js', 'dist/c-WEGQUZ5D.js', 'dist/c-JRAZPIZM.js', 'dist/c-K377LW42.js', 'dist/c-AAJ467JA.js', 'dist/c-QVWXDZQC.js', 'dist/c-PFO3W4PT.js', 'dist/c-SXQCAP3J.js', 'dist/c-RSJC3KWL.js', 'dist/c-6BXSNFH3.js', 'dist/c-TQAU45R4.js', 'dist/c-HM67RKEA.js', 'dist/c-O4Z2APW3.js', 'dist/c-4KWDAL7L.js', 'dist/c-LWX2TS5Y.js', 'dist/c-GD3L2RYP.js', 'dist/c-WS4FECTT.js', 'dist/c-755SR6WI.js', 'dist/c-XYKQRSY6.js', 'dist/c-TZHKG4DR.js', 'dist/c-XKPFVMY5.js', 'dist/c-2TROSARK.js', 'dist/c-QRPOTZYN.js', 'dist/c-5QSOCFMF.js', 'dist/c-TPU6AUR4.js', 'dist/c-5Z72UO6Z.js', 'dist/c-LUXWDCZK.js', 'dist/c-3YTYDALQ.js', 'dist/c-7QACPRA2.js', 'dist/c-7B7JK24G.js', 'dist/c-WWM6SU74.js', 'dist/c-LKPPSEFS.js', 'dist/c-RVTXX5NH.js', 'dist/c-2DZIFGKI.js', 'dist/c-UV6CPAB3.js', 'dist/c-CONYCFLZ.js', 'dist/c-GLB6MWWT.js', 'dist/c-CCZRPLYI.js', 'dist/c-JTIUSDUE.js', 'dist/c-YTJF2PAY.js', 'dist/c-NJDBAS4Z.js', 'dist/c-H6DCZS2S.js', 'dist/c-6JOIJVQC.js', 'dist/c-IFXVP7V5.js', 'dist/c-JZ2BHVOI.js', 'dist/c-CDH5SEM2.js', 'dist/c-UB3APNP7.js', 'dist/c-FZFEUDOS.js', 'dist/c-P3AKB5P2.js', 'dist/c-UA2MWUTT.js', 'dist/c-I2ICRIKP.js', 'dist/c-3GDAL7RG.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
