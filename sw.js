/* Service worker: funciona offline, recebe notificações e abre o app no lugar certo */
const CACHE = /*CACHE*/'cal-elczk4jw'/*CACHE*/;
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
  /*FILES*/ 'dist/c-NELGGZAC.js', 'dist/c-PAXCC5WY.js', 'dist/c-KBOD4JVE.js', 'dist/c-7OKS5OS7.js', 'dist/c-ODKVXMBL.js', 'dist/c-NQF7UHXJ.js', 'dist/c-2YTWZZOW.js', 'dist/c-BBJURS4L.js', 'dist/c-SKVYTOHH.js', 'dist/c-AE4K4SW7.js', 'dist/c-NHOYKCBD.js', 'dist/c-WMRYSNDA.js', 'dist/c-IW6ENUMV.js', 'dist/c-ORYK7OPB.js', 'dist/c-WM2SCLJ3.js', 'dist/c-TAF2S2YM.js', 'dist/c-HE2FWCWV.js', 'dist/c-JUSFP2YL.js', 'dist/c-IQRBKDE3.js', 'dist/c-J66743MR.js', 'dist/c-PL5IVOFY.js', 'dist/c-DAWU2BLL.js', 'dist/c-FPT52LOL.js', 'dist/c-P2RO5T5N.js', 'dist/c-XMVCP7RD.js', 'dist/c-VNN4ECR6.js', 'dist/c-7B73GV5L.js', 'dist/c-JRZ3MHN2.js', 'dist/c-6NGUYM6L.js', 'dist/c-J6JP5WLE.js', 'dist/c-LMNP5LG7.js', 'dist/c-A6KDWSVY.js', 'dist/c-HT43ET4E.js', 'dist/c-HVRISXRI.js', 'dist/c-4QQ76D27.js', 'dist/c-V57TP3HG.js', 'dist/c-K4S4VS4D.js', 'dist/c-LKWZRSKH.js', 'dist/c-XTXAZALU.js', 'dist/c-RQHUT2FG.js', 'dist/c-AWRIQ2TC.js', 'dist/c-DONGDGDB.js', 'dist/c-5BZKLQTJ.js', 'dist/c-LKGHZUJK.js', 'dist/c-5UQP24CK.js', 'dist/c-MYPRBTLM.js', 'dist/c-BVTTRL4B.js', 'dist/c-CVAKLHLK.js', 'dist/c-MZ63TDRE.js', 'dist/c-OJH35HVV.js', 'dist/c-YYHUXML2.js', 'dist/c-3HWHUHJM.js', 'dist/c-MYULL7RH.js', 'dist/c-42B7Z6SO.js', 'dist/c-G5CK4AFN.js', 'dist/c-GGJCODN7.js', 'dist/c-CPVQSCPZ.js', 'dist/c-5S7AJIAI.js', 'dist/c-TYOBB2GI.js', 'dist/c-KP7Q52QB.js', 'dist/c-S6N2PANY.js', 'dist/c-BROUVOJD.js', 'dist/c-C2CPB476.js', 'dist/c-GRDGHCPT.js', 'dist/c-74ZT2B2Y.js', 'dist/c-INTJYG45.js', 'dist/c-XXKM2QKQ.js', 'dist/c-TFKSH3N4.js', 'dist/c-L35HSZR6.js', 'dist/c-4XDVMCG6.js', 'dist/c-DRPKVU4X.js', 'dist/c-5TM6GFNG.js', 'dist/c-UY7SDKFR.js', 'dist/c-Q3IHYC6G.js', 'dist/c-6YBQQUK4.js', 'dist/c-YWJ2CLOS.js', 'dist/c-Z4FFSJZZ.js', 'dist/c-NTOTVCPA.js', 'dist/c-4KB5YVNI.js', 'dist/c-CLC2MTYA.js', 'dist/c-J4ZMDAQG.js', 'dist/c-JGLD5VVZ.js', 'dist/c-KX25UYUD.js', 'dist/c-EHSZUN57.js', 'dist/c-4RHBXIOE.js', 'dist/c-VXOR2GV7.js', 'dist/c-YQQY3EMB.js', 'dist/c-YPFJU6R3.js', 'dist/c-KLOYDH7J.js', 'dist/c-3UXAE3YA.js', 'dist/c-LJE5HT2W.js', 'dist/c-MZ36LODO.js', 'dist/c-O3C7XKGK.js', 'dist/c-GOHAIQLU.js', 'dist/c-XD6OQ4TQ.js', 'dist/c-7WH3OTG3.js', 'dist/c-XMJ7SATL.js', 'dist/c-FYIPQVJC.js', 'dist/c-KZTKREIW.js', 'dist/c-JOZTOIHP.js', 'dist/c-EOQ2IJ2V.js', 'dist/c-PIWV2WN3.js', 'dist/c-SZXMLFTI.js', 'dist/c-763M4BCB.js', 'dist/c-PTFYTXNN.js', 'dist/c-6VTRVOZE.js', 'dist/c-6D4C7EG2.js', 'dist/c-GHEO3KYO.js', 'dist/c-AIHXSBSK.js', 'dist/c-FRP5KWTG.js', 'dist/c-AO7LR2C4.js', 'dist/c-FUZ3L5AW.js', 'dist/c-BK2MRL6H.js', 'dist/c-RPIUMDKG.js', 'dist/c-SDYELCXR.js', 'dist/c-TU7GKRCO.js', 'dist/c-TTNEPVB5.js', 'dist/c-T2LHRKHZ.js', 'dist/c-OXHRW72I.js', 'dist/c-GK2IPTDI.js', 'dist/c-PKCLXWCF.js', 'dist/c-7J7T637Z.js', 'dist/c-BFWEOOGN.js', 'dist/c-ANMR66RZ.js', 'dist/c-TT4ZT7P6.js', 'dist/c-D6HZAWTB.js', 'dist/c-RUCBKUNT.js', 'dist/c-XPUXFFVY.js', 'dist/c-5EKTNCKI.js', 'dist/c-GDOGRTBG.js', 'dist/c-SIJLQXEQ.js', 'dist/c-GGDHHMG5.js', 'dist/c-2NSJVBCD.js', 'dist/c-T7Q5YOJM.js', 'dist/c-ZGMP2JZK.js', 'dist/c-TZCB7DMM.js', 'dist/c-45PINHWR.js', 'dist/c-AZ5KBQJI.js', 'dist/c-X3KH7MH2.js', 'dist/c-72WBJV6T.js', 'dist/c-UA2AOXB2.js', 'dist/c-EZ7Z6V7Z.js', 'dist/c-FZIUKXDE.js', 'dist/c-QSVJEGUT.js', 'dist/c-OCBRPQ3W.js', 'dist/c-ABKTTEII.js', 'dist/c-A3IZKL2V.js', 'dist/c-6KVWAJ4J.js', 'dist/c-Q6BLVOTG.js', 'dist/c-GWZMWSI3.js', 'dist/c-REX2NKRS.js', 'dist/c-T2E4XOUM.js', 'dist/c-MBV335QO.js', 'dist/c-GDISUBB7.js', 'dist/c-VZQFGN4E.js', 'dist/c-BHWTE772.js', 'dist/c-FEOOMQTG.js', 'dist/c-O6JXK65V.js', 'dist/c-WFSZS3LU.js', 'dist/a-ELCZK4JW.js', 'dist/c-IOCWMBB5.js', 'dist/c-5YMEDGBA.js', 'dist/c-IE76L2IQ.js', 'dist/c-BFX5NAQZ.js', 'dist/c-ZIHAO4NM.js', 'dist/c-OCUEYMYI.js', 'dist/c-RXQZFLML.js', 'dist/c-YG5JR4T2.js', 'dist/c-ACU6RPGA.js', 'dist/c-BXTQMLH4.js', 'dist/c-GATFPRA3.js', 'dist/c-RO4Q7BCV.js', 'dist/c-VONCX6B7.js', 'dist/c-NYFTN7UA.js', 'dist/c-KD2CUK5Y.js', 'dist/c-S5ULTNJY.js', 'dist/c-4J2XTQE7.js', 'dist/c-F6Y5HYB4.js', 'dist/c-I67HEM4A.js', 'dist/c-ZQN33NQG.js', 'dist/c-3H3CS3VY.js', 'dist/c-ROK37G7A.js', 'dist/c-QLVAMPIJ.js', 'dist/c-LP3PLJ7T.js', 'dist/c-AQQTFWF5.js', 'dist/c-TOQEVEIC.js', 'dist/c-DRK2NUWO.js', 'dist/c-SUFMGT5Y.js', 'dist/c-2VFGVSIH.js', 'dist/c-4NMURMS5.js', 'dist/c-WXHQ4WWB.js', 'dist/c-FSB5HCNK.js', 'dist/c-V3ASXX5C.js', 'dist/c-PF4LY5PT.js', 'dist/c-LBOF4S7V.js', 'dist/c-DEOM5M7F.js', 'dist/c-5RY4W3PO.js', 'dist/c-TOAGEMFF.js', 'dist/c-5U3JKFQW.js', 'dist/c-4QZS4GEW.js', 'dist/c-NYR6NHPZ.js', 'dist/c-CB22HZUV.js', 'dist/c-VARBXBKA.js', 'dist/c-BUVCZBBD.js', 'dist/c-YTUOVUWS.js', 'dist/c-BMUWJBVT.js', 'dist/c-VI6M6ZJQ.js', 'dist/c-TUGFE6T5.js', 'dist/c-DH2OE37H.js', 'dist/c-4Q4S72PB.js', 'dist/c-QP3ZHDI7.js', 'dist/c-46IADKVT.js', 'dist/c-U7TOG7XM.js', 'dist/c-D5U4FRTU.js', 'dist/c-UCDBH5KL.js', 'dist/c-HFCYOJSV.js', 'dist/c-K6I5QFTY.js', 'dist/c-TFKMWCSL.js', 'dist/c-AZ4OWSMG.js', 'dist/c-ZSWQDUDK.js', 'dist/c-7BQCTWGU.js', 'dist/c-C4ULIOEG.js', 'dist/c-W4NFZEDM.js', 'dist/c-5END6Y2N.js', 'dist/c-BHVPUYVF.js', 'dist/c-UXZJZRR6.js', 'dist/c-D7DD4SAB.js', 'dist/c-66SHXVTP.js', 'dist/c-QWICJ4AW.js', 'dist/c-KWVUW6VX.js', 'dist/c-PSZMWIHJ.js', 'dist/c-VSRMM6TG.js', 'dist/c-VICWKWBS.js', 'dist/c-T52S5RQG.js', 'dist/c-5KELPCGR.js', 'dist/c-XULZGYBO.js', 'dist/c-BV6FSLRJ.js', 'dist/c-3WAAQPN7.js', 'dist/c-ILJIGBRS.js', 'dist/c-Y5S5NUVJ.js', 'dist/c-LTJ2EQQE.js', 'dist/c-UEYLFKZU.js', 'dist/c-D5VTKNEY.js', 'dist/c-V5EYQ6QK.js', 'dist/c-FV6AJPGY.js', 'dist/c-AWVQOCHN.js', 'dist/c-6DOCQ2P7.js', 'dist/c-APUWHKRP.js', 'dist/c-U5OXZAET.js', 'dist/c-TMT5TPYS.js', 'dist/c-4KRYFUO7.js', 'dist/c-I5UONVAX.js', 'dist/c-6WSWWNK4.js', 'dist/c-LTAE45BU.js', 'dist/c-7QZRWNLE.js', 'dist/c-VRGXMBS6.js', 'dist/c-H4HHY7EY.js', 'dist/c-NQ62LC2Z.js', 'dist/c-6T6VKNJM.js', 'dist/c-VMU747XO.js', 'dist/c-WUOHHLRC.js', 'dist/c-2H4ADS35.js', 'dist/c-PEHZ2BTZ.js', 'media/abertura/a4.jpg', 'media/abertura/a6.jpg', 'media/abertura/n1.jpg', 'media/fonts/nunito-latin-ext-wght-normal.woff2', 'media/fonts/nunito-latin-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2', 'media/fonts/plus-jakarta-sans-latin-wght-normal.woff2',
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
