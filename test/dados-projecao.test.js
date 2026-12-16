import { test } from 'node:test';
import assert from 'node:assert/strict';
import { respondeFin, periodo } from '../js/dados-ia.js';

const hoje = '2026-12-16';
const L = [];
for (let m = 1; m <= 12; m++) { const mk = `2027-${String(m).padStart(2, '0')}`; L.push({ tipo: 'in', title: 'Salário', date: `${mk}-05`, valor: 2600, done: false, fonte: 'Salário', fixo: true }, { tipo: 'out', title: 'Conta de luz', date: `${mk}-19`, valor: 142.3, done: false, fixo: true }); }
L.push({ tipo: 'out', title: 'Conta de luz', date: '2026-12-19', valor: 142.3, done: false, fixo: true }, { tipo: 'out', title: 'Aluguel', date: '2026-12-06', valor: 900, done: true, fixo: true });

test('periodo entende ano que vem e mês que vem', () => {
  assert.equal(periodo('quanto vou ter ano que vem', hoje).de, '2027-01-01');
  assert.equal(periodo('mês que vem', hoje).de, '2027-01-01');
});
test('projeção do ano que vem soma ganhos e contas', () => {
  for (const q of ['Se juntar todos os meus ganhos ano que vem eu vou ter quanto no total', 'Quanto de dinheiro que eu vou ter ano que vem']) {
    const r = respondeFin(q, { hoje, L });
    assert.match(r, /Vai entrar: R\$ 31\.200,00/); assert.match(r, /Sobra/);
  }
});
test('gastos fixos e valor de uma conta', () => {
  assert.match(respondeFin('quais são meus gastos fixos?', { hoje, L }), /R\$ 1\.042,30/);
  assert.match(respondeFin('quanto eu pago de luz?', { hoje, L }), /142,30 por mês/);
});
