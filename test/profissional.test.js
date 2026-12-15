import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pendentesPresenca, aConfirmarAmanha, resumoDoMes, listaClientes, mensagemVespera, linkWhatsApp } from '../js/profissional.js';

const ev = (o) => ({ id: Math.random().toString(36).slice(2), date: '2027-01-10', time: '10:00', duration: 60, atendimento: 'aguardando', ...o });
const AGORA = new Date('2027-01-10T15:00:00').getTime();

test('"veio ou faltou?": só depois do horário e sem resposta de presença', () => {
  const L = [ev({ time: '10:00' }), ev({ time: '10:00', atendimento: 'faltou' }), ev({ time: '10:00', status: 'feito' }), ev({ time: '16:00' }), ev({ time: '09:00', status: 'cancelado' }), ev({ atendimento: '' })];
  assert.equal(pendentesPresenca(L, AGORA).length, 1);
});
test('véspera: só os de amanhã que ainda não confirmaram', () => {
  const L = [ev({ date: '2027-01-11' }), ev({ date: '2027-01-11', atendimento: 'confirmado' }), ev({ date: '2027-01-12' }), ev({ date: '2027-01-11', atendimento: 'remarcacao' })];
  assert.equal(aConfirmarAmanha(L, '2027-01-10').length, 2);
});
test('relatório do mês: faltas, confirmações e reais perdidos', () => {
  const L = [ev({ atendimento: 'compareceu', valor: 100 }), ev({ atendimento: 'faltou', valor: 80 }), ev({ atendimento: 'faltou' }), ev({ atendimento: 'confirmado', date: '2027-01-20' }), ev({ date: '2027-02-02', atendimento: 'faltou' })];
  const r = resumoDoMes(L, '2027-01', 50, AGORA);
  assert.deepEqual([r.faltas, r.compareceram, r.confirmacoes, r.perdido, r.recebido, r.taxaFalta], [2, 1, 2, 130, 100, 67]);
});
test('clientes: junta pelo número e conta atendimentos e faltas', () => {
  const c = (n, f) => ({ nome: n, fone: f });
  const L = [ev({ cliente: c('Maria', '(21) 99999-0000'), atendimento: 'compareceu' }), ev({ cliente: c('', '21999990000'), atendimento: 'faltou', date: '2027-01-05' }), ev({ cliente: c('João', ''), atendimento: 'compareceu' }), ev({})];
  const r = listaClientes(L);
  assert.equal(r.length, 2);
  const m = r.find((x) => x.nome === 'Maria');
  assert.deepEqual([m.atendimentos, m.faltas, m.historico.length], [1, 1, 2]);
});
test('mensagem da véspera e link do WhatsApp', () => {
  const t = mensagemVespera(ev({ date: '2027-01-11', time: '14:00' }), 'Maria Silva', 'https://x/y');
  assert.match(t, /^Olá, Maria! .*11\/01 às 14:00.*https:\/\/x\/y$/);
  assert.match(linkWhatsApp('(21) 99999-0000', 'oi'), /^https:\/\/wa\.me\/5521999990000\?text=oi$/);
});
