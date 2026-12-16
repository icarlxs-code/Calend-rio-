/* Retrospectiva — motor de imagem. desenha(ctx, t, plano, dados, A) pinta o quadro do instante t (segundos)
   numa tela lógica de 1080×1920. Função pura do tempo: roda igual no app (canvas do navegador) e na
   exportação de vídeo (Node + @napi-rs/canvas). A = { F(peso, px) → fonte, img: { acena, joia, festa, voa } }.
   Linguagem visual do Lembra: o SINO e suas ondas, blocos de calendário, tinta + creme + um laranja que significa algo. */
import { clamp, lerp, prog, sai, entra, meio, mola, MOLAS, rand, fmt, bezier } from './tempo.js';
import { W, H, TR, COR, GEO } from './plano.js';
import { MESES } from './dados.js';

const C = COR, TAU = Math.PI * 2;

/* ---------------- utilidades de desenho ---------------- */
function rr(ctx, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
const claro = (hex) => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.6; };
const tintaSobre = (bg) => (claro(bg) || bg === C.laranja || bg === C.pessego ? C.tinta : C.creme);

function fundo(ctx, cor, lt) {
  ctx.fillStyle = cor; ctx.fillRect(0, 0, W, H);
  // grade de pontos que respira devagar: nada fica morto, nada distrai
  ctx.fillStyle = claro(cor) || cor === C.laranja ? 'rgba(22,22,28,0.07)' : 'rgba(255,248,243,0.06)';
  const off = (lt * 7) % 72;
  for (let y = -72 + off; y < H + 72; y += 72) for (let x = 36; x < W; x += 72) ctx.fillRect(x - 2, y - 2, 4, 4);
}

/** maior tamanho de fonte (até maxPx) que cabe em `max` px */
function ajusta(ctx, A, s, peso, max, maxPx, minPx = 28) {
  let px = maxPx; ctx.font = A.F(peso, px);
  const w = ctx.measureText(s).width; if (w > max) px = Math.max(minPx, Math.floor((px * max) / w));
  return px;
}

/** linha que sobe de dentro de uma máscara (palavra por palavra) */
function revela(ctx, A, s, o) {
  const { y, cor, lt, t0, peso = 900, alinha = 'center', max = 900, passo = 0.07, dur = 0.7 } = o;
  if (lt < t0 || !s) return;
  const px = o.px ? ajusta(ctx, A, s, peso, max, o.px, o.minPx || 28) : 60;
  ctx.font = A.F(peso, px); ctx.textBaseline = 'alphabetic';
  const palavras = s.split(' '), esp = ctx.measureText(' ').width, larg = palavras.map((p) => ctx.measureText(p).width);
  const total = larg.reduce((a, b) => a + b, 0) + esp * (palavras.length - 1);
  let x = alinha === 'center' ? (o.x ?? W / 2) - total / 2 : alinha === 'left' ? o.x : o.x - total;
  ctx.save(); ctx.beginPath(); ctx.rect(0, y - px * 1.02, W, px * 1.34); ctx.clip(); ctx.fillStyle = cor;
  palavras.forEach((p, i) => {
    const k = prog(lt, t0 + i * passo, t0 + i * passo + dur, sai);
    if (k > 0) { ctx.save(); ctx.translate(x, y + (1 - k) * px * 1.15); ctx.rotate((1 - k) * 0.08); ctx.globalAlpha = Math.min(1, k * 1.6); ctx.fillText(p, 0, 0); ctx.restore(); }
    x += larg[i] + esp;
  });
  ctx.restore();
}

/** texto com espaçamento que colapsa (marca, nome do perfil) */
function colapsa(ctx, A, s, { y, px, peso = 900, cor, k, max = 920 }) {
  if (k <= 0) return;
  px = ajusta(ctx, A, s, peso, max, px); ctx.font = A.F(peso, px);
  const track = lerp(px * 0.55, 0, k), ch = [...s], ws = ch.map((c) => ctx.measureText(c).width);
  const total = ws.reduce((a, b) => a + b, 0) + track * (ch.length - 1);
  let x = W / 2 - total / 2; ctx.fillStyle = cor; ctx.globalAlpha = clamp(k * 1.4);
  ch.forEach((c, i) => { ctx.fillText(c, x, y); x += ws[i] + track; });
  ctx.globalAlpha = 1;
}

/** rótulo pequeno em caixa alta, espaçado (decoração; o que importa vai grande) */
function rotulo(ctx, A, s, y, cor, alfa = 0.75) {
  ctx.font = A.F(800, 30); const track = 7, ch = [...s.toUpperCase()], ws = ch.map((c) => ctx.measureText(c).width);
  let x = W / 2 - (ws.reduce((a, b) => a + b, 0) + track * (ch.length - 1)) / 2;
  ctx.fillStyle = cor; ctx.globalAlpha = alfa; ch.forEach((c, i) => { ctx.fillText(c, x, y); x += ws[i] + track; }); ctx.globalAlpha = 1;
}

/** odômetro mecânico: as unidades rolam; cada coluna acima só gira no "vai um" (quando tudo abaixo está em 9).
    Máscara justa na altura do algarismo: nunca aparece pedaço do dígito vizinho. Colunas da esquerda nascem rolando. */
function odometro(ctx, A, v, final, { y, px, cor, max = 900, peso = 900 }) {
  const s = fmt(final); px = ajusta(ctx, A, s, peso, max, px); ctx.font = A.F(peso, px);
  const dw = Math.max(...'0123456789'.split('').map((c) => ctx.measureText(c).width)), sep = ctx.measureText('.').width;
  const total = [...s].reduce((a, c) => a + (c === '.' ? sep : dw), 0);
  v = clamp(v, 0, final); const vi = Math.min(final, Math.floor(v + 1e-9)), fr = vi >= final ? 0 : v - vi;
  let x = W / 2 - total / 2, k = s.replace(/\./g, '').length - 1, antes = false;
  const lh = px * 0.95, topo = y - px * 0.8, alt = px * 0.86;
  ctx.fillStyle = cor;
  for (const c of s) {
    if (c === '.') { if (antes) ctx.fillText('.', x, y); x += sep; continue; }
    const casa = 10 ** k, d0 = Math.floor(vi / casa) % 10, abaixo = vi % casa;
    const g = meio(clamp((fr - 0.3) / 0.7)), gira = k === 0 || abaixo === casa - 1 ? g : 0; // vai um
    const visivel = k === 0 || vi >= casa, nasce = !visivel && vi === casa - 1 && gira > 0;
    if (visivel || nasce) {
      ctx.save(); ctx.beginPath(); ctx.rect(x - 6, topo, dw + 12, alt); ctx.clip();
      const d1 = (d0 + 1) % 10, cx = (d) => x + (dw - ctx.measureText(String(d)).width) / 2;
      if (visivel) ctx.fillText(String(d0), cx(d0), y - gira * lh);
      if (gira > 0.001) ctx.fillText(String(d1), cx(d1), y + (1 - gira) * lh);
      ctx.restore(); antes = true;
    }
    x += dw; k--;
  }
}

/** contorno do sino (marca do Lembra) em coordenadas unitárias, altura ≈ 1 */
function sinoPath(ctx, cx, cy, s) {
  const p = (x, y) => [cx + x * s, cy + y * s];
  ctx.beginPath(); ctx.moveTo(...p(0, -0.42));
  ctx.bezierCurveTo(...p(-0.27, -0.42), ...p(-0.35, -0.2), ...p(-0.36, 0.04));
  ctx.bezierCurveTo(...p(-0.37, 0.2), ...p(-0.42, 0.26), ...p(-0.49, 0.32));
  ctx.lineTo(...p(0.49, 0.32));
  ctx.bezierCurveTo(...p(0.42, 0.26), ...p(0.37, 0.2), ...p(0.36, 0.04));
  ctx.bezierCurveTo(...p(0.35, -0.2), ...p(0.27, -0.42), ...p(0, -0.42));
  ctx.closePath();
}
function sinoCompleto(ctx, cx, cy, s, cor) {
  ctx.fillStyle = cor; sinoPath(ctx, cx, cy, s); ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy + 0.41 * s, 0.085 * s, 0, TAU); ctx.fill();
  ctx.lineWidth = 0.05 * s; ctx.strokeStyle = cor; ctx.beginPath(); ctx.arc(cx, cy - 0.5 * s, 0.07 * s, 0, TAU); ctx.stroke();
}

function mascote(ctx, A, nome, x, y, tam, { rot = 0, sx = 1, sy = 1, alfa = 1 } = {}) {
  const im = A.img && A.img[nome]; if (!im || alfa <= 0) return;
  ctx.save(); ctx.globalAlpha = alfa; ctx.translate(x, y + tam / 2); ctx.rotate(rot); ctx.scale(sx, sy);
  ctx.drawImage(im, -tam / 2, -tam, tam, tam); ctx.restore();
}

/* símbolos geométricos das categorias (originais, um por posição) */
function glifo(ctx, k, cx, cy, s, cor) {
  ctx.fillStyle = cor; ctx.strokeStyle = cor; ctx.lineWidth = s * 0.16; ctx.beginPath();
  switch (k % 6) {
    case 0: ctx.arc(cx, cy, s / 2, 0, TAU); ctx.fill(); break;
    case 1: ctx.moveTo(cx, cy - s / 2); ctx.lineTo(cx + s / 2, cy + s * 0.42); ctx.lineTo(cx - s / 2, cy + s * 0.42); ctx.closePath(); ctx.fill(); break;
    case 2: ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.PI / 4); rr(ctx, -s * 0.36, -s * 0.36, s * 0.72, s * 0.72, s * 0.1); ctx.fill(); ctx.restore(); break;
    case 3: ctx.arc(cx, cy, s * 0.4, 0, TAU); ctx.stroke(); break;
    case 4: rr(ctx, cx - s / 2, cy - s * 0.12, s, s * 0.24, s * 0.12); ctx.fill(); rr(ctx, cx - s * 0.12, cy - s / 2, s * 0.24, s, s * 0.12); ctx.fill(); break;
    default: ctx.arc(cx, cy + s * 0.18, s / 2, Math.PI, 0); ctx.closePath(); ctx.fill();
  }
}

/* emblemas dos perfis: cada um se monta de um jeito (p: 0..1 com passada, lt: respiração) */
function emblema(ctx, id, cx, cy, s, p, lt) {
  const a = C.laranja, b = C.creme, q = (i, n) => clamp(p * (n + 2) - i);
  ctx.save(); ctx.translate(cx, cy); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (id === 'estrategista') {
    const c = s / 3.4; for (let i = 0; i < 9; i++) { const k = mola(q(i, 9) * 0.6, MOLAS.pop), r = Math.floor(i / 3), col = i % 3; ctx.fillStyle = i === 4 ? a : b; ctx.globalAlpha = i === 4 ? 1 : 0.9; rr(ctx, (col - 1) * c * 1.15 - (c / 2) * k, (r - 1) * c * 1.15 - (c / 2) * k, c * k, c * k, c * 0.18); ctx.fill(); }
  } else if (id === 'disciplinado') {
    for (let i = 0; i < 7; i++) { const k = mola(q(i, 7) * 0.6, MOLAS.pop), h = s * 0.8 * k; ctx.fillStyle = i === 6 ? a : b; rr(ctx, (i - 3) * s * 0.14 - s * 0.045, s * 0.4 - h, s * 0.09, h, s * 0.045); ctx.fill(); }
  } else if (id === 'visionario') {
    for (let i = 0; i < 4; i++) { const k = mola(q(i, 4) * 0.6, MOLAS.pop); ctx.strokeStyle = i === 3 ? a : b; ctx.lineWidth = s * 0.035; ctx.beginPath(); ctx.arc(i * s * 0.06, -i * s * 0.06, s * (0.5 - i * 0.11) * k, 0, TAU); ctx.stroke(); }
    ctx.fillStyle = a; ctx.beginPath(); ctx.arc(s * 0.2, -s * 0.2, s * 0.05 * mola(q(4, 4) * 0.6, MOLAS.pop), 0, TAU); ctx.fill();
  } else if (id === 'executor') {
    for (let i = 0; i < 3; i++) { const k = mola(q(i, 3) * 0.6, MOLAS.assenta), x = (i - 1) * s * 0.26 + (1 - k) * -s * 0.5; ctx.strokeStyle = i === 2 ? a : b; ctx.globalAlpha = clamp(k * 1.5); ctx.lineWidth = s * 0.09; ctx.beginPath(); ctx.moveTo(x - s * 0.1, -s * 0.28); ctx.lineTo(x + s * 0.12, 0); ctx.lineTo(x - s * 0.1, s * 0.28); ctx.stroke(); }
  } else if (id === 'equilibrado') {
    const k = mola(p * 0.9, MOLAS.elastica), tilt = Math.sin(lt * 1.6) * 0.04 * k + (1 - k) * 0.4;
    ctx.rotate(tilt); ctx.fillStyle = b; rr(ctx, -s * 0.48, -s * 0.03, s * 0.96, s * 0.06, s * 0.03); ctx.fill();
    ctx.fillStyle = a; ctx.beginPath(); ctx.arc(-s * 0.3, -s * 0.17, s * 0.14 * k, 0, TAU); ctx.fill();
    ctx.fillStyle = b; ctx.beginPath(); ctx.arc(s * 0.3, -s * 0.17, s * 0.14 * k, 0, TAU); ctx.fill();
    ctx.rotate(-tilt); ctx.beginPath(); ctx.moveTo(0, s * 0.03); ctx.lineTo(s * 0.12, s * 0.3); ctx.lineTo(-s * 0.12, s * 0.3); ctx.closePath(); ctx.fill();
  } else if (id === 'pontual') {
    ctx.strokeStyle = b; ctx.lineWidth = s * 0.03;
    for (let i = 0; i < 12; i++) { const k = clamp(q(i, 12)), ang = (i / 12) * TAU; ctx.globalAlpha = k; ctx.beginPath(); ctx.moveTo(Math.sin(ang) * s * 0.4, -Math.cos(ang) * s * 0.4); ctx.lineTo(Math.sin(ang) * s * (i % 3 ? 0.46 : 0.5), -Math.cos(ang) * s * (i % 3 ? 0.46 : 0.5)); ctx.stroke(); }
    ctx.globalAlpha = 1; const ang = lerp(-TAU * 0.75, 0, meio(clamp(p))); ctx.strokeStyle = a; ctx.lineWidth = s * 0.06; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ang) * s * 0.32, -Math.cos(ang) * s * 0.32); ctx.stroke();
    ctx.fillStyle = a; ctx.beginPath(); ctx.arc(0, 0, s * 0.05, 0, TAU); ctx.fill();
  } else if (id === 'explorador') {
    const k = mola(p * 0.9, MOLAS.elastica); ctx.rotate((1 - k) * 1.6 + Math.sin(lt) * 0.03);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = i === 0 ? a : b; ctx.beginPath(); ctx.moveTo(0, -s * 0.5 * k); ctx.lineTo(s * 0.1 * k, 0); ctx.lineTo(-s * 0.1 * k, 0); ctx.closePath(); ctx.fill(); ctx.rotate(TAU / 4); }
  } else if (id === 'resiliente') {
    const pts = [[-0.45, 0.25], [-0.25, 0.1], [-0.1, 0.3], [0.12, -0.05], [0.28, 0.05], [0.45, -0.3]], k = clamp(p * 1.2);
    ctx.strokeStyle = b; ctx.lineWidth = s * 0.07; ctx.beginPath();
    const n = k * (pts.length - 1); pts.forEach(([x, y], i) => { if (i <= n) i ? ctx.lineTo(x * s, y * s) : ctx.moveTo(x * s, y * s); });
    const i0 = Math.floor(n); if (i0 < pts.length - 1) { const f = n - i0; ctx.lineTo(lerp(pts[i0][0], pts[i0 + 1][0], f) * s, lerp(pts[i0][1], pts[i0 + 1][1], f) * s); }
    ctx.stroke(); if (k >= 1) { ctx.fillStyle = a; ctx.beginPath(); ctx.arc(0.45 * s, -0.3 * s, s * 0.08 * mola((p - 0.83) * 3, MOLAS.pop), 0, TAU); ctx.fill(); }
  } else { // organizador
    for (let i = 0; i < 4; i++) { const k = mola(q(i, 4) * 0.6, MOLAS.assenta), w = s * (0.8 - i * 0.14), y = s * 0.32 - i * s * 0.2; ctx.fillStyle = i === 3 ? a : b; rr(ctx, -w / 2 + (1 - k) * (i % 2 ? s : -s), y - s * 0.08, w, s * 0.16, s * 0.06); ctx.fill(); }
  }
  ctx.restore(); ctx.globalAlpha = 1;
}

/* ---------------- cenas ---------------- */
const CENA = {
  abertura(ctx, lt, c, d, A) {
    fundo(ctx, C.tinta, lt);
    rotulo(ctx, A, 'Retrospectiva Lembra', 440, C.laranja, 0.85);
    for (let i = 0; i < 3; i++) { const p = prog(lt, c.b.aneis + i * 0.32, c.b.aneis + i * 0.32 + 2.4, sai); if (p > 0 && p < 1) { ctx.strokeStyle = C.laranja; ctx.globalAlpha = (1 - p) * 0.5; ctx.lineWidth = lerp(10, 2, p); ctx.beginPath(); ctx.arc(540, 880, lerp(30, 1000, p), 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; } }
    const ano = String(d.ano);
    [...ano].forEach((dig, i) => {
      const g = GEO.ano(i), t0 = c.b.digitos + i * 0.14; if (lt < t0) return;
      const m = mola(lt - t0, MOLAS.pop), mo = prog(lt, c.b.forma + i * 0.06, c.b.forma + 0.6 + i * 0.06, meio);
      const h = lerp(g.h, g.w, mo), r = lerp(26, g.w / 2, mo), y = g.y + (1 - m) * 460, rot = (i % 2 ? 1 : -1) * (1 - m) * 0.5;
      const resp = 1 + 0.012 * Math.sin(lt * 2.2 + i);
      ctx.save(); ctx.translate(g.x, y); ctx.rotate(rot); ctx.scale(resp, resp);
      ctx.fillStyle = i === 1 ? C.laranja : C.creme; rr(ctx, -g.w / 2, -h / 2, g.w, h, r); ctx.fill();
      ctx.fillStyle = C.tinta; ctx.font = A.F(900, 176); ctx.textAlign = 'center'; ctx.fillText(dig, 0, 63); ctx.textAlign = 'left';
      ctx.restore();
    });
    // nome longo: prefere encurtar (como a pessoa é chamada) a encolher a letra
    let nome = d.nome ? `${d.nome},` : 'Ei,';
    if (d.nome) for (let k = d.nome.split(' ').length - 1; k >= 1 && ajusta(ctx, A, nome, 900, 920, 132) < 100; k--) nome = `${d.nome.split(' ').slice(0, k).join(' ')},`;
    revela(ctx, A, nome, { y: 1310, px: 132, cor: C.creme, lt, t0: c.b.nome, max: 920 });
    revela(ctx, A, 'esse foi o seu ano.', { y: 1432, px: 88, peso: 800, cor: C.laranja, lt, t0: c.b.frase, max: 920 });
  },

  organizacao(ctx, lt, c, d, A) {
    fundo(ctx, C.laranja, lt);
    const pj = prog(lt, c.b.junta, c.b.junta + 0.45, meio);
    if (pj < 1) for (let k = 0; k < 35; k++) {
      const col = k % 7, row = Math.floor(k / 7), tx = 134 + col * 118 + 52, ty = 470 + row * 118 + 52, t0 = c.b.celulas + k * 0.025;
      if (lt < t0) continue;
      const m = mola(lt - t0, MOLAS.assenta), sx = 540 + (rand(k) - 0.5) * 1500, sy = rand(k + 50) < 0.5 ? -240 : H + 240;
      let x = lerp(sx, tx, m), y = lerp(sy, ty, m); x = lerp(x, 540, pj); y = lerp(y, 880, pj);
      const s = 1 - pj, rot = (rand(k + 9) - 0.5) * 1.4 * (1 - m);
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
      ctx.fillStyle = C.creme; rr(ctx, -52, -52, 104, 104, 22); ctx.fill();
      if (k < 31) { ctx.fillStyle = C.tinta; ctx.font = A.F(800, 32); ctx.fillText(String(k + 1), -38, -14); }
      if (rand(k + 3) < 0.4 && k < 31) { ctx.fillStyle = C.laranja; ctx.beginPath(); ctx.arc(26, 26, 10, 0, TAU); ctx.fill(); }
      ctx.restore();
    }
    revela(ctx, A, 'Você organizou', { y: 640, px: 72, peso: 800, cor: C.tinta, lt, t0: c.b.numero - 0.2 });
    if (lt >= c.b.numero) {
      const v = d.compromissos * prog(lt, c.b.numero, c.b.fimNumero, sai), k = lt - c.b.fimNumero, s = k > 0 ? lerp(1.07, 1, mola(k, MOLAS.pop)) : 1;
      ctx.save(); ctx.translate(540, 900); ctx.scale(s, s); ctx.translate(-540, -900);
      odometro(ctx, A, v, d.compromissos, { y: 980, px: 300, cor: C.tinta }); ctx.restore();
    }
    revela(ctx, A, d.compromissos === 1 ? 'compromisso na agenda' : 'compromissos na agenda', { y: 1110, px: 60, peso: 800, cor: C.tinta, lt, t0: c.b.rotulo });
  },

  conquistas(ctx, lt, c, d, A) {
    fundo(ctx, C.tinta, lt);
    const pe = prog(lt, c.b.empilha, c.b.empilha + 0.45, meio);
    if (pe < 1) for (let i = 0; i < 6; i++) {
      const t0 = c.b.lista + i * 0.08; if (lt < t0) continue;
      const m = mola(lt - t0, MOLAS.assenta), y = lerp(440 + i * 125, 860, pe), h = lerp(96, 10, pe), x = 150 + (1 - m) * 950;
      ctx.globalAlpha = 1 - pe; ctx.fillStyle = 'rgba(255,248,243,0.09)'; rr(ctx, x, y, 780, h, h / 2); ctx.fill();
      if (pe < 0.3) {
        const tc = c.b.checks + i * 0.18, pc = prog(lt, tc, tc + 0.28, sai), cx = x + 60, cy = y + 48;
        ctx.strokeStyle = C.laranja; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, 28, 0, TAU); ctx.stroke();
        if (pc > 0) {
          ctx.fillStyle = C.laranja; ctx.beginPath(); ctx.arc(cx, cy, 28 * mola(lt - tc, MOLAS.pop), 0, TAU); ctx.fill();
          ctx.strokeStyle = C.tinta; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.setLineDash([60 * pc, 60]);
          ctx.beginPath(); ctx.moveTo(cx - 12, cy + 1); ctx.lineTo(cx - 3, cy + 11); ctx.lineTo(cx + 14, cy - 10); ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = 'butt';
        }
        const w1 = 260 + rand(i) * 300;
        ctx.fillStyle = pc > 0.5 ? 'rgba(255,248,243,0.22)' : 'rgba(255,248,243,0.4)'; rr(ctx, x + 120, cy - 9, w1, 18, 9); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    revela(ctx, A, 'Você concluiu', { y: 640, px: 72, peso: 800, cor: C.creme, lt, t0: c.b.numero - 0.2 });
    if (lt >= c.b.numero) {
      const v = d.concluidas * prog(lt, c.b.numero, c.b.fimNumero, sai), k = lt - c.b.fimNumero, s = k > 0 ? lerp(1.07, 1, mola(k, MOLAS.pop)) : 1;
      ctx.save(); ctx.translate(540, 880); ctx.scale(s, s); ctx.translate(-540, -880); odometro(ctx, A, v, d.concluidas, { y: 960, px: 300, cor: C.creme }); ctx.restore();
    }
    revela(ctx, A, d.concluidas === 1 ? 'tarefa' : 'tarefas', { y: 1080, px: 66, peso: 800, cor: C.laranja, lt, t0: c.b.fimNumero - 0.1 });
    if (d.taxa !== null && lt >= c.b.taxa) {
      const p = prog(lt, c.b.taxa, c.b.taxa + 1.0, meio), cy = 1300;
      ctx.lineWidth = 22; ctx.strokeStyle = 'rgba(255,248,243,0.14)'; ctx.beginPath(); ctx.arc(540, cy, 100, 0, TAU); ctx.stroke();
      ctx.strokeStyle = C.laranja; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(540, cy, 100, -Math.PI / 2, -Math.PI / 2 + TAU * (d.taxa / 100) * p); ctx.stroke(); ctx.lineCap = 'butt';
      ctx.fillStyle = C.creme; ctx.font = A.F(900, 58); ctx.textAlign = 'center'; ctx.globalAlpha = clamp(p * 2); ctx.fillText(`${Math.round(d.taxa * p)}%`, 540, cy + 20);
      ctx.font = A.F(800, 44); ctx.globalAlpha = clamp(p * 2) * 0.85; ctx.fillText('no horário', 540, cy + 180); ctx.globalAlpha = 1; ctx.textAlign = 'left';
    }
  },

  consistencia(ctx, lt, c, d, A) {
    fundo(ctx, C.creme, lt);
    revela(ctx, A, 'Sua maior sequência', { y: 330, px: 66, peso: 900, cor: C.tinta, lt, t0: 0.1 });
    const N = d.ofensiva, n = Math.min(N, 100), por = N > 100 ? N / 100 : 1, rows = Math.ceil(n / 10);
    const cs = rows > 7 ? 56 : 62, pas = rows > 7 ? 68 : 76, gh = rows * pas - (pas - cs), y0 = Math.max(430, 780 - gh / 2), ncol = Math.min(10, n), gx0 = 540 - (ncol * pas - (pas - cs)) / 2;
    const fim = c.b.pico - 0.05, pf = prog(lt, c.b.dias, fim, bezier(0.55, 0, 0.85, 0.6)), cheio = pf * n;
    for (let k = 0; k < n; k++) {
      const r = Math.floor(k / 10), col = r % 2 ? ncol - 1 - (k % 10) : k % 10, x = gx0 + col * pas + cs / 2, y = y0 + r * pas + cs / 2;
      let s = 1; const on = k < cheio;
      if (on) s = 1 + 0.35 * clamp(1 - (cheio - k) / 2.5);
      const kp = lt - c.b.pico; if (kp > 0) { const dist = Math.hypot(x - 540, y - (y0 + gh / 2)) / 700; s += 0.22 * Math.exp(-(((kp * 2.2 - dist) * 5) ** 2)); }
      ctx.fillStyle = on ? C.laranja : 'rgba(22,22,28,0.08)'; rr(ctx, x - (cs / 2) * s, y - (cs / 2) * s, cs * s, cs * s, 18 * s); ctx.fill();
    }
    const yn = y0 + gh + 240, k2 = lt - c.b.pico, s = k2 > 0 ? lerp(1.12, 1, mola(k2, MOLAS.elastica)) : 1;
    if (lt >= c.b.dias) { ctx.save(); ctx.translate(540, yn - 80); ctx.scale(s, s); ctx.translate(-540, -(yn - 80)); odometro(ctx, A, Math.min(N, cheio * por), N, { y: yn, px: 230, cor: C.tinta }); ctx.restore(); }
    revela(ctx, A, 'dias seguidos', { y: yn + 100, px: 60, peso: 800, cor: C.brasa, lt, t0: c.b.rotulo });
    if (por > 1 && lt > c.b.rotulo) { ctx.globalAlpha = prog(lt, c.b.rotulo + 0.3, c.b.rotulo + 0.8); ctx.fillStyle = C.tinta; ctx.font = A.F(600, 30); ctx.textAlign = 'center'; ctx.fillText(`cada quadrado = ${Math.round(por)} dias`, 540, y0 - 26); ctx.textAlign = 'left'; ctx.globalAlpha = 1; }
  },

  mes(ctx, lt, c, d, A) {
    fundo(ctx, C.tinta, lt);
    revela(ctx, A, 'Seu mês mais produtivo', { y: 330, px: 62, peso: 800, cor: C.creme, lt, t0: 0.1 });
    const mx = Math.max(1, ...d.meses), pv = prog(lt, c.b.vence, c.b.vence + 0.4, meio);
    const vals = d.meses.map((v, m) => (v / mx) * prog(lt, c.b.barras + rand(m) * 0.45, c.b.fimBarras - rand(m + 20) * 0.35, bezier(0.25 + rand(m + 7) * 0.5, 0, 0.2, 1)));
    const lider = lt < c.b.vence ? vals.indexOf(Math.max(...vals)) : d.mesTop;
    vals.forEach((v, m) => {
      const g = GEO.barra(m), h = Math.max(8, g.alt * v), win = m === d.mesTop;
      ctx.globalAlpha = win ? 1 : lerp(1, 0.35, pv);
      ctx.fillStyle = m === lider ? C.laranja : 'rgba(255,248,243,0.24)'; rr(ctx, g.x, g.base - h, g.w, h, 12); ctx.fill();
      ctx.fillStyle = m === lider ? C.laranja : 'rgba(255,248,243,0.6)'; ctx.font = A.F(800, 34); ctx.textAlign = 'center'; ctx.fillText(MESES[m][0], g.x + g.w / 2, g.base + 52); ctx.textAlign = 'left';
      ctx.globalAlpha = 1;
    });
    if (pv > 0) { const g = GEO.barra(d.mesTop); ctx.globalAlpha = pv; ctx.fillStyle = C.creme; ctx.font = A.F(900, 40); ctx.textAlign = 'center'; ctx.fillText(fmt(d.meses[d.mesTop]), g.x + g.w / 2, g.base - g.alt - 24); ctx.textAlign = 'left'; ctx.globalAlpha = 1; }
    revela(ctx, A, MESES[d.mesTop], { y: 540, px: 150, peso: 900, cor: C.laranja, lt, t0: c.b.nome, max: 900 });
  },

  prioridades(ctx, lt, c, d, A) {
    fundo(ctx, C.creme, lt);
    revela(ctx, A, 'Suas prioridades', { y: 330, px: 70, peso: 900, cor: C.tinta, lt, t0: 0.1 });
    const tiles = GEO.treemap(d.categorias), cores = [C.laranja, C.tinta, C.brasa, C.pessego, '#2E2E38'];
    tiles.forEach((t, i) => {
      const t0 = c.b.formas + i * 0.15; if (lt < t0) return;
      const m = mola(lt - t0, MOLAS.pop), po = prog(lt, c.b.ocupa + i * 0.06, c.b.ocupa + 0.7 + i * 0.06, meio);
      const cx = t.x + t.w / 2, cy = t.y + t.h / 2, g = 92 * m;
      const x = lerp(cx - g / 2, t.x, po), y = lerp(cy - g / 2, t.y, po), w = lerp(g, t.w, po), h = lerp(g, t.h, po);
      const bg = cores[i % cores.length], fg = tintaSobre(bg);
      ctx.fillStyle = bg; rr(ctx, x, y, w, h, lerp(g / 2, 28, po)); ctx.fill();
      const gs = lerp(g * 0.5, 64, po), gx = lerp(cx, t.x + t.w - 60, po), gy = lerp(cy, t.y + 60, po);
      const pr = prog(lt, c.b.rotulos + i * 0.1, c.b.rotulos + 0.5 + i * 0.1), baixo = t.h < 240;
      if (po < 1 || !baixo) glifo(ctx, i, gx, gy, gs, fg);
      else if (pr < 1) { ctx.globalAlpha = 1 - pr; glifo(ctx, i, gx, gy, gs, fg); ctx.globalAlpha = 1; }
      if (pr > 0) {
        ctx.globalAlpha = pr; ctx.fillStyle = fg;
        const pxn = ajusta(ctx, A, t.cat.nome, 900, t.w - 56, 50, 20);
        if (pxn >= 32 && t.h >= 140) { const px = pxn; ctx.font = A.F(900, px); ctx.fillText(t.cat.nome, t.x + 28, t.y + t.h - 76 + (1 - pr) * 20); ctx.font = A.F(800, 40); ctx.fillText(`${t.pct}%`, t.x + 28, t.y + t.h - 28 + (1 - pr) * 20); }
        else if (t.w >= 90 && t.h >= 70) { ctx.font = A.F(800, 36); ctx.fillText(`${t.pct}%`, t.x + 16, t.y + t.h - 18); }
        ctx.globalAlpha = 1;
      }
    });
  },

  evolucao(ctx, lt, c, d, A) {
    fundo(ctx, C.laranja, lt);
    revela(ctx, A, 'Sua evolução', { y: 320, px: 66, peso: 900, cor: C.tinta, lt, t0: 0.1 });
    const nv = d.nivel, m = mola(lt - c.b.mascote, MOLAS.elastica), kk = lt - c.b.nivel;
    let sx = 1, sy = 1; if (kk > 0 && kk < 0.8) { sx = 1 + 0.12 * Math.sin(kk * TAU * 2) * Math.exp(-kk * 5); sy = 1 / sx; }
    if (lt >= c.b.mascote) mascote(ctx, A, kk > 0 ? 'festa' : 'voa', 540, 680 + (1 - m) * 800 + Math.sin(lt * 2.2) * 10, 560, { sx, sy, rot: (1 - m) * 0.3 });
    const g = GEO.xp, pb = prog(lt, c.b.barra, c.b.fimBarra, meio);
    ctx.fillStyle = 'rgba(22,22,28,0.16)'; rr(ctx, g.x, g.y, g.w, g.h, g.h / 2); ctx.fill();
    if (pb > 0) { ctx.fillStyle = C.tinta; rr(ctx, g.x, g.y, Math.max(g.h, g.w * pb), g.h, g.h / 2); ctx.fill(); }
    const ini = nv.ini ?? 0, atual = Math.round(lerp(ini, nv.fim, pb)), s = kk > 0 ? lerp(1.15, 1, mola(kk, MOLAS.pop)) : 1;
    ctx.save(); ctx.translate(540, 1080); ctx.scale(s, s); ctx.fillStyle = C.tinta; ctx.font = A.F(900, 120); ctx.textAlign = 'center'; ctx.fillText(`Nível ${atual}`, 0, 30); ctx.restore(); ctx.textAlign = 'left';
    if (nv.xp) revela(ctx, A, `${fmt(nv.xp)} XP no total`, { y: 1300, px: 50, peso: 800, cor: C.tinta, lt, t0: c.b.nivel + 0.15 });
    if (nv.ini !== null && nv.ini < nv.fim) revela(ctx, A, `você começou o ano no nível ${nv.ini}`, { y: 1370, px: 40, peso: 600, cor: C.tinta, lt, t0: c.b.nivel + 0.3 });
  },

  habitos(ctx, lt, c, d, A) {
    fundo(ctx, C.tinta, lt);
    revela(ctx, A, 'Seus hábitos', { y: 330, px: 66, peso: 900, cor: C.creme, lt, t0: 0.1 });
    const pts = GEO.serie(d.habitos.semanas), base = 1120, pl = prog(lt, c.b.linha, c.b.fimLinha, meio), n = pl * (pts.length - 1);
    ctx.fillStyle = 'rgba(255,248,243,0.14)'; ctx.fillRect(130, base, 820, 3);
    if (pl > 0) {
      const vis = []; pts.forEach((p, i) => { if (i <= n) vis.push(p); });
      const i0 = Math.floor(n); if (i0 < pts.length - 1) { const f = n - i0; vis.push({ x: lerp(pts[i0].x, pts[i0 + 1].x, f), y: lerp(pts[i0].y, pts[i0 + 1].y, f) }); }
      ctx.fillStyle = 'rgba(255,107,26,0.16)'; ctx.beginPath(); ctx.moveTo(vis[0].x, base); vis.forEach((p) => ctx.lineTo(p.x, p.y)); ctx.lineTo(vis[vis.length - 1].x, base); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = C.laranja; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); vis.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke(); ctx.lineCap = 'butt';
      const ul = vis[vis.length - 1], mp = lt >= c.b.ponto ? mola(lt - c.b.ponto, MOLAS.pop) : 0;
      ctx.fillStyle = C.creme; ctx.beginPath(); ctx.arc(ul.x, ul.y, 12 + 10 * mp, 0, TAU); ctx.fill();
      if (mp > 0) { ctx.strokeStyle = C.laranja; ctx.lineWidth = 5; ctx.globalAlpha = 1 - clamp((lt - c.b.ponto) / 1.2); ctx.beginPath(); ctx.arc(ul.x, ul.y, 22 + 60 * clamp((lt - c.b.ponto) / 1.2), 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; }
    }
    if (lt >= c.b.numero) odometro(ctx, A, d.habitos.dias * prog(lt, c.b.numero, c.b.numero + 0.6, sai), d.habitos.dias, { y: 1340, px: 200, cor: C.creme });
    revela(ctx, A, 'dias com hábitos cumpridos', { y: 1440, px: 52, peso: 800, cor: C.laranja, lt, t0: c.b.numero + 0.2 });
  },

  momentos(ctx, lt, c, d, A) {
    fundo(ctx, C.areia, lt);
    revela(ctx, A, 'Momentos que importam', { y: 330, px: 64, peso: 900, cor: C.tinta, lt, t0: 0.1 });
    const an = d.momentos.aniversarios, es = d.momentos.especiais, total = an || es, n = Math.min(24, total);
    for (let k = 0; k < n; k++) {
      const t0 = c.b.marcas + k * 0.06; if (lt < t0) continue;
      const m = mola(lt - t0, MOLAS.pop), a = -Math.PI / 2 + (k / n) * TAU, x = 540 + Math.cos(a) * 340, y = 830 + Math.sin(a) * 340;
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(lt * 3 + k) * 0.12); ctx.scale(m, m); sinoCompleto(ctx, 0, 0, 62, k % 3 === 0 ? C.laranja : C.brasa); ctx.restore();
    }
    if (lt >= c.b.numero) { const s = lerp(1.1, 1, mola(lt - c.b.numero, MOLAS.pop)); ctx.save(); ctx.translate(540, 830); ctx.scale(s, s); ctx.translate(-540, -830); odometro(ctx, A, total * prog(lt, c.b.numero - 0.4, c.b.numero, sai), total, { y: 910, px: 230, cor: C.tinta }); ctx.restore(); }
    else if (lt >= c.b.numero - 0.4) odometro(ctx, A, total * prog(lt, c.b.numero - 0.4, c.b.numero, sai), total, { y: 910, px: 230, cor: C.tinta });
    revela(ctx, A, an ? (an === 1 ? 'aniversário lembrado no dia' : 'aniversários lembrados no dia') : 'datas especiais lembradas', { y: 1290, px: 52, peso: 800, cor: C.tinta, lt, t0: c.b.numero + 0.15 });
    if (an && es) revela(ctx, A, `e ${fmt(es)} ${es === 1 ? 'data especial' : 'datas especiais'}`, { y: 1370, px: 44, peso: 800, cor: C.brasa, lt, t0: c.b.numero + 0.35 });
  },

  perfil(ctx, lt, c, d, A) {
    fundo(ctx, C.tinta, lt);
    revela(ctx, A, 'Seu jeito de se organizar', { y: 330, px: 54, peso: 800, cor: C.laranja, lt, t0: 0.2 });
    if (lt < c.b.emblema) { const p = prog(lt, 0.3, c.b.emblema, bezier(0.5, 0, 1, 1)); ctx.fillStyle = C.laranja; ctx.beginPath(); ctx.arc(540, 760, 8 + 26 * p + Math.sin(lt * 18) * 3 * p, 0, TAU); ctx.fill(); }
    else emblema(ctx, d.perfil.id, 540, 760, 440, (lt - c.b.emblema) / 0.9, lt);
    colapsa(ctx, A, d.perfil.nome, { y: 1170, px: 130, cor: C.creme, k: prog(lt, c.b.nome, c.b.nome + 0.9, sai) });
    if (lt >= c.b.motivo) {
      ctx.font = A.F(700, 44); const linhas = quebra(ctx, d.perfil.motivo, 860).slice(0, 3);
      linhas.forEach((l, i) => revela(ctx, A, l, { y: 1280 + i * 60, px: 44, peso: 700, cor: 'rgba(255,248,243,0.88)', lt, t0: c.b.motivo + i * 0.12 }));
    }
    if (lt > c.b.motivo + 0.6) { ctx.globalAlpha = 0.5 * prog(lt, c.b.motivo + 0.6, c.b.motivo + 1.2); ctx.fillStyle = C.creme; ctx.globalAlpha *= 1.4; ctx.font = A.F(600, 34); ctx.textAlign = 'center'; ctx.fillText('Feito só com o que você registrou.', 540, 1462); ctx.fillText('Não é um teste de personalidade.', 540, 1506); ctx.textAlign = 'left'; ctx.globalAlpha = 1; }
  },

  comunidade(ctx, lt, c, d, A) {
    fundo(ctx, C.laranja, lt);
    const p = d.comunidade.percentil;
    for (let k = 0; k < 100; k++) {
      const t0 = c.b.pontos + k * 0.012; if (lt < t0) continue;
      const m = mola(lt - t0, MOLAS.pop), x = 252 + (k % 10) * 64, y = 420 + Math.floor(k / 10) * 64;
      ctx.fillStyle = k < p ? C.tinta : 'rgba(255,248,243,0.5)'; ctx.beginPath(); ctx.arc(x, y, 20 * m, 0, TAU); ctx.fill();
    }
    revela(ctx, A, 'Você está entre os', { y: 1150, px: 58, peso: 800, cor: C.tinta, lt, t0: c.b.numero - 0.3 });
    if (lt >= c.b.numero) { const s = lerp(1.12, 1, mola(lt - c.b.numero, MOLAS.pop)); ctx.save(); ctx.translate(540, 1300); ctx.scale(s, s); ctx.fillStyle = C.tinta; ctx.font = A.F(900, 210); ctx.textAlign = 'center'; ctx.fillText(`${p}%`, 0, 70); ctx.restore(); ctx.textAlign = 'left'; }
    revela(ctx, A, `que mais ${d.comunidade.metrica}`, { y: 1460, px: 50, peso: 800, cor: C.tinta, lt, t0: c.b.numero + 0.2 });
  },

  resumo(ctx, lt, c, d, A, p) {
    fundo(ctx, C.creme, lt);
    revela(ctx, A, `Seu ${d.ano} no Lembra`, { y: 330, px: 78, peso: 900, cor: C.tinta, lt, t0: c.b.titulo });
    const itens = cartoes(d, p).slice(0, 6), cores = [[C.laranja, C.tinta], [C.tinta, C.creme], [C.areia, C.tinta], [C.tinta, C.creme], [C.laranja, C.tinta], [C.areia, C.tinta]];
    const y0r = Math.max(460, 900 - (Math.ceil(itens.length / 2) * 310 - 30) / 2);
    itens.forEach((it, i) => {
      const t0 = c.b.cartoes + i * 0.12; if (lt < t0) return;
      const m = mola(lt - t0, MOLAS.pop), col = i % 2, row = Math.floor(i / 2), x = 100 + col * 460, y = y0r + row * 310, [bg, fg] = cores[i];
      ctx.save(); ctx.translate(x + 210, y + 140 + (1 - m) * 160); ctx.rotate((1 - m) * 0.25 * (col ? 1 : -1)); ctx.scale(m, m);
      ctx.fillStyle = bg; rr(ctx, -210, -140, 420, 280, 32); ctx.fill(); ctx.fillStyle = fg;
      const px = ajusta(ctx, A, it.v, 900, 360, 104); ctx.font = A.F(900, px); ctx.fillText(it.v, -180, 10);
      ctx.font = A.F(800, 34); ctx.fillText(it.r, -180, 90); ctx.restore();
    });
    if (lt > c.b.cartoes + 0.8) rotulo(ctx, A, `Lembra · ${d.ano}`, 1440, C.brasa, prog(lt, c.b.cartoes + 0.8, c.b.cartoes + 1.3) * 0.9);
  },

  encerramento(ctx, lt, c, d, A) {
    fundo(ctx, C.tinta, lt);
    const cy = 700, s = 430, pd = prog(lt, c.b.traco, c.b.sino, meio);
    if (lt < c.b.sino + 0.6) {
      ctx.strokeStyle = C.laranja; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.setLineDash([s * 3.2 * pd, s * 4]); sinoPath(ctx, 540, cy, s); ctx.stroke(); ctx.setLineDash([]);
    }
    if (lt >= c.b.sino) {
      for (let i = 0; i < 3; i++) { const p = prog(lt, c.b.sino + i * 0.25, c.b.sino + i * 0.25 + 2.2, sai); if (p > 0 && p < 1) { ctx.strokeStyle = C.laranja; ctx.globalAlpha = (1 - p) * 0.45; ctx.lineWidth = lerp(12, 2, p); ctx.beginPath(); ctx.arc(540, cy, lerp(220, 1000, p), 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; } }
      const pf = mola(lt - c.b.sino, MOLAS.elastica), pm = prog(lt, c.b.sino + 0.35, c.b.sino + 0.8, meio);
      ctx.save(); ctx.globalAlpha = 1 - pm; ctx.translate(540, cy); ctx.scale(lerp(0.9, 1, pf), lerp(1.08, 1, pf)); sinoCompleto(ctx, 0, 0, s, C.laranja); ctx.restore(); ctx.globalAlpha = 1;
      if (pm > 0) mascote(ctx, A, 'acena', 540, cy - 20 + Math.sin(lt * 2) * 8, 560, { alfa: pm, sx: lerp(0.86, 1, mola(lt - c.b.sino - 0.35, MOLAS.pop)), sy: lerp(0.86, 1, mola(lt - c.b.sino - 0.35, MOLAS.pop)) });
    }
    revela(ctx, A, 'Cada lembrete, uma história.', { y: 1160, px: 66, peso: 800, cor: C.creme, lt, t0: c.b.frase1, max: 940 });
    revela(ctx, A, 'Cada conquista, uma evolução.', { y: 1250, px: 66, peso: 800, cor: C.laranja, lt, t0: c.b.frase2, max: 940 });
    colapsa(ctx, A, 'Lembra', { y: 1440, px: 112, cor: C.creme, k: prog(lt, c.b.marca, c.b.marca + 1.0, sai) });
  },
};

function quebra(ctx, s, max) {
  const out = []; let linha = '';
  for (const p of String(s).split(' ')) { const t = linha ? `${linha} ${p}` : p; if (ctx.measureText(t).width > max && linha) { out.push(linha); linha = p; } else linha = t; }
  if (linha) out.push(linha); return out;
}

/** cartões do resumo (também usados no compartilhamento) */
export function cartoes(d, p) {
  const out = [];
  if (d.compromissos) out.push({ id: 'compromissos', v: fmt(d.compromissos), r: d.compromissos === 1 ? 'compromisso' : 'compromissos' });
  if (d.concluidas) out.push({ id: 'concluidas', v: fmt(d.concluidas), r: 'tarefas concluídas' });
  if (d.ofensiva) out.push({ id: 'ofensiva', v: fmt(d.ofensiva), r: 'dias seguidos' });
  if (d.nivel) out.push({ id: 'nivel', v: `Nível ${d.nivel.fim}`, r: d.nivel.xp ? `${fmt(d.nivel.xp)} XP` : 'no Lembra' });
  if (d.mesTop !== null && d.mesTop !== undefined) out.push({ id: 'meses', v: MESES[d.mesTop], r: 'mês mais forte' });
  if (d.perfil) out.push({ id: 'perfil', v: d.perfil.nome, r: 'seu perfil' });
  if (d.habitos) out.push({ id: 'habitos', v: fmt(d.habitos.dias), r: 'dias de hábito' });
  return out;
}

/* ---------------- transições (máscara motivada por um objeto da cena anterior) ---------------- */
function mascara(ctx, m, p) {
  ctx.beginPath();
  if (!m) { ctx.rect(0, 0, W, H); return; }
  if (m.tipo === 'ret') {
    const x = lerp(m.x, 0, p), y = lerp(m.y, 0, p), w = lerp(m.w, W, p), h = lerp(m.h, H, p);
    rr(ctx, x, y, w, h, lerp(m.r || 0, 0, p)); return;
  }
  const R = Math.max(Math.hypot(m.x, m.y), Math.hypot(W - m.x, m.y), Math.hypot(m.x, H - m.y), Math.hypot(W - m.x, H - m.y)) * 1.02;
  ctx.arc(m.x, m.y, R * p, 0, TAU);
}

/** cena ativa no instante t (a última que já começou) */
export function cenaEm(plano, t) { let i = 0; for (let k = 0; k < plano.cenas.length; k++) if (plano.cenas[k].ini <= t) i = k; return i; }

/** pinta o quadro do instante t */
export function desenha(ctx, t, plano, d, A) {
  t = clamp(t, 0, plano.dur - 1e-4);
  const i = cenaEm(plano, t), c = plano.cenas[i], prev = i > 0 && t < c.ini + TR ? plano.cenas[i - 1] : null;
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.globalAlpha = 1;
  if (prev) {
    CENA[prev.id](ctx, t - prev.ini, prev, d, A, plano);
    // a cena anterior "sai": recua levemente enquanto a nova cresce a partir do objeto que a motivou
    const p = meio(clamp((t - c.ini) / TR));
    ctx.save(); mascara(ctx, c.mascara, p); ctx.clip(); CENA[c.id](ctx, t - c.ini, c, d, A, plano); ctx.restore();
  } else CENA[c.id](ctx, t - c.ini, c, d, A, plano);
}

/** instante de "leitura" de cada cena (tudo assentado): usado no modo sem movimento e nos cartões */
export const instanteParado = (c) => c.dur - TR - 0.15;
