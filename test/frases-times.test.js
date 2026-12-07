/* Frases: gritos de torcida de verdade, curiosidades conferidas, versículo da manhã e frases do dia. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.localStorage = { m: {}, getItem(k) { return this.m[k] ?? null; }, setItem(k, v) { this.m[k] = String(v); }, removeItem(k) { delete this.m[k]; } };
const { TIMES } = await import('../functions/times.js');
const { TORCIDAS, gritoDe, gritosDe, proximaCuriosidade, curiosidadesDe } = await import('../functions/torcidas.js');
const { ALMA } = await import('../js/times-alma.js');
const { VERSOS } = await import('../js/versiculos.js');
const { quoteOfDay } = await import('../js/personal.js');
const { store } = await import('../js/store.js');

test('todo time do app tem grito; o primeiro cabe no cartão; nada de chave crua', () => {
  for (const t of TIMES) {
    const g = gritosDe(t.id);
    assert.ok(g.length >= 1, `${t.id} sem grito`);
    assert.ok(g[0].length <= 24, `${t.id}: o primeiro grito precisa caber no cartão (${g[0]})`);
    for (const x of [...g, ...curiosidadesDe(t.id)]) assert.doesNotMatch(x, /[{}]|undefined|null/, `${t.id}: ${x}`);
  }
  assert.deepEqual(Object.keys(TORCIDAS).filter((id) => !TIMES.some((t) => t.id === id)), [], 'torcida de um time que não existe');
});
test('os gritos inventados saíram (urubu voa alto, leão rugiu…); os do cartão são curtos', () => {
  for (const [id, a] of Object.entries(ALMA)) {
    assert.doesNotMatch(a.grito, /rugiu|voa alto|acordou|picou|atacou|passou!|abocanhou|cuspiu|t[áa] voando/i, `${id}: ${a.grito}`);
    assert.ok(a.grito.length <= 22, `${id}: grito do cartão longo demais (${a.grito})`);
  }
  assert.equal(ALMA.flamengo.grito, 'Mengo! Mengo!');
  assert.equal(ALMA.palmeiras.grito, 'Dá-lhe, Porco!');
  assert.ok(gritosDe('vasco').some((g) => /Casaca/.test(g)));
  assert.ok(gritosDe('sport').some((g) => /Cazá/.test(g)));
  assert.ok(gritoDe('corinthians', 'x', { curto: true }).length <= 24);
});
test('curiosidade: cada uma uma vez só, depois para (não repete fato pra pessoa)', () => {
  const L = curiosidadesDe('flamengo'), ouvidas = [];
  for (let i = 0; i < L.length; i++) { const c = proximaCuriosidade('flamengo', ouvidas, `d${i}`); assert.ok(c, 'acabou cedo'); assert.ok(!ouvidas.includes(c.i)); ouvidas.push(c.i); }
  assert.equal(proximaCuriosidade('flamengo', ouvidas, 'fim'), null);
  assert.equal(proximaCuriosidade('athletic', [], 'x'), null, 'time sem curiosidade conferida: não inventa');
  assert.match(curiosidadesDe('flamengo').join(' '), /1895/);
  assert.match(curiosidadesDe('coritiba').join(' '), /24 jogos seguidos/);
});
test('versículos do app = banco do servidor (mesmas paráfrases)', () => {
  const S = JSON.parse(readFileSync(new URL('../worker/src/frases-semente.json', import.meta.url), 'utf8'));
  assert.deepEqual(VERSOS.map((v) => [v[0], v[1]]), S.categorias.versiculo.map((f) => [f.texto, f.ref]));
  assert.ok(VERSOS.length >= 60);
});
const dias = (n, ini = Date.parse('2026-03-07')) => Array.from({ length: n }, (_, i) => new Date(ini + i * 864e5).toISOString().slice(0, 10));
test('fé cristã: a manhã é um versículo (um por dia, sem repetir na volta); tarde e noite são frases', () => {
  store.user = { uid: 'lia' }; store.profile = { faith: true, religion: 'evangelica' };
  const refs = new Set(VERSOS.map((v) => v[1]));
  const manha = dias(VERSOS.length).map((k) => quoteOfDay(k, 0));
  assert.ok(manha.every((q) => refs.has(q.a)), 'manhã sem versículo');
  assert.equal(new Set(manha.map((q) => q.t)).size, VERSOS.length, 'versículo repetiu dentro da volta');
  const tarde = dias(30).map((k) => quoteOfDay(k, 1)), noite = dias(30).map((k) => quoteOfDay(k, 2));
  assert.ok([...tarde, ...noite].every((q) => !refs.has(q.a)), 'versículo fora da manhã');
  assert.equal(new Set([...tarde, ...noite].map((q) => q.t)).size, 60, 'frase repetida em 30 dias');
});
test('sem fé, outra religião ou fé desligada nos Ajustes: nenhum versículo', () => {
  const refs = new Set(VERSOS.map((v) => v[1]));
  for (const prof of [{ faith: false }, { faith: true, religion: 'espirita' }, { faith: true, religion: 'budista' }]) {
    store.user = { uid: 'caio' }; store.profile = prof;
    assert.ok(dias(40).every((k) => [0, 1, 2].every((t) => !refs.has(quoteOfDay(k, t).a))), JSON.stringify(prof));
  }
});
test('frases do dia: nada de atribuição duvidosa sem "Atribuída a" e nada repetido', () => {
  const src = readFileSync(new URL('../js/personal.js', import.meta.url), 'utf8');
  const bloco = src.slice(src.indexOf('const QUOTES = ['), src.indexOf('];', src.indexOf('const QUOTES = [')));
  const L = [...bloco.matchAll(/\['(.+?)', '(.+?)'\],/g)].map((m) => [m[1], m[2]]);
  assert.ok(L.length >= 120, `só ${L.length} frases`);
  assert.ok(L.length % 2 && L.length % 3, `${L.length} frases: o total não pode ser múltiplo de 2 nem de 3 (quem só abre de manhã veria só uma parte)`);
  assert.equal(new Set(L.map((x) => x[0])).size, L.length, 'frase duplicada');
  const duvidosas = [['A sorte é o que acontece', 'Atribuída a Sêneca'], ['Não importa o quão devagar', 'Atribuída a Confúcio'], ['Você não é o que lhe aconteceu', 'Atribuída a Carl Jung']];
  for (const [ini, autor] of duvidosas) assert.equal(L.find((x) => x[0].startsWith(ini))?.[1], autor);
  assert.ok(!L.some((x) => /^(Filipenses|Salmos|Eclesiastes|\d? ?Coríntios)/.test(x[1])), 'versículo misturado nas frases');
});
