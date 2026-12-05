import { test } from 'node:test';
import assert from 'node:assert/strict';
const L = await import('../js/fin-ler.js');
const C = await import('../js/fin-cerebro.js');

test('OFX: lê saídas, entradas, Pix e o código de cada movimentação', () => {
  const ofx = `<OFX><STMTTRN><DTPOSTED>20261201<TRNAMT>-45.90<FITID>a1<MEMO>Compra no débito - PADARIA</STMTTRN>
<STMTTRN><DTPOSTED>20261203<TRNAMT>1600.00<FITID>a2<MEMO>Transferência recebida pelo Pix - EMPRESA</STMTTRN></OFX>`;
  const r = L.lerArquivo('extrato.ofx', ofx);
  assert.equal(r.length, 2);
  assert.deepEqual([r[0].tipo, r[0].valor, r[0].date, r[0].ref], ['out', 45.9, '2026-12-01', 'a1']);
  assert.equal(r[1].tipo, 'in'); assert.equal(r[1].pix, true);
});

test('CSV: fatura do Nubank (compra positiva vira gasto) e extrato da conta com identificador', () => {
  const fat = L.lerCSV('date,title,amount\n2026-11-28,Ifood,52.40\n2026-12-01,Pagamento recebido,-900.00');
  assert.equal(fat[0].tipo, 'out'); assert.equal(fat[0].cartao, true);
  assert.ok(L.ehInterno(fat[1].desc), 'pagamento da fatura não é ganho');
  const conta = L.lerCSV('Data,Valor,Identificador,Descrição\n01/12/2026,-50.00,x1,Transferência enviada pelo Pix - FULANO');
  assert.deepEqual([conta[0].tipo, conta[0].valor, conta[0].ref, conta[0].desc], ['out', 50, 'x1', 'Transferência enviada pelo Pix - FULANO']);
});

test('CSV com ponto e vírgula, cabeçalho no meio e valor brasileiro (Inter)', () => {
  const r = L.lerCSV('Extrato\nConta;1\n\nData Lançamento;Histórico;Descrição;Valor;Saldo\n03/12/2026;Pix enviado ;Maria;-1.250,00;500,00');
  assert.equal(r.length, 1); assert.equal(r[0].valor, 1250); assert.equal(r[0].tipo, 'out');
});

test('notificações coladas: compra, Pix recebido e Pix enviado', () => {
  const r = L.lerAvisos('Compra aprovada: R$ 45,90 em PADARIA PAO BOM.\nVocê recebeu um Pix de R$ 150,00 de JOAO SILVA\nPix enviado: R$ 50,00 para Maria Souza', '2026-12-05');
  assert.deepEqual(r.map((x) => [x.tipo, x.valor, x.desc]), [['out', 45.9, 'PADARIA PAO BOM'], ['in', 150, 'Pix de JOAO SILVA'], ['out', 50, 'Pix para Maria Souza']]);
});

test('não importa duas vezes a mesma movimentação', () => {
  const a = { date: '2026-12-01', tipo: 'out', valor: 10, desc: 'Padaria', ref: '' };
  assert.equal(L.chave(a), L.chave({ ...a }));
  assert.notEqual(L.chave(a), L.chave({ ...a, valor: 11 }));
});

test('cérebro: com pouco dinheiro, paga luz e aluguel primeiro e segura o que tem menos risco', () => {
  const p = C.plano({ base: 1500, hoje: '2026-12-05', viverDia: 30,
    contas: [
      { id: 's', title: 'Streaming', date: '2026-12-06', valor: 40, finCat: 'streaming' },
      { id: 'l', title: 'Luz', date: '2026-12-08', valor: 200, finCat: 'luz' },
      { id: 'a', title: 'Aluguel', date: '2026-12-10', valor: 900, finCat: 'aluguel' },
      { id: 'i', title: 'Internet', date: '2026-12-12', valor: 120, finCat: 'internet' },
    ],
    entradas: [{ title: 'Salário', date: '2026-12-15', valor: 2500 }] });
  const acao = Object.fromEntries(p.passos.map((x) => [x.c.id, x.acao]));
  assert.equal(acao.a, 'pagar'); assert.equal(acao.l, 'pagar');
  assert.equal(acao.i, 'segurar', 'a internet não cabe depois de luz e aluguel; espera o salário');
  assert.ok(p.passos.find((x) => x.c.id === 'i').custo > 0);
  const pg = p.passos.filter((x) => x.acao === 'pagar').map((x) => x.quando);
  assert.deepEqual(pg, [...pg].sort(), 'o que paga aparece na ordem das datas');
  assert.match(p.resumo, /segure/);
});

test('cérebro: cartão que não cabe gera a dica de não pagar só o mínimo', () => {
  const p = C.plano({ base: 300, hoje: '2026-12-05', viverDia: 30, contas: [{ id: 'c', title: 'Fatura', date: '2026-12-07', valor: 1200, finCat: 'cartao' }], entradas: [{ title: 'Salário', date: '2026-12-20', valor: 2000 }] });
  assert.equal(p.passos[0].acao, 'segurar');
  assert.ok(p.dicas.some((d) => /mínimo/.test(d.t)));
  assert.ok(C.custoAtraso('cartao', 1200, 13) > C.custoAtraso('luz', 1200, 13), 'cartão custa mais caro atrasar');
});

test('cérebro: "e se eu gastar?" diz quando o gasto faz uma conta ficar sem dinheiro', () => {
  const e = { base: 1000, hoje: '2026-12-05', viverDia: 20, contas: [{ id: 'l', title: 'Luz', date: '2026-12-08', valor: 300, finCat: 'luz' }, { id: 'n', title: 'Netflix', date: '2026-12-09', valor: 50, finCat: 'streaming' }], entradas: [{ title: 'Salário', date: '2026-12-20', valor: 2000 }] };
  assert.equal(C.simula(e, 50).veredito, 'pode');
  assert.equal(C.simula(e, 600).veredito, 'nao');
});

test('cérebro: gasto que só adia o streaming não é "melhor não"; o que deixa pouco para viver é', () => {
  const e = { base: 1000, hoje: '2026-12-05', viverDia: 20, contas: [{ id: 'n', title: 'Netflix', date: '2026-12-09', valor: 50, finCat: 'streaming' }], entradas: [{ title: 'Salário', date: '2026-12-20', valor: 2000 }] };
  const r = C.simula(e, 680);
  assert.equal(r.graves.length, 0);
  assert.equal(r.veredito, 'aperta');
  assert.equal(C.simula(e, 900).veredito, 'nao', 'sobrariam ~R$ 6/dia');
});
