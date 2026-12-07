/* Braços e mãos do Lembra, no MESMO estilo do corpo: tudo redondinho e gordinho (luva de desenho animado).
   - braço: tubo macio do ombro ao punho, com uma curvinha suave (sem vincos nem músculo);
   - mão solta: luva redonda com polegar e três dobrinhas bem leves na ponta (sugere os dedos sem desenhar dedos);
   - mão segurando: a luva FECHA em volta do cabo/alça: o cabo some atrás da mãozinha e aparece em cima e embaixo,
     o polegar abraça por cima e as dobrinhas mostram os dedos enrolados.
   Os dois braços usam o mesmo desenho (esquerdo = espelho do direito). O punho tem física (ver sininho.js):
   a mão atrasa um tiquinho quando o braço se mexe e volta, e o que ela segura tem inércia. */

const PELE = { luz: '#FF8C3F', meio: '#FB6714', base: '#F4580C', sombra: '#DC4507' };
const DOBRA = 'rgba(160,48,0,.30)', BRILHO = 'rgba(255,232,196,.42)';

const gradEm = (c, x0, y0, x1, y1) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, PELE.luz); g.addColorStop(0.4, PELE.meio); g.addColorStop(0.75, PELE.base); g.addColorStop(1, PELE.sombra); return g; };
const dobrinha = (c, x0, y0, x1, y1, cx, cy, w = 3.2) => { c.strokeStyle = DOBRA; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); c.stroke(); };

/* ---------- braço ---------- */
/** tubo do OMBRO (0,0) ao punho (wx, wy). `fora`: lado da curvinha (±1). `luz`: direção da luz no quadro do braço */
export function bracoTubo(c, wx, wy, { fora = 1, g0 = 128, g1 = 108, curva = 0.05, luz = [-0.6, -0.8], ctrl = null } = {}) {
  const L = Math.hypot(wx, wy) || 1, nx = -wy / L * fora, ny = wx / L * fora;
  const cx = ctrl ? ctrl[0] : wx / 2 + nx * L * curva, cy = ctrl ? ctrl[1] : wy / 2 + ny * L * curva; // `ctrl`: a curva passa pelo cotovelo
  const N = 24, a = [], b = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, u = 1 - t;
    const x = 2 * u * t * cx + t * t * wx, y = 2 * u * t * cy + t * t * wy;
    const tx = 2 * u * cx + 2 * t * (wx - cx), ty = 2 * u * cy + 2 * t * (wy - cy), tl = Math.hypot(tx, ty) || 1;
    const g = (g0 + (g1 - g0) * t) / 2;
    a.push([x - ty / tl * g, y + tx / tl * g]); b.push([x + ty / tl * g, y - tx / tl * g]);
  }
  c.beginPath(); c.moveTo(a[0][0], a[0][1]); a.forEach(([x, y]) => c.lineTo(x, y));
  c.arc(wx, wy, g1 / 2, Math.atan2(a[N][1] - wy, a[N][0] - wx), Math.atan2(b[N][1] - wy, b[N][0] - wx), true);
  for (let i = N; i >= 0; i--) c.lineTo(b[i][0], b[i][1]);
  c.arc(0, 0, g0 / 2, Math.atan2(b[0][1], b[0][0]), Math.atan2(a[0][1], a[0][0]), true);
  c.closePath();
  const mx = wx * 0.5, my = wy * 0.5, k = 60;
  c.fillStyle = gradEm(c, mx + luz[0] * k, my + luz[1] * k, mx - luz[0] * k, my - luz[1] * k); c.fill();
  return Math.atan2(wy - cy, wx - cx); // direção do antebraço no punho
}

/* ---------- mão solta: luva redonda ----------
   desenhada no quadro do punho, apontando para +x (a direção do antebraço). `pol` = de que lado fica o polegar (±1). */
export function maoLivre(c, { pol = -1, luz = [-0.6, -0.8] } = {}) {
  const cx = 30, rx = 60, ry = 54;
  // polegar (por baixo da luva, encostado)
  c.fillStyle = gradEm(c, 0, pol * 20 - 24, 0, pol * 20 + 24);
  c.beginPath(); c.ellipse(14, pol * 48, 26, 20, pol * -0.55, 0, Math.PI * 2); c.fill();
  // luva
  c.fillStyle = gradEm(c, cx + luz[0] * 50, luz[1] * 50, cx - luz[0] * 50, -luz[1] * 50);
  c.beginPath(); c.ellipse(cx, 0, rx, ry, 0, 0, Math.PI * 2); c.fill();
  // dobrinhas dos dedos na ponta (curtas e suaves)
  [-0.42, 0, 0.42].forEach((t) => {
    const ex = cx + Math.cos(t) * rx, ey = Math.sin(t) * ry;
    dobrinha(c, ex - 3, ey, ex - 19, ey * 0.9, ex - 10, ey * 0.96, 3.6);
  });
  // separação do polegar e brilho
  dobrinha(c, 6, pol * 30, 30, pol * 42, 16, pol * 42, 3);
  c.fillStyle = BRILHO; c.beginPath(); c.ellipse(cx - 6, -ry * 0.48 * (luz[1] < 0 ? 1 : -1), rx * 0.48, 9, 0, 0, Math.PI * 2); c.fill();
}

/* ---------- mão segurando ---------- */
export const TAM = 1.8; // a luva é um pouco maior que o cabo do objeto (proporção do desenho)
/** centro da palma (onde o braço encaixa) no quadro da pegada, para a mão direita */
export function palmaDe(P) {
  const hw = (P.w || 14) / 2 / TAM;
  if (P.tipo === 'alca') return [0, -(hw + 26) * TAM];
  if (P.tipo === 'lado') return [(hw + 14) * TAM, 0];
  return [(hw + 26) * TAM, 0];
}
/**
 * Luva fechada em volta do cabo (desenhada DEPOIS do objeto: o cabo some atrás dela).
 * Quadro da pegada: cabo em pé no x = 0; a palma fica do lado +x (espelhado para a mão esquerda).
 * `fecha` 0→1: a mão fecha devagar quando pega. `aperto` 0→1: aperta no tranco.
 */
export function maoSegura(c, P, { lado = 'r', fecha = 1, aperto = 0 } = {}) {
  c.save();
  if (lado === 'l') c.scale(-1, 1);
  if (P.tipo === 'alca') c.rotate(-Math.PI / 2); // a mão vem de cima, os dedos descem por cima da alça
  c.scale(TAM, TAM);
  const hw = (P.w || 14) / 2 / TAM, lad = P.tipo === 'lado';
  const x0 = lad ? hw - 30 : -hw - 15 + (1 - fecha) * 16, x1 = lad ? hw + 40 : hw + 54, h = 40 * (1 - aperto * 0.04);
  // sombrinha que a mão faz no objeto (só embaixo dela, curtinha)
  c.fillStyle = 'rgba(90,30,0,.16)'; c.beginPath(); c.roundRect(x0 + 4, -h + 8, x1 - x0, h * 2, h); c.fill();
  // a luva fechada
  c.fillStyle = gradEm(c, 0, -h, 0, h); c.beginPath(); c.roundRect(x0, -h, x1 - x0, h * 2, h * 0.95); c.fill();
  // dedos enrolados: três dobrinhas curtas no lado das pontas
  const px = x0 + 2;
  [-0.5, 0, 0.5].forEach((t) => { const y = t * h * 1.02; dobrinha(c, px + 2, y, px + 20, y, px + 11, y + 3.5); });
  // polegar: abraça por cima, do lado da palma em direção às pontas
  const tx = lad ? x0 + 22 : x0 + 30, ty = -h + 6;
  c.fillStyle = gradEm(c, 0, ty - 16, 0, ty + 16);
  c.beginPath(); c.ellipse(tx + 12, ty, 26, 14.5, -0.12, 0, Math.PI * 2); c.fill();
  dobrinha(c, tx - 8, ty + 12, tx + 30, ty + 13, tx + 10, ty + 18, 2.8);
  // brilho em cima (mesma luz do corpo)
  c.fillStyle = BRILHO; c.beginPath(); c.ellipse((x0 + x1) / 2 + 8, -h * 0.35, (x1 - x0) * 0.28, 7, 0, 0, Math.PI * 2); c.fill();
  c.restore();
}

/** inclinação desejada do objeto (radianos) no instante t */
export const inclDe = (P, t) => (!P ? 0 : typeof P.incl === 'function' ? P.incl(t) : P.incl || 0);
export const PEGA_PADRAO = { tipo: 'haste', w: 10, x: 0, y: 0, incl: 0, L: 140 };
export const pegaDe = (fn) => (fn && fn.pega) || PEGA_PADRAO;

/* ================= MÃOS DE MASSINHA (folhas oficiais do Lembra) =================
   Cada recorte (assets/mascot/maos/<nome>.webp) é a mão DIREITA do boneco (folha "Braço Direito"): antebraço à esquerda,
   mão à direita. Como ele está de frente, a mão direita fica no lado ESQUERDO da tela; a do lado direito é sempre o espelho
   (polegar virado para o corpo nos dois lados, nunca troca no meio).
   Medidas em pixels do recorte: `a` = ponta do antebraço, `m` = centro da mão, `g` = onde passa o cabo do objeto.
   O pedaço de antebraço do recorte some num degradê antes do punho: dali pra trás quem desenha é o braço com
   cotovelo (bracoTubo), então a junção não aparece. */
export const FORMAS = {
  relax: { w: 262, h: 145, a: [34.7, 73.1], m: [190.2, 72.9], o: -16.5, e: 93 },
  aberta: { w: 249, h: 178, a: [33.5, 116.1], m: [180, 89.6], o: 6, e: 90 },
  oi: { w: 264, h: 160, a: [35.2, 94.9], m: [189.8, 91.9], o: 0, e: 98 },
  tchau: { w: 243, h: 188, a: [32.3, 131.9], m: [173.1, 80.4], o: 10, e: 98 },
  aponta: { w: 261, h: 147, a: [34.6, 90.5], m: [186.7, 53.9], o: 5, e: 98 },
  soco: { w: 224, h: 155, a: [31, 92.5], m: [163.8, 72.9], o: -11, e: 118 },
  joinha: { w: 224, h: 184, a: [30.7, 128.4], m: [164, 96.8], o: 6, e: 102 },
  paz: { w: 232, h: 188, a: [31.2, 129.7], m: [165, 82.6], o: 17.5, e: 101 },
  ok: { w: 209, h: 189, a: [28.9, 133.8], m: [151.4, 83.9], o: 10, e: 102 },
  segura: { w: 229, h: 165, a: [31.2, 106.8], m: [169.8, 70.5], o: 0, e: 114, g: [181, 80] },
  copo: { w: 237, h: 160, a: [32.7, 100.4], m: [173.8, 67.3], o: 6.5, e: 101, g: [212, 72] },
  alca: { w: 233, h: 147, a: [31.1, 86.4], m: [171.3, 72.5], o: 6, e: 102, g: [186, 74] },
};
export const ESC = 1.2;      // px do recorte → unidades do desenho do corpo
const PULSO = 0.44;          // onde fica o punho, na linha antebraço→mão do recorte
const BASE = (() => { try { return new URL('../assets/mascot/maos/', import.meta.url).href; } catch { return 'assets/mascot/maos/'; } })();
const IMS = {};
let pedido = null;
const beta = (F) => Math.atan2(F.m[1] - F.a[1], F.m[0] - F.a[0]);
/* o punho fica no MEIO da grossura do recorte (`o` = desvio do centro em relação à linha a→m, medido no punho),
   senão o antebraço encaixa torto e aparece um degrau na emenda */
const pulsoDe = (F) => { const L = Math.hypot(F.m[0] - F.a[0], F.m[1] - F.a[1]) || 1, o = F.o || 0; return [F.a[0] + (F.m[0] - F.a[0]) * PULSO - (F.m[1] - F.a[1]) / L * o, F.a[1] + (F.m[1] - F.a[1]) * PULSO + (F.m[0] - F.a[0]) / L * o]; };
/* o antebraço do recorte desaparece suave antes do punho (o braço com cotovelo continua por baixo) */
function esfuma(i, F) {
  try {
    // o arquivo pode vir em resolução maior (3×, borda lisa): o canvas guarda essa resolução e as medidas seguem em px do recorte
    const k = (i.naturalWidth || F.w) / F.w, cv = document.createElement('canvas'); cv.width = Math.round(F.w * k); cv.height = Math.round(F.h * k);
    const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, cv.width, cv.height); g.scale(k, k);
    const p0 = [F.a[0] + (F.m[0] - F.a[0]) * (PULSO - 0.06), F.a[1] + (F.m[1] - F.a[1]) * (PULSO - 0.06)], p1 = [F.a[0] + (F.m[0] - F.a[0]) * (PULSO + 0.2), F.a[1] + (F.m[1] - F.a[1]) * (PULSO + 0.2)];
    const q = g.createLinearGradient(p0[0], p0[1], p1[0], p1[1]); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(0.3, 'rgba(0,0,0,.8)'); q.addColorStop(0.6, 'rgba(0,0,0,.35)'); q.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = q; g.fillRect(0, 0, F.w, F.h);
    return cv;
  } catch { return i; }
}
/** carrega as mãos uma vez (o boneco desenha a luva antiga enquanto isso) */
export function carregaMaos() {
  if (pedido || typeof Image === 'undefined') return pedido;
  pedido = Promise.all(Object.keys(FORMAS).map((k) => new Promise((res) => { const i = new Image(); i.onload = () => { IMS[k] = esfuma(i, FORMAS[k]); res(); }; i.onerror = () => res(); i.decoding = 'async'; i.src = `${BASE}${k}.webp`; })));
  return pedido;
}
export const temMao = (k) => !!(IMS[k] && (IMS[k].naturalWidth || IMS[k].width));
/** do punho ao centro da mão, em unidades do desenho */
export const alcance = (k) => { const F = FORMAS[k], p = pulsoDe(F); return Math.hypot(F.m[0] - p[0], F.m[1] - p[1]) * ESC; };
const escala = (pop) => ESC * (0.86 + 0.14 * pop);
/**
 * Desenha a mão no quadro do PUNHO: (0,0) = punho, +x = direção do antebraço.
 * `vira` = espelho ao longo do antebraço (é o que transforma a mão direita na esquerda). `pop` 0→1: estalinho ao trocar.
 */
export function maoForma(c, k, { vira = false, pop = 1 } = {}) {
  const F = FORMAS[k], i = IMS[k]; if (!F || !i) return false;
  const p = pulsoDe(F), s = escala(pop);
  c.save(); if (vira) c.scale(1, -1); c.scale(s, s); c.rotate(-beta(F));
  c.drawImage(i, -p[0], -p[1], F.w, F.h);
  c.restore(); return true;
}
/** onde passa o cabo (ponto `g`), no quadro do punho */
export function pegaNoPunho(k, { vira = false, pop = 1 } = {}) {
  const F = FORMAS[k], p = pulsoDe(F), b = -beta(F), s = escala(pop), dx = F.g[0] - p[0], dy = F.g[1] - p[1];
  const x = (Math.cos(b) * dx - Math.sin(b) * dy) * s, y = (Math.sin(b) * dx + Math.cos(b) * dy) * s;
  return [x, vira ? -y : y];
}
/* cabo em pé (guarda-chuva, microfone, bandeira…) e copo: mão em C, o cabo passa ENTRE o polegar e os dedos;
   alça (mala, sacola): punho fechado por cima da alça */
export const formaDaPega = (P) => (!P ? 'copo' : P.tipo === 'alca' ? 'alca' : P.tipo === 'haste' ? 'segura' : 'copo');
export const betaDe = (k) => beta(FORMAS[k]);
/** grossura do punho do recorte (`e`), em unidades do desenho: o antebraço afina até ela para a emenda sumir */
export const grossuraPunho = (k) => ((FORMAS[k] && FORMAS[k].e) || 100) * ESC;
