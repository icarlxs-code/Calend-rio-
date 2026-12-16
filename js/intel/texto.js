/* Lembra Intelligence · texto
   Normaliza a frase sem perder o original: cada palavra guarda onde estava (início/fim) no texto digitado.
   Corrige abreviações e erros comuns, tira acento e caixa, e protege números, horas, valores e aspas.
   Puro: não lê relógio, rede nem armazenamento. */

export const LIMITE_TEXTO = 600; // acima disso pede para dividir (nunca corta e executa a primeira metade)

/* abreviações e erros comuns do jeito que se escreve no celular (chave já sem acento e minúscula) */
const TROCA = {
  hj: 'hoje', hje: 'hoje', hoj: 'hoje', amnh: 'amanha', amanh: 'amanha', amn: 'amanha', amanhan: 'amanha', manha: 'manha',
  dps: 'depois', dpois: 'depois', vc: 'voce', vcs: 'voces', q: 'que', pq: 'porque', tb: 'tambem', tbm: 'tambem',
  pra: 'para', pro: 'para', pras: 'para', pros: 'para', p: 'para', d: 'de', n: 'nao', ñ: 'nao', naum: 'nao',
  lenbra: 'lembra', lembar: 'lembrar', lebra: 'lembra', lenbrar: 'lembrar', lemba: 'lembra', lembr: 'lembra',
  msm: 'mesmo', td: 'tudo', tds: 'todos', qnd: 'quando', qdo: 'quando', qto: 'quanto', qnt: 'quanto', obg: 'obrigado',
  min: 'minutos', mins: 'minutos', minuto: 'minutos', hr: 'horas', hrs: 'horas', hora: 'horas', h: 'horas',
  seg: 'segunda', qua: 'quarta', qui: 'quinta', sex: 'sexta', sab: 'sabado', dom: 'domingo',
  agnd: 'agenda', marc: 'marca', remedio: 'remedio', rmd: 'remedio', compr: 'comprar', ta: 'esta', to: 'estou', tô: 'estou',
  cancel: 'cancela', blz: 'beleza', vlw: 'valeu', mto: 'muito', mt: 'muito', vo: 'vou', vô: 'vou', oq: 'o que',
};

export const semAcento = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
export const norm = (s) => semAcento(String(s || '').toLowerCase()).replace(/\s+/g, ' ').trim();

/* palavra, número (com . e , dentro), R$, hora tipo 15h30 / 15:30, ou um sinal isolado */
const RX = /R\$|\d{1,2}h\d{0,2}(?![\p{L}\d])|\d{1,2}:\d{2}|\d+(?:[.,/]\d+)*(?:x)?|[\p{L}\p{M}]+(?:-[\p{L}\p{M}]+)*|[“”"'‘’«»]|[^\s\p{L}\p{M}\d]/gu;

/* tokens: { o: original, n: normalizado, s: início, e: fim, tipo: 'pal'|'num'|'hora'|'moeda'|'sinal'|'aspas' } */
export function tokens(texto) {
  const out = [];
  const t = String(texto || '');
  let m; RX.lastIndex = 0;
  while ((m = RX.exec(t))) {
    const o = m[0], s = m.index, e = s + o.length;
    let n = semAcento(o.toLowerCase()), tipo = 'pal';
    if (o === 'R$') tipo = 'moeda', n = 'r$';
    else if (/^\d{1,2}h\d{0,2}$|^\d{1,2}:\d{2}$/i.test(o)) tipo = 'hora';
    else if (/^\d/.test(o)) tipo = 'num';
    else if (/^[“”"'‘’«»]$/.test(o)) tipo = 'aspas';
    else if (!/[\p{L}]/u.test(o)) tipo = 'sinal';
    else if (TROCA[n] && !(n === 'h' && out.length && out[out.length - 1].tipo !== 'num')) n = TROCA[n];
    // "15 h" (com espaço) vira hora; "h" sozinho depois de número
    if (tipo === 'pal' && (n === 'horas') && o.toLowerCase() === 'h' && out.length && out[out.length - 1].tipo === 'num') {
      const a = out.pop(); out.push({ o: t.slice(a.s, e), n: `${a.n}h`, s: a.s, e, tipo: 'hora' }); continue;
    }
    out.push({ o, n, s, e, tipo });
  }
  // trechos entre aspas viram "citação": conteúdo, nunca comando
  let dentro = false;
  for (const k of out) { if (k.tipo === 'aspas') { dentro = !dentro; k.cit = true; continue; } if (dentro) k.cit = true; }
  return out;
}

/* texto normalizado (só as palavras fora das aspas, em ordem) para regras e para o modelo */
export const textoNorm = (toks, { comCitacao = false } = {}) => toks.filter((k) => comCitacao || !k.cit).map((k) => k.n).join(' ').replace(/\s+([?,.!;:])/g, '$1');

/* prepara a frase uma vez para todas as perguntas (reaproveitado por decidir() e pelo plano) */
export function prepara(texto) {
  const original = String(texto ?? '');
  const t = original.normalize('NFC');
  if (t.length > LIMITE_TEXTO) return { original, longo: true, toks: [], n: '' };
  const toks = tokens(t);
  return { original: t, longo: false, toks, n: textoNorm(toks), pergunta: /\?\s*$/.test(t.trim()) || /^\s*¿/.test(t) };
}

/* trecho original de um intervalo de tokens */
export const trecho = (prep, i, j) => (prep.toks[i] && prep.toks[j - 1] ? prep.original.slice(prep.toks[i].s, prep.toks[j - 1].e) : '');
export const pos = (prep, i, j) => (prep.toks[i] && prep.toks[j - 1] ? [prep.toks[i].s, prep.toks[j - 1].e] : null);
