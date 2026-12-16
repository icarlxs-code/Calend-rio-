/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-e75yz6kv'/*CACHE*/;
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
  /*FILES*/ 'dist/c-T64ISXBD.js', 'dist/c-MLUNBUWW.js', 'dist/c-IT7BBBEM.js', 'dist/c-BFOAB4NS.js', 'dist/c-R4XIK6YE.js', 'dist/c-PNT5YJS3.js', 'dist/c-5BFPUPL6.js', 'dist/c-TKGTQIYY.js', 'dist/c-4FU7ZFDT.js', 'dist/c-CNPRLTVG.js', 'dist/c-HEZMFH3X.js', 'dist/c-LELORL56.js', 'dist/c-NFYDGXVH.js', 'dist/c-UWSAWMKF.js', 'dist/c-FZ5ZMJNK.js', 'dist/c-3CVPEFNT.js', 'dist/c-VEHRAMUT.js', 'dist/c-NXMOW2GV.js', 'dist/c-O6FQ6PTE.js', 'dist/c-ZGFVI5OH.js', 'dist/c-Q2KFLNKE.js', 'dist/c-5JMI42FD.js', 'dist/c-GGVLIUJC.js', 'dist/c-ZUUXKBQ2.js', 'dist/c-SIDAP26V.js', 'dist/c-355OI2YA.js', 'dist/c-MNXRT35X.js', 'dist/c-XV6YWYRW.js', 'dist/c-3OQNMCDP.js', 'dist/c-5JLNQNXY.js', 'dist/c-IJFZF3AK.js', 'dist/c-A77DCYUJ.js', 'dist/c-CYKZCPED.js', 'dist/c-FN6XWWJC.js', 'dist/c-VELLKXWJ.js', 'dist/c-JJB5WSVY.js', 'dist/c-JV4L4XZP.js', 'dist/c-2HMZWYH7.js', 'dist/c-XCS742GG.js', 'dist/c-GCLQEYLL.js', 'dist/c-FIC46QGB.js', 'dist/c-6ESY6RJW.js', 'dist/c-JIYWWS32.js', 'dist/c-23FCAAOF.js', 'dist/c-HZOQDO2F.js', 'dist/c-PFKJ3JWV.js', 'dist/c-LALHUD4M.js', 'dist/c-NYTLOQ5U.js', 'dist/c-BJ3F36FB.js', 'dist/c-M6SPXXJW.js', 'dist/c-ZANRIYUL.js', 'dist/c-6SQ5IQOL.js', 'dist/c-BL4MBWRM.js', 'dist/c-EP3DIHDH.js', 'dist/c-MPCEIW2C.js', 'dist/c-IIH5ASSC.js', 'dist/c-KTWGTLE5.js', 'dist/c-JOA2DSLA.js', 'dist/c-XHCXYMGY.js', 'dist/c-5EITBSVJ.js', 'dist/c-KVHJ4JGG.js', 'dist/c-MH2I7BFJ.js', 'dist/c-KZOI6A5L.js', 'dist/c-D5ZVUG57.js', 'dist/c-ROYKMOST.js', 'dist/c-7JGJ6B4L.js', 'dist/c-7B7PE6TS.js', 'dist/c-Q7TAIIBM.js', 'dist/c-5UX2DR7R.js', 'dist/c-3K2XP4W6.js', 'dist/c-XNE2R6M3.js', 'dist/c-4N6HKVTX.js', 'dist/c-CXQSVHTG.js', 'dist/c-SOFXRNKJ.js', 'dist/c-F675FZPM.js', 'dist/c-KS6X52HA.js', 'dist/c-QZ3LNOFC.js', 'dist/c-X5KT2JFS.js', 'dist/c-A6KY2PDU.js', 'dist/c-4AC7SYF6.js', 'dist/c-XLBXOV7F.js', 'dist/c-CDQRQMZG.js', 'dist/c-GTF75ZVM.js', 'dist/c-WRS3S5WC.js', 'dist/c-CRNNPWBF.js', 'dist/c-GUR5TA2H.js', 'dist/c-ALDNAL6S.js', 'dist/c-B7OOALS6.js', 'dist/c-ISW4VFTP.js', 'dist/c-XS6QSUBE.js', 'dist/c-4IXFUO4R.js', 'dist/c-6N7ULVXA.js', 'dist/c-FPP57RE7.js', 'dist/c-7CG6FMQ2.js', 'dist/c-LCDX7THQ.js', 'dist/c-U5TVVATA.js', 'dist/c-W2AGDUYB.js', 'dist/c-HIDDBSGI.js', 'dist/c-Z2Q3OINS.js', 'dist/c-W6FURUAG.js', 'dist/c-UM5SIDE2.js', 'dist/c-W26L6MIK.js', 'dist/c-5TVPRIUC.js', 'dist/c-YNHYEDD5.js', 'dist/c-7FUAZN72.js', 'dist/c-SZ6GC5N7.js', 'dist/c-P45J2TKO.js', 'dist/c-DHRA44SW.js', 'dist/c-PF3NXQTB.js', 'dist/c-PM7VAAV7.js', 'dist/c-PU6G7Z2D.js', 'dist/c-GUFFDSRJ.js', 'dist/c-KFLWWXVR.js', 'dist/c-GRQ22BTM.js', 'dist/c-EVMXJUJP.js', 'dist/c-6TG5O5PY.js', 'dist/c-FCUMW2XH.js', 'dist/c-GHAOSHM7.js', 'dist/c-QAHDZH2A.js', 'dist/c-5JHHT765.js', 'dist/c-CQMNQIRO.js', 'dist/c-AAKKOTM7.js', 'dist/c-QK6RI5ME.js', 'dist/c-IIFIUCAJ.js', 'dist/c-K5WZ6GXQ.js', 'dist/c-XRT35XWM.js', 'dist/c-24UBBZUA.js', 'dist/c-B6MKAJMG.js', 'dist/c-MKYE5PK5.js', 'dist/c-STUBRKRU.js', 'dist/c-Q5YXDADW.js', 'dist/c-6OLWRLHJ.js', 'dist/c-DYAFQ7NG.js', 'dist/c-GHRRPS6T.js', 'dist/c-2MZ726JS.js', 'dist/c-W4ZBB3NL.js', 'dist/c-6Q2IT7M3.js', 'dist/c-5TR2DKQD.js', 'dist/c-DVNTI6TQ.js', 'dist/c-73ZIOB2Q.js', 'dist/c-72D5RTGL.js', 'dist/c-HUDJYKFX.js', 'dist/c-5DLMMOS4.js', 'dist/c-T4YZ2R7H.js', 'dist/c-WBLXAOE2.js', 'dist/c-NJTTXVPI.js', 'dist/c-EPEPWJBL.js', 'dist/c-XIHYGG3A.js', 'dist/c-RAM2L6PU.js', 'dist/c-KMWOQTMS.js', 'dist/c-WV2XRAAV.js', 'dist/c-U2TJPJZ4.js', 'dist/c-S6IG2QER.js', 'dist/c-I2ZFMN5G.js', 'dist/c-X5M6DJTD.js', 'dist/c-J2YGIXLC.js', 'dist/c-7UKXWQLZ.js', 'dist/c-UQBXXTXC.js', 'dist/c-R3OAPYXF.js', 'dist/c-MTPFIZZP.js', 'dist/a-E75YZ6KV.js', 'dist/c-3SNVTJ73.js', 'dist/c-MQ7UOUIU.js', 'dist/c-64TPN546.js', 'dist/c-OZJGQNAD.js', 'dist/c-NBKMXKUQ.js', 'dist/c-A5H5NQ3B.js', 'dist/c-NVOE5Q6O.js', 'dist/c-BX6B4TKB.js', 'dist/c-UJGRENRL.js', 'dist/c-IZNNYGPY.js', 'dist/c-R5DSKLMW.js', 'dist/c-ZE3OQGLX.js', 'dist/c-H6ILN3WQ.js', 'dist/c-PAU6A3C2.js', 'dist/c-NLUZMQU7.js', 'dist/c-ZTGQVCVH.js', 'dist/c-UBX2V2IL.js', 'dist/c-AQY36LVI.js', 'dist/c-36IJGAPK.js', 'dist/c-6BD2NSCL.js', 'dist/c-YWXXTUE3.js', 'dist/c-OZILJHFH.js', 'dist/c-6BGFSVID.js', 'dist/c-7LATVTAX.js', 'dist/c-KV777KKN.js', 'dist/c-A7WWFMW4.js', 'dist/c-ENLZFRLV.js', 'dist/c-GL62TN4W.js', 'dist/c-LUSV7AIG.js', 'dist/c-DSAWSEEF.js', 'dist/c-VDTKY55G.js', 'dist/c-IYMCTEE4.js', 'dist/c-TUGUW5JQ.js', 'dist/c-ZKZBMNJL.js', 'dist/c-ZIPZFNEJ.js', 'dist/c-FKHDQS7N.js', 'dist/c-N5SGBNHB.js', 'dist/c-AQGE5AH5.js', 'dist/c-PKQVU4HH.js', 'dist/c-FX7D3JQ7.js', 'dist/c-6QYBVI6P.js', 'dist/c-HMZLPXLY.js', 'dist/c-GAFNEMYA.js', 'dist/c-3MUR3AQP.js', 'dist/c-WQGE556K.js', 'dist/c-YQCLJEFN.js', 'dist/c-IMQNSJXV.js', 'dist/c-BYS6IPIH.js', 'dist/c-P7AQDHDS.js', 'dist/c-KOOQPNV2.js', 'dist/c-KLCTOJJ3.js', 'dist/c-7LKK3MPQ.js', 'dist/c-UEA5OQ3G.js', 'dist/c-CHYQ7G3X.js', 'dist/c-23W5E72S.js', 'dist/c-7ZHCOUDP.js', 'dist/c-AX7JMHBY.js', 'dist/c-3IK3TGDF.js', 'dist/c-TQPLWSEA.js', 'dist/c-7DGED4WM.js', 'dist/c-75BNVBOV.js', 'dist/c-DUKSU3WO.js', 'dist/c-DYCWA4R4.js', 'dist/c-DBAUTCMD.js', 'dist/c-5WSHIQEH.js', 'dist/c-LJQI4FTH.js', 'dist/c-HSAUSZYZ.js', 'dist/c-UJZIALPN.js', 'dist/c-5JRYPARC.js', 'dist/c-B4PVC6TN.js', 'dist/c-FHUEV3PM.js', 'dist/c-2D644BMM.js', 'dist/c-VFS6KUZW.js', 'dist/c-DAUEEIMM.js', 'dist/c-CTDX6VDU.js', 'dist/c-6YI3IB3M.js', 'dist/c-EHUJEUMU.js', 'dist/c-TCK4ME5J.js', 'dist/c-NHQXEYTF.js', 'dist/c-P4GQBMYQ.js', 'dist/c-SPOBQG5S.js', 'dist/c-DFPJXG7M.js', 'dist/c-BCC7HCNJ.js', 'dist/c-G2SXKZPH.js', 'dist/c-JRS675QK.js', 'dist/c-CRKK7BIC.js', 'dist/c-B7SENW4Q.js', 'dist/c-KTRRJCMY.js', 'dist/c-CPL3GJZ7.js', 'dist/c-KU652IAF.js', 'dist/c-47IMUF7M.js', 'dist/c-4BDZJHG4.js', 'dist/c-RNSOV6S3.js', 'dist/c-IJ7CUQIJ.js', 'dist/c-5FB4QYJD.js', 'dist/c-DUKMA36L.js', 'dist/c-GHTVVHO4.js', 'dist/c-WAKIFIR3.js', 'dist/c-VSMNYAG5.js', 'dist/c-PCJCHJCJ.js', 'dist/c-ME7CIFRT.js', 'dist/c-YXA5S4WG.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
