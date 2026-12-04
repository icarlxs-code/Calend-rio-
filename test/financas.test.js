import './_base.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nova } from './_base.js';
const P = await import('../js/personal.js');
const F = await import('../js/financas.js');
const { todayKey, addDays } = await import('../js/utils.js');

test('o que sobra depois das contas não é tudo livre: guarda reserva para imprevistos', async () => {
  await nova(); P.startPersonal();
  const t = todayKey();
  P.savePersonal({ id: 'fin-saldo', kind: 'saldo', valor: 1000, date: t, at: Date.now() - 1000 });
  P.savePersonal({ title: 'Conta', date: addDays(t, 2), repeat: 'none', cat: 'pagar', fin: 'out', finCat: 'outro', valor: 500 });
  P.savePersonal({ title: 'Pagamento', date: addDays(t, 4), repeat: 'none', cat: 'receber', fin: 'in', finCat: 'salario', valor: 1000 });
  const A = F.analise();
  if (A.proxIn) {                               // mesmo mês: o caixa até o dinheiro cair
    assert.equal(A.livreCaixa, 500);            // 1000 − conta de 500
    assert.ok(A.reservaCaixa >= 125, `reserva ${A.reservaCaixa}`);
    assert.ok(A.porDiaCaixa * A.diasCaixa <= 500 - 125 + 0.01, 'nunca libera os 500 inteiros');
  }
  assert.ok(A.porDia * 4 < 500, `pode gastar ${A.porDia}/dia não pode somar os 500`);
});

test('histórico: excluir lançamento devolve o saldo; corrigir valor; zerar tudo e desfazer', async () => {
  await nova(); P.startPersonal(); F.zeraFinanceiro(); // começa limpo
  const t = todayKey();
  P.savePersonal({ id: 'fin-saldo', kind: 'saldo', valor: 100, date: t, at: Date.now() - 1000 });
  const it = P.savePersonal({ title: 'Pix errado', date: t, repeat: 'none', cat: 'receber', fin: 'in', finCat: 'pix', valor: 1000, done: true });
  F.registraMov(`${it.id}|${t}`, 'in', 1000, 'Pix errado');
  assert.equal(F.saldoAtual(), 1100);
  assert.equal(F.lancamentos().length, 1);
  const desfaz = F.excluiLancamento(it.id);
  assert.equal(F.saldoAtual(), 100, 'tirou os 1000 do saldo');
  assert.equal(F.lancamentos().length, 0);
  desfaz();
  assert.equal(F.saldoAtual(), 1100, 'desfazer volta tudo');
  const z = F.zeraFinanceiro();
  assert.equal(F.lancamentos().length, 0); assert.equal(F.saldoInfo(), null);
  z.desfaz();
  assert.equal(F.lancamentos().length, 1); assert.equal(F.saldoAtual(), 1100);
});

test('máscara de dinheiro: digita só números e vira R$ com centavos', () => {
  assert.equal(F.formataDigitado('1'), 'R$ 0,01');
  assert.equal(F.formataDigitado('100000'), 'R$ 1.000,00');
  assert.equal(F.formataDigitado('R$ 1.000,005'), 'R$ 10.000,05');
  assert.equal(F.formataDigitado(''), '');
});
