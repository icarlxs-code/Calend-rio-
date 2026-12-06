import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cobrancaParceiro, metaConjunta, avisoMeta, podeTocar, msgToque, INTERVALO_TOQUE } from '../js/dupla.js';

const nomes = { a: 'Ana Souza', b: 'Bruno', c: 'Carla' };
const nameOf = (id) => nomes[id];
const ev = (x = {}) => ({ id: 'e1', date: '2027-03-01', time: '10:00', title: 'Post da Loja', status: 'pendente', assignees: ['a'], ...x });
const agora = new Date('2027-03-01T08:00:00').getTime();

test('cobrança mútua: o parceiro recebe 1 h depois do vencimento; quem é responsável não recebe essa', () => {
  const av = cobrancaParceiro([ev()], ['a', 'b'], { now: agora, nameOf });
  assert.equal(av.length, 1);
  assert.equal(av[0].member, 'b');
  assert.equal(av[0].at, new Date('2027-03-01T11:00:00').getTime());
  assert.match(av[0].title, /Ana ainda não concluiu/);
});
test('cobrança mútua: não sai sozinho, concluído, sem responsável, com aviso desligado ou empresa restrita', () => {
  assert.equal(cobrancaParceiro([ev()], ['a'], { now: agora, nameOf }).length, 0);
  assert.equal(cobrancaParceiro([ev({ status: 'feito' })], ['a', 'b'], { now: agora, nameOf }).length, 0);
  assert.equal(cobrancaParceiro([ev({ assignees: [] })], ['a', 'b'], { now: agora, nameOf }).length, 0);
  assert.equal(cobrancaParceiro([ev({ notifyPartner: false })], ['a', 'b'], { now: agora, nameOf }).length, 0);
  assert.equal(cobrancaParceiro([ev()], ['a', 'b', 'c'], { now: agora, nameOf, allowedFor: (m) => m !== 'c' }).length, 1);
  const dois = cobrancaParceiro([ev({ assignees: ['a', 'b'] })], ['a', 'b', 'c'], { now: agora, nameOf });
  assert.equal(dois.length, 1); assert.match(dois[0].title, /Ana e Bruno ainda não concluíram/);
});
test('meta conjunta soma o placar de todos', () => {
  const mc = metaConjunta([{ ok: 6, late: 2, due: 10 }, { ok: 7, late: 0, due: 8 }], 80);
  assert.equal(mc.pct, Math.round((14 / 18) * 100));
  assert.equal(mc.bateu, false);
  assert.equal(metaConjunta([{ ok: 9, late: 0, due: 10 }], 80).bateu, true);
  assert.equal(metaConjunta([{ ok: 1, due: 1 }], 55).meta, null); // só as metas oferecidas
});
test('aviso da meta: sexta 17h para todos, só se estiver abaixo', () => {
  const mc = metaConjunta([{ ok: 5, late: 0, due: 10 }], 80);
  assert.equal(avisoMeta(mc, '2027-03-05', ['a', 'b'], agora).length, 2);
  assert.equal(avisoMeta(metaConjunta([{ ok: 10, due: 10 }], 80), '2027-03-05', ['a', 'b'], agora).length, 0);
  assert.equal(avisoMeta(mc, '2027-03-05', ['a'], agora).length, 0);
});
test('lembrar o parceiro: no máximo 1 a cada 30 min por compromisso e pessoa', () => {
  const log = { 'e1|a': agora };
  assert.equal(podeTocar(log, 'e1', 'a', agora + 60e3), false);
  assert.equal(podeTocar(log, 'e1', 'a', agora + INTERVALO_TOQUE), true);
  assert.equal(podeTocar(log, 'e1', 'b', agora), true);
  assert.deepEqual(msgToque('Bruno Lima', ev()), { title: '👋 Bruno lembrou você', body: 'Post da Loja (10h) ainda está em aberto.' });
});
