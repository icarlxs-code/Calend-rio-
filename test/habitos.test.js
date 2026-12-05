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
  assert.equal(habitosDe([ev('2026-11-15', 'Dentista')], '2026-12-20').length, 0);
  assert.equal(habitosDe([ev('2026-01-02', 'Pizza'), ev('2026-01-09', 'Pizza'), ev('2026-03-30', 'Pizza'), ev('2026-04-02', 'Pizza')], '2026-04-20').length, 0);
  assert.equal(habitosDe([ev('2026-01-15', 'Cabelo'), ev('2026-02-15', 'Cabelo')], '2026-12-01').length, 0);
});

test('a cada 3 semanas (unha)', () => {
  const [h] = habitosDe([ev('2026-10-01', 'Unha'), ev('2026-10-22', 'Manicure'), ev('2026-11-12', 'Unha')], '2026-12-08');
  assert.equal(h.intervalo, 21); assert.equal(h.situacao, 'atrasado'); assert.match(fraseHabito(h).texto, /a cada 21 dias/);
});
