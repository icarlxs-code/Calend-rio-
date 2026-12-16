import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitActions } from '../src/index.js';
const r = (j) => splitActions(`ok <acoes>${JSON.stringify(j)}</acoes>`);
test('só ferramentas da lista fechada passam', () => {
  const { actions } = r([{ acao: 'criar', titulo: 'a', data: '2026-12-20' }, { acao: 'rodar_comando', cmd: 'rm -rf /' }, { acao: 'apagar_conta' }]);
  assert.deepEqual(actions.map((a) => a.acao), ['criar']);
});
test('ações repetidas viram uma só', () => {
  const a = { acao: 'concluir', id: 'x1' };
  assert.equal(r([a, a, a]).actions.length, 1);
});
test('apagar várias coisas pede confirmação dupla', () => {
  const { actions } = r([{ acao: 'excluir', id: 'a' }, { acao: 'excluir', id: 'b' }]);
  assert.ok(actions.every((a) => a.confirmarDuasVezes));
});
