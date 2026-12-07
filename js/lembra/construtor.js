/* CONSTRUTOR DO MODELO DO LEMBRA (roda uma vez, fora do app: tools/gera-modelo.cjs)
   Pega a arte oficial (corpo com a luz, braço no estilo de massinha, mãos, pés, rosto) e monta UM personagem:
   - uma pele por camada, na pose neutra (braços abertos), com o braço já SOLDADO ao corpo (a raiz do braço tem
     a pele do próprio corpo, então não existe emenda);
   - uma malha (grade de triângulos) cobrindo cada camada;
   - um esqueleto (sino em 3 ossos, ombro→braço→antebraço→mão, quadril→perna→pé, badalo, olhos, sobrancelhas, boca);
   - os PESOS: cada ponto da malha obedece a um ou mais ossos, com transição macia nas juntas.
   Saída: atlas (uma textura) + modelo.json. O app só carrega e anima (js/lembra/boneco.js). */
import { bracoTubo, maoForma, carregaMaos, grossuraPunho, FORMAS } from '../mao.js';

const RIG = '../../assets/mascot/rig/';
const CORPO0 = [595.6, 106.8];          // origem do corpo no layout antigo (para trazer olhos/boca/pés)
export const OX = 380, OY = 60, W = 1532, H = 1060;  // quadro do modelo: corpo em (OX, OY)

const carrega = (src) => new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => erro(new Error(src)); i.src = src; });
const tela = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; return [c, g]; };
const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* a mesma luz do mascote atual (sininho.js › pintaLuz) */
function luz(i, tipo) {
  const w = i.width, h = i.height, [cv, g] = tela(w, h); g.drawImage(i, 0, 0); g.globalCompositeOperation = 'source-atop';
  const rad = (x, y, r, c0, c1) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(0, 0, w, h); };
  const lin = (x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, c]) => q.addColorStop(o, c)); g.fillStyle = q; g.fillRect(0, 0, w, h); };
  if (tipo === 'corpo') {
    lin(0, 0, w, 0, [[0, 'rgba(255,214,150,0)'], [0.55, 'rgba(150,40,0,0)'], [1, 'rgba(140,36,0,.26)']]);
    lin(0, h * 0.62, 0, h, [[0, 'rgba(120,28,0,0)'], [0.75, 'rgba(120,28,0,.20)'], [1, 'rgba(110,24,0,.30)']]);
    rad(w * 0.33, h * 0.30, w * 0.48, 'rgba(255,236,200,.30)', 'rgba(255,236,200,0)');
    rad(w * 0.30, h * 0.20, w * 0.13, 'rgba(255,250,235,.22)', 'rgba(255,250,235,0)');
    rad(w * 1.02, h * 0.52, w * 0.30, 'rgba(255,180,110,.16)', 'rgba(255,180,110,0)');
    rad(w * 0.5, h * 0.17, w * 0.16, 'rgba(120,30,0,.14)', 'rgba(120,30,0,0)');
  } else if (tipo === 'badalo') {
    lin(0, 0, w, 0, [[0, 'rgba(255,220,170,.22)'], [0.5, 'rgba(0,0,0,0)'], [1, 'rgba(120,30,0,.30)']]);
    lin(0, 0, 0, h, [[0, 'rgba(90,18,0,.45)'], [0.35, 'rgba(90,18,0,0)']]);
  } else if (tipo === 'membro') {
    lin(0, 0, 0, h, [[0, 'rgba(255,230,190,.20)'], [0.5, 'rgba(0,0,0,0)'], [1, 'rgba(120,28,0,.26)']]);
  }
  return cv;
}
const alfa = (cv) => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, a = new Uint8Array(cv.width * cv.height); for (let k = 0; k < a.length; k++) a[k] = d[k * 4 + 3]; return a; };
/* desfoque por redução (rápido e suave), n cópias para saturar */
function borra(src, k, n = 1) {
  const [o, g] = tela(src.width, src.height), [p, pg] = tela(Math.max(2, Math.round(src.width / k)), Math.max(2, Math.round(src.height / k)));
  pg.drawImage(src, 0, 0, p.width, p.height); for (let i = 0; i < n; i++) g.drawImage(p, 0, 0, o.width, o.height); return o;
}

/* ================= ESQUELETO (pose neutra, coordenadas do quadro) ================= */
const L = (x, y) => [OX + x, OY + y];                     // ponto do desenho do corpo → quadro
const ANG = 0.62;                                          // braços abertos ~35° abaixo da horizontal
/* PROPORÇÃO DA ARTE OFICIAL (rig/braco-*.webp): o braço inteiro, do ombro à ponta da mão, mede ~250 num corpo de 816
   (bracinho curto e gordinho, nunca chega no chão). Ombros simétricos em volta do centro do corpo (x = 384). */
const BRACO = 80, ANTE = 74, MAO = 92, MAO_K = 0.85, G0 = 98, CENTRO = 384, OMBRO = [82, 515];
function esqueleto(pes) {
  const B = [];
  const osso = (nome, pai, a, b) => { B.push({ nome, pai, x: a[0], y: a[1], ang: Math.atan2(b[1] - a[1], b[0] - a[0]), len: Math.hypot(b[0] - a[0], b[1] - a[1]) }); return b; };
  osso('raiz', null, L(386, 900), L(386, 880));
  osso('sino0', 'raiz', L(386, 720), L(386, 470));        // base do sino (boca)
  osso('sino1', 'sino0', L(386, 470), L(386, 240));       // meio (onde nascem os braços e ficam os olhos)
  osso('sino2', 'sino1', L(386, 240), L(386, 0));         // topo e alça
  for (const s of ['l', 'r']) {
    const k = s === 'l' ? -1 : 1, S = s === 'l' ? L(OMBRO[0], OMBRO[1]) : L(2 * CENTRO - OMBRO[0], OMBRO[1]), dx = k * Math.cos(ANG), dy = Math.sin(ANG);
    const E = [S[0] + dx * BRACO, S[1] + dy * BRACO], Wr = [E[0] + dx * ANTE, E[1] + dy * ANTE], M = [Wr[0] + dx * MAO, Wr[1] + dy * MAO];
    osso('braco_' + s, 'sino1', S, E); osso('ante_' + s, 'braco_' + s, E, Wr); osso('mao_' + s, 'ante_' + s, Wr, M);
    const p = pes[s]; osso('perna_' + s, 'sino0', p.quadril, p.tornozelo); osso('pe_' + s, 'perna_' + s, p.tornozelo, p.ponta);
    // rosto: cada peça num osso próprio, preso ao meio do sino
    osso('olho_' + s, 'sino1', p.olho, [p.olho[0], p.olho[1] - 60]);
    osso('pupila_' + s, 'olho_' + s, p.pupila, [p.pupila[0] + 30, p.pupila[1]]);
    osso('palpebra_' + s, 'olho_' + s, p.palpebra, [p.palpebra[0] + 30, p.palpebra[1]]);
    osso('sob_' + s, 'sino1', p.sob, [p.sob[0] + 40, p.sob[1]]);
  }
  osso('boca', 'sino1', pes.boca, [pes.boca[0], pes.boca[1] + 40]);
  osso('badalo', 'sino0', L(386, 686), L(386, 800));
  return B;
}

/* ================= CAMADAS ================= */
export async function construir() {
  const base = new URL(RIG, import.meta.url).href;
  const lay = await (await fetch(base + 'layout.json')).json(), bad = await (await fetch(base + 'badalo.json')).json();
  const im = {}; await Promise.all(['corpo-liso', 'badalo', 'pe-l', 'pe-r', 'olho-l', 'olho-r', 'pupila-l', 'pupila-r', 'sob-l', 'sob-r',
    ...['fechada', 'aberta', 'riso', 'a', 'e', 'o', 'oo', 'beijo', 'tristinha', 'choro', 'grito', 'lingua', 'dentes', 'cerrado', 'canto'].map((m) => 'boca-' + m)]
    .map(async (n) => { im[n] = await carrega(base + n + '.webp'); }));
  await carregaMaos();
  const loc = (n) => { const r = lay[n]; return [r[0] - CORPO0[0], r[1] - CORPO0[1], r[2], r[3]]; };
  const cam = {};                                          // nome → canvas do quadro inteiro (W×H)
  const nova = (n) => { const [c, g] = tela(); cam[n] = c; return g; };

  // corpo (com a luz) e a máscara "frente" (o corpo sem a boca escura: as pernas aparecem só pela boca do sino)
  const corpoL = luz(im['corpo-liso'], 'corpo');
  nova('corpo').drawImage(corpoL, OX, OY);
  { const g = nova('frente'); g.drawImage(corpoL, OX, OY); g.globalCompositeOperation = 'destination-out'; const [cx, cy, rx, ry] = bad.boca;
    g.beginPath(); g.ellipse(OX + cx, OY + cy, rx - 4, ry - 3, 0, 0, Math.PI * 2); g.fill();
    // metade de baixo: corta até passar da beirada (senão o fio escuro da boca risca as pernas por cima)
    g.beginPath(); g.ellipse(OX + cx, OY + cy, rx - 4, ry + 30, 0, 0, Math.PI); g.fill(); }

  // PELE DO CORPO ESTENDIDA (para soldar o braço): miolo do corpo (sem o fio de luz da borda) escorrido para fora
  const sil = cam.corpo, miolo = (() => { const [c, g] = tela(); g.drawImage(sil, 0, 0); g.globalCompositeOperation = 'destination-in'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.drawImage(sil, Math.cos(a) * 9, Math.sin(a) * 9); } return c; })();
  const peleExt = (() => { const [c, g] = tela(); g.drawImage(miolo, 0, 0); g.globalCompositeOperation = 'destination-over'; for (const k of [3, 6, 12, 24, 48, 96]) g.drawImage(borra(miolo, k, 4), 0, 0); return c; })();
  // peso da pele: 1 dentro do corpo, some ~45px fora da silhueta
  const pesoPele = (() => { const [c, g] = tela(); for (const [k, n] of [[24, 1], [12, 2], [6, 2], [3, 2]]) g.drawImage(borra(sil, k, n), 0, 0); g.drawImage(sil, 0, 0); return c; })();

  // solda do braço: só DENTRO do corpo, com uma beirada macia curta (fora dele o braço tem a cor dele;
  // senão o braço levantado levava junto uma mancha da pele do corpo)
  const pesoSolda = (() => { const [c, g] = tela(); g.drawImage(borra(sil, 4, 2), 0, 0); g.globalCompositeOperation = 'destination-in'; g.drawImage(sil, 0, 0); return c; })();
  // pés e rosto: posições do layout antigo
  const pes = { boca: L(...(() => { const r = loc('boca-fechada'); return [r[0] + r[2] / 2, r[1] + r[3] / 2]; })()) };
  for (const s of ['l', 'r']) {
    const r = loc('pe-' + s), p = luz(im['pe-' + s], 'membro'), a = alfa(p);
    // centro da perna: meio da faixa opaca na linha de cima do recorte
    let x0 = 1e9, x1 = -1; for (let x = 0; x < p.width; x++) if (a[4 * p.width + x] > 128) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
    const cx = (x0 + x1) / 2, sobe = 70;                    // a perna nasce DENTRO do sino (70px acima, escondida pela frente)
    const g = nova('perna_' + s);
    g.drawImage(p, OX + r[0], OY + r[1], r[2], r[3]);
    for (let i = 0; i < 3; i++) g.drawImage(p, 0, 14, p.width, 4, OX + r[0], OY + r[1] - sobe, r[2], sobe + 16);  // prolonga o cano da perna para dentro
    { // lá dentro do sino é escuro: a perna vai sumindo na sombra da boca (ela sai DE DENTRO do sino)
      const yb = OY + bad.boca[1] + bad.boca[3], q = g.createLinearGradient(0, OY + r[1] - sobe, 0, yb);
      q.addColorStop(0, 'rgba(85,18,0,.92)'); q.addColorStop(0.5, 'rgba(100,24,0,.62)'); q.addColorStop(1, 'rgba(120,30,0,0)');
      g.globalCompositeOperation = 'source-atop'; g.fillStyle = q; g.fillRect(OX + r[0] - 5, OY + r[1] - sobe - 5, r[2] + 10, yb - (OY + r[1] - sobe) + 5); g.globalCompositeOperation = 'source-over'; }
    const ro = loc('olho-' + s), rs = loc('sob-' + s);
    pes[s] = { quadril: L(r[0] + cx, r[1] - sobe + 10), tornozelo: L(r[0] + cx, r[1] + 88), ponta: L(r[0] + cx + (s === 'l' ? -40 : 40), r[1] + 175),
      olho: L(ro[0] + ro[2] / 2, ro[1] + ro[3] / 2), pupila: (() => { const q = loc('pupila-' + s); return L(q[0] + q[2] / 2, q[1] + q[3] / 2); })(), palpebra: L(ro[0] + ro[2] / 2, ro[1] - 14), sob: L(rs[0] + rs[2] / 2, rs[1] + rs[3] / 2) };
    { // PÁLPEBRA (pele do próprio corpo naquele lugar, com a beirada) + olho fechado (risquinho) + olho de alegria (^)
      const x = OX + ro[0], y = OY + ro[1], w = ro[2], h = ro[3], cx = x + w / 2, cy = y + h / 2, D = h + 14;
      const g = nova('palpebra_' + s); g.save(); g.translate(0, -D);
      g.beginPath(); g.moveTo(x - 10, y - 14); g.lineTo(x + w + 10, y - 14); g.lineTo(x + w + 10, y + h + 6); g.quadraticCurveTo(cx, y + h + 20, x - 10, y + h + 6); g.closePath();
      g.save(); g.clip(); g.drawImage(corpoL, OX, OY); g.restore();
      g.strokeStyle = 'rgb(232,84,10)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 10, y + h + 6); g.quadraticCurveTo(cx, y + h + 20, x + w + 10, y + h + 6); g.stroke(); g.restore();
      pes['D_' + s] = D;
      const f = nova('fechado_' + s); f.strokeStyle = '#3B2620'; f.lineWidth = 13; f.lineCap = 'round'; f.beginPath(); f.moveTo(cx - w * 0.32, cy + 4); f.quadraticCurveTo(cx, cy + 26, cx + w * 0.32, cy + 4); f.stroke();
      const a = nova('alegre_' + s); a.strokeStyle = '#3B2620'; a.lineWidth = 15; a.lineCap = 'round'; a.beginPath(); a.moveTo(cx - w * 0.3, cy + 14); a.quadraticCurveTo(cx, cy - 40, cx + w * 0.3, cy + 14); a.stroke();
    }
    for (const n of ['olho-', 'pupila-', 'sob-']) { const q = loc(n + s); nova(n.replace('-', '_') + s).drawImage(im[n + s], OX + q[0], OY + q[1], q[2], q[3]); }
  }
  for (const n of Object.keys(im).filter((k) => k.startsWith('boca-'))) { const q = loc(n) || loc('boca-fechada'); nova(n.replace('-', '_')).drawImage(im[n], OX + q[0], OY + q[1], q[2], q[3]); }
  { const [bx, by, bw, bh] = bad.badalo; nova('badalo').drawImage(luz(im.badalo, 'badalo'), OX + bx, OY + by, bw, bh); }

  const ossos = esqueleto(pes), O = Object.fromEntries(ossos.map((b) => [b.nome, b]));

  // BRAÇOS: tubo de massinha + mão (mesmo desenho do app), com a raiz pintada com a pele do corpo
  for (const s of ['l', 'r']) {
    const b = O['braco_' + s], a = O['ante_' + s], k = 'aberta', tot = b.len + a.len;
    const [c, g] = tela(); g.translate(b.x, b.y); g.rotate(b.ang);
    if (s === 'l') g.scale(1, -1);                          // braço esquerdo da tela: espelho (polegar para cima nos dois)
    bracoTubo(g, tot, 0, { luz: s === 'l' ? [-0.3, 0.95] : [-0.3, -0.95], g0: G0, g1: 102 * 1.2 * MAO_K,   /* punho na grossura das mãos mais largas: a ponta esfumada da mão nunca fica sobrando pra fora */ ctrl: [tot / 2, 0] });
    // as mãos são TROCAS no osso da mão (12 formas de dedos, como num rig 2D profissional): cada uma numa camada
    for (const f of Object.keys(FORMAS)) { const [hc, hg] = tela(); hg.translate(b.x, b.y); hg.rotate(b.ang); if (s === 'l') hg.scale(1, -1); hg.translate(tot, 0); hg.scale(MAO_K, MAO_K); for (let i = 0; i < 3; i++) maoForma(hg, f, { vira: false, pop: 1 }); /* 3×: a ponta esfumada do antebraço da mão fica curta e firme, sem véu translúcido no punho */ cam[`mao_${s}_${f}`] = hc; }
    // solda: a pele estendida do corpo cobre a raiz e uma faixa macia em volta dela (some a "beirada" do corpo)
    // (só DENTRO do tubo: uma auréola fora dele apareceria como mancha quando o braço gira)
    const [sv, sg] = tela(); sg.drawImage(c, 0, 0); sg.globalCompositeOperation = 'destination-in';
    sg.drawImage(pesoSolda, 0, 0); sg.globalCompositeOperation = 'source-in'; sg.drawImage(peleExt, 0, 0);
    // a mão nunca recebe pele: apaga a solda além do punho
    sg.globalCompositeOperation = 'destination-out'; sg.save(); sg.translate(b.x, b.y); sg.rotate(b.ang); sg.fillRect(tot - 30, -400, 900, 800); sg.restore();
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.drawImage(sv, 0, 0);
    cam['braco_' + s] = c;
    // sombra que o braço faz no corpo (só a parte fora do corpo)
    const [sh, shg] = tela(); shg.drawImage(c, 0, 0); shg.drawImage(cam[`mao_${s}_${k}`], 0, 0); shg.globalCompositeOperation = 'destination-out'; shg.drawImage(pesoPele, 0, 0);
    const [s2, s2g] = tela(); s2g.drawImage(borra(sh, 8, 2), 0, 6); s2g.globalCompositeOperation = 'source-in'; s2g.fillStyle = 'rgba(120,38,0,.30)'; s2g.fillRect(0, 0, W, H);
    cam['sombra_' + s] = s2;
  }
  // sombra no chão
  { const g = nova('chao'), cx = OX + 386, cy = OY + 905; const q = g.createRadialGradient(cx, cy, 0, cx, cy, 300); q.addColorStop(0, 'rgba(70,25,0,.30)'); q.addColorStop(1, 'rgba(70,25,0,0)');
    g.save(); g.translate(cx, cy); g.scale(1, 0.16); g.translate(-cx, -cy); g.fillStyle = q; g.beginPath(); g.arc(cx, cy, 300, 0, Math.PI * 2); g.fill(); g.restore(); }

  /* ================= MALHAS E PESOS ================= */
  const pesoSino = (y) => {                                 // altura → pesos nos 3 ossos do sino (transição de 70px)
    const j1 = O.sino1.y, j2 = O.sino2.y, t1 = sm(j1 + 70, j1 - 70, y), t2 = sm(j2 + 70, j2 - 70, y);
    return [['sino0', 1 - t1], ['sino1', t1 * (1 - t2)], ['sino2', t1 * t2]];
  };
  const pSil = alfa(pesoPele);
  const dentroDoCorpo = (x, y) => { const xi = Math.round(x), yi = Math.round(y); return xi >= 0 && yi >= 0 && xi < W && yi < H ? pSil[yi * W + xi] / 255 : 0; };
  const proj = (o, x, y) => { const dx = x - o.x, dy = y - o.y, c = Math.cos(o.ang), s = Math.sin(o.ang); return [dx * c + dy * s, -dx * s + dy * c]; };
  const REGRA = {
    corpo: (x, y) => {
      const w = pesoSino(y);
      // (o corpo NÃO acompanha o braço: o ombro gira em volta do próprio centro, e o sino fica com a forma dele)
      return w;
    },
    braco: (s) => (x, y) => {
      const b = O['braco_' + s], a = O['ante_' + s], m = O['mao_' + s], [u] = proj(b, x, y);
      // atrás do ombro (dentro do corpo) a pele segue o corpo; dali pra fora o braço gira inteiro em volta do ombro
      // (o ombro é redondo: girar em volta do centro dele não abre "membrana" entre o braço e o corpo)
      const raiz = sm(22, -18, u) * Math.max(0.6, dentroDoCorpo(x, y));
      const tA = sm(b.len - 22, b.len + 22, u), tM = sm(b.len + a.len - 14, b.len + a.len + 16, u);
      const w = [['braco_' + s, (1 - tA)], ['ante_' + s, tA * (1 - tM)], ['mao_' + s, tM]].map(([n, v]) => [n, v * (1 - raiz)]);
      pesoSino(y).forEach(([n, v]) => w.push([n, v * raiz]));
      return w;
    },
    perna: (s) => (x, y) => { const p = O['perna_' + s], t = sm(p.y + p.len - 25, p.y + p.len + 25, y), r = sm(p.y + 30, p.y, y); return [['sino0', r], ['perna_' + s, (1 - t) * (1 - r)], ['pe_' + s, t * (1 - r)]]; },
    fixo: (n) => () => [[n, 1]],
  };
  const camadas = [
    // nome, canvas, passo da grade, regra de pesos, como desenhar
    ['chao', 'chao', 120, REGRA.fixo('raiz')],
    ['corpo', 'corpo', 22, REGRA.corpo],
    ['frente', 'frente', 22, REGRA.corpo],
    ['perna_l', 'perna_l', 14, REGRA.perna('l')], ['perna_r', 'perna_r', 14, REGRA.perna('r')],
    ['badalo', 'badalo', 30, REGRA.fixo('badalo')],
    ...['l', 'r'].flatMap((s) => [['olho_' + s, 'olho_' + s, 30, REGRA.fixo('olho_' + s)], ['pupila_' + s, 'pupila_' + s, 40, REGRA.fixo('pupila_' + s)], ['sob_' + s, 'sob_' + s, 30, REGRA.fixo('sob_' + s)],
      ['palpebra_' + s, 'palpebra_' + s, 30, REGRA.fixo('palpebra_' + s)], ['fechado_' + s, 'fechado_' + s, 30, REGRA.fixo('olho_' + s)], ['alegre_' + s, 'alegre_' + s, 30, REGRA.fixo('olho_' + s)]]),
    ...Object.keys(cam).filter((k) => k.startsWith('boca_')).map((k) => [k, k, 30, REGRA.fixo('boca')]),
    ['sombra_l', 'sombra_l', 14, REGRA.braco('l')], ['sombra_r', 'sombra_r', 14, REGRA.braco('r')],
    ['braco_l', 'braco_l', 10, REGRA.braco('l')], ['braco_r', 'braco_r', 10, REGRA.braco('r')],
    // mão esquerda = espelho da direita: usa os MESMOS pixels do atlas (só a malha é espelhada) → metade da memória
    ...['l', 'r'].flatMap((s) => Object.keys(FORMAS).map((f) => [`mao_${s}_${f}`, `mao_${s}_${f}`, 16, REGRA.braco(s), s === 'l' ? `mao_r_${f}` : null])),
  ];

  // ATLAS: recorta cada camada no que tem desenho e empacota em prateleiras
  const pedacos = camadas.filter((q) => !q[4]).map(([nome, cv, passo, regra]) => {
    const c = cam[cv], a = alfa(c); let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (a[y * W + x] > 2) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    x0 = Math.max(0, x0 - 2); y0 = Math.max(0, y0 - 2); x1 = Math.min(W - 1, x1 + 2); y1 = Math.min(H - 1, y1 + 2);
    return { nome, c, a, passo, regra, x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
  });
  const AW = 2048, PAD = 12; let ax = 0, ay = 0, lh = 0;  // folga entre peças: as reduções (mipmap) não misturam vizinhas
  [...pedacos].sort((p, q) => q.h - p.h).forEach((p) => { if (ax + p.w + PAD > AW) { ax = 0; ay += lh + PAD; lh = 0; } p.ax = ax; p.ay = ay; ax += p.w + PAD; lh = Math.max(lh, p.h); });
  const AH = 1 << Math.ceil(Math.log2(ay + lh + PAD));
  const [atlas, atg] = tela(AW, AH);
  pedacos.forEach((p) => atg.drawImage(p.c, p.x0, p.y0, p.w, p.h, p.ax, p.ay, p.w, p.h));

  // MALHA: grade sobre cada camada, só nas células com desenho (com 1 célula de folga para a borda suave)
  const idx = Object.fromEntries(ossos.map((b, i) => [b.nome, i]));
  const porNome = Object.fromEntries(pedacos.map((p) => [p.nome, p]));
  const espelho = (() => { const R = O.braco_r, Lb = O.braco_l, cr = Math.cos(R.ang), sr = Math.sin(R.ang), cl = Math.cos(Lb.ang), sl = Math.sin(Lb.ang);
    return (x, y) => { const dx = x - R.x, dy = y - R.y, u = dx * cr + dy * sr, w = -(-dx * sr + dy * cr); return [Lb.x + u * cl - w * sl, Lb.y + u * sl + w * cl]; }; })();
  const lista = camadas.map(([nome, , passo, regra, de]) => (de ? { ...porNome[de], nome, regra, passo, mapa: espelho } : porNome[nome]));
  const malhas = lista.map((p) => {
    const n = p.passo, cx = Math.ceil(p.w / n), cy = Math.ceil(p.h / n), usa = new Uint8Array(cx * cy);
    for (let j = 0; j < cy; j++) for (let i = 0; i < cx; i++) {
      let tem = false; for (let y = j * n; y < Math.min(p.h, (j + 1) * n) && !tem; y += 2) for (let x = i * n; x < Math.min(p.w, (i + 1) * n); x += 2) if (p.a[(p.y0 + y) * W + p.x0 + x] > 2) { tem = true; break; }
      usa[j * cx + i] = tem;
    }
    const cel = new Uint8Array(cx * cy); for (let j = 0; j < cy; j++) for (let i = 0; i < cx; i++) if (usa[j * cx + i]) for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const ii = i + di, jj = j + dj; if (ii >= 0 && jj >= 0 && ii < cx && jj < cy) cel[jj * cx + ii] = 1; }
    const vid = new Map(), v = [], uv = [], w = [], t = [];
    const vert = (i, j) => {
      const k = j * (cx + 1) + i; if (vid.has(k)) return vid.get(k);
      const lx = Math.min(p.w, i * n), ly = Math.min(p.h, j * n), [x, y] = p.mapa ? p.mapa(p.x0 + lx, p.y0 + ly) : [p.x0 + lx, p.y0 + ly];
      const ws = p.regra(x, y).filter(([, val]) => val > 0.002).sort((A, B) => B[1] - A[1]).slice(0, 4), sum = ws.reduce((s, [, val]) => s + val, 0) || 1;
      v.push(x, y); uv.push((p.ax + lx) / AW, (p.ay + ly) / AH); w.push(ws.map(([nome, val]) => [idx[nome], +(val / sum).toFixed(4)]));
      vid.set(k, v.length / 2 - 1); return v.length / 2 - 1;
    };
    for (let j = 0; j < cy; j++) for (let i = 0; i < cx; i++) if (cel[j * cx + i]) { const a = vert(i, j), b = vert(i + 1, j), c = vert(i + 1, j + 1), d = vert(i, j + 1); t.push(a, b, c, a, c, d); }
    return { nome: p.nome, v, uv, w, t };
  });
  return { atlas, modelo: { versao: 1, quadro: [W, H], corpo: [OX, OY], atlas: [AW, AH], ossos: ossos.map(({ nome, pai, x, y, ang, len }) => ({ nome, pai, x: +x.toFixed(2), y: +y.toFixed(2), ang: +ang.toFixed(5), len: +len.toFixed(2) })), malhas, boca: bad.boca, palpebra: { l: pes.D_l, r: pes.D_r } } };
}
