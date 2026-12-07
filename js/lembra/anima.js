/* ANIMAÇÃO DO LEMBRA EM TEMPO REAL (sobre o rig de boneco.js)
   Tudo é procedural e contínuo: respira, pisca, olha, vira o rosto, mexe a boca, troca a mão (dedos), acena,
   anda (as pernas saem de dentro do sino), pula com amassa-e-estica, e o badalo balança com física.
   Cada coisa tem uma mola própria, então trocar de ação nunca dá pulo. */
import { angDe } from './boneco.js';

const mola = (v, alvo, k, dt) => v + (alvo - v) * (1 - Math.exp(-k * dt));
const sm = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
export const FORMAS_MAO = ['relax', 'aberta', 'oi', 'tchau', 'aponta', 'soco', 'joinha', 'paz', 'ok', 'segura', 'copo', 'alca'];
export const BOCAS = ['fechada', 'aberta', 'riso', 'a', 'e', 'o', 'oo', 'beijo', 'tristinha', 'choro', 'grito', 'lingua', 'dentes', 'cerrado'];

/* humores: sobrancelhas (altura, giro), boca, olhos */
const HUMOR = {
  feliz: { boca: 'riso', sob: [-6, 0.06], olho: 1 },
  neutro: { boca: 'fechada', sob: [0, 0], olho: 1 },
  surpreso: { boca: 'o', sob: [-22, 0], olho: 1.08 },
  triste: { boca: 'tristinha', sob: [-4, -0.22], olho: 0.94 },
  bravo: { boca: 'cerrado', sob: [8, 0.26], olho: 0.9 },
  rindo: { boca: 'dentes', sob: [-10, 0.08], olho: 1 },
};

export class Lembra {
  constructor(boneco) {
    this.b = boneco; this.t = 0;
    const S = (s) => boneco.ponto('braco_' + s, 0);
    this.ombro = { l: S('l'), r: S('r') };
    this.st = {
      olhar: [0, 0], olharA: [0, 0], vira: 0, viraA: 0,
      humor: 'feliz', sob: [-6, 0.06], olhoK: 1,
      boca: { atual: 'riso', antes: null, f: 1 },
      mao: { l: { atual: 'oi', antes: null, f: 1 }, r: { atual: 'oi', antes: null, f: 1 } },
      pulso: { l: null, r: null },                   // posição suavizada do punho
      andar: 0, fase: 0, x: 0,
      badalo: { a: 0, w: 0 }, vx: 0, ultX: 0,
      pisca: 1.5, piscando: 0,
      fala: 0, acoes: [],
    };
  }

  /* ---------- comandos ---------- */
  olha(x, y) { this.st.olhar = [Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y))]; }
  virar(v) { this.st.vira = Math.max(-1, Math.min(1, v)); }
  humor(h) { if (HUMOR[h]) { this.st.humor = h; this.boca(HUMOR[h].boca); } }
  boca(m) { const B = this.st.boca; if (m !== B.atual) { B.antes = B.atual; B.atual = m; B.f = 0; } }
  mao(s, f) { const M = this.st.mao[s]; if (f !== M.atual) { M.antes = M.atual; M.atual = f; M.f = 0; } }
  falar(seg) { this.st.fala = seg; }
  andar(v) { this.st.andar = v; }                    // px do desenho por segundo (negativo = para a esquerda)
  acao(nome, dur) { this.st.acoes = this.st.acoes.filter((a) => a.nome !== nome); this.st.acoes.push({ nome, t0: this.t, dur }); }
  tchau(seg = 2.4) { this.acao('tchau', seg); }
  pulo() { this.acao('pulo', 0.95); }
  comemora(seg = 1.6) { this.acao('comemora', seg); }
  aponta(s = 'r', seg = 1.8) { this.acao('aponta_' + s, seg); }
  joinha(s = 'r', seg = 1.6) { this.acao('joinha_' + s, seg); }
  ativa(nome) { const a = this.st.acoes.find((q) => q.nome === nome); if (!a) return 0; const u = (this.t - a.t0) / a.dur; return u >= 1 ? 0 : u; }
  peso(nome, ent = 0.18, sai = 0.22) { const a = this.st.acoes.find((q) => q.nome === nome); if (!a) return 0; const d = this.t - a.t0; return d >= a.dur ? 0 : Math.min(sm(d / ent), sm((a.dur - d) / sai)); }

  /* ---------- quadro ---------- */
  passo(dt) {
    const b = this.b, st = this.st; this.t += dt; const t = this.t;
    st.acoes = st.acoes.filter((a) => t - a.t0 < a.dur);
    b.reset();
    const P = (n) => b.P(n);

    // ANDAR: fase do passo e balanço do corpo
    const vel = Math.abs(st.andar), anda = Math.min(1, vel / 120);
    st.fase += dt * (vel > 1 ? 4.4 + vel / 90 : 0) ; st.x += st.andar * dt;
    const f = st.fase, sw = Math.sin(f) * anda;

    // PULO: antecipa (amassa) → sobe (estica) → cai → aterrissa (amassa) → volta
    const up = this.ativa('pulo');
    let alt = 0, amassa = 0;
    if (up > 0) {
      const tt = up * 0.95;
      if (tt < 0.16) amassa = sm(tt / 0.16) * 0.12;
      else if (tt < 0.72) { const q = (tt - 0.16) / 0.56; alt = 4 * q * (1 - q) * 150; amassa = -0.09 * Math.sin(Math.PI * Math.min(1, q * 1.4)); }
      else { const q = (tt - 0.72) / 0.23; amassa = 0.13 * Math.sin(Math.PI * q) * (1 - q * 0.3); }
    }

    // RESPIRAÇÃO + amassa-e-estica (o corpo é um só: a escala nasce no chão)
    const resp = Math.sin(t * 2.1) * 0.012;
    const R = P('raiz');
    R.sy = 1 + resp - amassa - Math.abs(Math.cos(f)) * 0.02 * anda; R.sx = 1 - resp * 0.6 + amassa * 0.8;
    R.y = -alt - Math.abs(Math.sin(f)) * 9 * anda; R.r = sw * 0.035 + (st.andar > 0 ? 0.03 : st.andar < 0 ? -0.03 : 0) * anda;
    P('sino2').r = Math.sin(t * 1.3) * 0.012 - sw * 0.02;
    P('sino1').r = Math.sin(t * 1.3 + 0.6) * 0.008;

    // PERNAS: saem de dentro da boca do sino; no passo, giram no quadril (lá dentro) e sobem um pouco
    for (const [s, k] of [['l', 1], ['r', -1]]) {
      const ph = k * Math.sin(f), sobe = Math.max(0, k * Math.cos(f));
      P('perna_' + s).r = ph * 0.32 * anda; P('perna_' + s).y = -sobe * 16 * anda - (up > 0 && alt > 20 ? 10 : 0);
      P('pe_' + s).r = -ph * 0.25 * anda + (alt > 20 ? (s === 'l' ? 0.18 : -0.18) : 0);
    }

    // BADALO: pêndulo que sente a aceleração do corpo
    const vx = (st.x - st.ultX) / Math.max(dt, 1e-3); st.ultX = st.x; const ax = (vx - st.vx) / Math.max(dt, 1e-3); st.vx = vx;
    const B = st.badalo; B.w += (-B.a * 38 - B.w * 3.2 + ax * 0.0009 - R.r * 30) * dt; B.a += B.w * dt; B.a = Math.max(-0.6, Math.min(0.6, B.a));
    P('badalo').r = B.a;

    // ROSTO: olhar (pupilas), virar (o rosto corre pro lado e o olho de longe fica menor), humor, piscar
    st.olharA = st.olharA.map((v, i) => mola(v, st.olhar[i], 10, dt)); st.viraA = mola(st.viraA, st.vira, 6, dt);
    const H = HUMOR[st.humor] || HUMOR.feliz; st.alegreA = mola(st.alegreA || 0, st.humor === 'rindo' ? 1 : 0, 22, dt); st.sob = [mola(st.sob[0], H.sob[0], 8, dt), mola(st.sob[1], H.sob[1], 8, dt)]; st.olhoK = mola(st.olhoK, H.olho, 8, dt);
    const [lx, ly] = st.olharA, v = st.viraA;
    st.pisca -= dt; if (st.pisca <= 0) { st.piscando = 0.16; st.pisca = 2 + Math.random() * 3.5; }
    let fech = 0; if (st.piscando > 0) { st.piscando -= dt; fech = Math.sin(Math.PI * (1 - st.piscando / 0.16)); }
    for (const s of ['l', 'r']) {
      const perto = (s === 'r') === (v > 0), k = Math.abs(v);
      const O = P('olho_' + s); O.x = v * 26 + lx * 5; O.y = ly * 4;
      O.sy = st.olhoK; O.sx = 1 + (perto ? 0.04 : -0.14) * k;
      O.x += (perto ? 0 : -v * 6);
      // piscar: a pálpebra (pele) desce por cima do olho; fechada, aparece o risquinho
      const lid = Math.max(fech, st.sono || 0); P('palpebra_' + s).y = lid * (b.M.palpebra ? b.M.palpebra[s] : 200); st['lid_' + s] = lid;
      const Pu = P('pupila_' + s); Pu.x = lx * 17; Pu.y = ly * 11;
      const S = P('sob_' + s); S.x = v * 24 + lx * 4; S.y = st.sob[0] - fech * 3 + ly * 3; S.r = (s === 'l' ? 1 : -1) * st.sob[1];
    }
    const Bo = P('boca'); Bo.x = v * 22 + lx * 4; Bo.y = ly * 3;
    P('badalo').x = -v * 12;
    // fala: a boca abre e fecha num ritmo de sílabas
    if (st.fala > 0) { st.fala -= dt; const s = ['a', 'e', 'o', 'fechada', 'a', 'oo', 'e', 'fechada'][Math.floor(t * 9) % 8]; this.boca(st.fala > 0 ? s : H.boca); }
    // trocas com transição (boca e mãos)
    const tr = (X, k) => { X.f = Math.min(1, X.f + dt * k); };
    tr(st.boca, st.fala > 0 ? 60 : 16); tr(st.mao.l, 10); tr(st.mao.r, 10);
    Bo.sy = 1 + (st.fala > 0 ? Math.abs(Math.sin(t * 14)) * 0.06 : 0);

    // BRAÇOS (IK de dois ossos até o punho) + mão (giro do punho + forma dos dedos)
    b.calcula();
    const Mr = b.mundo[b.id.raiz];
    for (const [s, k] of [['l', -1], ['r', 1]]) {
      const Sh = b.ponto('braco_' + s, 0);
      // alvo padrão: solto ao lado do corpo, balançando ao andar
      // (alcance do ombro ao punho ≈ 154: bracinho curto da arte oficial)
      let alvo = [Sh[0] + k * 98 + (s === 'l' ? 1 : -1) * Math.sin(f) * 24 * anda, Sh[1] + 108];   // solto: pra fora e pra baixo, como na arte oficial
      let maoAng = Math.PI / 2 - k * 0.72 + (s === 'l' ? 1 : -1) * Math.sin(f) * 0.15 * anda, forma = 'oi', dobra = k > 0 ? -1 : 1;
      const mistura = (w, a2, ang2, forma2, dobra2) => { if (w <= 0) return; alvo = [alvo[0] + (a2[0] - alvo[0]) * w, alvo[1] + (a2[1] - alvo[1]) * w]; maoAng += Math.atan2(Math.sin(ang2 - maoAng), Math.cos(ang2 - maoAng)) * w; if (w > 0.5) { forma = forma2; if (dobra2) dobra = dobra2; } };
      if (s === 'r') {
        const w = this.peso('tchau'); mistura(w, [Sh[0] + 70, Sh[1] - 128], -Math.PI / 2 + 0.3 + Math.sin(t * Math.PI * 2 * 2.4) * 0.42 * (w > 0.6 ? 1 : 0), 'tchau', 1);
      }
      mistura(this.peso('comemora'), [Sh[0] + k * 60, Sh[1] - 114 + Math.sin(t * 12) * 7], -Math.PI / 2 + k * 0.35, 'aberta', k > 0 ? 1 : -1);
      mistura(this.peso('aponta_' + s), [Sh[0] + k * 144, Sh[1] - 24], k > 0 ? -0.15 : Math.PI + 0.15, 'aponta', k > 0 ? 1 : -1);
      mistura(this.peso('joinha_' + s), [Sh[0] + k * 100, Sh[1] + 26], k > 0 ? -0.5 : Math.PI + 0.5, 'joinha', k > 0 ? -1 : 1);
      if (alt > 30) mistura(Math.min(1, alt / 90), [Sh[0] + k * 82, Sh[1] - 84], -Math.PI / 2 + k * 0.6, 'aberta', k > 0 ? 1 : -1);
      // o punho persegue o alvo com mola (movimento macio, sem teleporte); alvo é relativo ao corpo
      const rel = [alvo[0] - Mr[4], alvo[1] - Mr[5]], pq = st.pulso[s] || (st.pulso[s] = rel.slice());
      pq[0] = mola(pq[0], rel[0], 14, dt); pq[1] = mola(pq[1], rel[1], 14, dt);
      b.ik('braco_' + s, 'ante_' + s, [pq[0] + Mr[4], pq[1] + Mr[5]], dobra);
      b.aponta('mao_' + s, maoAng + angDe(Mr) - b.ossos[0].ang);
      this.mao(s, forma);
    }
  }

  /** lista do que desenhar, na ordem (com estêncil: sombra só no corpo, pupila só dentro do olho) */
  camadas() {
    const st = this.st, L = [];
    const alt = -this.b.P('raiz').y;
    L.push({ m: 'chao', a: Math.max(0.25, 1 - alt / 220) });
    L.push({ m: 'corpo', marca: 2, corteMarca: 0.5 }, { m: 'badalo' }, { m: 'perna_l' }, { m: 'perna_r' }, { m: 'frente' });
    L.push({ m: 'sombra_l', so: 2 }, { m: 'sombra_r', so: 2 });
    const al = st.alegreA || 0;
    for (const s of ['l', 'r']) L.push({ m: 'olho_' + s, marca: 1, a: 1 - al });
    L.push({ m: 'pupila_l', so: 1, a: 1 - al }, { m: 'pupila_r', so: 1, a: 1 - al }, { m: 'palpebra_l', so: 1, a: 1 - al }, { m: 'palpebra_r', so: 1, a: 1 - al });
    for (const s of ['l', 'r']) { const lid = st['lid_' + s] || 0; if (lid > 0.85) L.push({ m: 'fechado_' + s, a: (lid - 0.85) / 0.15 * (1 - al) }); if (al > 0) L.push({ m: 'alegre_' + s, a: al }); }
    L.push({ m: 'sob_l' }, { m: 'sob_r' });
    // troca sem ficar transparente no meio: as duas quase opacas no meio da troca, a velha some só no fim
    const X = (pref, Q) => { if (Q.antes && Q.f < 1) L.push({ m: pref + Q.antes, a: Math.min(1, 2 * (1 - Q.f)) }); L.push({ m: pref + Q.atual, a: Q.antes ? Math.min(1, 2 * Q.f) : 1 }); };
    X('boca_', st.boca);
    for (const s of ['l', 'r']) { L.push({ m: 'braco_' + s }); X(`mao_${s}_`, st.mao[s]); }
    return L;
  }
}
