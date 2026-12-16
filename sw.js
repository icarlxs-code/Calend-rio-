/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-ofapeegr'/*CACHE*/;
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
  /*FILES*/ 'dist/c-K33DGMZ4.js', 'dist/c-NQJSMXTA.js', 'dist/c-2VZHUUAV.js', 'dist/c-Y67P4DZZ.js', 'dist/c-5K3YPU6K.js', 'dist/c-WNMKQBXI.js', 'dist/c-ORQAMSDH.js', 'dist/c-UOAIVRDZ.js', 'dist/c-MWZQI3YZ.js', 'dist/c-BXFVEIDB.js', 'dist/c-PMOLJN4R.js', 'dist/c-O6DNE6B3.js', 'dist/c-LVLCJ7DT.js', 'dist/c-E7YUHEHP.js', 'dist/c-DVN2IYFM.js', 'dist/c-XZBLWAZY.js', 'dist/c-VR332ROY.js', 'dist/c-OOOTNF6M.js', 'dist/c-D6B7MAWF.js', 'dist/c-DXM5HSCL.js', 'dist/c-7PFYQDCZ.js', 'dist/c-RIECHUBK.js', 'dist/c-XUGPMALJ.js', 'dist/c-2XL6TBSO.js', 'dist/c-VELIKP4A.js', 'dist/c-6NLQOPCH.js', 'dist/c-TZM3JESU.js', 'dist/c-Q4EEOA4V.js', 'dist/c-ZPSKCVS6.js', 'dist/c-HXEIK34P.js', 'dist/c-DHEAB3OT.js', 'dist/c-UIETCOXE.js', 'dist/c-TPZTXW2W.js', 'dist/c-AE7PW275.js', 'dist/c-BPD4SNPY.js', 'dist/c-SLNDJSAU.js', 'dist/c-WI4NSJFL.js', 'dist/c-LODAMSRD.js', 'dist/c-S7MLF2KZ.js', 'dist/c-XIF75TQK.js', 'dist/c-FAIAC4HI.js', 'dist/c-XU4SP4UY.js', 'dist/c-RKKJOY3U.js', 'dist/c-YFEAIJXI.js', 'dist/c-X3V3CCQD.js', 'dist/c-6BCBWW2V.js', 'dist/c-H4UWRQRV.js', 'dist/c-JJDEO4EL.js', 'dist/c-4P32M47G.js', 'dist/c-437RIIM3.js', 'dist/c-KK7SJIHF.js', 'dist/c-SKGLZ4SF.js', 'dist/c-Q3PJ55EC.js', 'dist/c-NYEXJ2R4.js', 'dist/c-DWIFZ5ON.js', 'dist/c-UTBGYOJK.js', 'dist/c-2UMKDH5D.js', 'dist/c-2QSUDFLU.js', 'dist/c-4WQ3EFE7.js', 'dist/c-NHNFPB2Q.js', 'dist/c-FTTL4RQY.js', 'dist/c-ESKSF7QS.js', 'dist/c-GK7B75OQ.js', 'dist/c-HVOPA52J.js', 'dist/c-NOWD472K.js', 'dist/c-Y6PWIKVF.js', 'dist/c-LPAI7AHD.js', 'dist/c-M5TGGKEP.js', 'dist/c-6RKLIWEI.js', 'dist/c-PHLI2ZEH.js', 'dist/c-XA43IEMB.js', 'dist/c-M4V4OAII.js', 'dist/c-B3QEGWMY.js', 'dist/c-P7X2WSLV.js', 'dist/c-JZZUMLGG.js', 'dist/c-S4GVZGFH.js', 'dist/c-VI3IQKOJ.js', 'dist/c-QL7NTOV6.js', 'dist/c-XXQK2S6J.js', 'dist/c-KPV6OWWO.js', 'dist/c-THHDZO5H.js', 'dist/c-RPZTRYLQ.js', 'dist/c-GOCVZW7E.js', 'dist/c-FI5SSRUV.js', 'dist/c-OSQLZDJA.js', 'dist/c-EFL2FHUT.js', 'dist/c-VDGJLAFO.js', 'dist/c-AF5JJCYO.js', 'dist/c-T7UMPPEW.js', 'dist/c-JDTN4TDY.js', 'dist/c-LKWCD2AQ.js', 'dist/c-HS3V2N4S.js', 'dist/c-VI3MQQFU.js', 'dist/c-TUP2IFWF.js', 'dist/c-FTRGUAQM.js', 'dist/c-QAMMWHC3.js', 'dist/c-GT25LJU5.js', 'dist/c-RYDDI4EK.js', 'dist/c-XXFEFLUQ.js', 'dist/c-FHSQMA2E.js', 'dist/c-BMHQ4PRJ.js', 'dist/c-RID3ABDS.js', 'dist/c-ZNFLYOT3.js', 'dist/c-HTOCP6VU.js', 'dist/c-OPXPOAOR.js', 'dist/c-CGU5KNCT.js', 'dist/c-7NQE2DPF.js', 'dist/c-SIJTAFMU.js', 'dist/c-4TWH5ZKU.js', 'dist/c-HMOSYWQH.js', 'dist/c-YO7UZEL6.js', 'dist/c-C6TI4VXE.js', 'dist/c-Y4VDIOK3.js', 'dist/c-7JGAPZQU.js', 'dist/c-NHVCGHDC.js', 'dist/c-DQC6KFDB.js', 'dist/c-6OVLDNLY.js', 'dist/c-SQMAHKH7.js', 'dist/c-CAJXLRO7.js', 'dist/c-DFLQWQZA.js', 'dist/c-G6B5MOOF.js', 'dist/c-GBTFVLWZ.js', 'dist/c-556LBU76.js', 'dist/c-CLWDM4HE.js', 'dist/c-R22G4TTY.js', 'dist/c-OJTSAAXM.js', 'dist/c-JX3ERRXV.js', 'dist/c-32SS4GAI.js', 'dist/c-ACQJIJUS.js', 'dist/c-U6IGLDPU.js', 'dist/c-N5UDJP6I.js', 'dist/c-RLVPQCK4.js', 'dist/c-IO6VIK4E.js', 'dist/c-OOQE7KQQ.js', 'dist/c-G3GZJEBL.js', 'dist/c-UDVHGJNT.js', 'dist/c-2BKJBAT2.js', 'dist/c-W4WPOBOZ.js', 'dist/c-HF4SVBIT.js', 'dist/c-R3P4RXJZ.js', 'dist/c-WRWANJNA.js', 'dist/c-CMBGGDHN.js', 'dist/c-VHWXYTCS.js', 'dist/c-A4EWYRFE.js', 'dist/c-OAKG2VQR.js', 'dist/c-KB4RZGG2.js', 'dist/c-7CIZ4DXS.js', 'dist/c-ENE65IYN.js', 'dist/c-JBEVGOJQ.js', 'dist/c-IRXGMAQL.js', 'dist/c-7XBK4G3L.js', 'dist/c-2VTIYGOD.js', 'dist/c-FODMQU5R.js', 'dist/c-6RICYRI4.js', 'dist/c-EHNC2YWZ.js', 'dist/c-BTNORXKQ.js', 'dist/c-AD3SWGHN.js', 'dist/c-ANL6PW7S.js', 'dist/c-BSREKL6I.js', 'dist/c-T42WC6GV.js', 'dist/c-FORAPIT5.js', 'dist/c-PTTXXP6K.js', 'dist/c-2PRTIOJV.js', 'dist/c-JJZ2FGQQ.js', 'dist/c-J3O33OZD.js', 'dist/c-N7IUTHFZ.js', 'dist/a-OFAPEEGR.js', 'dist/c-UVQHQLFX.js', 'dist/c-JTS4NSCI.js', 'dist/c-6AV6B2N7.js', 'dist/c-T6BAAGBT.js', 'dist/c-SCSDYKSO.js', 'dist/c-CL4BX54E.js', 'dist/c-HKCEKW5E.js', 'dist/c-CKNPGLK2.js', 'dist/c-HFBF5ZES.js', 'dist/c-RCGEU3TG.js', 'dist/c-LWXJXLRK.js', 'dist/c-7K3DNFN2.js', 'dist/c-USROUIE3.js', 'dist/c-ZGIRVVIJ.js', 'dist/c-2HTG5BV4.js', 'dist/c-V3JSBCMT.js', 'dist/c-QJQYLWIJ.js', 'dist/c-CTV2XERB.js', 'dist/c-GOZZGCNY.js', 'dist/c-VAFJSS6A.js', 'dist/c-T3BJ2HLY.js', 'dist/c-WS3WWD3W.js', 'dist/c-OARIZ5ZV.js', 'dist/c-RM4XWCIC.js', 'dist/c-RSDOOELV.js', 'dist/c-LSUNEDBH.js', 'dist/c-SY573ZOM.js', 'dist/c-SFC2IRVR.js', 'dist/c-FNI4EYNX.js', 'dist/c-HPDZL5RG.js', 'dist/c-O2FHGJ4N.js', 'dist/c-PCF2T2FN.js', 'dist/c-M2DQB7SC.js', 'dist/c-64T7AAW4.js', 'dist/c-ISNY25AA.js', 'dist/c-CRMHGL7S.js', 'dist/c-EI6E5XIX.js', 'dist/c-O56XANHM.js', 'dist/c-URQMC4DO.js', 'dist/c-SOWSIGES.js', 'dist/c-Z3TU7VKB.js', 'dist/c-LAYXGDBX.js', 'dist/c-KGV4BQGW.js', 'dist/c-DHYONH4F.js', 'dist/c-Y4EKCBLF.js', 'dist/c-76GEMDYS.js', 'dist/c-R6EBC3DL.js', 'dist/c-E5HA2VYA.js', 'dist/c-I26A3BMA.js', 'dist/c-ZGUSRW74.js', 'dist/c-ITB46X2U.js', 'dist/c-ERZW5MPS.js', 'dist/c-HYEDAEZO.js', 'dist/c-S447X2TL.js', 'dist/c-EDXGTQSB.js', 'dist/c-3NW54QMI.js', 'dist/c-QIY5UNAU.js', 'dist/c-RBWAFE5A.js', 'dist/c-ZJEDZILC.js', 'dist/c-F34OQ4EX.js', 'dist/c-RGVPIJ2V.js', 'dist/c-YZ2HJX6Y.js', 'dist/c-NE6MSJBG.js', 'dist/c-K6IODQMT.js', 'dist/c-52RFOO5L.js', 'dist/c-PN5DZWZZ.js', 'dist/c-EVDOQJP7.js', 'dist/c-MDPS5LSO.js', 'dist/c-TJDE7TPR.js', 'dist/c-7ROG2TPL.js', 'dist/c-4736PN7T.js', 'dist/c-EY34UQ3Y.js', 'dist/c-VZ5UUSRO.js', 'dist/c-AP7ZLSTK.js', 'dist/c-FYNYGNIY.js', 'dist/c-LZIVY2D3.js', 'dist/c-6KSVXHJV.js', 'dist/c-LKKYLGBJ.js', 'dist/c-LVFYVTV2.js', 'dist/c-CKPLO5T4.js', 'dist/c-N2PGAMTK.js', 'dist/c-ZJC3B6OJ.js', 'dist/c-OUMZ6MN7.js', 'dist/c-ZOD7GXCA.js', 'dist/c-RON4JXV4.js', 'dist/c-LTMKNN3U.js', 'dist/c-XKC6V2TO.js', 'dist/c-6XSSNU34.js', 'dist/c-LLA4FDFC.js', 'dist/c-7BQMKIWA.js', 'dist/c-73ECDAJK.js', 'dist/c-7KXSG6QJ.js', 'dist/c-5OT3LEJX.js', 'dist/c-OHQLQJ7K.js', 'dist/c-B7RWWFGW.js', 'dist/c-CYJSFYXR.js', 'dist/c-QUEYCKXP.js', 'dist/c-673QHEGB.js', 'dist/c-A47RSCTZ.js', 'dist/c-XG3YWUR2.js', 'dist/c-4IFD54O5.js', 'dist/c-ZF6DKBTW.js', 'dist/c-RHZPYE2Q.js', 'dist/c-VLWJK2O2.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
