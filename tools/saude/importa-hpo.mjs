#!/usr/bin/env node
/* Importa do HPO (Human Phenotype Ontology) os termos usados pelo catálogo do Lembra.
   Uso:  node tools/saude/importa-hpo.mjs caminho/para/hp.json
   (baixe o hp.json oficial: https://github.com/obophenotype/human-phenotype-ontology/releases/latest/download/hp.json)
   Gera js/saude/catalogo.js com, para cada sintoma: id HP, rótulo, definição e sinônimos OFICIAIS do HPO
   (sem alterar o conteúdo), os pais (is_a) até 3 níveis, a versão do HPO e a data da importação.
   Licença: o HPO é distribuído pelo consórcio HPO / Monarch Initiative (https://hpo.jax.org/license);
   o conteúdo é guardado sem modificação, com atribuição e versão, e só o subconjunto usado. */
import fs from 'node:fs';
import { SINTOMAS, CATEGORIAS, PERGUNTAS, CONJUNTOS } from '../../js/saude/catalogo-fonte.js';

const arq = process.argv[2];
if (!arq) { console.error('Informe o caminho do hp.json'); process.exit(1); }
const G = JSON.parse(fs.readFileSync(arq, 'utf8')).graphs[0];
const meta = G.meta || {}, prop = (p) => (meta.basicPropertyValues || []).find((x) => x.pred.endsWith(p))?.val || null;
const versao = prop('versionInfo') || meta.version;
const curto = (iri) => iri.replace('http://purl.obolibrary.org/obo/HP_', 'HP:');
const nos = new Map();
for (const n of G.nodes) if (n.id.includes('/HP_') && n.lbl && !(n.meta && n.meta.deprecated)) nos.set(curto(n.id), n);
const pais = new Map();
for (const e of G.edges) if (e.pred === 'is_a' && e.sub.includes('/HP_') && e.obj.includes('/HP_')) { const s = curto(e.sub); (pais.get(s) || pais.set(s, []).get(s)).push(curto(e.obj)); }
// índice: rótulo e sinônimos exatos -> id
const indice = new Map();
for (const [id, n] of nos) {
  indice.set(n.lbl.toLowerCase(), id);
  for (const s of n.meta?.synonyms || []) if (s.pred === 'hasExactSynonym' && !indice.has(s.val.toLowerCase())) indice.set(s.val.toLowerCase(), id);
}
const termo = (id) => { const n = nos.get(id); return n && { id, rotulo: n.lbl, def: n.meta?.definition?.val || null, sinonimos: (n.meta?.synonyms || []).filter((s) => s.pred === 'hasExactSynonym').map((s) => s.val).slice(0, 8) }; };
const usados = new Map(), faltou = [];
const sintomas = SINTOMAS.map(([id, nome, cat, hpo, q, sin]) => {
  let hid = null;
  if (hpo) { hid = indice.get(hpo.toLowerCase()) || null; if (!hid) faltou.push(`${id} (${hpo})`); }
  if (hid) { let fila = [[hid, 0]]; while (fila.length) { const [x, d] = fila.shift(); if (!usados.has(x)) usados.set(x, termo(x)); if (d < 3) for (const p of pais.get(x) || []) fila.push([p, d + 1]); } }
  return { id, nome, cat, q, sinonimos: sin, hpo: hid };
});
const hpo = Object.fromEntries([...usados].map(([id, t]) => [id, { ...t, pais: pais.get(id) || [] }]));
const out = {
  versaoCatalogo: `lembra-${new Date().toISOString().slice(0, 10)}`,
  fonte: { nome: 'Human Phenotype Ontology', versao, url: 'https://hpo.jax.org', licenca: prop('license'), direitos: prop('rights'), importadoEm: new Date().toISOString() },
  categorias: CATEGORIAS, sintomas, perguntas: PERGUNTAS, conjuntos: CONJUNTOS, hpo,
};
// módulo JS (não JSON): import com atributo de tipo não funciona em iPhones mais antigos
fs.writeFileSync(new URL('../../js/saude/catalogo.js', import.meta.url), `/* GERADO por tools/saude/importa-hpo.mjs — não edite à mão. */\nexport default ${JSON.stringify(out)};\n`);
console.log(`HPO ${versao}: ${sintomas.length} sintomas, ${sintomas.filter((s) => s.hpo).length} ligados ao HPO, ${Object.keys(hpo).length} termos HPO guardados (com pais).`);
if (faltou.length) console.log('Sem termo HPO exato (ficam sem HPO):', faltou.join(', '));
