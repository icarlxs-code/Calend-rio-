/* Retrospectiva — matemática do movimento. Tudo é função pura do tempo: o mesmo instante gera
   sempre o mesmo quadro (no app, no vídeo exportado e nos testes). Nada de Math.random() ou Date aqui. */
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, p) => a + (b - a) * p;

/** curva cubic-bezier como no CSS (x1,y1,x2,y2) → f(progresso) */
export function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t) => ((ax * t + bx) * t + cx) * t, sy = (t) => ((ay * t + by) * t + cy) * t, dx = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) { const e = sx(t) - x, d = dx(t); if (Math.abs(e) < 1e-6 || Math.abs(d) < 1e-6) break; t -= e / d; }
    if (!(t >= 0 && t <= 1) || Math.abs(sx(t) - x) > 1e-4) { let lo = 0, hi = 1; t = x; for (let i = 0; i < 40; i++) { if (sx(t) < x) lo = t; else hi = t; t = (lo + hi) / 2; } }
    return sy(t);
  };
}
/* a família de curvas do Lembra (mesma do DESIGN.md): chega rápido e assenta; sai sem demorar */
export const sai = bezier(0.16, 1, 0.3, 1);        // entradas, revelações
export const entra = bezier(0.6, 0, 0.9, 0.35);    // saídas
export const meio = bezier(0.65, 0, 0.35, 1);      // de um estado a outro (morph, máscara)
export const pousa = bezier(0.55, 0, 0.2, 1.12);   // valor que "pousa" com leve passada
export const linear = (x) => clamp(x);

/** progresso de a→b em segundos, já com a curva */
export const prog = (t, a, b, e = sai) => e(clamp((t - a) / Math.max(1e-6, b - a)));

/** mola amortecida (solução fechada): 0→1 com overshoot conforme amortecimento */
export function mola(t, { amort = 14, rig = 140, massa = 0.8 } = {}) {
  if (t <= 0) return 0;
  const w0 = Math.sqrt(rig / massa), z = amort / (2 * Math.sqrt(rig * massa));
  if (z < 1) { const wd = w0 * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + (z * w0 / wd) * Math.sin(wd * t)); }
  return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
}
export const MOLAS = { assenta: { amort: 14, rig: 140, massa: 0.8 }, pesada: { amort: 18, rig: 200, massa: 0.9 }, pop: { amort: 10, rig: 220, massa: 0.7 }, elastica: { amort: 8, rig: 200, massa: 0.8 } };

/** número pseudoaleatório fixo para um índice (determinístico) */
export function rand(n) { const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }

/** escala de 0..1 dentro de uma faixa de outro valor (derivar uma animação de outra) */
export const faixa = (x, a, b) => clamp((x - a) / (b - a));

/** 1234567 → "1.234.567" (pt-BR, sem depender de Intl para ser igual em todo lugar) */
export const fmt = (n) => String(Math.round(Math.max(0, n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
