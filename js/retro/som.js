/* Retrospectiva — motor de som procedural (sem samples, sem pacotes de efeitos).
   Lê os mesmos cues do plano (plano.cues) e a trilha (plano.musica), então som e imagem ficam
   presos aos mesmos beats. Roda igual no app (vira um AudioBuffer) e na exportação (vira WAV e é
   masterizado pelo ffmpeg em −14 LUFS / −1 dBTP). Tudo determinístico: mesma entrada, mesmo som. */
import { N } from './plano.js';

function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* filtro de estado variável (passa-banda/baixa/alta) com corte variável no tempo */
function svf(x, sr, fcAt, q = 0.7, modo = 'bp') {
  const y = new Float32Array(x.length); let lo = 0, bd = 0; const damp = 1 / q;
  for (let i = 0; i < x.length; i++) {
    const fc = Math.min(sr / 7, Math.max(20, fcAt(i))), f = 2 * Math.sin((Math.PI * fc) / sr);
    const hi = x[i] - lo - damp * bd; bd += f * hi; lo += f * bd;
    y[i] = modo === 'bp' ? bd : modo === 'lp' ? lo : hi;
  }
  return y;
}
const ruido = (n, r) => { const a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = r() * 2 - 1; return a; };
const norm = (a, pico = 1) => { let m = 0; for (const v of a) m = Math.max(m, Math.abs(v)); if (m > 0) for (let i = 0; i < a.length; i++) a[i] *= pico / m; return a; };
const expo = (a, b, x) => a * (b / a) ** x;

/* ---------- geradores (cada um diz para que serve) ---------- */
export const GER = {
  /** ar em movimento: transições e entradas de texto. f0→f1 dá a direção */
  whoosh(sr, r, { dur = 0.5, f0 = 600, f1 = 2400, pico = 0.6 } = {}) {
    const n = Math.round(dur * sr), x = ruido(n, r), y = svf(x, sr, (i) => expo(f0, f1, i / n), 1.2);
    for (let i = 0; i < n; i++) { const u = i / n, e = u < pico ? Math.sin((Math.PI / 2) * (u / pico)) ** 2 : Math.cos((Math.PI / 2) * ((u - pico) / (1 - pico))) ** 2; y[i] *= e; }
    return norm(y);
  },
  /** tensão subindo até a revelação (termina exatamente no impacto) */
  riser(sr, r, { dur = 1.2 } = {}) {
    const n = Math.round(dur * sr), x = ruido(n, r), y = svf(x, sr, (i) => expo(300, 5200, i / n), 2);
    let ph = 0; for (let i = 0; i < n; i++) { const u = i / n, f = expo(N.D4, N.D6, u); ph += (2 * Math.PI * f) / sr; const tom = Math.sin(ph) + 0.3 * Math.sin(2 * ph) + 0.15 * Math.sin(3 * ph); y[i] = (y[i] * 0.7 + tom * 0.12) * u ** 2.2 * (i > n - sr * 0.015 ? (n - i) / (sr * 0.015) : 1); }
    return norm(y);
  },
  /** impacto grave: o momento-herói de uma cena */
  impact(sr, r) {
    const n = Math.round(1.6 * sr), y = new Float32Array(n), nz = svf(ruido(n, r), sr, () => 900, 0.7, 'lp'); let ph = 0;
    for (let i = 0; i < n; i++) { const t = i / sr, f = 38 + 34 * Math.exp(-t / 0.08); ph += (2 * Math.PI * f) / sr; y[i] = Math.sin(ph) * Math.exp(-t / 0.55) + nz[i] * 2.2 * Math.exp(-t / 0.05) + (i < sr * 0.003 ? (r() * 2 - 1) * 0.6 : 0); }
    return norm(y);
  },
  /** batida tipográfica: palavra ou número pousando */
  hit(sr, r) {
    const n = Math.round(0.45 * sr), y = new Float32Array(n), nz = svf(ruido(n, r), sr, () => 3500, 0.8, 'hp'); let ph = 0;
    for (let i = 0; i < n; i++) { const t = i / sr, f = 55 + 120 * Math.exp(-t / 0.03); ph += (2 * Math.PI * f) / sr; y[i] = Math.sin(ph) * Math.exp(-t / 0.13) + nz[i] * 0.8 * Math.exp(-t / 0.012); }
    return norm(y);
  },
  /** pop afinado: selos, blocos e cartões entrando */
  pop(sr, r, { freq = 880, f0 = null, f1 = null } = {}) {
    const n = Math.round(0.22 * sr), y = new Float32Array(n), a = f0 || freq * 0.62, b = f1 || freq; let ph = 0;
    for (let i = 0; i < n; i++) { const t = i / sr, f = t < 0.025 ? expo(a, b, t / 0.025) : b; ph += (2 * Math.PI * f) / sr; y[i] = (Math.sin(ph) + 0.18 * Math.sin(2 * ph)) * Math.exp(-t / 0.06) * Math.min(1, i / (sr * 0.002)); }
    return norm(y);
  },
  /** clique de interface: algo encaixou */
  click(sr, r) {
    const n = Math.round(0.03 * sr), nz = svf(ruido(n, r), sr, () => 4200, 1.5, 'bp'), y = new Float32Array(n);
    for (let i = 0; i < n; i++) { const t = i / sr; y[i] = nz[i] * Math.exp(-t / 0.004) + Math.sin(2 * Math.PI * 2600 * t) * 0.3 * Math.exp(-t / 0.006); }
    return norm(y);
  },
  /** tique afinado (sequências: dias, células) */
  tick(sr, r, { freq = 1760 } = {}) {
    const n = Math.round(0.05 * sr), y = new Float32Array(n);
    for (let i = 0; i < n; i++) { const t = i / sr; y[i] = (Math.sin(2 * Math.PI * freq * t) + 0.25 * Math.sin(2 * Math.PI * freq * 2 * t)) * Math.exp(-t / 0.012) * Math.min(1, i / (sr * 0.001)); }
    return norm(y);
  },
  /** acorde de sino: conquista, chegada (notas no tom) */
  chime(sr, r, { notas = [N.D5, N.Fs5, N.A5], freq = null, curto = false } = {}) {
    const ns = freq ? [freq] : notas, tau = curto ? 0.35 : 1.0, n = Math.round((curto ? 0.8 : 2.2) * sr), y = new Float32Array(n);
    ns.forEach((f, k) => { const off = Math.round(k * 0.045 * sr); for (const [m, g] of [[1, 1], [2, 0.42], [3, 0.2], [4.16, 0.12]]) for (let i = off; i < n; i++) { const t = (i - off) / sr; y[i] += g * Math.sin(2 * Math.PI * f * m * t) * Math.exp(-t / (tau / m ** 0.5)) * Math.min(1, (i - off) / (sr * 0.003)); } });
    return norm(y);
  },
  /** assinatura sonora do Lembra: o sino em três notas (Ré–Lá–Fá♯) com parciais de sino real */
  assinatura(sr, r, { leve = false } = {}) {
    const notas = leve ? [[N.A5, 0]] : [[N.D5, 0], [N.A5, 0.16], [N.Fs5, 0.32]], n = Math.round((leve ? 2 : 3.6) * sr), y = new Float32Array(n);
    for (const [f, t0] of notas) { const off = Math.round(t0 * sr); for (const [m, g, tau] of [[0.5, 0.35, 1.6], [1, 1, 1.4], [2.0, 0.5, 0.9], [2.76, 0.3, 0.6], [5.4, 0.12, 0.3]]) for (let i = off; i < n; i++) { const t = (i - off) / sr; y[i] += g * Math.sin(2 * Math.PI * f * m * t) * Math.exp(-t / tau) * Math.min(1, (i - off) / (sr * 0.002)); } }
    return norm(y);
  },
  /** grave sustentado (base do sino, aberturas) */
  sub(sr, r, { dur = 2 } = {}) {
    const n = Math.round(dur * sr), y = new Float32Array(n);
    for (let i = 0; i < n; i++) { const u = i / n, t = i / sr; y[i] = Math.sin(2 * Math.PI * 73.42 * t) * Math.sin(Math.PI * u) ** 0.6 * (1 - u) ** 0.5; }
    return norm(y);
  },
  /** textura que cresce (gráficos desenhando) */
  swell(sr, r, { dur = 2 } = {}) {
    const n = Math.round(dur * sr), nz = svf(ruido(n, r), sr, (i) => expo(400, 2200, i / n), 3), y = new Float32Array(n);
    for (let i = 0; i < n; i++) { const u = i / n, t = i / sr; y[i] = (nz[i] * 0.5 + 0.35 * Math.sin(2 * Math.PI * N.A4 * t) + 0.25 * Math.sin(2 * Math.PI * N.D5 * t)) * u ** 1.4 * Math.min(1, (n - i) / (sr * 0.12)); }
    return norm(y);
  },
  /** número crescendo: tiques que aceleram e sobem de altura */
  progressao(sr, r, { dur = 1.3 } = {}) {
    const n = Math.round(dur * sr), y = new Float32Array(n), esc = [N.D5, N.E5, N.Fs5, N.A5, N.B5, N.D6];
    let t = 0, k = 0; while (t < dur - 0.02) { const u = t / dur, f = esc[Math.min(5, Math.floor(u * 6))]; const tk = GER.tick(sr, r, { freq: f }); const off = Math.round(t * sr); for (let i = 0; i < tk.length && off + i < n; i++) y[off + i] += tk[i] * (0.4 + 0.6 * u); t += 0.11 * (1 - 0.75 * u); k++; }
    return norm(y);
  },
  transicao(sr, r, { dur = 0.75 } = {}) { return GER.whoosh(sr, r, { dur, f0: 380, f1: 2200, pico: 0.55 }); },
};

/* ---------- trilha: pad nos acordes das cenas + percussão leve ---------- */
function trilha(p, sr, L, R, r) {
  const n = L.length, ac = p.musica.acordes, fim = p.dur;
  ac.forEach((a, k) => {
    const t0 = Math.max(0, a.t - 0.3), t1 = Math.min(fim, (ac[k + 1] ? ac[k + 1].t : fim) + 0.3), i0 = Math.round(t0 * sr), i1 = Math.min(n, Math.round(t1 * sr)), fade = 0.6 * sr;
    let lp = 0;
    for (let i = i0; i < i1; i++) {
      const t = i / sr; let s = 0;
      a.notas.forEach((f, v) => { for (const det of [-0.0025, 0.0025]) { const ph = (t * f * (1 + det) + v * 0.13) % 1; s += (4 * Math.abs(ph - 0.5) - 1) * (v === 0 ? 0.9 : 0.55); } });
      lp += 0.06 * (s - lp);
      const e = Math.min(1, (i - i0) / fade, (i1 - i) / fade) * (t > fim - 3 ? Math.max(0, (fim - t) / 3) : 1);
      const trem = 1 + 0.06 * Math.sin(2 * Math.PI * 0.23 * t + v0(k));
      L[i] += lp * e * 0.05 * trem; R[i] += lp * e * 0.05 * (2 - trem);
    }
  });
  const beat = 60 / p.musica.bpm;
  for (const seg of p.musica.perc) {
    for (let t = Math.ceil(seg.ini / beat) * beat; t < seg.fim - 0.2; t += beat) {
      const nb = Math.round(t / beat), i0 = Math.round(t * sr);
      if (nb % 2 === 0) { // bumbo nos tempos 1 e 3
        let ph = 0; for (let i = 0; i < 0.4 * sr && i0 + i < n; i++) { const u = i / sr, f = 45 + 85 * Math.exp(-u / 0.035); ph += (2 * Math.PI * f) / sr; const s = Math.sin(ph) * Math.exp(-u / 0.16) * 0.16; L[i0 + i] += s; R[i0 + i] += s; }
      }
      const ih = Math.round((t + beat / 2) * sr), hh = GER.click(sr, r); // chimbal no contratempo
      for (let i = 0; i < hh.length && ih + i < n; i++) { L[ih + i] += hh[i] * 0.018; R[ih + i] += hh[i] * 0.024; }
    }
  }
}
const v0 = (k) => k * 1.7;

/** renderiza todo o áudio do plano (estéreo) */
export function renderizaSom(p, sr = 48000, { trilha: nivelTrilha = 1 } = {}) {
  const n = Math.ceil((p.dur + 0.5) * sr), L = new Float32Array(n), R = new Float32Array(n), r = prng(2026);
  trilha(p, sr, L, R, r);
  if (nivelTrilha !== 1) for (let i = 0; i < n; i++) { L[i] *= nivelTrilha; R[i] *= nivelTrilha; }
  // abaixa a trilha (ducking) em volta dos impactos, para o golpe respirar
  const duck = new Float32Array(n).fill(1);
  for (const q of p.cues) if (q.tipo === 'impact' || q.tipo === 'hit') { const i0 = Math.round(q.t * sr); for (let i = Math.max(0, i0 - sr * 0.02); i < Math.min(n, i0 + sr * 0.6); i++) { const u = (i - i0) / (sr * 0.6); duck[i] = Math.min(duck[i], u < 0 ? 0.6 : 0.4 + 0.6 * u); } }
  for (let i = 0; i < n; i++) { L[i] *= duck[i]; R[i] *= duck[i]; }
  for (const q of p.cues) {
    const g = GER[q.tipo]; if (!g) continue;
    const s = g(sr, r, q.args || {}), i0 = Math.round(q.t * sr), pan = Math.max(-1, Math.min(1, q.pan || 0)), a = ((pan + 1) * Math.PI) / 4, gl = Math.cos(a) * q.gain * 1.4, gr = Math.sin(a) * q.gain * 1.4;
    for (let i = 0; i < s.length && i0 + i < n; i++) { if (i0 + i < 0) continue; L[i0 + i] += s[i] * gl; R[i0 + i] += s[i] * gr; }
  }
  return { L, R, sr };
}

/** versão para tocar no app: limita suavemente (no vídeo quem masteriza é o ffmpeg) */
export function masterizaSimples({ L, R }) {
  let m = 0; for (let i = 0; i < L.length; i++) m = Math.max(m, Math.abs(L[i]), Math.abs(R[i]));
  const g = m > 0 ? 0.85 / m : 1;
  for (let i = 0; i < L.length; i++) { L[i] = Math.tanh(L[i] * g * 1.2) / 1.2; R[i] = Math.tanh(R[i] * g * 1.2) / 1.2; }
  return { L, R };
}

/** WAV estéreo em ponto flutuante de 32 bits */
export function wav(L, R, sr) {
  const n = L.length, dados = n * 2 * 4, buf = new ArrayBuffer(44 + dados), v = new DataView(buf); let o = 0;
  const s = (x) => { for (const c of x) v.setUint8(o++, c.charCodeAt(0)); }, u32 = (x) => { v.setUint32(o, x, true); o += 4; }, u16 = (x) => { v.setUint16(o, x, true); o += 2; };
  s('RIFF'); u32(36 + dados); s('WAVE'); s('fmt '); u32(16); u16(3); u16(2); u32(sr); u32(sr * 8); u16(8); u16(32); s('data'); u32(dados);
  for (let i = 0; i < n; i++) { v.setFloat32(o, L[i], true); o += 4; v.setFloat32(o, R[i], true); o += 4; }
  return new Uint8Array(buf);
}
