/* Busca de remédios na base da Anvisa (assets/remedios-anvisa.json, gerado por tools/anvisa/gera-indice.py).
   Carregada só quando a pessoa começa a digitar. Nunca inventa indicação: mostra a cadastrada; sem ela, a classe e o princípio. */
export const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
let base = null, carregando = null;
export function prepara(d) {
  return d.r.map(([n, s, p, ci, i]) => ({ nome: n, sinonimo: s, principio: p, classe: ci >= 0 ? d.c[ci] : '', indicacao: i, k: norm(n), ks: norm(s), kp: norm(p) }));
}
export function carrega(url = new URL('../assets/remedios-anvisa.json', import.meta.url)) {
  if (base) return Promise.resolve(base);
  return (carregando ||= fetch(url).then((r) => r.json()).then((d) => (base = prepara(d))).catch((e) => { carregando = null; throw e; }));
}
/** procura por nome, sinônimo ou princípio ativo; começo do nome vale mais */
export function busca(lista, q, max = 8) {
  const t = norm(q); if (t.length < 2) return [];
  const out = [];
  for (const x of lista) {
    let sc = -1;
    if (x.k.startsWith(t)) sc = 0; else if (x.ks.startsWith(t)) sc = 1; else if (x.k.includes(` ${t}`)) sc = 2; else if (x.ks.includes(t)) sc = 3; else if (x.kp.startsWith(t)) sc = 4; else if (x.k.includes(t) || x.kp.includes(t)) sc = 5;
    if (sc >= 0) out.push([sc, x.k.length, x]);
  }
  out.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return out.slice(0, max).map((a) => a[2]);
}
/** a linha de "para que serve" honesta */
export const paraQue = (x) => x.indicacao || x.classe || '';
