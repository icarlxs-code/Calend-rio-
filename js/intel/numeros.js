/* Lembra Intelligence · números e dinheiro
   Tudo em CENTAVOS inteiros. Entende "R$ 1.299,90", "129,90", "120 reais", "cento e cinquenta reais",
   "vinte e cinco e cinquenta" (com contexto de dinheiro), "3x de 79,90" e "50 conto". Puro. */

const UNI = { zero: 0, um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10,
  onze: 11, doze: 12, treze: 13, quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19 };
const DEZ = { vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90 };
const CEM = { cem: 100, cento: 100, duzentos: 200, duzentas: 200, trezentos: 300, trezentas: 300, quatrocentos: 400, quatrocentas: 400,
  quinhentos: 500, quinhentas: 500, seiscentos: 600, seiscentas: 600, setecentos: 700, setecentas: 700, oitocentos: 800, oitocentas: 800,
  novecentos: 900, novecentas: 900 };
export const ehPalavraNumero = (w) => w in UNI || w in DEZ || w in CEM || w === 'mil' || w === 'meia';

/* lê um número por extenso a partir de toks[i]; devolve { v, j } (j = índice depois do número) ou null */
export function numeroExtenso(toks, i, { parar = null } = {}) {
  let total = 0, atual = 0, j = i, viu = false, ultimoE = -1;
  while (j < toks.length) {
    const w = toks[j].n;
    if (parar && parar(j)) break;
    if (w in CEM) { atual += CEM[w]; viu = true; j++; continue; }
    if (w in DEZ) { atual += DEZ[w]; viu = true; j++; continue; }
    if (w in UNI && w !== 'zero') { atual += UNI[w]; viu = true; j++; continue; }
    if (w === 'mil') { total += (atual || 1) * 1000; atual = 0; viu = true; j++; continue; }
    if (w === 'e' && viu && j + 1 < toks.length && (toks[j + 1].n in UNI || toks[j + 1].n in DEZ || toks[j + 1].n in CEM)) {
      // "vinte e cinco e cinquenta": o segundo "e" depois de dezena+unidade separa reais de centavos
      const fimDezUni = toks[j - 1] && toks[j - 1].n in UNI && toks[j - 2]?.n === 'e' && toks[j - 3] && toks[j - 3].n in DEZ;
      if (fimDezUni) break;
      ultimoE = j; j++; continue;
    }
    break;
  }
  if (!viu) return null;
  if (ultimoE === j - 1) j--; // não termina num "e"
  return { v: total + atual, j };
}

/* "1.299,90" → 129990; "129,90" → 12990; "120" → 12000; "1299.90" → 129990; "1.299" → 129900 */
export function centavosDeDigitos(s) {
  s = String(s || '').trim();
  if (!/^\d+(?:[.,]\d+)*$/.test(s)) return null;
  if (/,\d{1,2}$/.test(s)) { const [a, b] = s.split(/,(?=\d{1,2}$)/); const r = a.replace(/\./g, ''); return Number(r) * 100 + Number(b.padEnd(2, '0')); }
  if (/^\d+\.\d{2}$/.test(s)) { const [a, b] = s.split('.'); return Number(a) * 100 + Number(b); }
  if (/^\d{1,3}(\.\d{3})+$/.test(s)) return Number(s.replace(/\./g, '')) * 100;
  if (/^\d+$/.test(s)) return Number(s) * 100;
  return null;
}
export const reais = (c) => `R$ ${(Math.round(c) / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const deReais = (v) => Math.round(Number(v || 0) * 100); // fronteira com o app (que guarda reais)
export const paraReais = (c) => Math.round(c) / 100;

const MOEDA_DEPOIS = new Set(['reais', 'real', 'conto', 'contos', 'pila', 'pilas', 'mangos', 'paus', 'pau']);
const VERBO_DINHEIRO = /^(gast|pag|receb|cust|compr|transfer|pix|devolv|estorn|ganh|vend|deposit|sac|investi|economiz|cobr)/;

/* acha valores na frase. Devolve [{ c: centavos, i, j, parcelas?, unitario?, fonte }] com posição dos tokens */
export function achaValores(toks) {
  const out = [];
  const dinheiroPerto = (i) => {
    for (let k = Math.max(0, i - 4); k < i; k++) if (VERBO_DINHEIRO.test(toks[k].n) || toks[k].n === 'r$' || toks[k].n === 'valor' || toks[k].n === 'custa') return true;
    return false;
  };
  for (let i = 0; i < toks.length; i++) {
    const k = toks[i];
    if (k.cit) continue;
    // "3x de 79,90" / "3 vezes de 79,90"
    const px = /^(\d{1,2})x$/.exec(k.n) || (k.tipo === 'num' && toks[i + 1]?.n === 'vezes' ? [null, k.n] : null);
    if (px) {
      const off = /x$/.test(k.n) ? 1 : 2;
      if (toks[i + off]?.n === 'de') {
        const v = toks[i + off + 1];
        const c = v && v.tipo === 'num' ? centavosDeDigitos(v.n) : null;
        if (c != null) { const n = Number(px[1]); out.push({ c: c * n, unitario: c, parcelas: n, i, j: i + off + 2, fonte: 'explicito' }); i += off + 1; continue; }
      }
    }
    if (k.tipo === 'moeda') {
      const v = toks[i + 1];
      if (v && v.tipo === 'num') { const c = centavosDeDigitos(v.n); if (c != null) { out.push({ c, i, j: i + 2, fonte: 'explicito' }); i++; continue; } }
      const ext = v ? numeroExtenso(toks, i + 1) : null;
      if (ext) { out.push({ c: ext.v * 100, i, j: ext.j, fonte: 'explicito' }); i = ext.j - 1; continue; }
    }
    if (k.tipo === 'num' && !/\//.test(k.n)) {
      const c = centavosDeDigitos(k.n); if (c == null) continue;
      const depois = toks[i + 1]?.n;
      if (depois && /^(de|do|da)$/.test(depois) === false && /^(h|horas|minutos|dias|semanas|meses|anos|x|vezes|km|kg|litros|pessoas|itens|anos)$/.test(depois)) continue;
      const anterior = toks[i - 1]?.n;
      if (/^(as|a|ate|desde|dia|das|dos|para|todo|toda|cada)$/.test(anterior || '') && !MOEDA_DEPOIS.has(depois)) {
        // "às 9", "dia 10", "pras 4" não são dinheiro… a menos que seja "pagar a internet de 120 reais"
        continue;
      }
      if (MOEDA_DEPOIS.has(depois)) { out.push({ c, i, j: i + 2, fonte: 'explicito' }); i++; continue; }
      if (/,\d{1,2}$/.test(k.n) || dinheiroPerto(i) || anterior === 'de' || anterior === 'e' || (out.length && /^(dizer|alias|melhor|verdade|,)$/.test(anterior || ''))) { out.push({ c, i, j: i + 1, fonte: 'explicito' }); continue; }
    }
    if (k.tipo === 'pal' && (k.n in UNI || k.n in DEZ || k.n in CEM || k.n === 'mil')) {
      const ext = numeroExtenso(toks, i); if (!ext) continue;
      let c = ext.v * 100, j = ext.j;
      // "vinte e cinco e cinquenta [reais]" → 25,50 só com contexto de dinheiro
      if (toks[j]?.n === 'e' && toks[j + 1] && (toks[j + 1].n in DEZ || toks[j + 1].n in UNI)) {
        const cent = numeroExtenso(toks, j + 1);
        if (cent && cent.v < 100 && (dinheiroPerto(i) || MOEDA_DEPOIS.has(toks[cent.j]?.n))) { c += cent.v; j = cent.j; }
      }
      // "X reais e Y centavos"
      if (MOEDA_DEPOIS.has(toks[j]?.n)) {
        j++;
        if (toks[j]?.n === 'e') { const cent = numeroExtenso(toks, j + 1); if (cent && toks[cent.j]?.n === 'centavos') { c += cent.v; j = cent.j + 1; } }
        out.push({ c, i, j, fonte: 'explicito' }); i = j - 1; continue;
      }
      const prox = toks[j];
      const fimOk = !prox || prox.tipo === 'sinal' || /^(no|na|nos|nas|em|com|para|hoje|ontem|amanha|agora|de|do|da)$/.test(prox.n);
      if (ext.v > 1 && fimOk && dinheiroPerto(i) && toks[i - 1]?.n !== 'as' && !/^(horas|minutos|dias)$/.test(prox?.n || '')) { out.push({ c, i, j, fonte: 'explicito' }); i = j - 1; continue; }
    }
  }
  return out;
}
