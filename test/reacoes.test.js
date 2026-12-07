/* O Lembra reage ao que a pessoa escolhe no editor: toda opção de ficha tem fala própria, sem sobra de modelo. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
const R = await import('../js/reacoes.js');
const F = await import('../js/fichas.js');

test('toda opção das fichas tem reação própria (nada genérico), nos três gêneros', () => {
  for (const t of F.TIPOS) for (const c of t.campos.filter((x) => x.ops)) for (const o of c.ops) for (const p of ['m', 'f', 'n']) {
    const r = R.reacaoEscolha({ tipo: t.k, valor: o, pronome: p });
    assert.ok(r && r.txt && r.cara && r.gesto, `${t.k}:${o}`);
    assert.doesNotMatch(r.txt, /[{}]|undefined|null/, `${t.k}:${o} → ${r.txt}`);
    assert.doesNotMatch(r.txt, /: anotado ✍️|^Anotei|, combinado/, `${t.k}:${o} ainda genérica`);
  }
});
test('mesma palavra em tipos diferentes: "Social" na barbearia ≠ "Social" na festa', () => {
  assert.notEqual(R.reacaoEscolha({ tipo: 'barbeiro', valor: 'Social' }).txt, R.reacaoEscolha({ tipo: 'festa', valor: 'Social' }).txt);
  assert.match(R.reacaoEscolha({ tipo: 'unha', valor: 'Francesinha' }).txt, /Francesinha/);
  assert.match(R.reacaoEscolha({ tipo: 'festa', valor: 'Esporte fino', pronome: 'f' }).txt, /arrumada/);
});
test('tipo, filme e cinema', () => {
  for (const k of ['lembrete', 'aniversario', 'compromisso', 'buscar', 'beleza', 'saude', 'pagar', 'receber', 'compras']) assert.ok(R.reacaoTipo(k)?.txt, k);
  assert.match(R.reacaoFilme('Zootopia 2').txt, /Zootopia 2/);
  assert.match(R.reacaoCinema('UCI').txt, /UCI/);
});
