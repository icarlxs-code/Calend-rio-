/* Lembra Intelligence · características do texto (o MESMO código no treino e no aparelho)
   Palavras (1 e 2) + pedaços de 3 a 5 letras, com hashing estável (FNV-1a 32 bits) em D posições e sinal. Puro. */
export const FNV = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return h >>> 0; };
export function caracteristicas(n) {
  const ws = String(n || '').replace(/[^a-z0-9$ ]/g, ' ').split(' ').filter(Boolean).map((w) => (/^\d+([.,]\d+)?$/.test(w) ? '<num>' : /^\d{1,2}h\d*$/.test(w) ? '<hora>' : w));
  const f = [];
  ws.forEach((w, i) => {
    f.push(`w:${w}`);
    if (i) f.push(`b:${ws[i - 1]}_${w}`);
    const p = `^${w}$`;
    for (let k = 3; k <= 5; k++) for (let a = 0; a + k <= p.length; a++) f.push(`c:${p.slice(a, a + k)}`);
  });
  if (ws.length) f.push(`p:${ws[0]}`); // primeira palavra pesa no ato
  return f;
}
/* vetor esparso { idx: valor } já com log(1+tf), IDF e norma 1 */
export function vetoriza(n, D, idf = null) {
  const m = new Map();
  for (const f of caracteristicas(n)) { const h = FNV(f); const idx = h % D; const s = (h >>> 31) ? -1 : 1; m.set(idx, (m.get(idx) || 0) + s); }
  let norma = 0;
  for (const [k, v] of m) { const x = Math.sign(v) * Math.log1p(Math.abs(v)) * (idf ? idf[k] : 1); m.set(k, x); norma += x * x; }
  norma = Math.sqrt(norma) || 1;
  for (const [k, v] of m) m.set(k, v / norma);
  return m;
}
