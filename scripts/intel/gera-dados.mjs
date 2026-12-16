/* Gera o conjunto de dados do Lembra Intelligence a partir das famílias (local, semente fixa, sem rede).
   Uso: node scripts/intel/gera-dados.mjs [--por-familia 80] [--semente 7] [--saida scratch/intel-dados.json]
   Separa por FAMÍLIA antes de criar variantes; remove duplicatas e quase-duplicatas entre partições. */
import fs from 'fs';
import { FAMILIAS, SLOTS } from './familias.mjs';
import { prepara } from '../../js/intel/texto.js';

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const POR = Number(arg('por-familia', 80)), SEM = Number(arg('semente', 7)), SAIDA = arg('saida', 'dist-intel/dados.json');
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const R = rng(SEM), pega = (L) => L[Math.floor(R() * L.length)];
const semAcento = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const ABREV = [[/\bamanhã\b/g, 'amnh'], [/\bhoje\b/g, 'hj'], [/\bvocê\b/g, 'vc'], [/\bpara\b/g, 'pra'], [/\bde\b/g, 'd'], [/\bque\b/g, 'q'], [/\bdepois\b/g, 'dps'], [/\bnão\b/g, 'n'], [/\bminutos\b/g, 'min']];
const PREFIXO = ['', '', '', 'ei ', 'por favor ', 'oi, ', 'mano ', 'tipo ', 'então ', 'lembra: '];
function erro(s) { if (s.length < 6) return s; const i = 1 + Math.floor(R() * (s.length - 2)); const op = R(); if (op < 0.33) return s.slice(0, i) + s.slice(i + 1); if (op < 0.66) return s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2); return s.slice(0, i) + s[i] + s.slice(i); }
function varia(s) {
  if (R() < 0.35) s = s.toLowerCase();
  if (R() < 0.3) s = semAcento(s);
  if (R() < 0.3) for (const [a, b] of ABREV) if (R() < 0.5) s = s.replace(a, b);
  if (R() < 0.2) s = erro(s);
  if (R() < 0.25) s = s.replace(/[.!,]/g, ''); // o "?" fica: sem ele, "já paguei a luz?" vira relato (outro rótulo)
  if (R() < 0.15) s = pega(PREFIXO) + s;
  if (R() < 0.1) s = s.toUpperCase();
  return s.replace(/\s+/g, ' ').trim();
}
const preenche = (m) => m.replace(/\{(\w+)\}/g, (_, k) => pega(SLOTS[k] || [k]));
// partições por família, estratificado por ato: 1ª família → teste, 2ª → validação, 3ª → calibração, resto → treino (com mínimo de 1 no treino)
const porAto = {};
for (const f of FAMILIAS) (porAto[f.ato] ||= []).push(f);
const part = {};
for (const [ato, L] of Object.entries(porAto)) {
  const fs2 = [...L].sort(() => R() - 0.5);
  if (fs2.length === 1) { part[fs2[0].id] = 'treino'; continue; }
  if (fs2.length === 2) { part[fs2[0].id] = 'teste'; part[fs2[1].id] = 'treino'; continue; }
  fs2.forEach((f, i) => { part[f.id] = i === 0 ? 'teste' : i === 1 ? 'validacao' : i === 2 && fs2.length > 3 ? 'calibracao' : 'treino'; });
}
const vistos = new Map(), ex = [];
let rem = 0;
for (const f of FAMILIAS) {
  const p = part[f.id];
  for (let k = 0; k < POR; k++) {
    const m = f.modelos[k % f.modelos.length];
    const texto = k < f.modelos.length ? preenche(m) : varia(preenche(m));
    const chave = prepara(texto).n.replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
    if (vistos.has(chave)) { if (vistos.get(chave) !== p) rem++; continue; } // duplicata (ou quase) entre partições: fica só a primeira
    vistos.set(chave, p);
    // classes com poucas famílias: o 4º modelo de cada família de treino vira validação/calibração (separação por modelo, documentada)
    let pp = p;
    if (p === 'treino' && porAto[f.ato].length <= 3 && k % f.modelos.length === f.modelos.length - 1) pp = (FAMILIAS.indexOf(f) % 2) ? 'calibracao' : 'validacao';
    ex.push({ id: `${f.id}-${k}`, familia: f.id, origem: k < f.modelos.length ? 'original' : 'variacao', particao: pp, texto, ato: f.ato, dominio: f.dominio || 'nenhum' });
  }
}
fs.mkdirSync(SAIDA.replace(/\/[^/]+$/, ''), { recursive: true });
const resumo = { esquema: 'lembra-intel-dados/1', semente: SEM, porFamilia: POR, familias: FAMILIAS.length, exemplos: ex.length, removidasEntreParticoes: rem, particoes: Object.fromEntries(['treino', 'validacao', 'calibracao', 'teste'].map((p) => [p, { familias: Object.values(part).filter((x) => x === p).length, exemplos: ex.filter((e) => e.particao === p).length }])) };
fs.writeFileSync(SAIDA, JSON.stringify({ resumo, exemplos: ex }));
console.log(JSON.stringify(resumo, null, 1));
