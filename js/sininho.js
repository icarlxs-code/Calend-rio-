import { executarSequencia } from './repertorio.js';
/* Sininho — boneco montado com as PEÇAS desenhadas (assets/mascot/rig): corpo, olhos, pupilas, sobrancelhas,
   bocas, braços (pendurado / levantado / aberto) e pés. As posições e o jeito de se mexer foram medidos quadro a
   quadro nos vídeos de referência:
   - pose a pose: o corpo muda de inclinação (~1,8°) em ~0,5 s e SEGURA a pose 0,8–2 s (nada de balanço contínuo);
   - respiração quase invisível (0,5%); piscada rápida (~80 ms fechando, ~120 ms abrindo), às vezes dupla;
   - aceno: braço sobe rápido, a mão balança ±7° a ~4,5 Hz por ~1 s, corpo inclina para o lado oposto;
   - movimento secundário: o rosto chega atrasado em relação ao corpo, braços e pés passam do ponto e voltam (molas).
   Cada parte é um canal com mola (frequência + amortecimento), desenhado em canvas a cada quadro da tela (60/120 Hz). */
import { PALMA, gorroNatal } from './roupas.js';
import { natalAtivo, PIADAS_NATAL, falasNatal } from './natal.js';
import { bracoTubo, maoLivre, maoSegura, palmaDe, pegaDe, inclDe, carregaMaos, temMao, alcance, maoForma, pegaNoPunho, formaDaPega, betaDe, grossuraPunho } from './mao.js';
import { esc } from './utils.js';
import { Lembra, pegaGuardaChuva, curva, carregaVivo, pivoDaMao, fechamentoDaMao } from './lembra/vivo.js';
import { carregaOriginal, retargetArm } from './lembra/original.js';
import { faceNatural } from './lembra/face-natural.js';
import { BOCAS, olhosDoRig, inerciaDoRosto } from './lembra/atuacao.js';

/* O ator usa a própria pintura aprovada. O Canvas de reserva usa a
   mesma arte enquanto a GPU se recupera ou está indisponível. */
const VIVO_OFS = [595.6, 106.8];
let VIVO = null, vivoP = null, VIVO_WEBGL = false;
const VIVO_GPU = typeof document !== 'undefined' ? document.createElement('canvas') : null;
const VIVO_RESERVA = VIVO_GPU ? document.createElement('canvas') : null;
let VIVO_CV = VIVO_GPU, reservaP = null;
const baseOriginal = () => new URL('../assets/mascot/original/', import.meta.url).href;
const redesenha = () => { RIGS.forEach((r) => { if (r.sleeping) r.wake(); }); kick(); };
function usaReserva(){
  reservaP ||= carregaOriginal(VIVO_RESERVA, baseOriginal(), true);
  return reservaP.then(({gpu}) => {
    if (!VIVO_WEBGL) { VIVO = gpu; VIVO_CV = VIVO_RESERVA; redesenha(); }
  });
}
function vivoPronto(){
  if(vivoP || !VIVO_GPU)return vivoP;
  vivoP = carregaVivo(VIVO_GPU, new URL('../assets/mascot/vivo/', import.meta.url).href).then((gpu) => {
    VIVO = gpu; VIVO_CV = VIVO_GPU; VIVO_WEBGL = true; redesenha();
  }).catch(() => usaReserva()).catch((e)=>{VIVO=false;console.warn('lembra vivo',e);});
  return vivoP;
}
if(VIVO_GPU){
  VIVO_GPU.addEventListener('webglcontextlost', (e) => { e.preventDefault(); VIVO_WEBGL=false; VIVO=false; usaReserva().catch(()=>{}); });
  VIVO_GPU.addEventListener('webglcontextrestored', () => { vivoP=null; vivoPronto(); });
}

/* DEDOS SEGURANDO (no estilo do Lembra novo): a palma do punho fica atrás do objeto (desenhada pelo vivo.js) e os
   quatro dedos + o polegar passam POR CIMA do cabo/alça/borda, enrolados nele. Eixo local: o cabo corre em y,
   +x aponta pra longe do corpo. w = grossura do que é segurado (unidades do desenho). */
function dedosSegura(c, { w = 12, lado = 1, borda = false } = {}) {
  const INK = '#5A2308', hw = w / 2;
  // dedos atravessam o cabo inteiro; na borda (copo, celular) só pegam a beirada
  const x0 = borda ? -hw - 14 : -hw - 16, x1 = borda ? -hw + 30 : hw + 18, H = 17, ys = [-26, -9, 8, 25];
  c.save(); c.scale(lado, 1);
  c.fillStyle = 'rgba(70,25,0,.22)'; c.beginPath(); c.roundRect(x0 + 2, ys[0] - H / 2 + 4, x1 - x0, ys[3] - ys[0] + H, 9); c.fill(); // sombra no objeto
  ys.forEach((y, i) => {
    const enc = i === 3 ? 6 : i === 0 ? 3 : 0, a = x0 + enc, b = x1 - enc;
    const g = c.createLinearGradient(0, y - H / 2, 0, y + H / 2); g.addColorStop(0, '#FF9A4D'); g.addColorStop(0.55, '#F2741F'); g.addColorStop(1, '#C9520E');
    c.fillStyle = g; c.strokeStyle = INK; c.lineWidth = 2.6;
    c.beginPath(); c.roundRect(a, y - H / 2, b - a, H, H / 2); c.fill(); c.stroke();
    // unha/ponta virando pra dentro (lado do corpo) e dobrinha da junta
    c.lineWidth = 1.8; c.beginPath(); c.moveTo(a + 7, y - H / 2 + 4); c.quadraticCurveTo(a + 3, y, a + 7, y + H / 2 - 4); c.stroke();
    c.strokeStyle = 'rgba(90,35,8,.45)'; c.beginPath(); c.moveTo((a + b) / 2 + 4, y - H / 2 + 4); c.lineTo((a + b) / 2 + 4, y + H / 2 - 4); c.stroke();
    c.fillStyle = 'rgba(255,230,200,.45)'; c.beginPath(); c.ellipse((a + b) / 2, y - H / 4, (b - a) * 0.28, 2.6, 0, 0, Math.PI * 2); c.fill();
  });
  // polegar: por cima, do lado de fora, apontando pro corpo
  const tg = c.createLinearGradient(0, -48, 0, -26); tg.addColorStop(0, '#FF9A4D'); tg.addColorStop(1, '#D95E12');
  c.fillStyle = tg; c.strokeStyle = INK; c.lineWidth = 2.6;
  c.beginPath(); c.ellipse((x0 + x1) / 2 + 4, ys[0] - H / 2 - 4, (x1 - x0) * 0.42, 10, -0.08, 0, Math.PI * 2); c.fill(); c.stroke();
  c.restore();
}

const PINCA_VIVO = { oi: 'solta', relax: 'solta', soco: 'punho', tchau: 'tchau', aberta: 'aberta', aponta: 'aponta', joinha: 'joinha', paz: 'paz' };
const faixa = (x, a, b) => Math.max(a, Math.min(b, x));
const suave = (x) => { const k = faixa(x, 0, 1); return k * k * (3 - 2 * k); };

const COMPAT = new URL('../assets/mascot/refinado/', import.meta.url).href;
const R = (() => { try { return new URL('../assets/mascot/rig/', import.meta.url).href; } catch { return 'assets/mascot/rig/'; } })(); // funciona no app e em qualquer página (ex.: /conheca/)
const VIEW = { x: 400, y: -40, w: 1160, h: 1080 };         // área do desenho (espaço das peças)
const RAIZ = 118; // raio da raiz do braço que fica "dentro" do corpo
const VIEWG = { x: 238, y: -230, w: 1500, h: 1310 };                              // quadro folgado (com roupa e objetos na mão)
const FEET = [965, 1009];                                  // ponto de apoio (inclinação e achatamento)
const SKIN = 'rgb(253,109,21)', SKIN_EDGE = 'rgb(232,84,10)', INK = '#3B2620';
const SH = { l: [668, 612], r: [1272, 620] };              // ombros: por dentro da borda do sino (medido no vídeo: o braço nasce atrás do corpo)
const ARM = {                                              // peça, ponto de encaixe (fração da peça) e ângulo de descanso
  'baixo-l': [0.66, 0.1], 'baixo-r': [0.34, 0.1], 'cima-l': [0.72, 0.9], 'cima-r': [0.28, 0.9], 'aberto-l': [0.85, 0.75], 'aberto-r': [0.15, 0.75],
};
const PARTS = ['corpo', 'olho-l', 'olho-r', 'pupila-l', 'pupila-r', 'sob-l', 'sob-r', 'pe-l', 'pe-r',
  ...['fechada', 'aberta', 'riso', 'a', 'e', 'o', 'oo', 'beijo', 'tristinha', 'choro', 'grito', 'lingua', 'dentes', 'cerrado', 'canto'].map((m) => 'boca-' + m),
  'braco-baixo-l', 'braco-baixo-r', 'braco-cima-l', 'braco-cima-r', 'braco-aberto-l', 'braco-aberto-r'];

/* ---------- carregamento (uma vez para todos) ---------- */
let LAY = null, IMG = null, loading = null, BAD = null, LUZ = {};
/* ILUMINAÇÃO (feita uma vez, na hora de carregar): luz de cima/esquerda, sombra de forma no lado oposto,
   oclusão na boca do sino e um contorno de luz quente no lado da sombra. Só dentro do desenho de cada peça
   (nada vaza para fora) e sem estourar o laranja. */
function pintaLuz(i, tipo) {
  if (!i || !i.naturalWidth || typeof document === 'undefined') return null;
  const w = i.naturalWidth, h = i.naturalHeight, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d'); g.drawImage(i, 0, 0); g.globalCompositeOperation = 'source-atop';
  const rad = (x, y, r, c0, c1) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(0, 0, w, h); };
  const lin = (x0, y0, x1, y1, stops) => { const q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => q.addColorStop(o, c)); g.fillStyle = q; g.fillRect(0, 0, w, h); };
  if (tipo === 'corpo') {
    lin(0, 0, w, 0, [[0, 'rgba(255,214,150,0)'], [0.55, 'rgba(150,40,0,0)'], [1, 'rgba(140,36,0,.26)']]);          // sombra de forma (lado direito)
    lin(0, h * 0.62, 0, h, [[0, 'rgba(120,28,0,0)'], [0.75, 'rgba(120,28,0,.20)'], [1, 'rgba(110,24,0,.30)']]);     // oclusão perto da boca
    rad(w * 0.33, h * 0.30, w * 0.48, 'rgba(255,236,200,.30)', 'rgba(255,236,200,0)');                             // luz principal
    rad(w * 0.30, h * 0.20, w * 0.13, 'rgba(255,250,235,.22)', 'rgba(255,250,235,0)');                             // brilho (reflexo suave)
    rad(w * 1.02, h * 0.52, w * 0.30, 'rgba(255,180,110,.16)', 'rgba(255,180,110,0)');                             // luz de contorno quente
    rad(w * 0.5, h * 0.17, w * 0.16, 'rgba(120,30,0,.14)', 'rgba(120,30,0,0)');                                    // oclusão sob a alça
  } else if (tipo === 'badalo') {
    lin(0, 0, w, 0, [[0, 'rgba(255,220,170,.22)'], [0.5, 'rgba(0,0,0,0)'], [1, 'rgba(120,30,0,.30)']]);
    lin(0, 0, 0, h, [[0, 'rgba(90,18,0,.45)'], [0.35, 'rgba(90,18,0,0)']]);                                       // a parte de cima fica na sombra do sino
  } else {
    lin(0, 0, 0, h, [[0, 'rgba(255,230,190,.20)'], [0.5, 'rgba(0,0,0,0)'], [1, 'rgba(120,28,0,.26)']]);
  }
  return cv;
}
function iluminaPecas(imgs) {
  const L = {};
  try {
    L.corpo = pintaLuz(imgs['corpo-liso'] && imgs['corpo-liso'].naturalWidth ? imgs['corpo-liso'] : imgs.corpo, 'corpo');
    L.badalo = pintaLuz(imgs.badalo, 'badalo');
    for (const n of ['braco-baixo-l', 'braco-baixo-r', 'braco-cima-l', 'braco-cima-r', 'braco-aberto-l', 'braco-aberto-r', 'pe-l', 'pe-r']) L[n] = pintaLuz(imgs[n], 'membro');
  } catch { /* sem canvas: fica o desenho original */ }
  return L;
}
/* a luz vira IMAGEM comum: o iPhone apaga telas (canvas) guardadas quando falta memória, e aí o corpo sumia
   (sobravam olhos e pés). Imagem decodificada ele recarrega sozinho. Se algo falhar, fica o desenho original. */
async function emImagens(L) {
  const o = {};
  await Promise.all(Object.entries(L).map(async ([k, cv]) => {
    if (!cv) return;
    try { const i = new Image(); i.src = cv.toDataURL('image/png'); await i.decode(); if (i.naturalWidth) o[k] = i; } catch { /* fica sem luz nessa peça */ }
  }));
  return o;
}
function load() {
  if (loading) return loading;
  loading = fetch(R + 'layout.json').then((r) => r.json()).then(async (lay) => {
    LAY = lay;
    const imgs = {};
    const maos = carregaMaos();
    await Promise.all(PARTS.map((p) => new Promise((res) => { const i = new Image(); i.onload = i.onerror = () => res(); i.src = `${R}${p}.webp`; imgs[p] = i; })));
    // Canvas sem WebGL usa a mesma silhueta, olhos e arcos do desenho novo.
    // Os arquivos antigos ficam disponíveis como reserva offline/instalação.
    const fontes = { corpo: 'corpo', 'olho-l': 'olho', 'olho-r': 'olho',
      'pupila-l': 'pupila', 'pupila-r': 'pupila', 'sob-l': 'sob-l', 'sob-r': 'sob-r' };
    const copias = {};
    await Promise.all(Object.entries(fontes).map(async ([key, file]) => {
      copias[file] ||= new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = COMPAT + file + '.webp'; });
      const atual = await copias[file]; if (atual) imgs[key] = atual;
    }));
    const corpoNovo = imgs.corpo !== null && imgs.corpo === await copias.corpo;
    if (corpoNovo) Object.assign(LAY, {
      'olho-l': [743.6, 357.8, 230, 216], 'olho-r': [985.6, 357.8, 230, 216],
      'pupila-l': [828.6, 400.8, 130, 132], 'pupila-r': [1000.6, 400.8, 130, 132],
      'sob-l': [773.6, 272, 146, 80], 'sob-r': [1039.6, 272, 146, 80],
    });
    await Promise.all(Object.values(imgs).map((i) => (i.decode ? i.decode().catch(() => {}) : 0)));
    await Promise.all(['corpo-liso', 'badalo'].map((p) => new Promise((res) => { const i = new Image(); i.onload = i.onerror = () => res(); i.src = `${R}${p}.webp`; imgs[p] = i; })));
    if (corpoNovo) imgs['corpo-liso'] = imgs.corpo;
    try {
      BAD = await (await fetch(R + 'badalo.json')).json();
      if (corpoNovo) BAD.boca = [384, 703, 345, 55];
    } catch { BAD = null; }
    const acesas = iluminaPecas(imgs);
    if (corpoNovo) delete acesas.corpo;
    LUZ = await emImagens(acesas);
    if (corpoNovo) LUZ.corpo = imgs.corpo; // a luz já está desenhada no novo torso
    await maos;
    IMG = imgs;
  }).catch(() => { loading = null; });
  return loading;
}

const lerpN = (a, b, k) => a + (b - a) * k;
const lerpR = (n, a, k) => (a && k > 0 ? n.map((v, i) => v + (a[i] - v) * k) : n);
const kOf = (X, f) => (X.abs && X.abs.k && X.abs.k[f]) || 0;
const aOf = (X, f) => (X.abs && X.abs.a && X.abs.a[f] != null ? X.abs.a[f] : 1);
/* ---------- mola ---------- */
class Spring {
  constructor(v, f = 2, z = 0.7, o = null) { this.o = o; this.v = v; this._t = v; this._vel = 0; this.set(f, z); }
  // mexer no alvo ou na velocidade (de dentro ou de fora, ex.: abertura e arrasto) acorda o boneco que estava "dormindo"
  get t() { return this._t; } set t(x) { this._t = x; if (this.o && this.o.sleeping) this.o.wake(); }
  get vel() { return this._vel; } set vel(x) { this._vel = x; if (this.o && this.o.sleeping) this.o.wake(); }
  set(f, z) { this.f = f; this.z = z; const w = 2 * Math.PI * f; this.k = w * w; this.c = 2 * z * w; return this; }
  step(dt) { const a = this.k * (this._t - this.v) - this.c * this._vel; this._vel += a * dt; this.v += this._vel * dt; }
  calma() { return Math.abs(this._t - this.v) < 0.01 && Math.abs(this._vel) < 0.01; }
}

/* ---------- emoções (alvos de cada canal) ---------- */
const EMO = {
  atento: { lid: 0.12, happy: 0, brow: [6,-4,1], mouth: 'fechada', arms: ['baixo',5,'cima',12], amp: 0.55, breath: 3.6, look: [22,-5] },
  feliz: { lid: 0, happy: 0, brow: [-4, 4, -8], mouth: 'fechada', arms: ['baixo', 12, 'baixo', -12], amp: 1, breath: 3.2 },
  acena: { lid: 0, happy: 0, brow: [0, 0, -6], mouth: 'aberta', arms: ['baixo', 12, 'baixo', -12], amp: 1, breath: 3.2, loop: 'tchau' },
  comemora: { lid: 0, happy: 1, brow: [-6, 6, -16], mouth: 'riso', arms: ['aberto', 24, 'aberto', -24], amp: 0.6, breath: 2.4, loop: 'pulo', enf: 'confete' },
  danca: { lid: 0, happy: 1, brow: [0, 0, -8], mouth: 'riso', arms: ['aberto', 10, 'aberto', -10], amp: 0, breath: 2.4, loop: 'danca' },
  amor: { lid: 0, happy: 1, brow: [-6, 6, -10], mouth: 'fechada', arms: ['baixo', 4, 'baixo', -4], amp: 1.6, breath: 2.8, blush: 1, enf: 'coracoes' },
  sono: { lid: 0.62, happy: 0, brow: [0, 0, 10], mouth: 'o', arms: ['baixo', 6, 'baixo', -6], amp: 0.5, breath: 4.6, look: [0, 10], loop: 'cochilo' },
  calmo: { lid: 0.95, happy: 0, brow: [-4, 4, 4], mouth: 'fechada', enf: 'vento', arms: ['baixo', 5, 'baixo', -5], amp: 0.8, breath: 3.7 },
  cansado: { lid: 0.55, happy: 0, brow: [-12, 12, 8], mouth: 'o', enf: 'zzz', arms: ['baixo', 0, 'baixo', 0], amp: 0.6, breath: 4.2, look: [0, 5], sag: 0.015 },
  sonolento: { lid: 0.5, happy: 0, brow: [-6, 6, 8], mouth: 'fechada', arms: ['baixo', 2, 'baixo', -2], amp: 0.5, breath: 4.6, look: [0, 8], sag: 0.02 },
  desconfiado: { lid: 0.42, happy: 0, brow: [14, -4, 8, -6], mouth: 'fechada', enf: 'duvida', arms: ['baixo', 0, 'baixo', 0], amp: 0.6, breath: 3.4, look: [18, 4], lean: -2.5 },
  triste: { lid: 0.08, happy: 0, brow: [-18, 18, 0], mouth: 'tristinha', fx: 'umido', arms: ['baixo', -2, 'baixo', 2], amp: 0.5, breath: 4, look: [0, -8], sag: 0.03 },
  bravo: { lid: 0.3, happy: 0, brow: [40, -40, 30], mouth: 'cerrado', pupil: 0.82, enf: 'raiva', arms: ['baixo', 22, 'baixo', -22], amp: 0, breath: 1.4, loop: 'tremer' },
  tonto: { lid: 0.3, happy: 0, brow: [8, 12, 4, -8], mouth: 'fechada', arms: ['baixo', 6, 'baixo', -2], amp: 0, breath: 3, sag: 0.02 },
  surpreso: { lid: 0, happy: 0, brow: [-6, 6, -34], mouth: 'oo', enf: 'susto', arms: ['aberto', 8, 'aberto', -8], amp: 0.4, breath: 2.6, pupil: 0.82 },
  // olhos especiais (como nas folhas de expressão): coração, cifrão, estrela, espiral, óculos e choro
  apaixonado: { lid: 0, happy: 0, brow: [-10, 10, -14], mouth: 'riso', arms: ['baixo', 6, 'baixo', -6], amp: 1.4, breath: 2.6, blush: 1, fx: 'coracao', enf: 'coracoes' },
  rico: { lid: 0, happy: 0, brow: [0, 0, -12], mouth: 'riso', arms: ['aberto', 14, 'aberto', -14], amp: 0.8, breath: 2.4, fx: 'cifrao' },
  estrelado: { lid: 0, happy: 0, brow: [0, 0, -16], mouth: 'riso', arms: ['aberto', 22, 'aberto', -22], amp: 0.6, breath: 2.2, fx: 'estrela' },
  descolado: { lid: 0, happy: 0, brow: [0, 0, -4], mouth: 'fechada', arms: ['baixo', 10, 'baixo', -10], amp: 0.8, breath: 3, fx: 'oculos', lean: 2 },
  zonzo: { lid: 0.1, happy: 0, brow: [8, 12, 4, -8], mouth: 'fechada', arms: ['baixo', 6, 'baixo', -2], amp: 0, breath: 3, sag: 0.02, fx: 'espiral' },
  chorando: { lid: 0, happy: 1, brow: [-22, 22, 4], mouth: 'choro', lagrima: true, arms: ['baixo', -2, 'baixo', 2], amp: 0.5, breath: 3.4, look: [0, -6], sag: 0.03, fx: 'lagrima' },
  // novas reações (folhas de expressão): nervoso (suor + boca ondulada), esforço (><), nocaute (X), nojo, medo, confiante, dúvida
  nervoso: { lid: 0.05, happy: 0, brow: [-20, 20, -6], mouth: 'fechada', boca: 'onda', arms: ['baixo', 2, 'baixo', -2], amp: 0.5, breath: 2, pupil: 0.78, enf: 'suor', loop: 'tremer' },
  esforco: { lid: 0, happy: 0, brow: [30, -30, 18], mouth: 'dentes', fx: 'aperta', arms: ['baixo', 16, 'baixo', -16], amp: 0, breath: 1.6, enf: 'suor', loop: 'tremer' },
  nocaute: { lid: 0, happy: 0, brow: [-14, 14, 2], mouth: 'o', fx: 'xis', arms: ['baixo', -4, 'baixo', 4], amp: 0, breath: 3.6, sag: 0.04 },
  nojo: { lid: 0.35, happy: 0, brow: [26, -10, 14, -4], mouth: 'fechada', boca: 'onda', arms: ['baixo', 0, 'baixo', 0], amp: 0.4, breath: 3, look: [-16, 6], lean: -2 },
  medo: { lid: 0, happy: 0, brow: [-26, 26, -22], mouth: 'oo', pupil: 0.62, enf: 'suor', arms: ['baixo', 4, 'baixo', -4], amp: 0, breath: 1.2, loop: 'tremer', lean: -1 },
  confiante: { lid: 0.28, happy: 0, brow: [8, -6, -4, -14], mouth: 'canto', arms: ['baixo', 10, 'baixo', -10], amp: 0.8, breath: 3.2, lean: 1.5, look: [6, 0] },
  duvida: { lid: 0.12, happy: 0, brow: [16, -12, 8, -18], mouth: 'canto', enf: 'duvida', arms: ['baixo', 2, 'baixo', -2], amp: 0.6, breath: 3.4, look: [14, -10] },
  emocionado: { lid: 0, happy: 0, brow: [-16, 16, -4], mouth: 'riso', arms: ['baixo', 8, 'baixo', -8], amp: 1, breath: 2.8, blush: 1, fx: 'brilho', lagrima: true, enf: 'brilhos' },
};
/* desenha o símbolo no lugar da pupila (o olho continua piscando e acompanhando o olhar) */
function simbolo(c, fx, x, y, k, t) {
  c.save(); c.translate(x, y); c.scale(k, k);
  if (fx === 'coracao') { const p = 1 + Math.sin(t * 7) * 0.08; c.scale(p, p); c.fillStyle = '#E8142B'; c.beginPath(); c.moveTo(0, 34); c.bezierCurveTo(-66, -4, -40, -62, 0, -26); c.bezierCurveTo(40, -62, 66, -4, 0, 34); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-22, -22, 9, 6, -0.6, 0, Math.PI * 2); c.fill(); }
  else if (fx === 'umido') {                                    // olhos marejados: pupila grande, úmida, com brilhos grandes
    c.fillStyle = '#2B1A12'; c.beginPath(); c.arc(0, 0, 58, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(120,170,255,.35)'; c.beginPath(); c.ellipse(0, 34, 46, 18, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(-20, -22, 19, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(18, 12, 9, 0, Math.PI * 2); c.fill();
  } else if (fx === 'brilho') {                                   // olhos brilhando (encantado/amor): pupila grande e úmida, cheia de brilhos que cintilam
    c.fillStyle = '#2B1A12'; c.beginPath(); c.arc(0, 0, 56, 0, Math.PI * 2); c.fill();
    const g = c.createRadialGradient(0, 18, 4, 0, 18, 56); g.addColorStop(0, 'rgba(255,120,160,.55)'); g.addColorStop(1, 'rgba(255,120,160,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 56, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(-18, -20, 17, 0, Math.PI * 2); c.fill(); c.beginPath(); c.arc(16, 14, 8, 0, Math.PI * 2); c.fill();
    const tw = 0.6 + 0.4 * Math.abs(Math.sin(t * 3.2)); c.save(); c.translate(20, -24); c.scale(tw, tw); c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? 4 : 13; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.restore();
  } else if (fx === 'cifrao') { c.fillStyle = '#1F9D55'; c.beginPath(); c.arc(0, 0, 50, 0, Math.PI * 2); c.fill(); c.fillStyle = '#fff'; c.font = '900 72px Nunito, system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', 0, 4); }
  else if (fx === 'estrela') { c.rotate(Math.sin(t * 3) * 0.15); c.fillStyle = '#2B1A12'; c.beginPath(); c.arc(0, 0, 52, 0, Math.PI * 2); c.fill(); c.fillStyle = '#FFC21A'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, rr = i % 2 ? 12 : 42; c.lineTo(Math.sin(a) * rr, -Math.cos(a) * rr); } c.closePath(); c.fill(); }
  else if (fx === 'espiral') { c.rotate(t * 5); c.strokeStyle = '#2B1A12'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); for (let a = 0; a < Math.PI * 5; a += 0.2) { const rr = 4 + a * 3.1; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.stroke(); }
  c.restore();
}
/* ENFEITES do sentimento, em volta da cabeça (como nas folhas de expressão): veia e fumaça de raiva, zzz de sono,
   interrogação, corações, brilhos, confete, ventinho de calma e risquinhos de susto/alegria. Tudo animado. */
function estrela4(c, x, y, r) { c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 - Math.PI / 2, rr = i % 2 ? r * 0.28 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); }
function coracao(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); c.beginPath(); c.moveTo(0, 34); c.bezierCurveTo(-66, -4, -40, -62, 0, -26); c.bezierCurveTo(40, -62, 66, -4, 0, 34); c.fill(); c.restore(); }
function enfeite(c, tipo, t) {
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  c.translate(965, 380); c.scale(1.4, 1.4); c.translate(-965, -380); // maiores, para ler bem no tamanho do app
  const ciclo = (v) => v - Math.floor(v);
  if (tipo === 'raiva') {
    const p = 1 + Math.sin(t * 9) * 0.12;                                     // veia pulsando na testa
    c.save(); c.translate(1150, 300); c.scale(p, p); c.strokeStyle = '#D91E2E'; c.lineWidth = 15;
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.beginPath(); c.moveTo(sx * 10, sy * 34); c.quadraticCurveTo(sx * 10, sy * 10, sx * 34, sy * 10); c.stroke(); }
    c.restore();
    for (const [x, d] of [[650, -1], [1290, 1]]) for (let i = 0; i < 2; i++) {   // fumacinha saindo dos dois lados
      const k = ciclo(t * 0.9 + i * 0.5), a = Math.sin(k * Math.PI);
      c.globalAlpha = a * 0.9; c.fillStyle = '#F4EDE8'; c.strokeStyle = 'rgba(120,90,70,.5)'; c.lineWidth = 5;
      const cx = x + d * k * 60, cy = 330 - k * 110, r = 26 + k * 20;
      for (const [ox, oy, rr] of [[0, 0, 1], [-r * 0.8, r * 0.3, 0.7], [r * 0.8, r * 0.3, 0.7]]) { c.beginPath(); c.arc(cx + ox, cy + oy, r * rr, 0, Math.PI * 2); c.fill(); c.stroke(); }
    }
  } else if (tipo === 'suor') {                                    // gota de suor escorrendo da testa
    const k = ciclo(t * 0.55), y = 250 + k * 120;
    c.globalAlpha = Math.min(1, (1 - k) * 2.5);
    c.fillStyle = '#7CCBFF'; c.strokeStyle = '#2E8BD6'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(1235, y - 52); c.quadraticCurveTo(1268, y - 6, 1262, y + 12); c.arc(1235, y + 12, 27, 0, Math.PI); c.quadraticCurveTo(1202, y - 6, 1235, y - 52); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(1225, y + 4, 7, 11, 0.3, 0, Math.PI * 2); c.fill();
  } else if (tipo === 'zzz') {
    c.fillStyle = '#3A2418'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 0; i < 3; i++) { const k = ciclo(t * 0.35 + i / 3); c.globalAlpha = Math.sin(k * Math.PI); c.font = `900 ${50 + k * 40}px Nunito, system-ui, sans-serif`; c.fillText('z', 1250 + k * 90, 300 - k * 200); }
  } else if (tipo === 'duvida') {
    c.fillStyle = '#3A2418'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 150px Nunito, system-ui, sans-serif';
    c.save(); c.translate(1330, 210 + Math.sin(t * 2.4) * 10); c.rotate(0.18 + Math.sin(t * 1.7) * 0.08); c.fillText('?', 0, 0); c.restore();
  } else if (tipo === 'coracoes') {
    c.fillStyle = '#E8142B';
    for (let i = 0; i < 3; i++) { const k = ciclo(t * 0.32 + i / 3); c.globalAlpha = Math.sin(k * Math.PI); coracao(c, 1260 + Math.sin(k * 6 + i) * 26 + i * 22, 320 - k * 240, 0.55 + 0.25 * Math.sin(k * Math.PI)); }
  } else if (tipo === 'brilhos') {
    c.fillStyle = '#FFC21A';
    [[1290, 170, 46, 0], [1350, 280, 30, 0.7], [640, 210, 26, 1.4]].forEach(([x, y, r, f]) => { c.globalAlpha = 0.55 + 0.45 * Math.abs(Math.sin(t * 2.6 + f)); estrela4(c, x, y, r * (0.8 + 0.25 * Math.abs(Math.sin(t * 2.6 + f)))); });
  } else if (tipo === 'confete') {
    const cores = ['#2F80ED', '#27AE60', '#F2C94C', '#EB5757', '#FF8A3D'];
    for (let i = 0; i < 12; i++) { const k = ciclo(t * 0.45 + i * 0.083), x = 600 + ((i * 97) % 740), y = 40 + k * 330; c.globalAlpha = Math.min(1, (1 - k) * 2); c.fillStyle = cores[i % 5]; c.save(); c.translate(x + Math.sin(t * 3 + i) * 20, y); c.rotate(t * 4 + i); c.fillRect(-14, -6, 28, 12); c.restore(); }
  } else if (tipo === 'vento') {
    c.strokeStyle = 'rgba(120,90,70,.55)'; c.lineWidth = 9; const k = ciclo(t * 0.4); c.globalAlpha = Math.sin(k * Math.PI);
    c.save(); c.translate(1300 + k * 30, 420); c.beginPath(); for (let a = 0; a < Math.PI * 3.2; a += 0.15) { const r = 8 + a * 9; c.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.7); } c.stroke(); c.restore();
  } else if (tipo === 'susto') {
    c.strokeStyle = '#FFC21A'; c.lineWidth = 18; const p = 0.85 + 0.15 * Math.abs(Math.sin(t * 6));
    [[-0.9, 0], [-0.45, 18], [0, 30]].forEach(([a, d]) => { const x = 1270, y = 240; c.beginPath(); c.moveTo(x + Math.cos(a - 0.6) * (60 + d) * p, y + Math.sin(a - 0.6) * (60 + d) * p - 40); c.lineTo(x + Math.cos(a - 0.6) * (120 + d) * p, y + Math.sin(a - 0.6) * (120 + d) * p - 40); c.stroke(); });
  }
  c.restore();
}
/* LUZ DO TEMPO no próprio Lembra (cartão do clima): o sol esquenta o lado de onde vem a luz, a chuva esfria e deixa a
   pele molhada (brilhos escorrendo) e as gotas batem no sino e espirram, a neve azula a sombra, os flocos pousam e
   vão acumulando um montinho no topo; de noite ele fica mais escuro com um contorno de luar.
   Tudo em 'source-atop': só pinta por cima do que já é o boneco (nada vaza pro fundo). */
// contorno de cima do sino (medido no desenho do corpo, de 20 em 20 unidades a partir de x = 620), com a argola
const TOPO = [681, 641, 575, 470, 413, 374, 344, 320, 300, 284, 270, 259, 227, 171, 145, 129, 118, 111, 108, 107, 111, 117, 127, 144, 172, 251, 260, 271, 285, 304, 327, 358, 400, 464, 590, 642, 675, 717];
const sinoY = (x, semArgola) => { const u = Math.max(0, Math.min(TOPO.length - 1.001, (x - 620) / 20)), i = Math.floor(u), f = u - i;
  if (semArgola && x > 845 && x < 1115) { const f2 = (x - 845) / 270; return 246 + (252 - 246) * f2 - Math.sin(f2 * Math.PI) * 16; } // o domo por baixo da argola
  return TOPO[i] + (TOPO[i + 1] - TOPO[i]) * f; };
const hsh = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
function luzDoTempo(c, cfg, t) {
  const k = cfg.k, noite = !!cfg.noite, chove = ['chuva', 'pancadas', 'tempestade'].includes(k), neva = k === 'neve' || k === 'frio' && cfg.neve;
  const X0 = 238, Y0 = -230, W = 1500, H = 1310;
  c.save(); c.globalCompositeOperation = 'source-atop';
  const grad = (x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); c.fillStyle = g; c.fillRect(X0, Y0, W, H); };
  if (noite) {
    c.fillStyle = 'rgba(24,32,78,.12)'; c.fillRect(X0, Y0, W, H);                                                  // noite: tudo mais escuro e azulado
    grad(1400, 150, 1050, 500, [[0, 'rgba(190,210,255,.22)'], [1, 'rgba(190,210,255,0)']]);                       // contorno de luar
  } else if (k === 'sol' || k === 'calor') {
    grad(1380, 60, 900, 640, [[0, 'rgba(255,200,110,.3)'], [0.55, 'rgba(255,170,90,.08)'], [1, 'rgba(255,200,120,0)']]); // luz quente do sol
    grad(560, 900, 900, 600, [[0, 'rgba(150,40,0,.2)'], [1, 'rgba(150,40,0,0)']]);                                 // sombra do lado oposto, mais marcada
  } else if (k === 'parcial') {
    grad(1380, 80, 950, 600, [[0, 'rgba(255,232,170,.32)'], [1, 'rgba(255,232,170,0)']]);
  } else if (k === 'nublado' || k === 'neblina') {
    c.fillStyle = k === 'neblina' ? 'rgba(220,228,236,.22)' : 'rgba(120,130,150,.14)'; c.fillRect(X0, Y0, W, H);  // luz difusa, sem sombra dura
  }
  if (chove) {
    c.fillStyle = k === 'tempestade' ? 'rgba(30,40,90,.16)' : 'rgba(60,90,140,.1)'; c.fillRect(X0, Y0, W, H);  // luz fria da chuva
    c.strokeStyle = 'rgba(255,255,255,.42)'; c.lineCap = 'round';                                                   // pele molhada: brilhos escorrendo
    for (let i = 0; i < 9; i++) { const x = 700 + hsh(i, 1) * 560, y0 = Math.max(sinoY(x, 1) + 30, 660) + hsh(i, 2) * 200, d = ((t * 0.35 + hsh(i, 3)) % 1) * 120;
      c.lineWidth = 5 + hsh(i, 4) * 5; c.globalAlpha = 0.5 + 0.5 * Math.sin(Math.PI * ((t * 0.35 + hsh(i, 3)) % 1)); c.beginPath(); c.moveTo(x, y0 + d); c.lineTo(x + 2, y0 + d + 34 + hsh(i, 5) * 40); c.stroke(); }
    c.globalAlpha = 1;
  }
  if (neva) {
    grad(980, 120, 980, 900, [[0, 'rgba(225,238,255,.3)'], [1, 'rgba(150,180,235,.2)']]);                          // neve: luz fria e azulada
  }
  if (cfg.cor) { const [R, G, B] = cfg.cor;                                                                        // a luz do cenário reflete na pele (contorno do lado de trás)
    grad(1320, 500, 1080, 560, [[0, `rgba(${R},${G},${B},.2)`], [1, `rgba(${R},${G},${B},0)`]]);
    grad(600, 560, 820, 600, [[0, `rgba(${R},${G},${B},.08)`], [1, `rgba(${R},${G},${B},0)`]]); }
  if ((k === 'sol' || k === 'calor') && !noite) {                                                                  // pele esquentando: bochechas e testa vão avermelhando e voltam
    const ciclo = (t % 14) / 14, f = (k === 'calor' ? 0.55 : 0.3) + (k === 'calor' ? 0.45 : 0.5) * Math.sin(Math.PI * Math.min(1, Math.max(0, (ciclo - 0.1) / 0.75)));
    for (const [x, y, r] of [[780, 650, 130], [1180, 650, 130], [980, 290, 260], [980, 900, 300]]) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(230,30,20,${0.62 * f})`); g.addColorStop(1, 'rgba(235,40,30,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  }
  c.restore();
  // partículas que BATEM no boneco (desenhadas por cima, normal)
  c.save();
  if (chove && cfg.guarda) {                                                                                       // a lona do guarda-chuva: a gota bate, escorre até a borda e pinga
    const [ux, uy, ur] = cfg.guarda, lona = (x) => uy + ((x - ux) / ur) ** 2 * ur * 0.42;
    for (let i = 0; i < 10; i++) { const ph = (t * 0.7 + hsh(i, 21)) % 1, lado = hsh(i, 22) < 0.5 ? -1 : 1, x0 = ux + (hsh(i, 23) - 0.5) * ur * 1.2;
      c.fillStyle = 'rgba(190,225,255,.85)';
      if (ph < 0.55) { const u = ph / 0.55, x = x0 + (lado * ur - (x0 - ux)) * u * u; c.beginPath(); c.ellipse(x, lona(x) - 6, 7, 9, 0, 0, Math.PI * 2); c.fill(); }
      else { const u = (ph - 0.55) / 0.45, ex = ux + lado * ur * 1.02, y = lona(ux + lado * ur) + 8 + u * u * 900; c.globalAlpha = 1 - u; c.beginPath(); c.ellipse(ex, y, 7, 12 + u * 10, 0, 0, Math.PI * 2); c.fill(); c.globalAlpha = 1; } }
  }
  if (cfg.suor && !chove) {                                                                                        // calor: gotas de suor nascem na testa e escorrem pelo rosto
    c.fillStyle = 'rgba(200,235,255,.9)'; c.strokeStyle = 'rgba(80,140,200,.6)'; c.lineWidth = 3;
    for (let i = 0; i < 4; i++) { const ph = (t * 0.28 + hsh(i, 31)) % 1, x = 720 + hsh(i, 32) * 520, y = sinoY(x, 1) + 60 + ph * ph * 520, r = 9 + ph * 5;
      c.globalAlpha = ph < 0.1 ? ph * 10 : ph > 0.85 ? (1 - ph) / 0.15 : 1; c.beginPath(); c.moveTo(x, y - r * 1.9); c.quadraticCurveTo(x + r, y - r * 0.2, x, y + r); c.quadraticCurveTo(x - r, y - r * 0.2, x, y - r * 1.9); c.fill(); c.stroke(); }
    c.globalAlpha = 1;
  }
  if (chove) {
    const N = k === 'tempestade' ? 26 : 16, vel = k === 'tempestade' ? 2.2 : 1.6;
    for (let i = 0; i < N; i++) {
      const x = 640 + hsh(i, 7) * 680; if (cfg.guarda && Math.abs(x - cfg.guarda[0]) < cfg.guarda[2]) continue; const yb = sinoY(x), ph = (t * vel + hsh(i, 8)) % 1, y = -260 + ph * (yb + 260);
      if (ph < 0.93) { c.strokeStyle = 'rgba(150,200,255,.75)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 6, y - 46); c.lineTo(x, y); c.stroke(); }
      else { const u = (ph - 0.93) / 0.07; c.strokeStyle = `rgba(170,215,255,${0.85 * (1 - u)})`; c.lineWidth = 5;              // espirro na hora que bate
        for (const a of [-2.4, -1.9, -1.2, -0.7]) { c.beginPath(); c.moveTo(x + Math.cos(a) * 8, yb + Math.sin(a) * 8); c.lineTo(x + Math.cos(a) * (14 + u * 34), yb + Math.sin(a) * (14 + u * 30) + u * u * 20); c.stroke(); } }
    }
  }
  if (neva) {
    const acu = Math.min(1, (cfg.dt || 0) / 25);                                       // o montinho cresce devagar (25 s)
    if (acu > 0.02) { c.fillStyle = '#F6FAFF'; c.strokeStyle = 'rgba(160,185,225,.8)'; c.lineWidth = 5; c.beginPath();
      c.moveTo(740, sinoY(740, 1) + 4); for (let x = 740; x <= 1220; x += 10) c.lineTo(x, sinoY(x, 1) - (Math.sin(((x - 740) / 480) * Math.PI) * 46 + 6) * acu - Math.sin(x * 0.07) * 5 * acu);
      for (let x = 1220; x >= 740; x -= 10) c.lineTo(x, sinoY(x, 1) + 10 * Math.sin(((x - 740) / 480) * Math.PI)); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle = '#FFFFFF';
    for (let i = 0; i < 18; i++) {
      const x0 = 620 + hsh(i, 9) * 720, ph = (t * 0.22 + hsh(i, 10)) % 1, x = x0 + Math.sin(t * 1.3 + i) * 26, yb = sinoY(x), y = -260 + ph * (yb + 270), r = 7 + hsh(i, 11) * 8;
      c.globalAlpha = y > yb - 10 ? Math.max(0, 1 - (y - yb + 10) / 20) : 0.92; c.beginPath(); c.arc(x, Math.min(y, yb - 2), r, 0, Math.PI * 2); c.fill();
    }
  }
  c.restore();
}
/* lágrimas que escorrem (choro ou emoção) */
function lagrimas(c, x, y, w, h, t, lado) {
  c.save(); const lx = x + (lado === 'l' ? w * 0.22 : w * 0.78);
  // lágrima parada na borda do olho (sempre visível) + gotas escorrendo
  c.fillStyle = '#5BC0FF'; c.beginPath(); c.ellipse(lx, y + h * 0.86, 30, 20, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(lx - 9, y + h * 0.82, 8, 5, -0.4, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#3FA9F5';
  for (let i = 0; i < 2; i++) { const k = ((t * 0.8 + i * 0.5 + (lado === 'l' ? 0 : 0.25)) % 1); const ly = y + h * 0.95 + k * 170; c.globalAlpha = Math.min(1, (1 - k) * 1.4); c.beginPath(); c.moveTo(lx, ly - 34); c.quadraticCurveTo(lx + 26, ly + 6, lx, ly + 20); c.quadraticCurveTo(lx - 26, ly + 6, lx, ly - 34); c.fill(); }
  c.restore();
}
/* óculos escuros por cima dos dois olhos */
function oculos(c, L) {
  const [lx, ly, lw, lh] = L['olho-l'], [rx, ry, rw, rh] = L['olho-r'];
  c.save(); c.fillStyle = '#1C1C1E'; c.strokeStyle = '#1C1C1E'; c.lineWidth = 16; c.lineJoin = 'round';
  const lente = (x, y, w, h) => { c.beginPath(); c.moveTo(x - 6, y + h * 0.22); c.lineTo(x + w + 6, y + h * 0.22); c.quadraticCurveTo(x + w + 4, y + h * 0.95, x + w / 2, y + h * 0.92); c.quadraticCurveTo(x - 4, y + h * 0.95, x - 6, y + h * 0.22); c.fill(); };
  lente(lx, ly, lw, lh); lente(rx, ry, rw, rh);
  c.beginPath(); c.moveTo(lx + lw, ly + lh * 0.3); c.quadraticCurveTo((lx + lw + rx) / 2, ly + lh * 0.18, rx, ry + rh * 0.3); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.28)'; [[lx, ly, lw, lh], [rx, ry, rw, rh]].forEach(([x, y, w, h]) => { c.beginPath(); c.moveTo(x + w * 0.2, y + h * 0.32); c.lineTo(x + w * 0.38, y + h * 0.32); c.lineTo(x + w * 0.22, y + h * 0.7); c.lineTo(x + w * 0.08, y + h * 0.7); c.closePath(); c.fill(); });
  c.restore();
}
export const MOODS = Object.keys(EMO);
export const LIVE = []; // (compatibilidade)
/* todos os bonecos vivos: quando a pessoa toca na tela, eles olham para onde ela tocou */
const RIGS = new Set();
if (typeof document !== 'undefined') document.addEventListener('pointerdown', (ev) => {
  RIGS.forEach((r) => { if (r.visible && r.el.isConnected && !r.el.contains(ev.target) && !(EMO[r.mood] || {}).look) r.lookAt(ev.clientX, ev.clientY); });
}, { passive: true, capture: true });

/* ---------- um laço de animação só, para todos os bonecos (máx. 60 fps) ----------
   Para sozinho quando nenhum boneco precisa de quadro (todos parados, fora da tela ou app em segundo plano). */
let rafId = 0, lastLoop = 0, rolandoAte = 0;
// app nativo em segundo plano: para de desenhar na hora (algumas WebViews demoram a mudar document.hidden). Nada muda no visual.
let pausado = false;
if (typeof addEventListener !== 'undefined') {
  addEventListener('lembra-pausa', () => { pausado = true; });
  addEventListener('lembra-volta', () => { pausado = false; RIGS.forEach((r) => { r.last = performance.now(); }); kick(); });
}
// enquanto a pessoa rola a tela, os bonecos em repouso esperam: o quadro inteiro fica para a rolagem (60 fps lisos)
if (typeof addEventListener !== 'undefined') addEventListener('scroll', () => { rolandoAte = performance.now() + 160; }, { passive: true, capture: true });
const precisa = (r) => !r.dead && !r.manual && !r.sleeping && r.visible;
function loop(now) {
  rafId = 0;
  if (pausado || (typeof document !== 'undefined' && document.hidden)) return;
  if (now - lastLoop >= 1000 / 120 - 1) { // acompanha a tela: 60 fps, ou 120 nos celulares com tela de 120 Hz
    lastLoop = now;
    // durante uma troca de tela quem se mexe é o Lembra da transição: os outros esperam (o quadro fica livre para o movimento)
    const viaja = document.documentElement.classList.contains('lm-viajando');
    RIGS.forEach((r) => {
      if (!r.el.isConnected) return r.stop();
      if (!precisa(r)) return;
      if (viaja) { r.last = now; return; }
      if (now < rolandoAte && !r.dr && !r.talk && !r.voz && !r.q.length) { r.last = now; return; }
      // em repouso (respirando, piscando, segurando a pose) desenha a 30 quadros por segundo: o olho não nota e a bateria agradece.
      // Arrastando, falando, tonto ou no meio de um gesto: 60 (bem liso).
      if (!r.dr && !r.talk && !r.voz && !r.tonto && !r.q.length && now - (r.lastDraw || 0) < 1000 / 30 - 2) return;
      r.lastDraw = now; r.frame(now);
    });
  }
  for (const r of RIGS) if (precisa(r)) { rafId = requestAnimationFrame(loop); return; }
}
function kick() { if (!pausado && !rafId && typeof requestAnimationFrame !== 'undefined' && !(typeof document !== 'undefined' && document.hidden)) rafId = requestAnimationFrame(loop); }
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (!document.hidden) { RIGS.forEach((r) => { r.last = performance.now(); }); kick(); } });

/* ---------- um Sininho ---------- */
class Rig {
  constructor(el) {
    this.el = el; this.cv = el.querySelector('canvas'); this.ctx = this.cv.getContext('2d');
    const S = (v, f, z) => new Spring(v, f, z, this);
    this.s = {
      lean: S(0, 1.5, 0.78), bx: S(0, 1.3, 0.85), by: S(0, 3.2, 0.55), sq: S(0, 2.6, 0.42),
      aL: S(12, 3.6, 0.5), aR: S(-12, 3.6, 0.5), px: S(0, 5, 0.85), py: S(0, 5, 0.85), pz: S(1, 6, 0.7),
      lid: S(0, 16, 1), happy: S(0, 7, 0.9), bL: S(0, 5, 0.6), bR: S(0, 5, 0.6), bY: S(0, 5, 0.55), bYr: S(0, 5, 0.55),
      bad: S(0, 1.35, 0.16), bend: S(0, 2.4, 0.32), fL: S(0, 5, 0.55), fR: S(0, 5, 0.55), mz: S(1, 9, 0.45), blush: S(0, 2.5, 1), sag: S(0, 2, 0.9), hand: S(0, 9, 0.6), wL: S(0, 18, 1), wR: S(0, 18, 1), fxL: S(0, 5, 0.45), fxR: S(0, 5, 0.45),
    };
    this.pose = { l: 'baixo', r: 'baixo' }; this.mouth = 'aberta'; this.mood = '';
    this.q = []; this.t = 0; this.next = { idle: 0.6, blink: 1.5 + Math.random() * 2 }; this.loopAt = 0;
    this.visible = true; this.dead = false; this.talk = 0; this.sleeping = false; this.calm = calm(); this.loopN = 0; RIGS.add(this);
    this.io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; if (this.visible) { this.last = performance.now(); kick(); } }) : null;
    this.io && this.io.observe(el);
    this.ro = 'ResizeObserver' in window ? new ResizeObserver(() => { this.resize(); if (this.sleeping && IMG) this.draw(); }) : null;
    this.ro && this.ro.observe(el);
    this.resize(); this.setMood(el.dataset.snh || 'feliz', true);
    this.last = performance.now();
    if (typeof window !== 'undefined' && window.__snhManual) { this.manual = true; this.fake = 0; (window.__snhRigs = window.__snhRigs || []).push(this); this.last = 0; } // modo de teste: avançado à mão, quadro a quadro
    else kick();
  }
  stop() { RIGS.delete(this); this.dead = true; clearTimeout(this.wakeT); this.io && this.io.disconnect(); this.ro && this.ro.disconnect(); }
  resize() {
    // boneco vivo: o canvas é MAIOR que a caixa (data-folga + CSS) para braço, mão e objetos nunca saírem cortados;
    // a caixa continua do tamanho do corpo, então nada muda no layout de quem usa
    const folga = !this.el.dataset.nitido; if (folga && this.el.dataset.folga !== '1') this.el.dataset.folga = '1';
    const VIEW2 = VIEWG; this.vista = VIEW2; const dpr = this.el.dataset.nitido ? 2 : Math.min(2, window.devicePixelRatio || 1), w0 = this.el.clientWidth || parseFloat(this.el.style.getPropertyValue('--s')) || 120, w = folga ? w0 * VIEWG.w / VIEW.w : w0;
    const W = Math.round(w * dpr), H = Math.round(w * VIEW2.h / VIEW2.w * dpr);
    if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; }
    this.scale = this.cv.width / VIEW2.w;
  }
  get xf() { return this._xf; }
  set xf(v) { this._xf = v; if (this.sleeping) this.wake(); }
  /* dormir: parado de verdade (molas em repouso, nada agendado, sem loop) → não redesenha; acorda na próxima piscada/pose */
  dorme() {
    this.sleeping = true; this.sleptAt = performance.now();
    const e = EMO[this.mood] || {}, prox = Math.min(this.next.idle, this.next.blink, this.next.vida ?? Infinity, e.loop ? this.loopAt : Infinity) - this.t;
    clearTimeout(this.wakeT);
    if (!this.calm && Number.isFinite(prox)) this.wakeT = setTimeout(() => this.wake(), Math.max(60, prox * 1000));
  }
  wake() {
    if (!this.sleeping || this.dead) return;
    this.sleeping = false; clearTimeout(this.wakeT);
    const now = performance.now(); this.t += (now - this.sleptAt) / 1000; this.last = now; // o relógio do boneco anda o tempo que ele dormiu
    kick();
  }
  /* PUNHO (giroscópio): o objeto na mão tem inclinação própria (pegada em roupas.js) e inércia.
     - o braço gira → o objeto vai junto em parte (é rígido na mão) e o punho corrige, passando um pouco do ponto;
     - a mão acelera de lado → a ponta do objeto fica pra trás (guarda-chuva) ou balança como pêndulo (mala, sacola);
     - "menos movimento" no aparelho: fica parado na inclinação certa. */
  punho(h) {
    const ac = this.ac, s = this.s;
    this.pulso = this.pulso || {};
    for (const side of ['l', 'r']) {
      const aR0 = ((side === 'l' ? s.aL.v : s.aR.v) * Math.PI) / 180;
      if (!ac || !ac.mao || !ac.mao[side]) {
        // mão solta: a luva atrasa quando o braço gira e volta com uma molinha (punho mole, fofinho)
        let q = this.pulso[side];
        if (!q || !q.livre) q = this.pulso[side] = { livre: true, psi: 0, v: 0, pa: aR0 };
        if (this.calm) { q.psi = 0; q.v = 0; q.pa = aR0; continue; }
        const dA = aR0 - q.pa; q.pa = aR0;
        if (Math.abs(dA) < 0.5) q.psi -= dA * 0.45;
        const w1 = 2 * Math.PI * 3.6; q.v += (-w1 * w1 * q.psi - 2 * 0.32 * w1 * q.v) * h; q.psi += q.v * h;
        q.psi = Math.max(-0.6, Math.min(0.6, q.psi)); continue;
      }
      const m = ac.mao[side];
      const P = pegaDe(m), T = inclDe(P, this.calm && ac.clima && P.guardaChuva ? 0 : this.t), aR = ((side === 'l' ? s.aL.v : s.aR.v) * Math.PI) / 180;
      let st = this.pulso[side];
      if (!st || st.livre || st.m !== m) st = this.pulso[side] = { m, a: T, v: 0, pa: aR, px: null, vx: 0, ax: 0 };
      if (this.calm || !Number.isFinite(st.a) || !Number.isFinite(st.v)) { st.a = T; st.v = 0; st.pa = aR; continue; }
      const pend = P.tipo === 'alca', dA = aR - st.pa; st.pa = aR;
      if (!pend && Math.abs(dA) < 0.5) st.a += dA * 0.55;
      const pose = this.pose[side], an = ARM[`${pose}-${side}`], pm = PALMA[`${pose}-${side}`], Lb = LAY && LAY[`braco-${pose}-${side}`];
      if (an && pm && Lb) {
        const lx = (pm[0] - an[0]) * Lb[2], ly = (pm[1] - an[1]) * Lb[3], wx = SH[side][0] + lx * Math.cos(aR) - ly * Math.sin(aR) + s.bx.v + s.lean.v * 9;
        if (st.px != null && Math.abs(wx - st.px) < 30) { const vx = (wx - st.px) / h, axx = (vx - st.vx) / h; st.vx = vx; st.ax += (Math.max(-9000, Math.min(9000, axx)) - st.ax) * 0.25; }
        else { st.vx = 0; st.ax = 0; }
        st.px = wx;
      }
      const f = pend ? 1.15 : 3, z = pend ? 0.09 : 0.3, w0 = 2 * Math.PI * f;
      st.v += (w0 * w0 * (T - st.a) - 2 * z * w0 * st.v + (pend ? 1 : -0.6) * st.ax / (P.L || 160)) * h;
      st.a += st.v * h;
      const lim = pend ? 0.85 : 0.6;
      if (st.a > T + lim) { st.a = T + lim; st.v *= -0.3; } else if (st.a < T - lim) { st.a = T - lim; st.v *= -0.3; }
    }
  }
  /* forma da mão (folhas de massinha): pelo gesto do momento, senão pela pose do braço e pelo humor */
  formaDe(side, pose) {
    const f = this.forma && this.forma[side];
    if (f && this.t < f[1]) return f[0];
    if (this.mood === 'bravo') return 'soco';
    if (this.voz && !this.calm && pose !== 'baixo') return ['aberta', 'oi', 'relax', 'oi'][Math.floor(this.t / 0.55 + (side === 'l' ? 0 : 2)) % 4]; // falando: a mão gesticula
    return pose === 'cima' ? 'aberta' : 'oi'; // solta ao lado do corpo: mão reta de lado (polegar pro corpo), nunca a palma virada pra fora
  }
  /* desenha a mão; logo depois de uma troca de forma, a forma anterior ainda aparece por baixo e some (~0,16 s):
     os dedos "fecham" e "abrem" em vez de trocar de uma vez */
  maoX(g, side, k, vira, pop) {
    const q = this.fm && this.fm[side];
    if (q && q.antes && q.antes !== k && pop < 1 && temMao(q.antes)) { g.save(); g.globalAlpha *= 1 - pop; maoForma(g, q.antes, { vira, pop: 1 }); g.restore(); }
    maoForma(g, k, { vira, pop });
  }
  maoGesto(side, k, dur) { this.forma = this.forma || {}; this.forma[side] = [k, this.t + dur]; }
  /* troca de forma com um "estalinho" (a mão encolhe um tiquinho e volta), em vez de sumir e aparecer */
  popDe(side, k) {
    this.fm = this.fm || {}; const q = this.fm[side];
    if (!q || q.k !== k) { this.fm[side] = { k, t: q ? this.t : -9, antes: q ? q.k : null }; return q ? 0 : 1; }
    const u = Math.min(1, (this.t - q.t) / 0.16); return this.calm ? 1 : 1 - (1 - u) ** 3;
  }
  /* alvo da mão (vetor ombro→mão no quadro do braço), suavizado em ângulo e distância: troca de pose vira um
     movimento contínuo (mola criticamente amortecida, ~0,25 s), sem tranco */
  alvoMao(side, x, y) {
    this.am = this.am || {}; const a = Math.atan2(y, x), l = Math.hypot(x, y); let q = this.am[side];
    if (!q || this.calm) { q = this.am[side] = { a, l, va: 0, vl: 0, t: this.t }; return [x, y]; }
    const dt = Math.max(0, Math.min(0.05, this.t - q.t)); q.t = this.t;
    let da = a - q.a; da = Math.atan2(Math.sin(da), Math.cos(da));
    const w = 2 * Math.PI * 2.6, n = Math.max(1, Math.ceil(dt / 0.008)), h = dt / n;
    for (let i = 0; i < n; i++) { const e = (a - q.a); const d = Math.atan2(Math.sin(e), Math.cos(e)); q.va += (w * w * d - 2 * w * q.va) * h; q.a += q.va * h; q.vl += (w * w * (l - q.l) - 2 * w * q.vl) * h; q.l += q.vl * h; }
    if (!Number.isFinite(q.a) || !Number.isFinite(q.l)) { q.a = a; q.l = l; q.va = q.vl = 0; }
    void da; return [Math.cos(q.a) * q.l, Math.sin(q.a) * q.l];
  }
  /* lado do cotovelo, suave: `pref` > 0 = dobrar pro lado +normal. Com folga, e a troca passa pelo braço reto
     (a massinha "desdobra" e dobra do outro lado em ~0,2 s), nunca um pulo. */
  cotovelo(side, pref) {
    this.cot = this.cot || {}; let q = this.cot[side];
    if (!q) q = this.cot[side] = { alvo: pref >= 0 ? 1 : -1, s: pref >= 0 ? 1 : -1, t: this.t };
    if (pref > 0.18) q.alvo = 1; else if (pref < -0.18) q.alvo = -1;
    const dt = Math.max(0, Math.min(0.1, this.t - q.t)); q.t = this.t;
    q.s = this.calm ? q.alvo : q.s + (q.alvo - q.s) * (1 - Math.exp(-dt * 10));
    return q.s;
  }
  quieto() {
    const e = EMO[this.mood] || {};
    if (this.calm) return true;
    if (this.ac && this.ac.mao && (this.ac.mao.l || this.ac.mao.r)) return false; // segurando algo: o punho e o objeto seguem vivos
    if (this.luz && this.luz.vivo) return false;
    if (!this.calm && this.oculosT0 != null && this.t - this.oculosT0 < .91) return false;
    if (this.am && Object.values(this.am).some((q) => q && (Math.abs(q.va) > 0.02 || Math.abs(q.vl) > 0.5))) return false; // a mão ainda viajando até a pose
    if (this.cot && Object.values(this.cot).some((q) => q && Math.abs(q.alvo - q.s) > 0.01)) return false;               // cotovelo ainda trocando de lado
    if (this.pulso && Object.values(this.pulso).some((q) => q && (Math.abs(q.v) > 0.01 || (q.livre && Math.abs(q.psi) > 0.004)))) return false; // a mão ainda balançando
    // gestos repetidos (acenar, cochilar…) também descansam ENTRE um gesto e outro: o boneco acorda sozinho na hora
    // do próximo (dorme() agenda pelo loopAt). Antes ficavam redesenhando 60 vezes por segundo parados (bateria).
    if (this.q.length || this.dr || this.tonto || this.talk || this.voz || Object.values(this.toque || {}).some((t) => t.ate > this.t) || this.mood === 'triste' || (e.loop === 'tremer' && !this.calm)) return false;
    if (this.pp && Object.values(this.pp).some((o) => o && this.t - o[1] < 0.15)) return false;
    if (this.pm && this.t - this.pmT < 0.12) return false;
    for (const k in this.s) if (!this.s[k].calma()) return false;
    return true;
  }
  /* agenda no relógio do boneco */
  at(sec, fn) { this.q.push([this.t + sec, fn]); if (this.sleeping) this.wake(); }
  clear() { this.cancelarPartitura?.(); this.q = []; }

  setMood(m, now = false) {
    if (!EMO[m]) m = 'feliz';
    if (m === this.mood) return;
    this.mood = m; this.el.dataset.snh = m;
    const e = EMO[m], s = this.s;
    this.clear(); this.toque = null; this.forma = null; this.loopAt = this.t + 0.5; this.loopN = 0;
    // Os temporizadores do gesto antigo foram removidos: neutraliza
    // os canais transitórios aqui para não prender uma piscadela.
    s.wL.t = 0; s.wR.t = 0; s.hand.t = 0;
    if (this.calm) now = true; // reduzir movimento: troca a expressão na hora
    if (this.sleeping) this.wake();
    s.lid.t = e.lid; s.happy.t = e.happy; s.bL.t = e.brow[0]; s.bR.t = e.brow[1]; s.bY.t = e.brow[2]; s.bYr.t = e.brow[3] ?? e.brow[2];
    s.blush.t = e.blush || 0; s.sag.t = e.sag || 0; s.pz.t = e.pupil || 1; this.fx = e.fx || ''; this.boca = e.boca || ''; this.lagri = !!e.lagrima; this.enf = e.enf || '';
    s.px.t = e.look ? e.look[0] : 0; s.py.t = e.look ? e.look[1] : 0;
    s.lean.t = e.lean || 0; s.bx.t = 0; s.by.t = 0; s.fL.t = 0; s.fR.t = 0;
    if (!this.dr) this.arms(e.arms);                // no ar, os braços continuam abertos
    if (this.voz) this.antes = e.mouth; else this.setMouth(e.mouth);
    if (!now) { s.sq.vel += 1.4; s.by.vel -= 120; } // "pulinho" de reação ao mudar
    if (now) Object.values(s).forEach((x) => { x.v = x.t; x.vel = 0; });
    if (this.calm && IMG) this.draw();
  }
  arms([pl, al, pr, ar]) {
    const s = this.s;
    const go = (side, pose, ang) => {
      const sp = side === 'l' ? s.aL : s.aR;
      if (this.calm) { this.pose[side] = pose; sp.t = ang; sp.v = ang; sp.vel = 0; return; }
      if (this.pose[side] !== pose) {               // troca de peça no meio de um movimento rápido (o olho não percebe)
        const up = pose === 'aberto';
        sp.vel += (side === 'l' ? 1 : -1) * (up ? 500 : -500) * (this.maosNovas ? 0.35 : 1); // braço novo: só um empurrãozinho (a mão já viaja suave)
        this.at(0.06, () => { this.pp = this.pp || {}; this.pp[side] = [this.pose[side], this.t, sp.v]; this.pose[side] = pose; if (!this.maosNovas) sp.v = ang + (side === 'l' ? -1 : 1) * (up ? 16 : -16); });
      }
      sp.t = ang;
    };
    go('l', pl, al); go('r', pr, ar);
  }
  /* boca falando (novidades): manda sobre os gestos enquanto houver voz */
  fala(m) {
    if (m === null && !this.voz) return;
    if (m !== null && (!BOCAS.includes(m) || m === this.voz)) return;
    if (this.sleeping) this.wake();
    const anterior = this.mouth;
    if (m === null) { this.voz = null; this.calou = this.t; this.mouth = this.antes || 'aberta'; }
    else { if (!this.voz) this.antes = this.mouth; this.voz = m; this.mouth = m; }
    this.pm = anterior; this.pmT = this.t; this.pmVoz = true;
    if (this.calm) this.draw();
    else kick();
  }
  setMouth(m) {
    if (this.voz || (this.t - this.calou < 2.5 && /^(a|e|o)$/.test(m))) return;
    if (BOCAS.includes(m) && m !== this.mouth) {
      this.pm = this.calm ? null : this.mouth; this.pmT = this.t; this.pmVoz = false;
      this.mouth = m; this.s.mz.v = this.calm ? 1 : 0.94;
    }
  }
  imgOk(n) { return IMG && IMG[n] && IMG[n].naturalWidth; }
  blink(dbl) {
    if (this.calm) return;
    if (this.sleeping) this.wake();
    if (this.s.lid.t >= 0.6) return;
    const base = this.s.lid.t, meio = !dbl && Math.random() < 0.12;
    this.s.lid.t = meio ? Math.max(base, 0.55) : 1;                  // às vezes só "meio piscar", como gente
    this.at(meio ? 0.12 : 0.13, () => { this.s.lid.t = base; });
    if (dbl) this.at(0.26, () => this.blink(false));
  }

  /* gestos */
  act(name, opt = {}) {
    const s = this.s, e = EMO[this.mood];
    if (this.sleeping) this.wake();
    if (this.calm) return; // expressão/roupa continuam disponíveis, sem disparar um gesto animado
    this.cancelarPartitura?.();
    if (executarSequencia(this,name)) return;
    if (name === 'tchau') {
      this.tchauAprovadoT = this.t;
      const back = e.arms;
      s.lean.t = 2.2; s.bx.t = 6;                                  // inclina para o lado oposto ao aceno
      this.arms(['aberto', 20, back[2], back[3]]); this.maoGesto('l', 'tchau', 1.25);
      this.at(0.06, () => { s.bY.t = (e.brow[2] || 0) - 10; s.happy.t = Math.max(e.happy, 0.0); });
      // Two wrist accents after the shoulder has found the greeting pose.
      for (const [t, ang] of [[.31, 23], [.49, 16], [.67, 24], [.87, 19]]) {
        this.at(t, () => { s.aL.t = ang; });
      }
      this.at(1.2, () => { this.arms(back); s.lean.t = e.lean || 0; s.bx.t = 0; s.bY.t = e.brow[2]; });
    } else if (name === 'pulo') {
      const alto = opt.alto ? 1.45 : 1;
      s.sq.t = 0.12; s.by.t = 18;                                  // antecipação: agacha 90 ms
      this.at(0.09, () => { s.sq.t = -0.08; s.by.t = -150 * alto; s.fL.t = 26; s.fR.t = 26; }); // estica no ar
      this.at(0.09 + 0.24 * alto, () => { s.by.t = 0; s.sq.t = 0; });
      this.at(0.21 + 0.24 * alto, () => { s.sq.t = 0.14; s.fL.t = 0; s.fR.t = 0; }); // pouso: achata 100 ms
      this.at(0.31 + 0.24 * alto, () => { s.sq.t = 0; });          // e a mola devolve
    } else if (name === 'vibra') {
      const back = opt.volta || e.arms, m0 = this.mouth, h0 = e.happy;
      const k = opt.alto ? 1.26 : 1;
      s.sq.t = .10; s.by.t = 14; s.lean.t = -2; s.bY.t = (e.brow[2] || 0) - 12;
      this.maoGesto('r', 'soco', 1.05);
      this.at(.16, () => {
        s.sq.t = -.08; s.by.t = -114 * k; s.fL.t = 11; s.fR.t = 24; s.lean.t = 4;
        this.arms([back[0], back[1], 'cima', 10]);
        this.setMouth('riso'); s.happy.t = 1;
      });
      this.at(.36 * k + .1, () => { s.by.t = 0; s.fL.t = 0; s.fR.t = 0; s.sq.t = .12; });
      this.at(.54 * k + .1, () => { s.sq.t = 0; s.lean.t = e.lean || 0; });
      this.at(1.12, () => this.arms(back));
      this.at(1.48, () => { s.happy.t = h0; this.setMouth(m0); s.bY.t = e.brow[2]; });
      this.next.idle = this.t + 2.1; this.loopAt = Math.max(this.loopAt, this.t + 2.1);
    } else if (name === 'soco') {                                 // "isso!": puxa o braço com vontade, duas vezes, e pisca
      const back = opt.volta || e.arms, m0 = this.mouth, h0 = e.happy; // punho do lado da cabeça (nunca na frente do rosto)
      this.arms([back[0], back[1], 'cima', 12]); this.maoGesto('r', 'soco', 1.4); s.sq.t = -0.06; s.lean.t = 3; s.bY.t = (e.brow[2] || 0) - 10;
      [0.24, 0.66].forEach((b) => { this.at(b, () => { s.sq.t = 0.11; s.lean.t = -4; s.aR.t = 26; s.by.t = 8; this.setMouth('riso'); s.happy.t = 1; }); this.at(b + 0.17, () => { s.sq.t = -0.07; s.lean.t = 3; s.aR.t = 6; s.by.t = -36; }); this.at(b + 0.32, () => { s.by.t = 0; s.sq.t = 0; }); });
      this.at(1.1, () => { s.wR.t = 1; s.happy.t = h0; }); this.at(1.5, () => { s.wR.t = 0; });
      this.at(1.35, () => { this.arms(back); s.lean.t = e.lean || 0; }); this.at(1.8, () => { this.setMouth(m0); s.bY.t = e.brow[2]; });
      this.next.idle = this.t + 2.2; this.loopAt = Math.max(this.loopAt, this.t + 2.2);
    } else if (name === 'orgulho') {                              // peito cheio, corado, balança devagar e suspira
      const m0 = this.mouth, h0 = e.happy, b0 = e.blush || 0;
      s.sq.t = -0.06; s.blush.t = 1; s.happy.t = 1; this.setMouth('fechada'); s.bY.t = (e.brow[2] || 0) - 6; this.maoGesto('r', 'joinha', 1.8);
      [[3, 0.25], [-3, 0.75], [2, 1.2], [e.lean || 0, 1.6]].forEach(([v, t]) => this.at(t, () => { s.lean.t = v; }));
      this.at(1.5, () => { s.sq.t = 0.04; }); this.at(1.8, () => { s.sq.t = 0; s.happy.t = h0; s.blush.t = b0; this.setMouth(m0); s.bY.t = e.brow[2]; });
      this.next.idle = this.t + 2.3; this.loopAt = Math.max(this.loopAt, this.t + 2.3);
    } else if (name === 'alivio') {                               // ufa: murcha soltando o ar e abre um sorriso
      const m0 = this.mouth, h0 = e.happy;
      s.lid.t = 0.5; s.sq.t = 0.06; this.setMouth('oo'); s.bL.t = 8; s.bR.t = -8; s.lean.t = -1.5;
      this.at(0.75, () => { s.sq.t = -0.05; s.lid.t = e.lid; this.setMouth('riso'); s.happy.t = 1; s.bL.t = e.brow[0]; s.bR.t = e.brow[1]; s.by.vel -= 160; s.lean.t = 1.5; });
      this.at(1.1, () => { s.sq.t = 0; s.lean.t = e.lean || 0; }); this.at(1.9, () => { s.happy.t = h0; this.setMouth(m0); });
      this.next.idle = this.t + 2.2;
    } else if (name === 'riso') {
      const keep = [s.happy.t, this.mouth];
      s.happy.t = 1; this.setMouth('riso'); s.bY.t = -12;
      for (let i = 0; i < 4; i++) this.at(i * 0.16, () => { s.sq.vel += 1.6; s.by.vel -= 90; });
      this.at(1.1, () => { s.happy.t = keep[0]; this.setMouth(keep[1]); s.bY.t = e.brow[2]; });
    } else if (name === 'nao') {
      [[-4, 0], [4, 0.16], [-3, 0.32], [2, 0.46], [e.lean || 0, 0.6]].forEach(([v, t]) => this.at(t, () => { s.lean.t = v; s.px.t = v * 4; }));
    } else if (name === 'sim') {
      [[0.06, 0], [-0.03, 0.14], [0.04, 0.28], [0, 0.42]].forEach(([v, t]) => this.at(t, () => { s.sq.t = v; }));
    } else if (name === 'pop') { s.sq.vel += 1.8; }
    else if (name === 'pensa') {                                   // olha pra cima de lado, uma sobrancelha sobe, boca de canto
      const m0 = this.mouth; s.px.t = 16; s.py.t = -14; s.bY.t = (e.brow[2] || 0) - 14; s.lean.t = (e.lean || 0) - 1.6; this.setMouth('canto');
      this.at(1.7, () => { s.px.t = 0; s.py.t = 0; s.bY.t = e.brow[2]; s.lean.t = e.lean || 0; this.setMouth(m0); this.next.idle = this.t + 0.8; });
      this.next.idle = this.t + 2;
    } else if (name === 'boceja') {                                // espreguiça: braços sobem, olhos quase fecham, boca de "o"
      const m0 = this.mouth, l0 = s.lid.t, back = e.arms;
      s.lid.t = 0.55; this.setMouth('oo'); s.sq.t = -0.05; this.arms(['aberto', 30, 'aberto', -30]);
      this.at(1.3, () => { s.lid.t = l0; this.setMouth(m0); s.sq.t = 0; this.arms(back); s.sq.vel += 1; });
      this.next.idle = this.t + 1.8;
    } else if (name === 'timido') {                                // fica vermelhinho e olha pra baixo
      const m0 = this.mouth, b0 = s.blush.t; s.blush.t = 1; s.px.t = -12; s.py.t = 12; s.lean.t = (e.lean || 0) + 1.5; this.setMouth('fechada');
      this.at(1.8, () => { s.blush.t = b0; s.px.t = 0; s.py.t = 0; s.lean.t = e.lean || 0; this.setMouth(m0); });
      this.next.idle = this.t + 2.1;
    } else if (name === 'pisca') {                                 // piscadinha marota com sorriso
      const lado = Math.random() < 0.5 ? 'wL' : 'wR', m0 = this.mouth;
      s[lado].t = 1; if (lado === 'wL') { s.bY.t = (e.brow[2] || 0) + 8; s.bYr.t = (e.brow[3] ?? e.brow[2]) - 12; } else { s.bYr.t = (e.brow[3] ?? e.brow[2]) + 8; s.bY.t = (e.brow[2] || 0) - 12; }
      this.setMouth('canto'); s.lean.t = lado === 'wL' ? -2 : 2;
      this.at(0.45, () => { s[lado].t = 0; });
      this.at(0.8, () => { s.bY.t = e.brow[2]; s.bYr.t = e.brow[3] ?? e.brow[2]; this.setMouth(m0); s.lean.t = e.lean || 0; });
    } else if (name === 'dor') {                                   // levou um tapinha: amassa, fecha os olhos com força, treme
      const m0 = this.mouth, l0 = s.lid.t, b0 = [s.bL.t, s.bR.t, s.bY.t];
      s.sq.vel += 3.2; s.by.vel += 80; s.lid.t = 0.95; this.setMouth('dentes'); s.bL.t = 14; s.bR.t = -14; s.bY.t = 8;
      [[-3, 0.05], [3, 0.12], [-2.5, 0.19], [2, 0.26], [-1, 0.33], [0, 0.4]].forEach(([v, t]) => this.at(t, () => { s.lean.t = v; }));
      this.at(0.9, () => { s.lid.t = l0; this.setMouth(m0); [s.bL.t, s.bR.t, s.bY.t] = b0; });
      this.next.idle = this.t + 1.2;
    } else if (name === 'cinico') {                               // risadinha debochada: olha de lado, boca de canto, sacode baixinho
      const m0 = this.mouth; s.px.t = 18; s.py.t = 2; s.lid.t = 0.35; s.bYr.t = (e.brow[3] ?? e.brow[2]) - 14; this.setMouth('canto'); s.lean.t = -2;
      for (let i = 0; i < 5; i++) this.at(0.25 + i * 0.13, () => { s.sq.vel += 0.9; s.by.vel -= 40; });
      this.at(0.55, () => this.setMouth('riso'));
      this.at(1.25, () => this.setMouth('canto'));
      this.at(1.7, () => { s.px.t = 0; s.py.t = 0; s.lid.t = e.lid; s.bYr.t = e.brow[3] ?? e.brow[2]; s.lean.t = e.lean || 0; this.setMouth(m0); });
      this.next.idle = this.t + 2;
    } else if (name === 'maoBoca') {                              // mão na boca segurando a risada (fofoca, desconfiança)
      const m0 = this.mouth, back = e.arms;
      // segurando a risada: olhos fechados de alegria, bochecha corada e o corpo chacoalhando (sem mão solta na frente do rosto)
      s.px.t = -14; s.happy.t = 1; this.setMouth('fechada'); s.blush.t = 0.8; s.lean.t = 1.5; // braços no lugar (erguidos ao lado da cabeça pareciam orelhas)
      for (let i = 0; i < 4; i++) this.at(0.3 + i * 0.15, () => { s.sq.vel += 0.8; });
      this.at(1.5, () => { s.px.t = 0; s.happy.t = e.happy || 0; this.setMouth(m0); s.blush.t = e.blush || 0; s.lean.t = e.lean || 0; });
      this.next.idle = this.t + 1.9;
    } else if (name === 'susto') {                                // leva um susto: pula pra trás, olhos arregalados
      const m0 = this.mouth; s.pz.t = 0.75; this.setMouth('oo'); s.bY.t = -24; s.by.vel -= 220; s.sq.vel -= 2; s.lean.t = 3;
      this.at(0.8, () => { s.pz.t = e.pupil || 1; this.setMouth(m0); s.bY.t = e.brow[2]; s.lean.t = e.lean || 0; });
      this.next.idle = this.t + 1.1;
    } else if (name === 'cruza' || name === 'biceps') {             // braços cruzados (emburrado/esperando) ou mostrando o muque
      const cruz = name === 'cruza', t0 = this.t, dur = cruz ? 2.6 : 2.2, m0 = this.mouth;
      this.toque = this.toque || {};
      const P = cruz ? { l: [1075, 770], r: [885, 735] } : { l: [575, 455], r: [1385, 455] };
      ['l', 'r'].forEach((sd, i) => { const [x, y] = P[sd]; this.toque[sd] = { t0, ate: t0 + dur, forma: cruz ? 'relax' : 'soco', aperta: 0, atravessa: cruz,
        pos: (t) => { const u = t - t0; return cruz ? [x, y + Math.sin(u * 2.2 + i) * 4] : [x + (sd === 'l' ? -1 : 1) * Math.sin(Math.min(1, u / 0.3) * Math.PI / 2) * 10, y - Math.abs(Math.sin(u * 5)) * 18 * Math.min(1, u / 0.4)]; } }; });
      if (cruz) { this.setMouth('fechada'); s.bY.t = (e.brow[2] || 0) + 10; s.bYr.t = (e.brow[3] ?? e.brow[2]) + 10; s.lean.t = -1; s.px.t = 14; }
      else { this.setMouth('riso'); s.bY.t = (e.brow[2] || 0) - 10; s.bYr.t = (e.brow[3] ?? e.brow[2]) - 10; s.sq.vel += 1.2; }
      this.at(dur - 0.15, () => { this.setMouth(m0); s.bY.t = e.brow[2] || 0; s.bYr.t = e.brow[3] ?? e.brow[2]; s.lean.t = e.lean || 0; s.px.t = 0; });
      this.next.idle = this.t + dur + 0.4;
    } else if (name === 'cocaOlho' || name === 'queixo') {          // mão vai ATÉ o rosto, passando por cima dele
      const sd = opt && opt.lado === 'r' ? 'r' : 'l', [ex, ey, ew, eh] = LAY['olho-' + sd], [mx, my, mw, mh] = LAY['boca-fechada'];
      const olho = name === 'cocaOlho', t0 = this.t, dur = olho ? 1.9 : 2.6;
      const cx = olho ? ex + ew * (sd === 'l' ? 0.42 : 0.58) : mx + mw * (sd === 'l' ? 0.12 : 0.88), cy = olho ? ey + eh * 0.42 : my + mh * 0.95;
      this.toque = this.toque || {};
      this.toque[sd] = { t0, ate: t0 + dur, forma: 'soco', aperta: olho ? 1 : 0.35,
        pos: (t) => { const u = t - t0, k = Math.min(1, u / 0.35); return [cx + (olho ? Math.sin(u * 14) * 22 * k : 0), cy + (olho ? Math.cos(u * 14) * 10 * k : Math.sin(u * 3) * 6)]; } };
      const m0 = this.mouth, w0 = sd === 'l' ? 'wL' : 'wR';
      if (olho) { s[w0].t = 0.7; this.setMouth('canto'); if (sd === 'l') s.bY.t = (e.brow[2] || 0) - 10; else s.bYr.t = (e.brow[3] ?? e.brow[2]) - 10; s.lean.t = sd === 'l' ? -1.5 : 1.5; }
      else { s.py.t = -12; s.px.t = sd === 'l' ? 10 : -10; this.setMouth('fechada'); s.lean.t = sd === 'l' ? 1.2 : -1.2; if (sd === 'l') s.bYr.t = (e.brow[3] ?? e.brow[2]) - 14; else s.bY.t = (e.brow[2] || 0) - 14; }
      this.at(dur - 0.15, () => { s[w0].t = 0; s.bY.t = e.brow[2] || 0; s.bYr.t = e.brow[3] ?? e.brow[2]; s.px.t = 0; s.py.t = 0; s.lean.t = e.lean || 0; this.setMouth(m0); });
      this.next.idle = this.t + dur + 0.4;
    } else if (name === 'coca') {                                 // coça a cabeça pensando
      const back = e.arms; this.front = null; s.px.t = 12; s.py.t = -14; s.lean.t = 1.5; s.bYr.t = (e.brow[3] ?? e.brow[2]) - 14; // pensando: cabeça inclinada, olhar pra cima e sobrancelha levantada (sem braço ao lado da cabeça, que parecia orelha)
      for (let i = 0; i < 3; i++) this.at(0.2 + i * 0.3, () => { s.lean.t = i % 2 ? 0.5 : 2.5; });
      this.at(1.1, () => { this.arms(back); s.px.t = 0; s.py.t = 0; s.lean.t = e.lean || 0; s.wR.t = 0; s.bYr.t = e.brow[3] ?? e.brow[2]; });
      this.at(1.25, () => { this.front = null; });
      this.next.idle = this.t + 1.4;
    } else if (name === 'balanca') {                              // balancinho alegre de um lado pro outro
      [[4, 0], [-4, 0.3], [4, 0.6], [-3, 0.9], [0, 1.2]].forEach(([v, t]) => this.at(t, () => { s.lean.t = v; s.fL.t = v > 0 ? 14 : 0; s.fR.t = v < 0 ? 14 : 0; }));
      this.at(1.3, () => { s.fL.t = 0; s.fR.t = 0; });
      this.next.idle = this.t + 1.5;
    } else if (name === 'aponta' || name === 'apontaEsq') {        // aponta para um botão (direita ou esquerda) e olha pra ele
      const dir = name === 'aponta' ? 1 : -1, back = e.arms, m0 = this.mouth;
      const lado = dir > 0 ? 'r' : 'l';
      s.px.t = 23 * dir; s.py.t = 5; this.setMouth('aberta'); s.bY.t = (e.brow[2] || 0) - 8;
      if (!this.ac?.mao?.[lado]) this.at(.11, () => {
        s.lean.t = 2.4 * dir;
        if (dir > 0) this.arms([back[0], back[1], 'aberto', 24]);
        else this.arms(['aberto', -24, back[2], back[3]]);
        this.maoGesto(lado, 'aponta', 1.45);
      });
      this.at(0.5, () => { s.px.t = 0; s.py.t = 0; }); // olha pra você ("toca aí!")
      this.at(0.9, () => { s.px.t = 20 * dir; });
      this.at(1.6, () => { this.arms(back); s.px.t = 0; s.py.t = 0; s.lean.t = e.lean || 0; this.setMouth(m0); s.bY.t = e.brow[2]; });
      this.next.idle = this.t + 1.9;
    } else if (name === 'sobrancelha') {                          // levanta uma sobrancelha só, olhar de quem sabe das coisas
      const m0 = this.mouth; s.bYr.t = (e.brow[3] ?? e.brow[2]) - 22; s.bR.t = -8; s.bY.t = (e.brow[2] || 0) + 6; s.px.t = -10; this.setMouth('canto');
      this.at(1.3, () => { s.bYr.t = e.brow[3] ?? e.brow[2]; s.bR.t = e.brow[1]; s.bY.t = e.brow[2]; s.px.t = 0; this.setMouth(m0); });
      this.next.idle = this.t + 1.6;
    } else if (name === 'revira') {                               // revira os olhos (deboche): pupilas fazem um arco por cima
      const m0 = this.mouth; s.lid.t = 0.34; s.bYr.t = (e.brow[3] ?? e.brow[2]) - 16; s.bY.t = (e.brow[2] || 0) - 5; this.setMouth('canto'); s.lean.t = (e.lean || 0) - 2.2;
      [[15, -4, 0], [10, -15, 0.16], [0, -18, 0.32], [-12, -14, 0.48], [-16, -5, 0.64], [-10, 0, 0.9], [0, 0, 1.3]].forEach(([x, y, t]) => this.at(t, () => { s.px.t = x; s.py.t = y; }));
      this.at(0.6, () => { s.sq.vel += 0.9; });
      this.at(1.4, () => { s.lid.t = e.lid; s.bY.t = e.brow[2]; s.bYr.t = e.brow[3] ?? e.brow[2]; this.setMouth(m0); s.lean.t = e.lean || 0; });
      this.next.idle = this.t + 1.7;
    } else if (name === 'olhaLados') {                             // olha pra um lado, pro outro, e volta
      [[-20, 0, 0], [20, 0, 0.55], [0, 0, 1.15]].forEach(([x, y, t]) => this.at(t, () => { s.px.t = x; s.py.t = y; }));
      this.next.idle = this.t + 1.6;
    }
  }
  /* olha para um ponto da tela (o toque da pessoa, um botão) */
  /* acompanhar ao vivo (mouse se mexendo): olhos e um leve tombo do corpo vão atrás do ponteiro a cada quadro,
     sem somar inclinação e sem atrapalhar gestos; com os olhos "ocupados" pelo humor (ex.: tapando os olhos) não segue */
  segue(x, y) {
    if ((EMO[this.mood] || {}).look) return;
    const r = this.el.getBoundingClientRect(); if (!r.width) return;
    if (this.sleeping) this.wake();
    const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height * 0.42), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / (r.width * 0.9));
    this.s.px.t = (dx / d) * 22 * k; this.s.py.t = (dy / d) * 15 * k;
    this.s.lean.t = (EMO[this.mood]?.lean || 0) + Math.max(-2.2, Math.min(2.2, dx / 260));
    this.next.idle = this.t + 2.5;
  }
  lookAt(x, y, hold = 1.4) {
    const r = this.el.getBoundingClientRect(); if (!r.width) return;
    if (this.sleeping) this.wake();
    const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height * 0.45), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / (r.width * 1.5));
    this.s.px.t = (dx / d) * 20 * k; this.s.py.t = (dy / d) * 13 * k;
    this.s.lean.t += Math.max(-1.2, Math.min(1.2, dx / 300));
    this.next.idle = this.t + hold;
  }

  /* ---------- sendo carregado pelo dedo ----------
     O app manda, a cada quadro: velocidade (vx, vy em px/s), aceleração (ax, ay em px/s²), giro do corpo (w em °/s)
     e há quanto tempo o dedo está parado. Cada parte reage com a física de um corpo pendurado:
     - olhos: olham para onde ele está sendo levado; parado no ar, olham para baixo (medo de altura);
     - braços: abertos, se debatendo; ficam para trás do movimento e sobem quando ele desce (o ar empurra);
     - pés: pendurados pelo peso, chutando o ar, também ficando para trás;
     - corpo: achata quando acelera para cima, estica quando cai; boca de "o" e de grito com a velocidade. */
  pega() {
    const s = this.s;
    this.clear(); this.front = null; this.tonto = null; s.hand.t = 0; s.wL.t = 0; s.wR.t = 0; s.happy.t = 0; s.blush.t = 0;
    s.aL.set(8, 0.42); s.aR.set(8, 0.42); s.fL.set(7, 0.38); s.fR.set(7, 0.38); s.px.set(9, 0.72); s.py.set(9, 0.72);
    if (this.pose.l !== 'aberto' || this.pose.r !== 'aberto') this.arms(['aberto', 40, 'aberto', -40]);
    s.sq.vel -= 2.4; s.pz.t = 0.78; s.bY.t = -26; s.bYr.t = -26; this.setMouth('oo');   // susto de ser pego
    this.dr = { vx: 0, vy: 0, ax: 0, ay: 0, w: 0, parado: 0 };
  }
  arrasta(d) { if (this.dr) Object.assign(this.dr, d); }
  pendurado() {
    const d = this.dr, s = this.s, t = this.t, cl = (v, a, b) => Math.max(a, Math.min(b, v));
    const sp = Math.hypot(d.vx, d.vy), k = Math.min(1, sp / 1500), kv = Math.min(1, sp / 450);
    if (sp > 90) { s.px.t = (d.vx / sp) * 21 * kv; s.py.t = (d.vy / sp) * 14 * kv + (1 - kv) * 9; }
    else { s.px.t = Math.sin(t * 1.6) * 8; s.py.t = 11; }
    s.pz.t = 1 - 0.3 * k - (d.vy > 600 ? 0.08 : 0);
    const zz = d.parado > 5.5 ? Math.min(1, (d.parado - 5.5) / 1.5) : 0;   // seguro muito tempo: vai cochilando no dedo
    s.lid.t = 0.6 * zz;
    s.bL.t = 12 + 6 * k; s.bR.t = -12 - 6 * k; s.bY.t = -16 - 12 * k; s.bYr.t = s.bY.t;
    const boca = d.vy > 850 || k > 0.62 ? 'grito' : k > 0.16 ? 'oo' : zz > 0.5 ? 'o' : d.parado > 1.2 ? 'tristinha' : 'o';
    if (boca !== this.mouth) this.setMouth(boca);
    const trail = cl(-d.vx * 0.022 - d.w * 0.1, -40, 40), sobe = cl(d.vy * 0.016 - d.ay * 0.0004, -22, 28);
    const f = 2 * Math.PI * (4 + 2.8 * k), amp = (6 + 17 * k + (d.parado > 0.8 ? 7 : 0)) * (1 - 0.8 * zz);
    s.aL.t = 36 + trail + sobe + Math.sin(t * f) * amp;
    s.aR.t = -36 + trail - sobe + Math.sin(t * f + 2.1) * amp;
    // pendurado: os pés balançam, mas ficam PRESOS embaixo do sino (antes desciam até 88 e se soltavam do corpo)
    const kick = 6 + 9 * k, fk = 2 * Math.PI * (3.2 + 2.4 * k), base = cl(-16 + d.ay * 0.0003, -24, -8);
    s.fL.t = cl(base + Math.sin(t * fk) * kick, -30, -2); s.fR.t = cl(base + Math.sin(t * fk + Math.PI) * kick, -30, -2);
    const ft = cl(-d.vx * 0.02 - d.w * 0.15, -26, 26);
    s.fxL.t = ft; s.fxR.t = ft * 0.85;
    s.by.t = -70; s.bx.t = 0;
    s.sq.t = cl(-d.ay / 90000, -0.12, 0.12) + cl((Math.abs(d.vx) - Math.abs(d.vy)) / 16000, -0.07, 0.07);
    s.lean.t = cl(-d.w * 0.015, -4, 4);
  }
  /* largou: volta ao normal; as pupilas passam do ponto e balançam (inércia), e se foi muito sacudido fica tonto */
  solta({ vx = 0, vy = 0, tonto = false } = {}) {
    if (!this.dr) return;
    const s = this.s, cl = (v, a, b) => Math.max(a, Math.min(b, v));
    this.dr = null;
    s.aL.set(3.6, 0.5); s.aR.set(3.6, 0.5); s.fL.set(5, 0.55); s.fR.set(5, 0.55); s.fxL.t = 0; s.fxR.t = 0;
    const m = tonto ? 'tonto' : this.mood; this.mood = ''; this.setMood(m);
    s.px.set(3.1, 0.16); s.py.set(3.1, 0.16);
    s.px.vel += cl(vx * 0.07, -260, 260); s.py.vel += cl(vy * 0.07, -200, 200);
    if (Math.abs(vx) + Math.abs(vy) < 200) { s.px.vel += 120; }        // mesmo solto devagar, o olho dá uma balançadinha
    s.px.t = 0; s.py.t = 0; s.sq.vel += 2.4;
    this.at(1.7, () => { s.px.set(5, 0.85); s.py.set(5, 0.85); });
    if (tonto) { this.tonto = { a: this.t, ate: this.t + 3 }; this.next.idle = this.t + 3.2; }
  }
  /* bateu na beirada da tela voando */
  bate(lado) { const s = this.s; s.sq.vel += 3.4; s.lean.vel += lado * 60; s.pz.t = 0.7; this.setMouth('dentes'); s.lid.t = 0.5; this.at(0.25, () => { s.lid.t = 0; }); }
  /* anda de volta pro cantinho dele (passinhos) */
  anda(dir, dur = 1.4) {
    const s = this.s, e = EMO[this.mood], n = Math.max(2, Math.round(dur / 0.19));
    for (let i = 0; i < n; i++) this.at(i * 0.19, () => { const k = i % 2; s.fL.t = k ? 42 : 0; s.fR.t = k ? 0 : 42; s.by.vel -= 70; s.lean.t = dir * 3 + (k ? 1.2 : -1.2); s.aL.t = 14 + (k ? 16 : -10); s.aR.t = -14 + (k ? 10 : -16); s.px.t = dir * 16; s.py.t = 0; });
    this.at(n * 0.19, () => { s.fL.t = 0; s.fR.t = 0; s.lean.t = e.lean || 0; s.aL.t = e.arms[1]; s.aR.t = e.arms[3]; s.px.t = 0; s.sq.vel += 1.2; });
    this.next.idle = this.t + n * 0.19 + 0.5;
  }

  /* CORRIDINHA: ciclo de corrida contínuo, recalculado a cada quadro (60 fps), sem sprite e sem saltos.
     Pernas alternando (sobem e vão pra frente/trás), corpo quicando duas vezes por ciclo com amassa-e-estica
     no contato do pé (a "distorção" que dá peso), inclinado para a frente, gingando de lado, braços
     balançando ao contrário das pernas e olhar para onde vai. Começa e termina suave. */
  corre(dir = 1, dur = 1) {
    const s = this.s;
    if (!this.corrida) this.molasAntes = ['fL', 'fR', 'fxL', 'fxR', 'by', 'bx', 'sq', 'lean', 'aL', 'aR'].map((k) => [k, s[k].f, s[k].z]);
    [['fL', 11, 0.55], ['fR', 11, 0.55], ['fxL', 11, 0.6], ['fxR', 11, 0.6], ['by', 12, 0.6], ['bx', 7, 0.7], ['sq', 12, 0.5], ['lean', 6, 0.75], ['aL', 10, 0.55], ['aR', 10, 0.55]].forEach(([k, a, b]) => s[k].set(a, b));
    this.corrida = { dir: dir < 0 ? -1 : 1, t0: this.t, ate: this.t + Math.max(0.35, dur) };
    this.wake && this.sleeping && this.wake();
  }
  cicloCorrida() {
    const s = this.s, c = this.corrida, e = EMO[this.mood] || {};
    if (this.t >= c.ate) {                                         // chegou: pés no chão, assenta o peso
      this.corrida = null;
      (this.molasAntes || []).forEach(([k, a, b]) => s[k].set(a, b));
      s.fL.t = 0; s.fR.t = 0; s.fxL.t = 0; s.fxR.t = 0; s.by.t = 0; s.bx.t = 0; s.sq.t = 0; s.sq.vel += 1.1;
      s.lean.t = e.lean || 0; s.px.t = 0; if (e.arms) { s.aL.t = e.arms[1]; s.aR.t = e.arms[3]; }
      this.next.idle = this.t + 0.6;
      return;
    }
    const d = c.dir, el = this.t - c.t0, falta = c.ate - this.t;
    const A = Math.max(0, Math.min(1, el / 0.22, falta / 0.28));      // entra e sai suave
    const ph = el * Math.PI * 2 * 2.1;                               // 2,1 ciclos por segundo (4,2 passos)
    const sn = Math.sin(ph), salto = Math.abs(sn);
    // passada de verdade: o pé sobe enquanto vai pra FRENTE (aparece do lado do sino, não escondido atrás),
    // pousa na frente e, no chão, empurra pra trás. Escala do desenho: ~2000 unidades de largura.
    const R = 46 * A, SOBE = 62 * A, cs = Math.cos(ph); // passada que não sai de baixo do sino
    s.fL.t = Math.max(0, sn) * SOBE;  s.fxL.t = -cs * R * d;     // pé esquerdo
    s.fR.t = Math.max(0, -sn) * SOBE; s.fxR.t = cs * R * d;      // pé direito, meio ciclo depois
    s.by.t = -salto * 62 * A;                                                          // corpo quica a cada passo
    s.sq.t = (0.08 - salto * 0.16) * A;                                                // amassa no contato, estica no ar
    s.lean.t = (d * 8 + Math.sin(ph * 2) * 1.6) * A + (e.lean || 0) * (1 - A);         // inclinado pra frente
    s.bx.t = sn * 12 * A;                                                              // ginga de lado
    s.aL.t = 24 + sn * 40 * A; s.aR.t = -24 + sn * 40 * A;                              // braços ao contrário das pernas
    s.px.t = d * 16 * A; s.py.t = 2;                                                   // olha para onde vai
    // na corrida a curva vale exata em cada quadro (sem a mola atrasar nem achatar o passo)
    const mix = Math.max(0.22, A); for (const k of ['fL', 'fR', 'fxL', 'fxR', 'by', 'sq', 'lean', 'bx', 'aL', 'aR']) { s[k].v += (s[k]._t - s[k].v) * mix; s[k]._vel = 0; } // entra e sai misturando, sem pular
  }

  /* VIDA PRÓPRIA: a cada poucos segundos uma micro-reação natural, escolhida pelo sentimento e pela hora
     (bocejar, olhar para um lado e para o outro, levantar a sobrancelha, sorrisinho, suspiro, piscar devagar…) */
  vida() {
    const m = this.mood, s = this.s, h = new Date().getHours(), noite = h >= 22 || h < 6;
    const sono = ['cansado', 'sono', 'sonolento'].includes(m) || noite;
    const L = [['olhaLados', 3], ['sobrancelha', 2], ['piscaLento', 2], ['balanca', m === 'feliz' || m === 'acena' ? 1.5 : 0.4], ['cabeca', 2]];
    if (sono) L.push(['boceja', 3.5], ['piscaLento', 2]);
    if (['feliz', 'acena', 'amor', 'apaixonado', 'emocionado'].includes(m)) L.push(['sorriso', 2.5]);
    if (['triste', 'chorando'].includes(m)) L.push(['suspiro', 3]);
    if (m === 'desconfiado') L.push(['sobrancelha', 3], ['olhaLados', 2]);
    if (m === 'bravo') L.splice(0, L.length, ['bufa', 3], ['olhaLados', 1]);
    let r = Math.random() * L.reduce((a, x) => a + x[1], 0), g = L[0][0];
    for (const [n, w] of L) { if ((r -= w) <= 0) { g = n; break; } }
    const e = EMO[m] || {};
    if (g === 'piscaLento') { const b = s.lid.t; s.lid.set(5, 0.9); s.lid.t = 1; this.at(0.42, () => { s.lid.t = b; }); this.at(0.9, () => s.lid.set(16, 1)); }
    else if (g === 'cabeca') { const d = Math.random() < 0.5 ? -1 : 1; s.lean.t = (e.lean || 0) + d * 4; s.px.t = d * 22; s.py.t = -6; this.at(1.3, () => { s.lean.t = e.lean || 0; s.px.t = 0; s.py.t = 0; }); }
    else if (g === 'sorriso') { const bo = this.mouth; this.setMouth('riso'); this.at(1.1, () => { this.setMouth(bo); s.happy.t = e.happy || 0; }); }
    else if (g === 'suspiro') { s.sq.vel -= 0.9; s.py.t = 14; s.bY.t = (e.brow?.[2] || 0) - 8; this.at(0.7, () => { s.sq.vel += 1.1; }); this.at(1.6, () => { s.py.t = (e.look || [0, 0])[1]; s.bY.t = e.brow?.[2] || 0; }); }
    else if (g === 'bufa') { s.sq.vel += 1.4; s.bY.t = (e.brow?.[2] || 0) + 6; this.at(0.5, () => { s.bY.t = e.brow?.[2] || 0; }); }
    else this.act(g);
  }

  /* vida própria */
  idle() {
    const s = this.s, e = EMO[this.mood];
    if (this.corrida) return this.cicloCorrida();
    if (this.dr) { this.pendurado(); if (this.t >= this.next.blink) { this.blink(false); this.next.blink = this.t + 3 + Math.random() * 3; } return; }
    if (this.tonto) {                                              // tonto: corpo bambo, cambaleando
      const A = Math.min(1, Math.max(0, (this.tonto.ate - this.t) / 1.2));
      s.lean.t = Math.sin(this.t * 4.1) * 3.4 * A; s.bx.t = Math.sin(this.t * 4.1 + 1.2) * 9 * A;
      if (this.t >= this.next.blink) { this.blink(true); this.next.blink = this.t + 1.4 + Math.random(); }
      return;
    }
    if (this.t >= this.next.idle) {
      const amp = this.calm ? 0 : e.amp ?? 1;
      if (amp) {                                                   // pose pequena e segurada (nada de gesto grande parado)
        s.lean.t = (e.lean || 0) + [-1, -0.5, 0, 0.5, 1][Math.floor(Math.random() * 5)] * amp;
        s.bx.t = (Math.random() - 0.5) * 6 * amp;
        s.sq.vel += 0.2;                                           // assentar o peso
      }
      if (!e.look) { const r = Math.random(); s.px.t = r < 0.35 ? 0 : (Math.random() - 0.5) * 36; s.py.t = r < 0.35 ? 0 : (Math.random() - 0.5) * 20; }
      if (Math.random() < 0.12 && !this.talk) { s.bY.t = e.brow[2] - 12; s.bYr.t = (e.brow[3] ?? e.brow[2]) - 12; this.at(0.6, () => { s.bY.t = e.brow[2]; s.bYr.t = e.brow[3] ?? e.brow[2]; }); }
      this.next.idle = this.t + 1.8 + Math.random() * 1.8;          // segura a pose (como no vídeo) e economiza bateria
    }
    if (this.t >= this.next.blink) { this.blink(Math.random() < 0.18); this.next.blink = this.t + 2 + Math.random() * 3.4; }
    if (this.t >= (this.next.vida ?? 2.5) && !this.calm && !this.talk && !this.q.length) { this.vida(); this.next.vida = this.t + 2.8 + Math.random() * 3.8; }
    if (e.loop && !this.calm && this.t >= this.loopAt) {
      const L = e.loop;
      if (L === 'tchau') { if (this.loopN++ >= 3) return this.setMood('feliz'); this.act('tchau'); this.loopAt = this.t + 3.2 + Math.random() * 2; } // acena 3 vezes e fica sorrindo
      else if (L === 'pulo') { if (this.loopN++ >= 3) return this.setMood('feliz'); this.act('pulo'); this.loopAt = this.t + 0.95; } // comemora: até 3 pulos
      else if (L === 'danca') {
        if (this.loopN++ >= 4) return this.setMood('feliz');      // dança: até 4 compassos (~1,7 s)
        const k = this.loopN % 2;
        s.lean.t = k ? 6 : -6; s.by.t = 0; s.by.vel -= 160; s.aL.t = k ? 24 : -14; s.aR.t = k ? 14 : -24; s.fL.t = k ? 22 : 0; s.fR.t = k ? 0 : 22;
        this.loopAt = this.t + 0.42;
      } else if (L === 'cochilo') { s.lean.t = s.lean.t > 1 ? -0.5 : 2.6; s.by.t = s.lean.t > 1 ? 6 : 0; this.loopAt = this.t + 2.3; }
      else if (L === 'tremer') { s.lean.t = (s.lean.t > 0 ? -1 : 1) * 1.1; this.loopAt = this.t + 0.07; }
    }
  }

  frame(now) {
    let dt = Math.min(0.05, (now - this.last) / 1000);
    if (!(dt > 0)) { if (!(dt === 0)) this.last = now; return; } // dois quadros no mesmo instante (iPhone): dividir por zero virava NaN e o corpo sumia de vez
    this.last = now;
    for (const k in this.s) { const m = this.s[k]; if (!Number.isFinite(m.v) || !Number.isFinite(m._t) || !Number.isFinite(m._vel)) { m.v = 0; m._t = 0; m._vel = 0; } } // se algo ficou inválido, volta pro repouso
    if ((!this.visible && !this.fake && this.fake !== 0) || document.hidden || !IMG) return;
    if (this.calm) { const s = this.s; ['lean', 'bx', 'by', 'sq', 'bad', 'bend'].forEach((k) => { s[k]._t = 0; s[k].v = 0; s[k]._vel = 0; }); } // reduzir movimento: corpo parado
    const n = Math.max(1, Math.ceil(dt / (1 / 240)));               // passos pequenos: molas estáveis em qualquer taxa de tela
    for (let i = 0; i < n; i++) {
      this.t += dt / n;
      while (this.q.length) { const j = this.q.findIndex((x) => x[0] <= this.t); if (j < 0) break; const [, fn] = this.q.splice(j, 1)[0]; fn(); }
      if (i === 0 && !this.calm) this.idle();
      for (const k in this.s) this.s[k].step(dt / n);
      this.punho(dt / n);
      { const S2 = this.s, h2 = dt / n, pl = this._pl ?? S2.lean.v, px2 = this._pbx ?? S2.bx.v, py2 = this._pby ?? S2.by.v;
        const vx = (S2.bx.v - px2) / h2 + (S2.lean.v - pl) / h2 * 9, vy = (S2.by.v - py2) / h2;
        this._pl = S2.lean.v; this._pbx = S2.bx.v; this._pby = S2.by.v;
        // badalo: o corpo anda, ele fica pra trás e depois passa do ponto (pêndulo)
        S2.bad.vel += (-vx * 0.0011 + (this.dr ? -this.dr.vx * 0.00004 : 0)) * 60 * h2 * 2.2 - (Math.abs(vy) > 400 ? Math.sign(S2.bad.v || 1) * 0.02 : 0);
        const cr = this.corrida, fase = cr ? (this.t - cr.t0) * Math.PI * 2 * 2.1 : 0, Ac = cr ? Math.min(1, (this.t - cr.t0) / 0.22, (cr.ate - this.t) / 0.28) : 0;
        S2.bad.t = -S2.lean.v * 0.55 + (cr ? (-cr.dir * 14 + Math.sin(fase * 2) * 5) * Ac : 0);      // correndo: fica pra trás e balança a cada passo
        if (cr && this.t >= cr.ate - 0.02 && !cr.solto) { cr.solto = true; S2.bad.vel += cr.dir * 260; S2.bend.vel += cr.dir * 260; } // freou: passa do ponto
        if (S2.bad.v > 24) { S2.bad.v = 24; S2.bad._vel *= -0.4; } if (S2.bad.v < -24) { S2.bad.v = -24; S2.bad._vel *= -0.4; }
        // curvatura: o topo do sino atrasa em relação à base quando o corpo se move de lado
        S2.bend.t = Math.max(-34, Math.min(34, -vx * 0.045 + (this.dr ? -this.dr.vx * 0.012 : 0) + (cr ? (-cr.dir * 16 + Math.sin(fase * 2) * 4) * Ac : 0)));
      }
    }
    this.draw();
    if (!this.manual && this.quieto()) this.dorme();
  }

  /* novo desenho: o boneco do vivo.js, guiado pelas molas daqui (inclinação, pulo, achatado, olhar, piscada, fala) */
  drawVivo() {
    const s = this.s, L = this.lv || (this.lv = new Lembra());
    const dt = Math.max(0, Math.min(0.05, this.t - (this.lvT ?? this.t))); this.lvT = this.t;
    // Este relógio alimenta só o corpo articulado. O rosto recebe o
    // quadro exato das molas do Rig e visemas da trilha, sem animação duplicada.
    L.s.pisca = Infinity;
    L.s.fala = 0;
    const X = this.xf || {}, kb = kOf(X, 'body');
    const cv = this.cv, W = cv.width, H = cv.height;
    if (VIVO_CV.width !== W || VIVO_CV.height !== H) { VIVO_CV.width = W; VIVO_CV.height = H; }
    // o corpo novo tem as MESMAS medidas do antigo (770×776 contra 772×816): 1 unidade do vivo = 1 do desenho antigo,
    // deslocado de VIVO_OFS. Assim roupas e objetos (roupas.js, feitos no corpo antigo) caem no lugar certo.
    const AC = this.ac, seg = { l: AC && AC.mao && AC.mao.l ? ((AC.l && AC.l[0]) || 'cima') : null, r: AC && AC.mao && AC.mao.r ? ((AC.r && AC.r[0]) || 'cima') : null };
    { const R0 = { baixo: [12, -12], cima: [-16, 16], aberto: [6, -6] }, pl = this.pose.l || 'baixo', pr = this.pose.r || 'baixo', rad = Math.PI / 180;
      // o corpo acelera → o braço fica pra trás (inércia); sobe rápido → braço cai, desce → braço flutua
      const vy = s.by._vel || 0, vx = (s.bx._vel || 0) + (s.lean._vel || 0) * 9, lag = Math.max(-0.5, Math.min(0.5, vy * 0.0009)), lx = Math.max(-0.45, Math.min(0.45, vx * 0.0011));
      L.s.ext = {
        l: { pose: pl, d: -((s.aL.v - (R0[pl] || R0.baixo)[0]) * rad) + lag - lx, d2: lag * 0.6, mao: PINCA_VIVO[this.formaDe('l', pl)] },
        r: { pose: pr, d: (s.aR.v - (R0[pr] || R0.baixo)[1]) * rad + lag + lx, d2: lag * 0.6, mao: PINCA_VIVO[this.formaDe('r', pr)] },
      };
    }
    const guardaChuva = (lado) => AC?.clima && AC.mao?.[lado] ? pegaDe(AC.mao[lado]).guardaChuva : null;
    const anterior = L.s.segura;
    L.s.segura = Object.fromEntries(['l', 'r'].map((lado) => [lado,
      guardaChuva(lado) ? 'chuva' : seg[lado] && (seg[lado] === 'baixo' ? 'baixo' : 'cima')]));
    // Com movimento reduzido não há passos da mola: assenta a pose final imediatamente.
    if (this.calm) for (const lado of ['l', 'r']) {
      const assinatura = [this.pose[lado], this.s[lado === 'l' ? 'aL' : 'aR'].v, anterior[lado], L.s.segura[lado]].join(':');
      this.poseCalma ||= {};
      if (this.poseCalma[lado] !== assinatura) { delete L.s.juntas[lado]; delete L.s.troca[lado]; this.poseCalma[lado] = assinatura; }
    }
    // Acessórios e canvas usam as juntas deste mesmo quadro, inclusive na primeira pintura após vestir.
    const P = L.passo(this.calm ? 0 : dt);
    P.bracosAtor = Object.fromEntries(['l','r'].map(l=>[l,{
      pose: this.pose[l], objeto: !!AC?.mao?.[l], toque: this.toque?.[l]?.ate>this.t,
      aceno: !this.calm&&!this.voz ? this.t-(this.tchauAprovadoT??Infinity) : -1,
      desvio: L.s.ext[l]?.d, pulso: this.pulso?.[l]?.psi, inercia: L.s.ext[l]?.d2,
    }]));
    const sq = Math.max(-0.14, Math.min(0.14, (s.sq.v + s.sag.v) * (1 - kb)));
    const v = P.vista; v.amassa = [v.amassa[0] * (1 + sq * 0.7) * (X.body ?? 1), v.amassa[1] * (1 - sq)];
    v.gira = (v.gira || 0) + (s.lean.v * (1 - kb) * Math.PI) / 180; v.sobe = (v.sobe || 0) + Math.max(0, -s.by.v) * 0.62;
    const t = this.calm ? 0 : this.t;
    Object.assign(P, olhosDoRig(s),
      faceNatural({mood:this.mood,mouth:this.mouth,previous:this.pm,elapsed:this.t-(this.pmT??this.t),scale:s.mz.v,voice:!!this.voz,voiceTransition:!!this.pmVoz,reduced:this.calm,joy:s.happy.v,gaze:s.px.v,style:this.boca}));
    P.rosto = inerciaDoRosto({ giroVel: s.lean._vel, yVel: s.by._vel, curvatura: s.bend.v, olhaX: s.px.v, reduzido: this.calm });
    P.pupila = [faixa(s.px.v, -31, 31), faixa(s.py.v, -22, 22)];
    P.pupOffset = { l: [0, 0], r: [0, 0] };
    if (this.tonto && !this.calm) {
      const tt = this.t - this.tonto.a, k = faixa(tt / .25, 0, 1) * faixa((this.tonto.ate - this.t) / .9, 0, 1);
      const ph = tt * 2 * Math.PI * (1.9 - tt * .25);
      P.pupOffset = { l: [Math.cos(ph) * 18 * k, Math.sin(ph) * 12 * k], r: [-Math.cos(ph) * 18 * k, Math.sin(ph) * 12 * k] };
    }
    P.blush = faixa(s.blush.v, 0, 1); P.faceFx = this.fx || ''; P.lagrima = this.lagri;
    P.mouthFx = this.voz ? (this.mouth === 'e' ? 'dentes' : '') : this.boca || ({ canto: 'canto', beijo: 'beijo', dentes: 'dentes', cerrado: 'dentes' }[this.mouth] || '');
    P.tempo = t; P.badalo = this.calm ? 0 : faixa(s.bad.v * Math.PI / 180, -.45, .45);
    P.bend = this.calm ? 0 : faixa(s.bend.v, -34, 34);
    P.semBracos = !!AC?.semBracos;
    P.semSombra = true; // sombra fixa da cena, desenhada uma vez abaixo
    const tempoOculos = this.calm ? 2 : Math.max(0, this.t - (this.oculosT0 ?? this.t - 2));
    const maoOculos = !seg.l ? 'l' : !seg.r ? 'r' : null;
    const pondoOculos = !!(AC?.oculosSol && maoOculos && tempoOculos < .88);
    const aproximaOculos = pondoOculos ? suave((tempoOculos - .06) / .43) : 1;
    if (pondoOculos) {
      const foco = suave(tempoOculos / .15) * (1 - suave((tempoOculos - .40) / .32));
      P.pupila[0] = lerpN(P.pupila[0], maoOculos === 'l' ? -23 : 23, foco);
      P.pupila[1] = lerpN(P.pupila[1], 11 * (1 - aproximaOculos), foco);
    }
    this.viradaVivo = this.calm ? 0 : lerpN(this.viradaVivo || 0,
      faixa(s.px.v / 86, -.37, .37) * (AC?.cab || AC?.ros || AC?.oculosSol || AC?.mao?.l || AC?.mao?.r ? .17 : 1),
      1 - Math.exp(-dt * 10));
    P.virada = this.viradaVivo;
    P.brilhoOlho = this.enf === 'brilhos' || this.mood === 'comemora' ? .88 : .30;
    if (VIVO_WEBGL) {
      // Keep both brows on the dome during a gaze-led turn.
      P.sob[0] += Math.max(0, -P.virada) * 24;
      P.sob[2] += Math.max(0, P.virada) * 24;
    }
    P.cheek = [0, 0]; P.contatoBraco = [0, 0];
    for (const [i, lado] of ['l', 'r'].entries()) {
      const F = P.perna[lado], B = P.braco[lado], folga = i ? 'R' : 'L';
      F.A[0] += faixa(s['fx' + folga].v, -26, 26);
      const levantar = faixa(s['f' + folga].v, -30, 44);
      F.A[1] -= levantar;
      const rumo = this.corrida && !this.calm
        ? this.corrida.dir * suave((this.t - this.corrida.t0) / .22)
        : P.virada;
      F.ponta = faixa(rumo, -1, 1);
      F.pe += levantar * (i ? -.004 : .004) + F.ponta * .11;
      F.N = [lerpN(F.K[0], F.A[0], .52) + F.ponta * (12 + Math.max(0, levantar) * .42),
             lerpN(F.K[1], F.A[1], .52)];
      if (pondoOculos && lado === maoOculos) {
        const k = aproximaOculos * (1 - suave((tempoOculos - .50) / .38));
        const alvo = [lado === 'l' ? 181 : 576, 378];
        const [E, W] = curva(B.S, alvo, i ? 1 : -1, [118, 105]);
        B.E = B.E.map((v, n) => lerpN(v, E[n], k));
        B.W = B.W.map((v, n) => lerpN(v, W[n], k));
        B.ang = lerpN(B.ang, i ? -2.38 : -.79, k);
        P.contatoBraco[i] = k;
      }
      const toca = this.toque?.[lado];
      if (toca && toca.ate > this.t && !this.calm && !L.s.segura[lado]) {
        const k = suave((this.t - toca.t0) / .31) * suave((toca.ate - this.t) / .24);
        const p = toca.pos(this.t).map((v, n) => v - VIVO_OFS[n]);
        const ang = Math.atan2(p[1] - B.S[1], p[0] - B.S[0]), alvo = [p[0] - Math.cos(ang) * 48, p[1] - Math.sin(ang) * 48];
        const [E, W] = curva(B.S, alvo, i ? 1 : -1, [108, 85]);
        B.E = B.E.map((v, n) => lerpN(v, E[n], k)); B.W = B.W.map((v, n) => lerpN(v, W[n], k));
        B.ang += Math.atan2(Math.sin(ang - B.ang), Math.cos(ang - B.ang)) * k;
        B.destino = [542 + (p[0] - 384) / 1.23, 1101 + (p[1] - 902) / 1.23];
        P.contatoBraco[i] = toca.atravessa === false ? 0 : k;
        P.cheek[i] = (toca.aperta || 0) * k;
      } else if (!L.s.segura[lado] && !this.calm) {
        B.ang += faixa(this.pulso?.[lado]?.psi || 0, -.45, .45);
      }
    }
    const clima = this.luz?.k || '';
    const ilumina = { sol: [1.025, 1.0, .98], calor: [1.03, .98, .94], chuva: [.977, .99, 1.015],
      pancadas: [.977, .99, 1.015], tempestade: [.925, .95, 1.02], neve: [.975, 1, 1.025], frio: [.98, .99, 1.025] };
    P.luz = this.luz?.noite ? [.89, .91, 1.015] : ilumina[clima];
    const pegas = {};
    for (const lado of ['l', 'r']) {
      const tipo = guardaChuva(lado);
      if (tipo) {
        const Pg = pegaDe(AC.mao[lado]);
        pegas[lado] = pegaGuardaChuva(P.braco[lado], lado, tipo, inclDe(Pg, t), this.pulso?.[lado]?.a, this.calm);
      }
    }
    // In WebGL every accessory shares the articulated palm pivot and rotation.
    // The Canvas painting remains available for the open umbrella when WebGL is unavailable.
    const presos = {};
    const tempoMao = this.calm ? 0 : Math.max(.001, this.t - (this.maoT0 ?? this.t));
    if (VIVO_WEBGL) {
      for (const lado of ['l', 'r']) {
        const fn = AC?.mao?.[lado];
        if (!fn) continue;
        const pg = pegaDe(fn), b = P.braco[lado], alvo = inclDe(pg, t);
        const angulo = (lado === 'l' ? -1 : 1) * (this.calm ? inclDe(pg, 0) : (this.pulso?.[lado]?.a ?? alvo));
        presos[lado] = { fn, pg, ...(pegas[lado] || { ...pivoDaMao(b), angulo }) };
      }
      P.grip = Object.fromEntries(Object.keys(presos).map(lado => [lado, true]));
      P.gripWidth = Object.fromEntries(Object.entries(presos).map(([lado, {pg}]) => [lado, faixa((pg.w || 13) * 1.32, 10, 114)]));
      P.dedos = Object.fromEntries(Object.keys(presos).map(lado => [lado, fechamentoDaMao(tempoMao, this.calm)]));
    }
    const original = !VIVO_WEBGL && ['l', 'r'].find((lado) => guardaChuva(lado) === 'aberto');
    if (original) P.guardaOriginal = { angulo: this.calm ? 0 : Math.max(-.075, Math.min(.075, (pegas[original]?.angulo || 0) * .15)) };
    if (P.guardaOriginal) {
      const esc = this.scale, cx = (VIVO_OFS[0] + 384 - this.vista.x) * esc;
      // Enquadra a arte inteira sem escalar nem virar apenas a sombrinha.
      const chao = (VIVO_OFS[1] + 902 - this.vista.y) * esc;
      const z = Math.min(1, (chao - Math.min(65 * esc, (v.sobe || 0) * esc) - 14 * esc) / (1450 * esc), W / (1620 * esc));
      P.guardaOriginal.enquadra = z;
      P.guardaOriginal.desloca = Math.max(0, cx + 965 * esc * z - W + W * .024);
    }
    const ancora = (lado) => {
      const B = P.braco[lado], i = lado === 'l' ? 0 : 1;
      if (VIVO_WEBGL) return [B.W[0] + 43 * Math.cos(B.ang), B.W[1] + 43 * Math.sin(B.ang)];
      const [x,y,z] = retargetArm(B, i ? -1 : 1, P.contatoBraco[i]).hand;
      return [384 + 1.23 * (x - Math.sin(z) * 27 - 542),
              902 + 1.23 * (y + Math.cos(z) * 27 - 1101)];
    };
    P.gripAngle = Object.fromEntries(Object.entries(VIVO_WEBGL ? presos : pegas).map(([lado, peg]) => [lado, peg.angulo]));
    const cx = VIVO_OFS[0] + 384 + s.bx.v * (1 - kb), cy = VIVO_OFS[1] + 902;
    VIVO.desenha({ x: (cx - this.vista.x) * this.scale, y: (cy - this.vista.y) * this.scale, esc: this.scale, ...v }, P);
    const c = this.ctx; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    if (!this.semSombra) {
      const alto = Math.max(0, v.sobe) / 160, k2 = Math.max(0.4, 1 - alto * 0.5), gx = (FEET[0] + s.bx.v * 0.3 - this.vista.x) * this.scale, gy = (FEET[1] + 10 - this.vista.y) * this.scale, rr = 300 * k2 * this.scale;
      const g0 = c.createRadialGradient(gx, gy, 0, gx, gy, rr); g0.addColorStop(0, `rgba(60,22,4,${Math.max(.03, .26 - alto * .1).toFixed(3)})`); g0.addColorStop(1, 'rgba(60,22,4,0)');
      c.save(); c.translate(gx, gy); c.scale(1, 0.15); c.fillStyle = g0; c.beginPath(); c.arc(0, 0, rr, 0, Math.PI * 2); c.fill(); c.restore();
    }
    // roupa: mesma transformação do corpo (chão → giro → achatado), nas medidas do desenho antigo
    const corpoT = () => {
      c.setTransform(this.scale, 0, 0, this.scale, -this.vista.x * this.scale, -this.vista.y * this.scale);
      c.translate(cx, cy);
      c.rotate(v.gira || 0);
      c.translate(0, -(v.sobe || 0));
      c.scale(v.amassa[0], v.amassa[1]);
      c.translate(-(VIVO_OFS[0] + 384), -cy);
    };
    if (AC && AC.atras) { c.save(); corpoT(); AC.atras(c, this.t); c.restore(); }
    for (const lado of ['l', 'r']) {
      const peg = VIVO_WEBGL ? presos[lado] : pegas[lado];
      if (!peg || lado === original || peg.pg?.envolve) continue;
      const fn = AC.mao[lado], Pg = pegaDe(fn);
      const [x, y] = VIVO_WEBGL ? [peg.x, peg.y] : ancora(lado);
      c.save(); corpoT(); c.translate(x + VIVO_OFS[0], y + VIVO_OFS[1]); c.rotate(peg.angulo);
      c.scale(1.32, 1.32); c.translate(-Pg.x, -Pg.y); fn(c, tempoMao); c.restore();
    }
    // Demais acessórios conservam suas camadas e o desenho de dedos já usado por eles.
    const objetos = (haste) => { if (VIVO_WEBGL) return; for (const lado of ['l', 'r']) {
      const fn = AC && AC.mao && AC.mao[lado], B = P.braco && P.braco[lado]; if (!fn || !B || guardaChuva(lado)) continue;
      const Pg = pegaDe(fn); if ((Pg.tipo === 'haste') !== haste) continue;
      const th = inclDe(Pg, this.t), [x,y] = ancora(lado);
      const hx = x + VIVO_OFS[0], hy = y + VIVO_OFS[1];
      const ro = lado === 'l' ? -th : th, m = lado === 'l' ? -1 : 1; // +x local = longe do corpo
      c.save(); corpoT(); c.translate(hx, hy); c.rotate(ro);
      c.save(); c.scale(1.32, 1.32); c.translate(-Pg.x, -Pg.y); fn(c, this.t); c.restore();
      if (Pg.tipo === 'alca') c.rotate(Math.PI / 2);                                 // alça deitada: os dedos descem por cima dela
      dedosSegura(c, { w: (Pg.tipo === 'lado' ? (Pg.w || 80) : Math.min(Pg.w || 12, 60)) * 1.32, lado: m, borda: Pg.tipo === 'lado' });
      c.restore();
    } };
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(VIVO_CV, 0, 0);
    // A garrafa passa diante da palma; os dedos fecham sobre o cilindro.
    for (const [lado, peg] of Object.entries(presos)) {
      if (!peg.pg?.envolve) continue;
      c.save(); corpoT(); c.translate(peg.x + VIVO_OFS[0], peg.y + VIVO_OFS[1]); c.rotate(peg.angulo);
      c.save(); c.scale(1.32, 1.32); c.translate(-peg.pg.x, -peg.pg.y); peg.fn(c, tempoMao); c.restore();
      // Na garrafa, os dedos vêm da borda externa e o polegar faz oposição por dentro.
      c.scale(lado === 'r' ? 1 : -1, 1);
      c.lineCap = 'round';
      // A borda da palma liga a base do punho aos nós dos dedos.
      c.beginPath(); c.moveTo(13,41); c.bezierCurveTo(35,43,57,30,56,10);
      c.lineTo(55,-16); c.quadraticCurveTo(54,-27,47,-25);
      c.bezierCurveTo(43,-8,48,21,13,41); c.fillStyle='#ed7527'; c.fill();
      for (const [i, alcance] of [39, 46, 41, 31].entries()) {
        const y = -21 + i * 15;
        c.beginPath(); c.moveTo(51, y - 3); c.quadraticCurveTo(46, y + 6, 51 - alcance, y + 4);
        c.strokeStyle = '#c65312'; c.lineWidth = 15; c.stroke();
        c.strokeStyle = '#fa872f'; c.lineWidth = 11; c.stroke();
      }
      c.beginPath(); c.moveTo(-51, -8); c.quadraticCurveTo(-44, -24, -24, -28);
      c.strokeStyle = '#cd5a16'; c.lineWidth = 21; c.stroke();
      c.strokeStyle = '#ff923c'; c.lineWidth = 16; c.stroke();
      c.restore();
    }
    { const cab = AC?.cab || (natalAtivo() ? gorroNatal : null);
      if (cab) {
        // pompom do gorro: mola amortecida que fica pra trás quando o corpo gira ou pula (movimento secundário)
        const ph = this._pom || (this._pom = { dx: 0, dy: 0, vx: 0, vy: 0, g: v.gira || 0, s: v.sobe || 0 });
        const dg = (v.gira || 0) - ph.g, ds = (v.sobe || 0) - ph.s; ph.g = v.gira || 0; ph.s = v.sobe || 0;
        ph.vx += -dg * 900 - ph.dx * 0.18; ph.vy += ds * 1.2 + 0.6 - ph.dy * 0.18; ph.vx *= 0.82; ph.vy *= 0.82;
        ph.dx = Math.max(-26, Math.min(26, ph.dx + ph.vx)); ph.dy = Math.max(-16, Math.min(22, ph.dy + ph.vy));
        c.save(); corpoT(); cab(c, this.t, ph); c.restore();
      } }
    if (AC && AC.ros) { c.save(); corpoT(); AC.ros(c, this.t); c.restore(); }
    if (AC?.oculosSol) {
      c.save(); corpoT();
      c.translate((maoOculos === 'r' ? 53 : -53) * (1 - aproximaOculos), -39 + 77 * (1 - aproximaOculos));
      c.globalAlpha *= pondoOculos ? suave(tempoOculos / .24) : 1;
      AC.oculosSol(c, t);
      c.restore();
    }
    objetos(true); objetos(false);
    if (this.luz?.k && !this.calm) {
      // Neve ainda pousa/escorre no ator. Chuva já é desenhada no cartão e
      // no tecido do guarda-chuva, sem partículas atravessando a cobertura.
      c.save(); corpoT(); luzDoTempo(c, { ...this.luz, dt: Math.max(0, this.t - this.luz.t0) }, t); c.restore();
    }
    if (this.enf && !this.calm) { c.save(); corpoT(); enfeite(c, this.enf, t); c.restore(); }
  }
  usaVivo() { return VIVO_WEBGL; }

  draw() {
    if (VIVO === null) vivoPronto();
    // O encaixe no ícone de abertura usa coordenadas absolutas de partes.
    // Não simplificar o logo institucional para a silhueta do rosto.
    if (VIVO && !this.xf?.abs) return this.drawVivo();
    const c = this.ctx, s = this.s, L = LAY, e = EMO[this.mood];
    if (!L || !IMG) return;
    this.maosNovas = temMao('relax');
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, this.cv.width, this.cv.height);
    c.setTransform(this.scale, 0, 0, this.scale, -this.vista.x * this.scale, -this.vista.y * this.scale);
    const img = (n, x, y, w, h) => { const l = !kOf(this.xf || {}, 'body') && LUZ[n], i = IMG[n]; if (i && i.naturalWidth) c.drawImage(i, x, y, w, h); if (l) c.drawImage(l, x, y, w, h); }; /* desenho original sempre por baixo: se o iPhone descartar a tela de luz (memória), o corpo não some */
    const at = (n, dx = 0, dy = 0) => { const [x, y, w, h] = L[n]; img(n, x + dx, y + dy, w, h); };
    const X = Object.assign({ eye: 1, eyeDx: 0, eyeDy: 0, pupil: 1, pupilDx: 0, pupilDy: 0, brow: 1, browDy: 0, mouth: 1, mouthDy: 0, body: 1, limbs: 1 }, this.xf || {}); // deformação peça a peça (abertura)
    const breath = this.calm ? 0 : Math.sin((this.t / 3.2) * Math.PI * 2) * 0.012;   // respiração: 1,2%, 3,2 s
    const kb = kOf(X, 'body');
    const sq = Math.max(-0.14, Math.min(0.14, (s.sq.v + breath + s.sag.v) * (1 - kb))); // achata/estica com volume, no máx. 14%
    const sy = 1 - sq, sx = (1 + sq * 0.7) * X.body;
    // SOMBRA DE CONTATO no chão: menor e mais clara quanto mais alto ele está (pulo, carregado no dedo)
    if (!this.semSombra && kb < 0.05 && X.limbs > 0.3) {
      const alto = Math.max(0, -s.by.v) / 180, k2 = Math.max(0.35, 1 - alto * 0.55), a2 = Math.max(0.10, 0.34 - alto * 0.22) * X.limbs;
      const gx = FEET[0] + s.bx.v * 0.3 + s.lean.v * 3, g0 = c.createRadialGradient(gx, FEET[1] + 18, 0, gx, FEET[1] + 18, 330 * k2);
      g0.addColorStop(0, `rgba(60,22,4,${a2.toFixed(3)})`); g0.addColorStop(0.55, `rgba(60,22,4,${(a2 * 0.45).toFixed(3)})`); g0.addColorStop(1, 'rgba(60,22,4,0)');
      c.save(); c.translate(gx, FEET[1] + 18); c.scale(1, 0.16); c.translate(-gx, -(FEET[1] + 18)); c.fillStyle = g0; c.beginPath(); c.arc(gx, FEET[1] + 18, 330 * k2, 0, Math.PI * 2); c.fill(); c.restore();
    }
    // pés (no chão; só sobem nos pulos/passos)
    c.save(); c.translate(s.bx.v * 0.3, Math.min(0, s.by.v) * 0.85);
    [['pe-l', s.fL.v, -1, s.fxL.v], ['pe-r', s.fR.v, 1, s.fxR.v]].forEach(([n, lift, side, fx]) => {
      if (X.limbs <= 0.01) return;
      const [x, y, w, h] = L[n]; c.save(); c.globalAlpha = X.limbs; c.translate(x + w / 2 + fx, y + h - (1 - X.limbs) * 120); c.scale(lerpN(0.4, 1, X.limbs), lerpN(0.2, 1, X.limbs)); c.rotate(side * lift * 0.004 + fx * 0.0035); c.translate(-(x + w / 2), -(y + h) - lift); img(n, x, y, w, h); c.restore();
    });
    c.restore();
    // corpo: inclina e achata a partir do apoio
    const BEND = this.calm || !Number.isFinite(s.bend.v) ? 0 : s.bend.v * (1 - kb), dobra = (y) => BEND * Math.pow(Math.max(0, (FEET[1] - y) / 900), 2);
    c.save();
    c.translate(FEET[0] + s.bx.v * (1 - kb), FEET[1] + s.by.v * (1 - kb)); c.rotate((s.lean.v * (1 - kb) * Math.PI) / 180); c.scale(sx, sy); c.translate(-FEET[0], -FEET[1]);
    // braços giram no ombro; normalmente atrás do corpo, mas um gesto pode trazer um braço para a FRENTE
    // (mão na boca, coçar a cabeça): aí ele é desenhado depois do rosto, com sombra e contorno, para ler como "na frente"
    const drawArms = (front, g = c) => (this.ac && this.ac.semBracos) ? null : [['l', s.aL.v], ['r', s.aR.v]].forEach(([side, ang]) => {
      const naFrente = !!(this.front && this.front[side]);
      if (front === true ? !naFrente : naFrente) return;
      if ((front === 'lado') !== !!this.maosNovas && front !== true) return; // braço novo: sai da LATERAL do corpo (camada 'lado'), não de trás
      if (front) { g.save(); g.shadowColor = 'rgba(110,35,0,.55)'; g.shadowBlur = 22; g.shadowOffsetY = 8; }
      const one = (pose, a, alpha) => {
        const n = `braco-${pose}-${side}`; alpha *= X.limbs; if (!L[n] || alpha <= 0.01) return;
        const [, , w, h] = L[n], [ax, ay] = ARM[`${pose}-${side}`], [px, py] = SH[side];
        g.save(); g.globalAlpha = alpha; g.translate(px + dobra(py) + (side === 'l' ? 1 : -1) * (1 - X.limbs) * 60, py); g.rotate((a * Math.PI) / 180); g.scale(lerpN(0.5, 1, X.limbs), lerpN(0.5, 1, X.limbs)); const mao = this.ac && this.ac.mao && this.ac.mao[side], pm = mao && PALMA[`${pose}-${side}`];
        // OS DOIS BRAÇOS no mesmo desenho (mao.js): tubo macio até o punho + luva redondinha.
        // A posição do punho é a mesma das peças desenhadas (pose e ângulo continuam iguais em todos os gestos).
        const pp0 = PALMA[`${pose}-${side}`], ar = (a * Math.PI) / 180, st = this.pulso && this.pulso[side];
        const luzW = this.luz && this.luz.dir ? this.luz.dir : [-0.6, -0.8], luz = [Math.cos(-ar) * luzW[0] - Math.sin(-ar) * luzW[1], Math.sin(-ar) * luzW[0] + Math.cos(-ar) * luzW[1]];
        if (pp0) {
          let wx0 = (pp0[0] - ax) * w, wy0 = (pp0[1] - ay) * h;
          // braço em DESCANSO: a mão fica pendurada ao lado do corpo, por fora da barriga do sino (não espetada pra fora)
          const tq = this.maosNovas && !pm && this.toque && this.toque[side] && this.toque[side].ate > this.t ? this.toque[side] : null;
          const descanso = !tq && this.maosNovas && !pm && pose === 'baixo' && !(this.forma && this.forma[side] && this.forma[side][1] > this.t);
          if (descanso || tq) {
            // DESCANSO: a mão pendurada ao lado do corpo, balançando com o ângulo do braço (anda/corre → braço vai e volta)
            // TOQUE: a mão vai até um ponto do rosto (coçar o olho, mão no queixo…), por CIMA do rosto
            const e0 = EMO[this.mood] || {}, a0 = ((e0.arms ? e0.arms[side === 'l' ? 1 : 3] : 0) * Math.PI) / 180, sw = tq ? 0 : (ar - a0) * 0.85;
            let [hx, hy] = tq ? tq.pos(this.t) : side === 'l' ? [548, 838] : [1412, 838]; if (tq) hx += (-s.lean.vel * 1.1 + s.px.v * 0.12) + dobra(560);
            const ox = px + dobra(py), dx0 = hx - ox, dy0 = hy - py, dx = Math.cos(sw) * dx0 - Math.sin(sw) * dy0, dy = Math.sin(sw) * dx0 + Math.cos(sw) * dy0, c0 = Math.cos(-ar), s0 = Math.sin(-ar);
            wx0 = c0 * dx - s0 * dy; wy0 = s0 * dx + c0 * dy; const dl = Math.hypot(wx0, wy0) || 1; wx0 -= wx0 / dl * 30; wy0 -= wy0 / dl * 30;
          }
          if (this.maosNovas) [wx0, wy0] = this.alvoMao(side, wx0, wy0); // a mão desliza até a pose nova, em arco (não passa por dentro do ombro)
          const fora = (Math.cos(ar) * -wy0 - Math.sin(ar) * wx0) * (side === 'l' ? -1 : 1) > 0 ? 1 : -1; // a curvinha do braço vai para fora do corpo
          const P0 = pm ? pegaDe(mao) : null, kf = pm ? formaDaPega(P0) : tq ? tq.forma : this.formaDe(side, pose);
          const tempoChuva = this.ac?.clima && P0?.guardaChuva ? (this.calm ? 0 : Math.max(0.001, this.t - (this.maoT0 ?? this.t))) : this.t;
          if (temMao(kf)) {
            // BRAÇO COM COTOVELO (duas partes, curva macia de massinha): ombro → cotovelo → punho → mão.
            // A mão fica onde a peça desenhada tinha a palma (+ um tiquinho pra fora); o cotovelo sai pelo IK de dois ossos.
            const d0 = Math.hypot(wx0, wy0) || 1, ux = wx0 / d0, uy = wy0 / d0, Hx = wx0 + ux * 30, Hy = wy0 + uy * 30, dH = d0 + 30;
            const D = alcance(kf), tot = dH * (descanso ? 1.04 : tq ? 1.08 : 1.12), L1 = Math.min(tot * 0.46, tot - D - 24), L2 = tot - L1, dd = Math.max(Math.abs(L1 - L2) + 1, Math.min(dH, L1 + L2 - 1));
            const xe = (L1 * L1 - L2 * L2 + dd * dd) / (2 * dd), he = Math.sqrt(Math.max(0, L1 * L1 - xe * xe));
            // o cotovelo dobra para FORA do corpo (e um pouco pra baixo, como gente); muda de lado devagar, nunca num pulo
            const nwx = Math.cos(ar) * -uy - Math.sin(ar) * ux, nwy = Math.sin(ar) * -uy + Math.cos(ar) * ux;
            const sc = this.cotovelo(side, nwx * (side === 'r' ? 1 : -1) + 0.6 * nwy);
            const Ex = ux * xe - uy * he * sc, Ey = uy * xe + ux * he * sc;
            let fx = Hx - Ex, fy = Hy - Ey; const fl = Math.hypot(fx, fy) || 1; fx /= fl; fy /= fl;
            const Ax = Hx - fx * D, Ay = Hy - fy * D, base = Math.atan2(fy, fx);
            if (front === 'lado') (this.raiz || (this.raiz = {}))[side] = [g.getTransform(), Ex, Ey, Ax, Ay];
            const pop = this.popDe(side, kf), vira = side === 'r'; // o desenho é a mão DIREITA do boneco (lado esquerdo da tela, ele está de frente); a outra é o espelho
            // ângulo da mão primeiro: o antebraço chega no punho JÁ nessa direção (sem quina na emenda) e afina até a grossura do recorte
            const haste = !!(pm && P0.tipo === 'haste');
            let ga = base + (!pm && st && st.livre ? st.psi : 0), th = 0, b = 0;
            if (kf === 'tchau' && !this.calm) {
              // TCHAU de verdade: o antebraço fica parado e a mão abana pelo PUNHO, de um lado pro outro
              const f = this.forma && this.forma[side], k = f ? Math.min(1, (f[1] - this.t) / 0.3, 1) : 1;
              ga += Math.sin(this.t * Math.PI * 2 * 2.6) * 0.38 * Math.max(0, k);
            } else if (descanso) {
              // braço solto ao lado do corpo: a mão pende para baixo (dedos pro chão, polegar virado pro corpo)
              // + a mão acompanha o corpo com um atrasinho (balança de leve quando ele se mexe, como nas referências)
              const alvo = Math.PI / 2 + (side === 'l' ? 0.1 : -0.1) - ar + (st && st.livre ? st.psi * 0.55 : 0);
              let dg = Math.atan2(Math.sin(alvo - base), Math.cos(alvo - base)); dg = Math.max(-0.7, Math.min(0.7, dg)); ga = base + dg;
            } else if (haste) {
              // CABO EM PÉ (guarda-chuva, microfone, bandeira…): mão FECHADA em volta do cabo, o cabo segue a linha do
              // antebraço e sai de dentro do punho (por cima dos dedos); o gancho/ponta de baixo fica escondido na mão
              th = st ? st.a : inclDe(P0, this.t);
              const alvo = th - Math.PI / 2 - ar;
              let dg = Math.atan2(Math.sin(alvo - base), Math.cos(alvo - base)); dg = Math.max(-0.55, Math.min(0.55, dg)); ga = base + dg;
            } else if (pm) {
              th = st ? st.a : inclDe(P0, this.t); b = betaDe(kf);
              const alvo = th - ar + (vira ? -b : b) + (P0.tipo === 'alca' ? Math.PI / 2 : 0);
              let dg = Math.atan2(Math.sin(2 * (alvo - base)), Math.cos(2 * (alvo - base))) / 2; dg = Math.max(-1.1, Math.min(1.1, dg));
              ga = base + dg;
            }
            const tg = base + (ga - base) * 0.6, eL = Math.hypot(Ax - Ex, Ay - Ey) * 1.6;
            const tubo = () => bracoTubo(g, Ax, Ay, { luz, g0: 86, g1: grossuraPunho(kf) * (0.86 + 0.14 * pop) * 1.02, ctrl: [Ax - Math.cos(tg) * eL, Ay - Math.sin(tg) * eL] });
            if (haste) {
              // ordem: objeto atrás → antebraço → punho fechado por cima (o cabo entra e sai de DENTRO da mão)
              const K = 1.32, Dm = alcance(kf) * (0.86 + 0.14 * pop), Gx = Ax + Math.cos(ga) * Dm, Gy = Ay + Math.sin(ga) * Dm;
              g.save(); g.translate(Gx, Gy); g.rotate(ga + Math.PI / 2); g.scale(K, K); g.translate(-P0.x, -P0.y); mao(g, tempoChuva); g.restore();
              tubo();
              g.save(); g.translate(Ax, Ay); g.rotate(ga); this.maoX(g, side, kf, vira, pop); g.restore();
            } else if (pm) {
              tubo();
              // SEGURANDO de lado (copo, celular) ou pela alça: o objeto fica PRESO na mão e gira junto com o punho
              const [gx, gy] = pegaNoPunho(kf, { vira, pop }), cg = Math.cos(ga), sg = Math.sin(ga);
              const Gx = Ax + cg * gx - sg * gy, Gy = Ay + sg * gx + cg * gy, K = 1.32;
              let ro = ga - (vira ? -b : b) - (P0.tipo === 'alca' ? Math.PI / 2 : 0); ro += Math.round((th - ar - ro) / Math.PI) * Math.PI;
              g.save(); g.translate(Gx, Gy); g.rotate(ro); g.scale(K, K); g.translate(-P0.x, -P0.y); mao(g, this.t); g.restore();
              g.save(); g.translate(Ax, Ay); g.rotate(ga); this.maoX(g, side, kf, vira, pop); g.restore();
            } else {
              tubo();
              g.save(); g.translate(Ax, Ay); g.rotate(ga); this.maoX(g, side, kf, vira, pop); g.restore();
            }
          } else if (pm) {
            // SEGURANDO: a luva fecha em volta do cabo; o punho segura o objeto na inclinação dele (com inércia)
            const P = pegaDe(mao), th = st ? st.a : inclDe(P, tempoChuva), phi = th - ar, K = 1.32;
            const [pcx, pcy] = palmaDe(P), mx = side === 'l' ? -pcx : pcx;
            const ox = wx0 - (Math.cos(phi) * mx - Math.sin(phi) * pcy) * K, oy = wy0 - (Math.sin(phi) * mx + Math.cos(phi) * pcy) * K;
            bracoTubo(g, wx0, wy0, { fora, luz });
            const fecha = this.calm && this.ac?.clima && P.guardaChuva ? 1 : Math.min(1, Math.max(0, (this.t - (this.maoT0 || 0)) / 0.35)), fe = 1 - (1 - fecha) ** 3, ap = st ? Math.min(1, Math.abs(st.v) / 3) : 0;
            g.save(); g.translate(ox, oy); g.rotate(phi); g.scale(K, K);
            g.save(); g.translate(-P.x, -P.y); mao(g, tempoChuva); g.restore();
            maoSegura(g, P, { lado: side, fecha: fe, aperto: ap });
            g.restore();
          } else {
            // mão solta: o punho fica um tiquinho antes do centro da luva; a luva segue o antebraço e balança com atraso
            const d0 = Math.hypot(wx0, wy0) || 1, wx = wx0 - (wx0 / d0) * 30, wy = wy0 - (wy0 / d0) * 30;
            const dir = bracoTubo(g, wx, wy, { fora, luz }), ang2 = dir + (st && st.livre ? st.psi : 0), mundo = ar + ang2;
            const pol = (Math.sin(mundo) > 0 ? 1 : -1) * (side === 'l' ? -1 : 1);
            const lz = [Math.cos(-ang2) * luz[0] - Math.sin(-ang2) * luz[1], Math.sin(-ang2) * luz[0] + Math.cos(-ang2) * luz[1]];
            g.save(); g.translate(wx, wy); g.rotate(ang2); maoLivre(g, { pol, luz: lz }); g.restore();
          }
        } else img(n, -ax * w, -ay * h, w, h);
        g.restore();
      };
      if (this.maosNovas) one(this.pose[side], ang, 1); // braço novo: a mão VIAJA até a pose nova (nada de trocar a peça nem de fantasma)
      else {
        const old = this.pp && this.pp[side], k = old ? Math.min(1, (this.t - old[1]) / 0.12) : 1;
        if (old && k < 1) one(old[0], old[2] + (ang - old[2]) * 0.4, 1 - k);
        one(this.pose[side], ang, k < 1 ? 0.35 + 0.65 * k : 1);
      }
      if (front) g.restore();
    });
    const V = this.ac; // roupa (js/roupas.js): desenhada nas medidas do corpo, vai junto com ele
    if (V && V.atras) { c.save(); V.atras(c, this.t); c.restore(); }
    drawArms(false);
    { const r = lerpR(L.corpo, X.abs && X.abs.r && X.abs.r.body, kb); c.save(); c.globalAlpha = aOf(X, 'body');
      if (kb > 0.001 || !LUZ.corpo || !BAD) img('corpo', r[0], r[1], r[2], r[3]);       // abertura/ícone: o desenho original exato
      else {
        // BADALO: pendurado dentro da boca, balança solto (aparece por baixo do lábio)
        const [bx0, by0, bw, bh] = BAD.badalo, [pvx, pvy] = BAD.pivo, [mcx, mcy, mrx, mry] = BAD.boca, ox = r[0], oy = r[1], kx = r[2] / 772, ky = r[3] / 816;
        const corpoFaixas = () => {
          const T = LUZ.corpo, W0 = T.naturalWidth || T.width, H0 = T.naturalHeight || T.height;
          if (Math.abs(BEND) < 0.6) { c.drawImage(T, ox, oy, r[2], r[3]); return; }
          const N = 18, fh = H0 / N;                                                  // malha: 18 faixas, cada uma desloca conforme a altura
          for (let i = 0; i < N; i++) { const y0 = i * fh, yy = oy + y0 * ky, hh = Math.min(H0 - y0, fh * 2); c.drawImage(T, 0, y0, W0, hh, ox + dobra(yy + fh * ky / 2), yy, r[2], hh * ky); } // cada faixa cobre a metade da seguinte: sem frestas
        };
        corpoFaixas();
        const pX = ox + pvx * kx + dobra(oy + pvy * ky), pY = oy + pvy * ky;
        c.save();
        c.beginPath(); c.ellipse(ox + mcx * kx + dobra(oy + mcy * ky), oy + mcy * ky, mrx * kx - 3, mry * ky - 2, 0, 0, Math.PI * 2); c.rect(ox - 50, oy + mcy * ky, r[2] + 100, 400); c.clip();
        c.translate(pX, pY); c.rotate((s.bad.v * Math.PI) / 180);
        c.drawImage(LUZ.badalo || IMG.badalo, (bx0 - pvx) * kx, (by0 - pvy) * ky, bw * kx, bh * ky);
        c.restore();
      }
      c.restore(); }
    // BRAÇOS SAINDO DA LATERAL: desenhados numa camada à parte e "fundidos" no corpo perto do ombro
    // (a raiz some num degradê), com uma sombrinha suave onde o braço passa por cima do corpo
    if (this.maosNovas && !(this.ac && this.ac.semBracos)) {
      const cv2 = this.offArm || (this.offArm = document.createElement('canvas'));
      if (cv2.width !== this.cv.width || cv2.height !== this.cv.height) { cv2.width = this.cv.width; cv2.height = this.cv.height; }
      const o2 = cv2.getContext('2d'), T = c.getTransform();
      o2.setTransform(1, 0, 0, 1, 0, 0); o2.clearRect(0, 0, cv2.width, cv2.height); o2.setTransform(T);
      drawArms('lado', o2);
      // máscara: degradê em volta de cada ombro, MAS só dentro da silhueta do corpo (fora dele o braço fica inteiro)
      const cv3 = this.offMask || (this.offMask = document.createElement('canvas'));
      if (cv3.width !== cv2.width || cv3.height !== cv2.height) { cv3.width = cv2.width; cv3.height = cv2.height; }
      const o3 = cv3.getContext('2d'), rB = lerpR(L.corpo, X.abs && X.abs.r && X.abs.r.body, kb), corpoI = IMG.corpo;
      o3.setTransform(1, 0, 0, 1, 0, 0); o3.clearRect(0, 0, cv3.width, cv3.height); o3.setTransform(T);
      if (corpoI && corpoI.naturalWidth) {
        // braço do ombro até o cotovelo: dentro da silhueta ele some (degradê até o cotovelo), então o braço
        // NASCE na borda do corpo, como se saísse de dentro dele
        ['l', 'r'].forEach((side) => {
          const rz = this.raiz && this.raiz[side]; if (!rz || (this.front && this.front[side])) return;
          // mão no rosto / braços cruzados: o braço some dentro do corpo só até o cotovelo (o antebraço aparece inteiro, sem fantasma)
          const tq = this.toque && this.toque[side] && this.toque[side].ate > this.t, kk = 0.25;
          if (tq) return; // gesto na frente do corpo: braço inteiro e opaco por cima (sem faixa transparente)
          const [M, Ex, Ey, Ax, Ay] = rz, Px = Ex + (Ax - Ex) * kk, Py = Ey + (Ay - Ey) * kk;
          o3.setTransform(M); const q = o3.createLinearGradient(0, 0, Px, Py);
          q.addColorStop(0, '#000'); q.addColorStop(0.62, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)'); // gesto: borda curta (o braço "sai" da pele, sem faixa transparente)
          o3.strokeStyle = q; o3.lineWidth = 150; o3.lineCap = 'round';
          o3.beginPath(); o3.moveTo(0, 0); o3.lineTo(Ex, Ey); o3.lineTo(Px, Py); o3.stroke();
        });
        if (this.raiz) this.raiz = null;
        o3.setTransform(T); o3.globalCompositeOperation = 'source-over';
        ['l', 'r'].forEach((side) => {
          if (this.front && this.front[side]) return;
          if (this.toque && this.toque[side] && this.toque[side].ate > this.t) return;
          // raiz do braço: some INTEIRA dentro do corpo (nem por cima nem por trás); degradê curtinho na borda
          const [px, py] = SH[side], x0 = px + dobra(py), q = o3.createRadialGradient(x0, py, 0, x0, py, RAIZ);
          q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(0.8, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)');
          o3.fillStyle = q; o3.fillRect(x0 - RAIZ, py - RAIZ, 2 * RAIZ, 2 * RAIZ);
        });
        // só vale DENTRO da silhueta do corpo: fora dela o braço fica inteiro
        // silhueta do corpo ENCOLHIDA uns pixels (erosão): o braço passa um pouquinho por cima da borda do corpo e
        // esconde a borda suavizada dele. Cortar exatamente na borda deixava um fio claro serrilhado na emenda
        // (as duas bordas meio transparentes, uma em cima da outra, deixam o fundo aparecer).
        const cv4 = this.offEro || (this.offEro = document.createElement('canvas'));
        if (cv4.width !== cv2.width || cv4.height !== cv2.height) { cv4.width = cv2.width; cv4.height = cv2.height; }
        const o4 = cv4.getContext('2d'), ero = Math.max(7, 3 / (Math.abs(T.a) || 1));
        o4.setTransform(1, 0, 0, 1, 0, 0); o4.clearRect(0, 0, cv4.width, cv4.height); o4.setTransform(T);
        o4.drawImage(corpoI, rB[0], rB[1], rB[2], rB[3]); o4.globalCompositeOperation = 'destination-in';
        for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; o4.drawImage(corpoI, rB[0] + Math.cos(a) * ero, rB[1] + Math.sin(a) * ero, rB[2], rB[3]); }
        o4.globalCompositeOperation = 'source-over';
        o3.setTransform(1, 0, 0, 1, 0, 0); o3.globalCompositeOperation = 'destination-in';
        o3.drawImage(cv4, 0, 0);
        o3.globalCompositeOperation = 'source-over';
        o2.setTransform(1, 0, 0, 1, 0, 0); o2.globalCompositeOperation = 'destination-out'; o2.drawImage(cv3, 0, 0); o2.globalCompositeOperation = 'source-over';
      }
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = 'rgba(120,38,0,.2)'; c.shadowBlur = 18 * this.scale * 4; c.shadowOffsetY = 5 * this.scale * 4;
      c.drawImage(cv2, 0, 0); c.restore();
    }
    { const cab = V?.cab || (natalAtivo() ? gorroNatal : null); if (cab && kb < 0.05) { c.save(); cab(c, this.t); c.restore(); } }
    // rosto: chega atrasado em relação ao corpo (movimento secundário)
    const fk = 1 - Math.max(kb, kOf(X, 'eyeL'));
    const fx = (-s.lean.vel * 1.1 + s.px.v * 0.12) * fk + dobra(560), fy = -s.by.vel * 0.012 * fk;
    c.save(); c.translate(fx, fy);
    // bochechas
    { // a bochecha se mexe com o toque da mão: sobe e alarga (a pele "amassa")
      const tq = this.toque || {}, alvo = { l: tq.l && tq.l.ate > this.t ? tq.l.aperta || 0 : 0, r: tq.r && tq.r.ate > this.t ? tq.r.aperta || 0 : 0 };
      this.boch = this.boch || { l: 0, r: 0 }; const kk = this.calm ? 1 : 0.18;
      // a mão esquerda da tela (side 'l') toca o olho do lado 'l'
      this.boch.l += (alvo.l - this.boch.l) * kk; this.boch.r += (alvo.r - this.boch.r) * kk;
      for (const [sd, bx, byy] of [['l', 790, 640], ['r', 1150, 648]]) { const b = this.boch[sd]; if (b < 0.02) continue;
        c.save(); c.globalAlpha = 0.55 * b; const gq = c.createRadialGradient(bx, byy - 20 * b, 6, bx, byy - 20 * b, 90); gq.addColorStop(0, 'rgba(255,150,110,.9)'); gq.addColorStop(1, 'rgba(255,150,110,0)');
        c.fillStyle = gq; c.beginPath(); c.ellipse(bx, byy - 20 * b, 90 * (1 + 0.15 * b), 60 * (1 - 0.12 * b), 0, 0, Math.PI * 2); c.fill(); c.restore(); }
    }
    if (s.blush.v > 0.02) { c.globalAlpha = 0.5 * s.blush.v; c.fillStyle = '#FF8E7A'; [[790, 640], [1150, 648]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 46, 26, 0, 0, Math.PI * 2); c.fill(); }); c.globalAlpha = 1; }
    // tontura: as pupilas giram em círculo, cada olho para um lado
    const dz = { l: [0, 0], r: [0, 0] };
    if (this.tonto) {
      const tt = this.t - this.tonto.a, A = Math.min(1, tt / 0.25) * Math.min(1, Math.max(0, (this.tonto.ate - this.t) / 0.9));
      if (this.t > this.tonto.ate) this.tonto = null;
      else { const ph = tt * 2 * Math.PI * (1.9 - tt * 0.25); dz.l = [Math.cos(ph) * 18 * A, Math.sin(ph) * 12 * A]; dz.r = [Math.cos(Math.PI - ph) * 18 * A, Math.sin(Math.PI - ph) * 12 * A]; }
    }
    // olhos
    ['l', 'r'].forEach((side) => {
      const fE = side === 'l' ? 'eyeL' : 'eyeR', fP = side === 'l' ? 'pupL' : 'pupR';
      if (kOf(X, fE) > 0) {                                   // encaixe exato no olho do ícone
        const er = lerpR(L['olho-' + side], X.abs.r[fE], kOf(X, fE));
        const [qx, qy, qw, qh] = L['pupila-' + side], z = s.pz.v;
        const pn = [qx + qw / 2 + s.px.v - (qw * z) / 2, qy + qh / 2 + s.py.v - (qh * z) / 2, qw * z, qh * z];
        const pr = lerpR(pn, X.abs.r[fP], kOf(X, fP));
        c.save(); c.globalAlpha = aOf(X, fE); img('olho-' + side, er[0], er[1], er[2], er[3]);
        c.beginPath(); c.ellipse(er[0] + er[2] / 2, er[1] + er[3] / 2, er[2] / 2 - 2, er[3] / 2 - 2, 0, 0, Math.PI * 2); c.clip();
        c.globalAlpha = aOf(X, fP); img('pupila-' + side, pr[0], pr[1], pr[2], pr[3]); c.restore();
        return;
      }
      const [x, y, w, h] = L['olho-' + side], cx = x + w / 2, cy = y + h / 2;
      if (this.fx === 'xis' || this.fx === 'aperta') {                 // olhos em X (nocaute) ou apertados > < (esforço/dor)
        const d = side === 'l' ? 1 : -1, r = w * 0.3, p = this.fx === 'aperta' ? 1 + Math.sin(this.t * 22) * 0.04 : 1;
        c.save(); c.translate(cx + d * X.eyeDx, cy + X.eyeDy); c.scale(p, p); c.strokeStyle = INK; c.lineWidth = 17; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
        if (this.fx === 'xis') { c.moveTo(-r, -r); c.lineTo(r, r); c.moveTo(r, -r); c.lineTo(-r, r); }
        else { c.moveTo(-d * r, -r * 0.8); c.lineTo(d * r * 0.75, 0); c.lineTo(-d * r, r * 0.8); }
        c.stroke(); c.restore(); return;
      }
      c.save(); c.translate(cx + (side === 'l' ? -1 : 1) * X.eyeDx, cy + X.eyeDy); c.scale(X.eye, X.eye); c.translate(-cx, -cy);
      const h0 = Math.min(1, Math.max(0, s.happy.v)), hp = h0 < 0.4 ? 0 : h0 > 0.6 ? 1 : (h0 - 0.4) / 0.2, open = 1 - hp; // olho aberto OU fechado de alegria (sem ficar no meio)
      if (open > 0.02) {
        c.save(); c.globalAlpha = open;
        c.translate(cx, cy); c.scale(1, 1 - hp * 0.5); c.translate(-cx, -cy);
        img('olho-' + side, x, y, w, h);
        c.save(); c.beginPath(); c.ellipse(cx, cy, w / 2 - 3, h / 2 - 3, 0, 0, Math.PI * 2); c.clip();
        const [qx, qy, qw, qh] = L['pupila-' + side], z = s.pz.v * X.pupil;
        const pcx = qx + qw / 2 + s.px.v + dz[side][0] + (side === 'l' ? 1 : -1) * X.pupilDx, pcy = qy + qh / 2 + s.py.v + dz[side][1] + X.pupilDy;
        if (['coracao', 'cifrao', 'estrela', 'espiral', 'brilho', 'umido'].includes(this.fx)) simbolo(c, this.fx, pcx, pcy, z * (this.fx === 'coracao' ? 1.7 : this.fx === 'estrela' ? 1.3 : ['brilho', 'umido'].includes(this.fx) ? 1.08 : 1.15), this.t + (side === 'l' ? 0 : 0.3));
        else img('pupila-' + side, pcx - (qw * z) / 2, pcy - (qh * z) / 2, qw * z, qh * z);
        // pálpebra (piscar, sono, desconfiança)
        c.restore();
        // pálpebra (piscar, sono, desconfiança): cobre o olho inteiro, inclusive a borda
        const lid = Math.min(1, Math.max(0, s.lid.v + (side === 'l' ? s.wL.v : s.wR.v))); // cada olho tem a sua pálpebra (piscadinha de um olho só)
        const bo = this.boch ? this.boch[side] || 0 : 0;                                    // mão apertando a bochecha: ela empurra o olho por baixo
        if (bo > 0.01) {
          c.save(); c.beginPath(); c.ellipse(cx, cy, w / 2 + 3, h / 2 + 3, 0, 0, Math.PI * 2); c.clip();
          const by = y + h + 8 - (h * 0.55) * bo;
          c.fillStyle = SKIN; c.beginPath(); c.moveTo(x - 10, y + h + 12); c.lineTo(x - 10, by + 10); c.quadraticCurveTo(cx, by - 22 * bo, x + w + 10, by + 10); c.lineTo(x + w + 10, y + h + 12); c.closePath(); c.fill();
          c.strokeStyle = SKIN_EDGE; c.lineWidth = 7; c.beginPath(); c.moveTo(x - 10, by + 10); c.quadraticCurveTo(cx, by - 22 * bo, x + w + 10, by + 10); c.stroke();
          c.restore();
        }
        if (lid > 0.01) {
          c.save(); c.beginPath(); c.ellipse(cx, cy, w / 2 + 3, h / 2 + 3, 0, 0, Math.PI * 2); c.clip();
          const ly = y - 6 + (h + 12) * lid;
          let pele = SKIN;
          if (LUZ.corpo && !kOf(X, 'body')) { if (!this.patLuz) this.patLuz = c.createPattern(LUZ.corpo, 'no-repeat'); const [bx2, by2, bw2, bh2] = L.corpo; try { this.patLuz.setTransform(new DOMMatrix().translate(bx2 - fx, by2 - fy).scale(bw2 / LUZ.corpo.width, bh2 / LUZ.corpo.height)); pele = this.patLuz; } catch { /* navegador antigo: cor lisa */ } }
          c.fillStyle = pele; c.beginPath(); c.moveTo(x - 8, y - 12); c.lineTo(x + w + 8, y - 12); c.lineTo(x + w + 8, ly); c.quadraticCurveTo(cx, ly + 14 * (1 - lid), x - 8, ly); c.closePath(); c.fill();
          c.strokeStyle = SKIN_EDGE; c.lineWidth = 7; c.beginPath(); c.moveTo(x - 8, ly); c.quadraticCurveTo(cx, ly + 14 * (1 - lid), x + w + 8, ly); c.stroke();
          c.restore();
        }
        c.restore();
        if (lid > 0.9) { c.strokeStyle = INK; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx - w * 0.32, cy + 4); c.quadraticCurveTo(cx, cy + 26, cx + w * 0.32, cy + 4); c.stroke(); }
      }
      if (this.fx === 'lagrima' || this.lagri) lagrimas(c, x, y, w, h, this.t, side);
      if (hp > 0.02) { // olhos fechados de alegria (arco, como no vídeo)
        c.save(); c.globalAlpha = hp; c.strokeStyle = INK; c.lineWidth = 15; c.lineCap = 'round';
        if (this.lagri) { const d = side === 'l' ? 1 : -1; c.beginPath(); c.moveTo(cx - d * w * 0.3, cy - 26); c.lineTo(cx + d * w * 0.22, cy); c.lineTo(cx - d * w * 0.3, cy + 26); c.stroke(); } // chorando: olhos apertados "> <"
        else { c.beginPath(); c.moveTo(cx - w * 0.3, cy + 14); c.quadraticCurveTo(cx, cy - 40, cx + w * 0.3, cy + 14); c.stroke(); }
        c.restore();
      }
      c.restore();
    });
    if (this.ac?.oculosSol) this.ac.oculosSol(c, this.t);
    else if (this.fx === 'oculos') oculos(c, L);
    // sobrancelhas (giram no centro, sobem/descem)
    [['l', s.bL.v, s.bY.v], ['r', s.bR.v, s.bYr.v]].forEach(([side, rot, dy]) => {
      const fB = side === 'l' ? 'browL' : 'browR';
      if (kOf(X, fB) > 0) { const kk = kOf(X, fB), [x0, y0, w0, h0] = L['sob-' + side];
        const r = lerpR([x0, y0 + dy, w0, h0], X.abs.r[fB], kk), cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2;
        c.save(); c.globalAlpha = aOf(X, fB); c.translate(cx, cy); c.rotate((rot * (1 - kk) * Math.PI) / 180); img('sob-' + side, -r[2] / 2, -r[3] / 2, r[2], r[3]); c.restore(); return; }
      const [x, y, w, h] = L['sob-' + side], cx = x + w / 2, cy = y + h / 2;
      c.save(); c.translate(cx + (side === 'l' ? -1 : 1) * X.eyeDx * 0.8, cy + dy + X.browDy); c.rotate((rot * Math.PI) / 180); c.scale(X.brow, X.brow); img('sob-' + side, -w / 2, -h / 2, w, h); c.restore();
    });
    // boca (troca de forma com um pequeno "pop")
    if (kOf(X, 'mouth') > 0) { const n = 'boca-' + this.mouth, r = lerpR(L[n], X.abs.r.mouth, kOf(X, 'mouth'));
      c.save(); c.globalAlpha = aOf(X, 'mouth'); img(n, r[0], r[1], r[2], r[3]); c.restore(); }
    else if (this.boca === 'onda' && !this.voz) {                     // boca ondulada, tremendo de leve
      const [x, y, w, h] = L['boca-fechada'], cx = x + w / 2, cy = y + h / 2 + X.mouthDy, ww = w * 0.46, tr = Math.sin(this.t * 17) * 3;
      c.save(); c.strokeStyle = INK; c.lineWidth = 15; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
      for (let i = 0; i <= 24; i++) { const u = i / 24, xx = cx - ww + u * ww * 2; c.lineTo(xx, cy + Math.sin(u * Math.PI * 3 + this.t * 6) * 13 + tr * (i % 2 ? 1 : -1) * 0.4); }
      c.stroke(); c.restore();
    }
    else { const z = s.mz.v, k = this.pm ? Math.min(1, (this.t - this.pmT) / (this.pmVoz ? .032 : .09)) : 1;
      const one = (m, a) => { const n = 'boca-' + m; if (!L[n] || a <= 0) return; const [x, y, w, h] = L[n], cx = x + w / 2, cy = y + h / 2;
        c.save(); c.globalAlpha = a; c.translate(cx, cy + X.mouthDy); c.scale(z * (1 + (z - 1) * -0.6) * X.mouth, z * X.mouth); img(n, -w / 2, -h / 2, w, h); c.restore(); };
      if (this.pm && k < 1) one(this.pm, 1 - k);
      one(this.mouth, k); }
    if (V && V.ros) { c.save(); V.ros(c, this.t); c.restore(); }
    if (V?.oculosSol) { c.save(); c.translate(0, -25); V.oculosSol(c, this.t); c.restore(); }
    // mãozinha na frente da boca (segurando a risada)
    if (s.hand.v > 0.03) {
      const [x, y, w, h] = L['boca-aberta'], cx = x + w * 0.62, cy = y + h * 0.55 + X.mouthDy + (1 - s.hand.v) * 120;
      c.save(); c.globalAlpha = Math.min(1, s.hand.v * 1.4); c.shadowColor = 'rgba(110,35,0,.5)'; c.shadowBlur = 20; c.shadowOffsetY = 6;
      const g = c.createRadialGradient(cx - 18, cy - 20, 10, cx, cy, 80); g.addColorStop(0, 'rgb(255,150,60)'); g.addColorStop(1, 'rgb(226,78,8)');
      c.fillStyle = g; c.strokeStyle = 'rgb(176,52,0)'; c.lineWidth = 8;
      c.beginPath(); c.ellipse(cx, cy, 96, 70, -0.35, 0, Math.PI * 2); c.fill(); c.stroke(); c.restore();
    }
    drawArms(true);
    // a mão do braço lateral que passa na frente do rosto fica POR CIMA de sobrancelhas, olhos e boca:
    // refaz a camada do braço lateral só dentro da área do rosto (fora dela ela já foi desenhada antes do rosto)
    if (this.maosNovas && this.offArm && !(this.ac && this.ac.semBracos)) {
      const ks = ['sob-l', 'sob-r', 'olho-l', 'olho-r', 'boca-aberta'].filter((k) => L[k]);
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      ks.forEach((k) => { const [x, y, w, h] = L[k]; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + w); y1 = Math.max(y1, y + h); });
      const T2 = c.getTransform(), M = T2, A = M.transformPoint({ x: x0 - 70, y: y0 - 70 }), B = M.transformPoint({ x: x1 + 70, y: y1 + 40 });
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.beginPath(); c.rect(A.x, A.y, B.x - A.x, B.y - A.y); c.clip();
      c.drawImage(this.offArm, 0, 0); c.restore();
    }
    // lágrimas
    if (this.mood === 'triste') {
      const ph = (this.t % 1.6) / 1.6; c.fillStyle = 'rgba(120,200,255,' + (0.9 * Math.sin(ph * Math.PI)) + ')';
      [[792, 600], [1140, 606]].forEach(([x, y], i) => { const yy = y + ((ph + i * 0.35) % 1) * 90; c.beginPath(); c.ellipse(x, yy, 13, 18, 0, 0, Math.PI * 2); c.fill(); });
    }
    // luz do tempo: dentro do mesmo quadro do corpo (acompanha a inclinação, o pulo e o achatamento)
    if (this.luz && this.luz.k && kb < 0.05) { c.save(); this.luz.dt = this.t - (this.luz.t0 ?? this.t); luzDoTempo(c, this.luz, this.calm ? 0.4 : this.t); c.restore(); }
    c.restore(); c.restore();
    if (this.enf && !this.calm) { c.setTransform(this.scale, 0, 0, this.scale, -this.vista.x * this.scale, -this.vista.y * this.scale); enfeite(c, this.enf, this.t); }
  }
}

/* ---------- montagem automática ---------- */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function mount(el) {
  if (!el || el._rig) return el && el._rig;
  if (!el.querySelector('canvas')) el.innerHTML = '<canvas></canvas>';
  el._rig = { pending: true };
  load().then(() => { if (!el.isConnected && !el._rig.pending) return; const r = new Rig(el); if (r.calm) r.draw(); el._rig = r; (el._todo || []).forEach((f) => f(r)); el._todo = null; });
  return el._rig;
}
const withRig = (el, fn) => { if (!el) return; const r = mount(el); if (r && !r.pending) fn(r); else (el._todo = el._todo || []).push(fn); };
let mo = null;
function watch() {
  if (mo || typeof MutationObserver === 'undefined') return;
  // só olha os nós ADICIONADOS que têm (ou contêm) [data-snh], juntando as mudanças em 100 ms
  let novos = [], t = 0;
  mo = new MutationObserver((recs) => {
    for (const r of recs) for (const n of r.addedNodes) if (n.nodeType === 1 && (n.matches?.('[data-snh]') || n.querySelector?.('[data-snh]'))) novos.push(n);
    if (!novos.length || t) return;
    t = setTimeout(() => { const l = novos; novos = []; t = 0; l.forEach((n) => { if (!n.isConnected) return; (n.matches('[data-snh]') ? [n] : []).concat([...n.querySelectorAll('[data-snh]')]).forEach((el) => !el._rig && mount(el)); }); }, 100);
  });
  mo.observe(document.body, { childList: true, subtree: true });
}
if (typeof document !== 'undefined' && document.body) watch(); else if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', watch);

export function sininho(mood = 'feliz', { size = 120, cls = '', label = 'Lembra' } = {}) {
  const m = EMO[mood] ? mood : 'feliz';
  return `<span class="snh ${cls}" style="--s:${size}px" data-snh="${m}" role="img" aria-label="${esc(label)}"><canvas></canvas></span>`;
}
/** veste o boneco: peças de roupas.js; com braço e boca definidos, a pose fica parada nela */
export function veste(el, v) {
  withRig(el, (r) => {
    if (v?.oculosSol && !r.ac?.oculosSol) r.oculosT0 = r.t;
    if (!v?.oculosSol) r.oculosT0 = null;
    r.ac = v || null; r.pausado = !!(v && v.l); r.maoT0 = r.t; r.pulso = null;
    if (v && v.mood) r.setMood(v.mood, true);
    if (v && v.l) { r.clear(); r.pose = { l: v.l[0], r: v.r[0] }; r.arms([v.l[0], v.l[2] ?? ({ baixo: 12, cima: -16, aberto: 6 })[v.l[0]], v.r[0], v.r[2] ?? ({ baixo: -12, cima: 16, aberto: -6 })[v.r[0]]]); r.front = { l: !!v.frente?.l, r: !!v.frente?.r }; if (v.boca) r.setMouth(v.boca); r.s.aL.v = r.s.aL.t; r.s.aR.v = r.s.aR.t; }
    if (r.sleeping) r.wake(); r.draw();
  });
}
/** desenho parado e sempre igual (para a imagem que vai ser guardada ou postada) */
export async function retrato(v, larg = 1200, t = 0.75) {
  await mascotePronto(); if (!IMG) return null;
  const el = document.createElement('span'); el.className = 'snh'; el.dataset.snh = (v && v.mood) || 'feliz'; el.dataset.nitido = '1'; el.style.setProperty('--s', `${larg / 2}px`); el.innerHTML = '<canvas></canvas>';
  const r = new Rig(el); r.stop(); el._rig = r; r.calm = true; r.q = [];
  r.ac = v || null;
  if (v && v.l) { r.pose = { l: v.l[0], r: v.r[0] }; r.s.aL.t = v.l[2] ?? ({ baixo: 12, cima: -16, aberto: 6 })[v.l[0]]; r.s.aR.t = v.r[2] ?? ({ baixo: -12, cima: 16, aberto: -6 })[v.r[0]]; r.front = { l: false, r: false }; }
  if (v && v.boca) r.mouth = v.boca;
  r.pp = null; r.pm = null; Object.values(r.s).forEach((x) => { x.v = x.t; x.vel = 0; }); r.s.mz.v = 1; r.s.px.v = EMO[r.mood]?.look ? r.s.px.v : 0; r.s.py.v = EMO[r.mood]?.look ? r.s.py.v : 0; r.t = t; r.draw();
  return r.cv;
}
export const rigDe = (el) => (el && el._rig && !el._rig.pending ? el._rig : null);
export const mascotePronto = () => Promise.all([load(), vivoPronto()]);
export function alive() { watch(); load(); document.querySelectorAll('[data-snh]').forEach(mount); }
export function setMood(el, mood) { withRig(el, (r) => r.setMood(mood)); return Promise.resolve(); }
/** luz do tempo no Lembra: { k: 'sol'|'parcial'|'nublado'|'neblina'|'chuva'|'pancadas'|'tempestade'|'neve'|'frio'|'calor', noite } (null desliga) */
export function luz(el, cfg) {
  withRig(el, (r) => {
    if (!cfg) { r.luz = null; return; }
    const vivo = ['chuva', 'pancadas', 'tempestade', 'neve'].includes(cfg.k);
    r.luz = { ...cfg, vivo, t0: r.luz && r.luz.k === cfg.k ? r.luz.t0 : r.t, dir: cfg.noite ? [0.6, -0.8] : [-0.6, -0.8] };
    if (r.wake && r.sleeping) r.wake(); if (r.calm) r.draw();
  });
}
export function act(el, name, opt) { withRig(el, (r) => r.act(name, opt)); }
export function lookAt(el, x, y, hold) { withRig(el, (r) => r.lookAt(x, y, hold)); }
export function segue(el, x, y) { withRig(el, (r) => r.segue(x, y)); }
export const GESTOS = ['revira', 'tchau', 'pulo', 'riso', 'nao', 'sim', 'pop', 'pensa', 'boceja', 'timido', 'pisca', 'olhaLados', 'dor', 'cinico', 'maoBoca', 'susto', 'coca', 'balanca', 'sobrancelha', 'aponta', 'apontaEsq', 'cocaOlho', 'queixo', 'cruza', 'biceps'];

/* balão do app: o texto aparece digitado; aqui o Sininho não fala (a voz só existe nas novidades, em voz-novidades.js),
   só reage com o corpo quando a mensagem chega, como o Duo faz no Duolingo */
export function say(el, text, { bubble, speed = 28 } = {}) {
  const b = bubble || el?.closest('.snhwrap')?.querySelector('.snhb__txt');
  if (!b) return Promise.resolve();
  clearInterval(b._t);
  const box = b.closest('.snhb');
  if (box) { box.classList.remove('is-in'); void box.offsetWidth; box.classList.add('is-in'); }
  if (calm()) { b.textContent = text; return Promise.resolve(); }
  return new Promise((res) => {
    let i = 0;
    b.textContent = '';
    const ch = Array.from(text); // por caractere inteiro: emoji nunca aparece pela metade
    b._t = setInterval(() => { i += 1; b.textContent = ch.slice(0, i).join(''); if (i >= ch.length) { clearInterval(b._t); res(); } }, speed);
  });
}

/* toque: ele reage */
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const TAP = [
  ['comemora', 'pulo', ['Opa! Tô aqui com você!', 'Bora fazer o dia render!']],
  ['feliz', 'riso', ['Hehe, cócegas!', 'Ai, para! Hahaha']],
  ['amor', 'sim', ['Gosto de te ver por aqui.', 'Você tá mandando bem!']],
  ['acena', 'tchau', ['Oi oi! Precisando de algo?', 'Tô de olho na sua agenda!']],
  ['surpreso', 'pop', ['Opa, me assustou!', 'Ei! Já viu os lembretes de hoje?']],
];
export function interactive(el, { base, bubble } = {}) {
  if (!el || el._tap) return;
  el._tap = true; mount(el);
  base = base || el.dataset.snh;
  el.style.cursor = 'pointer';
  // acessível: dá pra focar e "tocar" com Enter ou Espaço
  el.tabIndex = 0; el.setAttribute('role', 'button');
  el.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar') { ev.preventDefault(); el.click(); } });
  let back, last = -1, lastG = '';
  el.addEventListener('click', () => {
    let i, n = 0; do { i = Math.floor(Math.random() * TAP.length); n++; } while ((i === last || TAP[i][1] === lastG) && n < 20); last = i; lastG = TAP[i][1]; // nunca repete o gesto anterior
    const [mood, g, lines] = TAP[i];
    withRig(el, (r) => { r.setMood(mood); r.at(0.12, () => r.act(g)); });
    try { navigator.vibrate && navigator.vibrate(10); } catch { /* ok */ }
    if (bubble) say(el, pick(lines), { bubble });
    clearTimeout(back);
    back = setTimeout(() => setMood(el, base), 3800);
  });
}

/* espiada na borda da tela */
let peekOn = null;
export async function peek(mood, text, { ms = 3600, gesture, tries = 0, desde = Date.now() } = {}) {
  if (document.hidden) return;
  if (document.querySelector('.gx, .paywall, .ficha, .photogate, .avgate, .okfx, .stk')) {
    if (tries < 2 && Date.now() - desde < 4000) setTimeout(() => peek(mood, text, { ms, gesture, tries: tries + 1, desde }), 1500); // no máx. 3 tentativas em 4 s
    return;
  }
  await load();
  if (peekOn) { const old = peekOn; peekOn = null; old.classList.add('is-out'); setTimeout(() => old.remove(), 500); } // a anterior sai com animação
  const w = document.createElement('div');
  w.className = 'snhpeek snhwrap';
  w.innerHTML = `<div class="snhb snhb--peek"><span class="snhb__txt"></span></div>${sininho(mood, { size: 120 })}`;
  document.body.appendChild(w);
  peekOn = w;
  const el = w.querySelector('[data-snh]'); mount(el);
  let gone = false;
  const close = () => {
    if (gone) return; gone = true;
    act(el, 'tchau');
    setTimeout(() => w.classList.add('is-out'), 1000);
    setTimeout(() => { w.remove(); if (peekOn === w) peekOn = null; }, 1600);
  };
  requestAnimationFrame(() => requestAnimationFrame(() => {
    w.classList.add('is-in');
    setTimeout(() => { act(el, gesture || (['comemora', 'danca'].includes(mood) ? 'pulo' : 'tchau')); if (text) say(el, text, { bubble: w.querySelector('.snhb__txt') }); else w.querySelector('.snhb')?.remove(); }, 450);
  }));
  w.addEventListener('click', close);
  setTimeout(close, ms + text.length * 34);
}

/* o que ele fala */
export function greetLine({ first = '', pending = 0, late = 0, off = 0, offToday = true, hour = new Date().getHours() } = {}) {
  const n = first ? `, ${first}` : '';
  if (natalAtivo() && !late && Math.random() < 0.5) return { mood: 'feliz', text: pick([`Ho ho ho${n}! ${pending ? `Hoje tem ${pending} ${pending === 1 ? 'coisa' : 'coisas'} antes da ceia.` : 'Agenda limpinha, igual neve nova!'}`, ...falasNatal(), ...PIADAS_NATAL]) };
  if (hour >= 23 || hour < 5) return { mood: 'sono', text: pick([`Já é tarde${n}… amanhã eu te lembro de tudo.`, `Hora de descansar${n}. Eu cuido da agenda.`]) };
  if (late) return { mood: 'triste', text: late === 1 ? `Ficou 1 coisa pra trás${n}. Bora resolver?` : `Ficaram ${late} coisas pra trás${n}. Vamos juntos?` };
  if (off >= 2 && !offToday) return { mood: 'desconfiado', text: `Sua ofensiva de ${off} dias tá em risco! Conclua algo hoje.` };
  if (!pending) return { mood: 'danca', text: pick([`Tudo em dia${n}! Que orgulho!`, `Nada pendente hoje${n}. Aproveita!`]) };
  const tod = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  return { mood: 'acena', text: pick([`${tod}${n}! Hoje tem ${pending} ${pending === 1 ? 'coisa' : 'coisas'} pra fazer.`, `${tod}${n}! Bora riscar ${pending === 1 ? 'aquele lembrete' : `esses ${pending} lembretes`}?`, `Oi${n}! Já separei ${pending === 1 ? 'o lembrete' : `os ${pending} lembretes`} de hoje.`]) };
}
const DONE_NATAL = ['Ho ho ho! Mais um riscado da lista do Noel! 🎅', 'Feito! Isso vale um pedaço de panetone 🍞', 'Mandou bem! Tá na lista dos bonzinhos ✨'];
const DONE = ['Mandou bem!', 'Isso aí! Mais um riscado!', 'Arrasou! Continua assim!', 'Boa! Tô orgulhoso de você!', 'Uhuul! Mais um feito!'];
const DONE_LATE = ['Antes tarde do que nunca!', 'Feito! O importante é não desistir.'];
let doneCount = 0, lastPeek = 0;
export function cheerDone({ late = false, perfect = false } = {}) {
  doneCount++;
  const now = Date.now();
  if (perfect) { lastPeek = now; return peek('danca', 'Dia 100%! Você zerou tudo hoje!', { gesture: 'pulo', ms: 4200 }); }
  if (doneCount > 1 && now - lastPeek < 90e3) {                // em sequência: reação curta (sem balão), mas sempre reage
    const r = [...RIGS].find((x) => x.visible && x.el.isConnected && x.el.closest('.snhbud')) || [...RIGS].find((x) => x.visible && x.el.isConnected);
    if (r) { r.act('sim'); r.blink(false); } else peek('feliz', '', { gesture: 'sim', ms: 900 });
    return;
  }
  lastPeek = now;
  peek(late ? 'feliz' : 'comemora', pick(late ? DONE_LATE : natalAtivo() && Math.random() < 0.6 ? DONE_NATAL : DONE));
}

/* mascote "vivo" dentro de uma tela: de vez em quando faz um gesto calmo (piscar, olhar, sobrancelha…),
   e pode apontar para um botão (aponta: seletor do alvo). Os olhos já seguem os toques na tela (RIGS).
   Para sozinho quando o elemento sai da tela. */
export function vivo(el, { gestos = ['pisca', 'olhaLados', 'sobrancelha', 'pensa', 'riso', 'sim'], aponta = null, cada = [3.5, 7] } = {}) {
  if (!el || el._vivo) return;
  el._vivo = true; mount(el);
  let n = 0;
  const tick = () => {
    if (!el.isConnected) return;
    if (!document.hidden && !calm()) {
      n++;
      const alvo = aponta && (typeof aponta === 'string' ? document.querySelector(aponta) : aponta);
      if (alvo && n % 3 === 1) {
        const r = el.getBoundingClientRect(), a = alvo.getBoundingClientRect();
        withRig(el, (rg) => { rg.act(a.left + a.width / 2 > r.left + r.width / 2 ? 'aponta' : 'apontaEsq'); rg.at(0.5, () => rg.lookAt(a.left + a.width / 2, a.top + a.height / 2, 1)); });
      } else act(el, gestos[Math.floor(Math.random() * gestos.length)]);
    }
    setTimeout(tick, (cada[0] + Math.random() * (cada[1] - cada[0])) * 1000);
  };
  setTimeout(tick, 1200 + Math.random() * 1500);
}

/* atalhos de reação (XP, subida de nível, erro) */
export function reactXp(el) { withRig(el, (r) => { r.blink(false); r.at(0.25, () => r.act('sim')); }); }
export function reactNivel(el) {
  withRig(el, (r) => {
    const back = EMO[r.mood].arms;
    r.act('pulo', { alto: true });
    if (!r.calm) { r.arms(['cima', 18, 'cima', -18]); r.at(0.7, () => r.arms(back)); }
  });
}
export function reactErro(el) { withRig(el, (r) => { r.act('pop'); r.setMood('triste'); setTimeout(() => { if (r.mood === 'triste') r.setMood('feliz'); }, 1200); }); }

/* acesso ao boneco (para o arrasto do companheiro) */
export function rigOf(el) { const r = el && el._rig; return r && !r.pending ? r : null; }

/* figuras dentro de uma tela (ex.: o Lembra do cartão em foco) também comemoram */
export function comemoraEm(sel, gesto = 'vibra') { document.querySelectorAll(`${sel} [data-snh]`).forEach((n) => withRig(n, (r) => r.act(gesto))); }
