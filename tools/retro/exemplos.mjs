/* Pessoas FICTÍCIAS para desenvolver e testar a retrospectiva (nunca dados de contas reais).
   Gera o mesmo livro-razão que o app grava (js/retro.js), de forma determinística. */
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const diaDoAno = (ano, n) => new Date(Date.UTC(ano, 0, 1) + n * 864e5).toISOString().slice(0, 10);

export function livro({ ano = 2026, seed = 7, conclusoes = 387, pesoMes = null, cats = { reuniao: 5, lembrete: 4, treino: 3, aniversario: 2, estudo: 2, remedio: 1 }, sequencia = 78, inicioSeq = 120, diasExtras = 170, aniversarios = 23, pontual = 0.92 } = {}) {
  const r = rng(seed), x = {}, d = new Set();
  const pm = pesoMes || [5, 6, 7, 8, 9, 12, 8, 7, 9, 8, 7, 6];
  const somaPm = pm.reduce((a, b) => a + b, 0), lista = Object.entries(cats), somaC = lista.reduce((a, [, p]) => a + p, 0);
  let nAniv = 0;
  for (let i = 0; i < conclusoes; i++) {
    let u = r() * somaPm, m = 0; while (u > pm[m]) { u -= pm[m]; m++; }
    const dia = `${ano}-${String(m + 1).padStart(2, '0')}-${String(1 + Math.floor(r() * 28)).padStart(2, '0')}`;
    let v = r() * somaC, ci = 0; while (v > lista[ci][1]) { v -= lista[ci][1]; ci++; }
    let cat = lista[ci][0]; const aniv = cat === 'aniversario' && nAniv < aniversarios ? (nAniv++, 1) : 0; if (cat === 'aniversario' && !aniv) cat = 'lembrete';
    x[`k${i}`] = [dia, r() < 0.55 ? 't' : 'p', 7 + Math.floor(r() * 14), r() < 0.8 ? (r() < pontual ? 1 : 0) : null, cat, aniv];
    d.add(dia);
  }
  for (let k = 0; k < sequencia; k++) d.add(diaDoAno(ano, inicioSeq + k));
  for (let k = 0; k < diasExtras; k++) d.add(diaDoAno(ano, Math.floor(r() * 364)));
  return { v: 1, x, a: {}, d: [...d].sort(), b: 14, rec: 1 };
}

const semanas = (n, seed) => { const r = rng(seed); let v = 2; return Array.from({ length: n }, (_, i) => (v = Math.max(0, Math.min(7, v + (r() - 0.4) * 1.6 + (i > 30 ? 0.08 : 0))))); };

export const PESSOAS = {
  camila: { ano: 2026, nome: 'Camila', ledger: livro(), compromissos: 512, nivel: { ini: 3, fim: 28, xp: 48210 }, habitos: { dias: 164, semanas: semanas(52, 3) }, especiais: 6, comunidade: { percentil: 5, metrica: 'concluíram tarefas', amostra: 1200 } },
  nova: { ano: 2026, nome: 'Bia', ledger: livro({ conclusoes: 3, sequencia: 2, diasExtras: 1, aniversarios: 0, cats: { lembrete: 1 } }), compromissos: 2, nivel: null },
  intensa: { ano: 2026, nome: 'Maria Eduarda Albuquerque Figueiredo', ledger: livro({ seed: 11, conclusoes: 12873, sequencia: 340, inicioSeq: 10, diasExtras: 0, aniversarios: 61, cats: { reuniao: 3, feed: 3, story: 2, reels: 2, captacao: 2, producao: 2, aniversario: 1, outro: 1 } }), compromissos: 1234567, nivel: { ini: 41, fim: 100, xp: 9876543 }, habitos: { dias: 359, semanas: semanas(52, 9) }, especiais: 42 },
  so_agenda: { ano: 2026, nome: 'João', ledger: livro({ seed: 5, conclusoes: 0, sequencia: 0, diasExtras: 0, aniversarios: 0 }), compromissos: 87, nivel: null },
};
