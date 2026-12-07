/* Lembra 2.5D — o mascote desenhado por código (sem imagens).
   O corpo é um sino de revolução: o contorno não muda quando ele gira, só o que está preso na superfície
   (olhos, boca, bochechas, braços, alça, badalo e pés), que é projetado em 3D e achatado conforme vira.
   Estética de ilustração: cores chapadas com degradê suave, luz de cima à esquerda, sem contorno preto.
   draw(ctx, pose) desenha em unidades do corpo (1 = altura do sino) a partir do centro. */

const TAU = Math.PI * 2;
const C = {
  skin: '#FF7A1A', skinHi: '#FF9A3D', skinLo: '#E8560A', deep: '#C0400A', inner: '#7A2205', inner2: '#A8340A',
  ink: '#3A1E14', iris: '#4A2516', white: '#FFFFFF', tongue: '#F0405A', mouth: '#5A1208', blush: 'rgba(214,52,10,.45)',
};
/* contorno do sino (y de cima para baixo, r = raio). Medido do desenho original. */
const PERFIL = [[-0.50, 0], [-0.497, 0.09], [-0.485, 0.17], [-0.46, 0.235], [-0.42, 0.29], [-0.36, 0.335], [-0.28, 0.37],
  [-0.18, 0.392], [-0.06, 0.405], [0.06, 0.42], [0.16, 0.44], [0.24, 0.47], [0.30, 0.51], [0.35, 0.55], [0.39, 0.575], [0.42, 0.58], [0.445, 0.565]];
const TOP = PERFIL[0][0], RIM = PERFIL[PERFIL.length - 1][0], RRIM = PERFIL[PERFIL.length - 1][1];
export function raio(y) {
  if (y <= TOP) return 0; if (y >= RIM) return RRIM;
  for (let i = 1; i < PERFIL.length; i++) {
    const [y1, r1] = PERFIL[i]; if (y > y1) continue;
    const [y0, r0] = PERFIL[i - 1], p = PERFIL[Math.max(0, i - 2)], n = PERFIL[Math.min(PERFIL.length - 1, i + 1)];
    const t = (y - y0) / (y1 - y0), t2 = t * t, t3 = t2 * t; // Catmull-Rom no raio
    const m0 = ((r1 - p[1]) / (y1 - p[0] || 1)) * (y1 - y0), m1 = ((n[1] - r0) / (n[0] - y0 || 1)) * (y1 - y0);
    return (2 * t3 - 3 * t2 + 1) * r0 + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * r1 + (t3 - t2) * m1;
  }
  return RRIM;
}
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (t) => t * t * (3 - 2 * t);

/* câmera: giro (yaw) e uma leve visão de baixo (pitch), como no desenho original (dá para ver a boca do sino) */
function cam(yaw, pitch) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  return (x, y, z) => { const X = x * cy + z * sy, Z = -x * sy + z * cy; return { x: X, y: y * cp - Z * sp, z: Z * cp + y * sp }; };
}
/* ponto na superfície do sino: ângulo em volta (0 = frente) e altura */
const sup = (th, y, fora = 0) => { const r = raio(y) + fora; return [Math.sin(th) * r, y, Math.cos(th) * r]; };

export const POSE0 = {
  yaw: 0, pitch: -0.11, bob: 0, squash: 0, tilt: 0, // corpo
  olhar: [0, 0], piscar: 0, olhos: 1, sobr: 0, sobrAng: 0, boca: 'riso', abre: 0.6, bochecha: 1,
  bracoL: { ang: 0.8, cot: -0.35, alc: 1 }, bracoR: { ang: 0.8, cot: -0.35, alc: 1 },
  pes: { l: [0, 0], r: [0, 0] }, badalo: 0,
};

export function draw(c, P = POSE0) {
  const p = { ...POSE0, ...P };
  const yaw = p.yaw, V = cam(yaw, p.pitch), cosY = Math.cos(yaw);
  c.save();
  c.translate(0, p.bob);
  c.rotate(p.tilt);
  c.scale(1 + p.squash * 0.6, 1 - p.squash);
  const proj = (v) => V(v[0], v[1], v[2]);

  /* ---------- peças que ficam atrás ou na frente ---------- */
  const pes = [-1, 1].map((s) => {
    const k = s < 0 ? 'l' : 'r', [fw, up] = p.pes[k] || [0, 0];
    const q = proj([s * 0.2, RIM + 0.06 - up, 0.04 + fw]);
    return { s, q, up };
  });
  const bracos = [-1, 1].map((s) => {
    const b = s < 0 ? p.bracoL : p.bracoR, th = s * 1.32, ombro = sup(th, 0.08, -0.02);
    // braço em 3D: sai para o lado e desce; ang levanta (0 = colado, 1.6 = pra cima), cot dobra o cotovelo, fr leva à frente
    const a = b.ang, fr = b.fr || 0, L1 = 0.13 * (b.alc || 1), L2 = 0.12 * (b.alc || 1);
    const dir = (ang, f) => [s * Math.sin(ang) * Math.cos(f), Math.cos(ang), Math.sin(f)];
    const d1 = dir(a, fr), d2 = dir(a + (b.cot || 0) * (b.dobra || 1), fr + (b.fr2 || 0));
    const cot = [ombro[0] + d1[0] * L1, ombro[1] + d1[1] * L1, ombro[2] + d1[2] * L1];
    const mao = [cot[0] + d2[0] * L2, cot[1] + d2[1] * L2, cot[2] + d2[2] * L2];
    // o braço nunca atravessa a saia do sino: empurra para fora da superfície (gira junto com o corpo)
    const fora = (v, m) => { const r = Math.hypot(v[0], v[2]) || 1e-6, min = raio(v[1]) + m; if (r < min) { v[0] *= min / r; v[2] *= min / r; } };
    fora(cot, 0.035); fora(mao, 0.05);
    return { s, b, o: proj(ombro), c: proj(cot), m: proj(mao), z: proj(ombro).z };
  });

  /* ordem: o que está atrás do corpo primeiro */
  for (const f of pes) if (f.q.z < 0) pe(c, f, p);
  for (const br of bracos) if (br.z < -0.02) braco(c, br, p, false);
  alca(c, p, V);
  corpo(c, p, V);
  for (const f of pes) if (f.q.z >= 0) pe(c, f, p);
  rosto(c, p, V);
  for (const br of bracos) if (br.z >= -0.02) braco(c, br, p, true);
  c.restore();
}

/* ---------- corpo ---------- */
function contorno(c, p) {
  const sp = Math.sin(-p.pitch), N = 40;
  c.beginPath();
  for (let i = 0; i <= N; i++) { const y = lerp(TOP, RIM, i / N); c.lineTo(-raio(y), y * Math.cos(p.pitch)); }
  const ry = RRIM * sp, yr = RIM * Math.cos(p.pitch);
  c.ellipse(0, yr, RRIM, ry, 0, Math.PI, 0, true); // metade da frente da boca do sino
  for (let i = N; i >= 0; i--) { const y = lerp(TOP, RIM, i / N); c.lineTo(raio(y), y * Math.cos(p.pitch)); }
  c.closePath();
}
function corpo(c, p, V) {
  const yr = RIM * Math.cos(p.pitch), ry = RRIM * Math.sin(-p.pitch);
  // sombra no chão
  c.save(); c.fillStyle = 'rgba(90,30,0,.18)'; c.filter = 'blur(0.02px)';
  c.beginPath(); c.ellipse(0, yr + 0.16, RRIM * 0.95, 0.05, 0, 0, TAU); c.fill(); c.restore();

  c.save(); contorno(c, p); c.clip();
  let g = c.createLinearGradient(0, TOP, 0, RIM);
  g.addColorStop(0, C.skinHi); g.addColorStop(0.55, C.skin); g.addColorStop(1, C.skinLo);
  c.fillStyle = g; c.fillRect(-1, -1, 2, 2);
  // volume: luz de cima à esquerda, sombra à direita (fixa no mundo, então gira "por baixo" dos olhos)
  g = c.createLinearGradient(-0.6, 0, 0.6, 0);
  g.addColorStop(0, 'rgba(255,190,120,.30)'); g.addColorStop(0.35, 'rgba(255,190,120,0)'); g.addColorStop(0.7, 'rgba(170,45,0,0)'); g.addColorStop(1, 'rgba(170,45,0,.32)');
  c.fillStyle = g; c.fillRect(-1, -1, 2, 2);
  g = c.createRadialGradient(-0.15, -0.33, 0.01, -0.15, -0.33, 0.3);
  g.addColorStop(0, 'rgba(255,235,200,.55)'); g.addColorStop(1, 'rgba(255,235,200,0)');
  c.fillStyle = g; c.fillRect(-1, -1, 2, 2);
  // reflexo da borda (luz de recorte) do lado oposto
  g = c.createRadialGradient(0.42, 0.25, 0.05, 0.42, 0.25, 0.3);
  g.addColorStop(0, 'rgba(255,170,90,.0)'); g.addColorStop(0.8, 'rgba(255,170,90,.0)'); g.addColorStop(1, 'rgba(255,170,90,.0)');
  // sombra de contato perto da boca do sino
  g = c.createLinearGradient(0, yr - 0.18, 0, yr);
  g.addColorStop(0, 'rgba(160,40,0,0)'); g.addColorStop(1, 'rgba(160,40,0,.28)');
  c.fillStyle = g; c.fillRect(-1, yr - 0.18, 2, 0.4);
  c.restore();
  // borda iluminada fina à esquerda e escura à direita (dá o volume sem contorno preto)
  c.save(); contorno(c, p); c.clip(); c.lineWidth = 0.022;
  g = c.createLinearGradient(-0.6, 0, 0.6, 0); g.addColorStop(0, 'rgba(255,200,140,.7)'); g.addColorStop(0.3, 'rgba(255,200,140,0)'); g.addColorStop(0.75, 'rgba(150,40,0,0)'); g.addColorStop(1, 'rgba(150,40,0,.45)');
  c.strokeStyle = g; contorno(c, p); c.stroke(); c.restore();

  // boca do sino (por dentro) e badalo
  c.save();
  c.beginPath(); c.ellipse(0, yr, RRIM, ry, 0, 0, TAU);
  g = c.createLinearGradient(0, yr - ry, 0, yr + ry); g.addColorStop(0, C.inner); g.addColorStop(1, C.inner2);
  c.fillStyle = g; c.fill();
  c.beginPath(); c.ellipse(0, yr, RRIM, ry, 0, 0, TAU); c.lineWidth = 0.012; c.strokeStyle = 'rgba(255,150,80,.55)'; c.stroke();
  // badalo: pendurado no centro, balança no sentido do giro
  const bx = Math.sin(p.badalo) * 0.05;
  c.beginPath(); c.ellipse(bx, yr + 0.06, 0.1, 0.11, p.badalo * 0.3, 0, TAU);
  g = c.createRadialGradient(bx - 0.03, yr + 0.02, 0.01, bx, yr + 0.06, 0.12); g.addColorStop(0, '#FF8E35'); g.addColorStop(1, C.skinLo);
  c.fillStyle = g; c.fill();
  c.restore();
}
/* alça: um anel que gira com o corpo (de frente é um "O", de lado vira um traço) */
function alca(c, p, V) {
  const cp = Math.cos(p.pitch), y0 = TOP * cp + 0.01, w = Math.abs(Math.cos(p.yaw));
  const R = 0.12, t = 0.06;
  c.save(); c.translate(0, y0 - R * 0.75);
  const g = c.createLinearGradient(-R, -R, R, R); g.addColorStop(0, C.skinHi); g.addColorStop(1, C.skinLo);
  c.fillStyle = g;
  c.beginPath(); c.ellipse(0, 0, Math.max(t / 2, R * w), R, 0, 0, TAU);
  if (w * R > t * 0.7) c.ellipse(0, 0, Math.max(0.001, (R - t) * w), R - t, 0, 0, TAU, true);
  c.fill('evenodd');
  c.restore();
}

/* ---------- rosto (preso na superfície) ---------- */
function rosto(c, p, V) {
  c.save(); contorno(c, p); c.clip();
  const vis = (th) => Math.cos(th - (-p.yaw));
  const em = (th, y, fora = 0) => V(...sup(th, y, fora));
  // bochechas
  for (const s of [-1, 1]) {
    const th = s * 0.62, k = vis(th); if (k < 0.05) continue;
    const q = em(th, 0.12);
    const g = c.createRadialGradient(q.x, q.y, 0, q.x, q.y, 0.085);
    g.addColorStop(0, C.blush); g.addColorStop(1, 'rgba(214,52,10,0)');
    c.save(); c.translate(q.x, q.y); c.scale(Math.max(0.15, k), 1); c.translate(-q.x, -q.y);
    c.fillStyle = g; c.globalAlpha = p.bochecha * clamp(k * 3); c.beginPath(); c.arc(q.x, q.y, 0.085, 0, TAU); c.fill(); c.restore();
  }
  // olhos
  for (const s of [-1, 1]) {
    const th = s * 0.3, k = vis(th); if (k < 0.08) continue;
    const q = em(th, -0.06), a = clamp((k - 0.08) * 5);
    const ew = 0.105 * p.olhos, eh = 0.125 * p.olhos, fe = Math.max(0.12, k);
    const pisca = clamp(p.piscar);
    c.save(); c.globalAlpha = a; c.translate(q.x, q.y); c.scale(fe, 1);
    if (pisca > 0.9) { // olho fechado: arquinho
      c.beginPath(); c.arc(0, -0.01, ew * 0.8, 0.15 * Math.PI, 0.85 * Math.PI); c.lineWidth = 0.022; c.lineCap = 'round'; c.strokeStyle = C.ink; c.stroke();
    } else {
      c.beginPath(); c.ellipse(0, 0, ew, eh * (1 - pisca), 0, 0, TAU); c.fillStyle = C.white; c.fill();
      c.save(); c.clip();
      // a íris segue o olhar e o giro (fica no centro do olho mesmo achatado)
      const ix = p.olhar[0] * ew * 0.42 + Math.sin(p.yaw) * -0.0, iy = p.olhar[1] * eh * 0.35 + 0.012;
      let g = c.createRadialGradient(ix - 0.015, iy - 0.02, 0.005, ix, iy, 0.075);
      g.addColorStop(0, '#7A3D20'); g.addColorStop(1, C.iris);
      c.beginPath(); c.ellipse(ix, iy, 0.072, 0.082, 0, 0, TAU); c.fillStyle = g; c.fill();
      c.beginPath(); c.ellipse(ix, iy + 0.004, 0.042, 0.05, 0, 0, TAU); c.fillStyle = '#1A0C07'; c.fill();
      c.beginPath(); c.arc(ix - 0.024, iy - 0.03, 0.02, 0, TAU); c.fillStyle = '#fff'; c.fill();
      c.beginPath(); c.arc(ix + 0.022, iy + 0.024, 0.009, 0, TAU); c.fill();
      // pálpebra de cima (piscar suave)
      if (pisca > 0) { c.fillStyle = C.skin; c.fillRect(-ew, -eh, ew * 2, eh * 2 * pisca * 0.6); }
      c.restore();
      c.beginPath(); c.ellipse(0, 0, ew, eh * (1 - pisca), 0, 0, TAU); c.lineWidth = 0.006; c.strokeStyle = 'rgba(160,50,10,.35)'; c.stroke();
    }
    c.restore();
    // sobrancelha
    const qb = em(th, -0.215 - p.sobr * 0.04);
    c.save(); c.globalAlpha = a; c.translate(qb.x, qb.y); c.scale(fe, 1); c.rotate(-s * p.sobrAng);
    c.beginPath(); c.moveTo(-0.06, 0.012); c.quadraticCurveTo(0, -0.022, 0.06, 0.012);
    c.lineWidth = 0.026; c.lineCap = 'round'; c.strokeStyle = C.ink; c.stroke(); c.restore();
  }
  // boca
  const k = vis(0);
  if (k > 0.1) {
    const q = em(0, 0.13), a = clamp((k - 0.1) * 5), fe = Math.max(0.15, k);
    c.save(); c.globalAlpha = a; c.translate(q.x, q.y); c.scale(fe, 1);
    const ab = clamp(p.abre);
    if (p.boca === 'fechada' || ab < 0.05) {
      c.beginPath(); c.moveTo(-0.07, -0.01); c.quadraticCurveTo(0, 0.05, 0.07, -0.01); c.lineWidth = 0.02; c.lineCap = 'round'; c.strokeStyle = C.mouth; c.stroke();
    } else {
      const w = 0.1, h = 0.045 + ab * 0.08;
      c.beginPath(); c.moveTo(-w, -0.012); c.quadraticCurveTo(0, 0.004, w, -0.012); c.bezierCurveTo(w * 0.9, h * 0.9, -w * 0.9, h * 0.9, -w, -0.012); c.closePath();
      c.fillStyle = C.mouth; c.fill(); c.save(); c.clip();
      c.beginPath(); c.ellipse(0, h * 0.85, w * 0.6, h * 0.45, 0, 0, TAU); c.fillStyle = C.tongue; c.fill();
      c.fillStyle = '#fff'; c.fillRect(-w * 0.55, -0.02, w * 1.1, 0.022);
      c.restore();
    }
    c.restore();
  }
  c.restore();
}

/* ---------- braço (tubo que afina) e mão em luva ---------- */
function braco(c, br, p, frente) {
  const { o, c: k, m, s } = br, w0 = 0.052, w1 = 0.042;
  const g = c.createLinearGradient(o.x - 0.1, o.y - 0.1, o.x + 0.1, o.y + 0.1);
  const esc = frente ? 0 : 0.12;
  g.addColorStop(0, shade(C.skinHi, esc)); g.addColorStop(1, shade(C.skin, esc + 0.05));
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  // tubo: curva lisa ombro → cotovelo → mão, afinando
  const N = 14;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N, P0 = bez(o, k, m, t0), P1 = bez(o, k, m, t1);
    c.beginPath(); c.moveTo(P0.x, P0.y); c.lineTo(P1.x, P1.y); c.lineWidth = lerp(w0, w1, t1) * 2; c.strokeStyle = g; c.stroke();
  }
  // brilho em cima do tubo
  c.beginPath(); for (let i = 0; i <= N; i++) { const P = bez(o, k, m, i / N); const n = norm(o, k, m, i / N); const w = lerp(w0, w1, i / N) * 0.55; c.lineTo(P.x - n.x * w, P.y - n.y * w); }
  c.lineWidth = 0.022; c.strokeStyle = `rgba(255,210,160,${frente ? 0.35 : 0.15})`; c.stroke();
  // mão: luva arredondada com polegar
  const d = norm(o, k, m, 1), ang = Math.atan2(m.y - k.y, m.x - k.x);
  c.translate(m.x, m.y); c.rotate(ang);
  const hg = c.createRadialGradient(-0.02, -0.03, 0.01, 0, 0, 0.12); hg.addColorStop(0, shade(C.skinHi, esc)); hg.addColorStop(1, shade(C.skin, esc + 0.08));
  c.fillStyle = hg;
  c.beginPath(); c.ellipse(0.03, 0, 0.062, 0.054, 0, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(0.018, -s * 0.045, 0.026, 0.02, -s * 0.6, 0, TAU); c.fill();
  c.restore();
}
const bez = (a, b, e, t) => ({ x: (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * b.x + t * t * e.x, y: (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * b.y + t * t * e.y });
function norm(a, b, e, t) { const dx = 2 * (1 - t) * (b.x - a.x) + 2 * t * (e.x - b.x), dy = 2 * (1 - t) * (b.y - a.y) + 2 * t * (e.y - b.y), l = Math.hypot(dx, dy) || 1; return { x: -dy / l, y: dx / l }; }
function shade(hex, k) { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return `rgb(${Math.round(r * (1 - k))},${Math.round(g * (1 - k * 1.2))},${Math.round(b * (1 - k * 1.5))})`; }

/* ---------- pé ---------- */
function pe(c, f, p) {
  const { q, up } = f, z = q.z, esc = z < 0 ? 0.12 : 0;
  c.save(); c.translate(q.x, q.y + 0.06);
  // sombra do pé no chão
  c.fillStyle = `rgba(90,30,0,${0.14 * (1 - up * 4)})`; c.beginPath(); c.ellipse(0, 0.06 + up, 0.1, 0.025, 0, 0, TAU); c.fill();
  const g = c.createLinearGradient(0, -0.06, 0, 0.06); g.addColorStop(0, shade(C.skinHi, esc)); g.addColorStop(1, shade(C.skinLo, esc));
  c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 0.12 * (0.8 + 0.2 * Math.abs(Math.sin(p.yaw))), 0.075, 0, 0, TAU); c.fill();
  c.restore();
}

/* ---------- movimentos ---------- */
/* andar: ciclo com troca de peso, quique, gingado e braços em oposição. dir = -1 esquerda, 1 direita, 0 de frente */
export function andar(t, { dir = 1, vel = 1 } = {}) {
  const f = t * 2.2 * vel * TAU, s = Math.sin(f), cc = Math.cos(f);
  const passo = 0.17, lift = (v) => Math.max(0, v) * 0.07;
  return {
    yaw: dir * 1.15, bob: -Math.abs(Math.sin(f)) * 0.035, squash: Math.cos(2 * f) * 0.015, tilt: s * 0.04,
    pes: { l: [s * passo, lift(cc)], r: [-s * passo, lift(-cc)] },
    bracoL: { ang: 0.4, cot: -0.2, fr: -s * 0.6 }, bracoR: { ang: 0.4, cot: -0.2, fr: s * 0.6 },
    badalo: -s * 0.35, olhar: [dir * 0.5, 0], abre: 0.35,
  };
}
/* virar: yaw de a para b com antecipação e assentamento */
export function virar(t, a, b) {
  const e = t < 0 ? 0 : t > 1 ? 1 : ease(t), over = Math.sin(clamp(t) * Math.PI) * 0.08 * Math.sign(b - a);
  return { yaw: lerp(a, b, e) + over * (1 - e), squash: -Math.sin(clamp(t) * Math.PI) * 0.03, badalo: -(b - a) * Math.sin(clamp(t) * Math.PI) * 0.4 };
}
