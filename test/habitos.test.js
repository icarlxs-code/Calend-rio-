import { test } from 'node:test';
import assert from 'node:assert/strict';
import { habitosDe, fraseHabito, assuntoDe } from '../js/habitos.js';
const ev = (date, title) => ({ date, title, repeat: 'none' });

test('assuntos parecidos viram um só', () => {
  assert.equal(assuntoDe('Cortar cabelo com o Zé').chave, 'cabelo');
  assert.equal(assuntoDe('Barbearia').chave, 'cabelo');
  assert.equal(assuntoDe('Manicure').chave, 'unha');
});

test('cabelo todo dia 15: no dia 20 do mês seguinte sem marcar, pergunta o que aconteceu', () => {
  const L = [ev('2026-09-15', 'Cabelo'), ev('2026-10-15', 'Cabelo'), ev('2026-11-14', 'Cortar cabelo')];
  const [h] = habitosDe(L, '2026-12-20');
  assert.equal(h.chave, 'cabelo'); assert.equal(h.dia, 15); assert.equal(h.situacao, 'atrasado');
  const f = fraseHabito(h, 'Ana', '2026-12-20');
  assert.match(f.texto, /mês passado.*dia 14.*Aconteceu alguma coisa/);
});

test('pulou mais de um mês: diz o nome do mês, não "mês passado"', () => {
  const L = [ev('2026-08-15', 'Cabelo'), ev('2026-09-15', 'Cabelo'), ev('2026-10-15', 'Cabelo')];
  const [h] = habitosDe(L, '2026-12-05');
  assert.equal(h.situacao, 'atrasado');
  const f = fraseHabito(h, '', '2026-12-05');
  assert.match(f.texto, /^Em outubro você marcou/);
  assert.doesNotMatch(f.texto, /mês passado/);
});

test('já marcou o próximo: não cobra; perto do dia: sugere marcar', () => {
  const L = [ev('2026-10-15', 'Cabelo'), ev('2026-11-15', 'Cabelo')];
  assert.equal(habitosDe([...L, ev('2026-12-16', 'Cabelo')], '2026-12-10')[0].situacao, 'em-dia');
  assert.equal(habitosDe(L, '2026-12-13')[0].situacao, 'chegando');
  assert.equal(fraseHabito(habitosDe([...L, ev('2026-12-16', 'Cabelo')], '2026-12-10')[0]), null);
});

test('uma vez só ou ritmo bagunçado não vira hábito; abandonado há muito tempo não é cobrado', () => {
  assert.equal(habitosDe([ev('2026-11-15', 'Pizza')], '2026-12-20').length, 0);
  // dentista uma vez só: vira palpite de 6 meses, ainda longe (não cobra nada agora)
  const [d] = habitosDe([ev('2026-11-15', 'Dentista')], '2026-12-20');
  assert.equal(d.situacao, 'longe'); assert.equal(d.previsto, '2027-05-14'); assert.equal(d.aprendido, false); assert.equal(fraseHabito(d, '', '2026-12-20'), null);
  assert.equal(habitosDe([ev('2026-01-02', 'Pizza'), ev('2026-01-09', 'Pizza'), ev('2026-03-30', 'Pizza'), ev('2026-04-02', 'Pizza')], '2026-04-20').length, 0);
  assert.equal(habitosDe([ev('2026-01-15', 'Cabelo'), ev('2026-02-15', 'Cabelo')], '2026-12-01').length, 0);
});

test('a cada 3 semanas (unha)', () => {
  const [h] = habitosDe([ev('2026-10-01', 'Unha'), ev('2026-10-22', 'Manicure'), ev('2026-11-12', 'Unha')], '2026-12-08');
  assert.equal(h.intervalo, 21); assert.equal(h.situacao, 'atrasado'); assert.match(fraseHabito(h).texto, /a cada 21 dias/);
});

const feito = (date, title) => ({ date, title, repeat: 'none', done: true });
test('cortou o cabelo UMA vez no dia 10: no dia 10 do mês seguinte pergunta "Esqueceu de cortar o cabelo?"', () => {
  const L = [feito('2026-11-10', 'Cortar cabelo')];
  assert.equal(habitosDe(L, '2026-11-25')[0].situacao, 'longe');
  const [h] = habitosDe(L, '2026-12-10');
  assert.equal(h.previsto, '2026-12-10'); assert.equal(h.aprendido, false); assert.equal(h.feito, true);
  const f = fraseHabito(h, 'Ana', '2026-12-10');
  assert.equal(f.titulo, 'Esqueceu de cortar o cabelo? ✂️');
  assert.match(f.texto, /^No mês passado você cortou o cabelo no dia 10, Ana\. Hoje faz um mês/);
  // dias depois, sem marcar: pergunta o que aconteceu
  assert.match(fraseHabito(habitosDe(L, '2026-12-15')[0], '', '2026-12-15').texto, /ainda não marcou\. Aconteceu alguma coisa\?/);
  // três dias antes: avisa que está chegando
  assert.match(fraseHabito(habitosDe(L, '2026-12-07')[0], '', '2026-12-07').texto, /No dia 10 faz um mês que você cortou o cabelo/);
});
test('se já marcou de novo, não cobra; se fez em outro dia, o ritmo vira o dela', () => {
  assert.equal(habitosDe([feito('2026-11-10', 'Cortar cabelo'), ev('2026-12-12', 'Cabelo')], '2026-12-10')[0].situacao, 'em-dia');
  const [h] = habitosDe([feito('2026-10-02', 'Unha'), feito('2026-10-23', 'Unha'), feito('2026-11-13', 'Unha')], '2026-12-04');
  assert.equal(h.aprendido, true); assert.equal(h.intervalo, 21); assert.equal(h.previsto, '2026-12-04');
});
test('marcou mas não marcou como feito: diz "você marcou", não "você fez"', () => {
  const [h] = habitosDe([ev('2026-11-10', 'Fazer as unhas')], '2026-12-10');
  assert.match(fraseHabito(h, '', '2026-12-10').texto, /você marcou “Fazer as unhas” para o dia 10/);
});
test('pedir pra não lembrar e adiar funcionam', () => {
  const L = [feito('2026-11-10', 'Cortar cabelo')];
  assert.equal(habitosDe(L, '2026-12-10', { cala: { cabelo: true } }).length, 0);
  const [h] = habitosDe(L, '2026-12-10', { adia: { cabelo: '2026-12-17' } });
  assert.equal(h.previsto, '2026-12-17'); assert.equal(h.situacao, 'longe');
});
test('ginecologista: aviso discreto na tela bloqueada; dentista diz há quanto tempo', () => {
  const [g] = habitosDe([feito('2025-12-10', 'Ginecologista')], '2026-12-10');
  assert.equal(g.sensivel, true);
  const [d] = habitosDe([feito('2026-06-10', 'Dentista')], '2026-12-08');
  assert.match(fraseHabito(d, '', '2026-12-08').texto, /foi ao dentista em 10 de junho — já faz 6 meses/);
});
