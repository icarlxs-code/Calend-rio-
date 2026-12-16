/* Frases novas que o app entende sozinho (sem IA): vários dias da semana, "daqui a 2 horas",
   "semana que vem", "em março", "de manhã", valores com vírgula e o "café da manhã" no título. */
import './_base.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
const P = await import('../js/personal.js');
const { entende } = await import('../js/destino.js');
const { occursOn } = await import('../js/inicio-pessoal.js');
const { todayKey, addDays, fromKey } = await import('../js/utils.js');
const hoje = todayKey();
const wd = (k) => fromKey(k).getDay();
const proxDia = (dias) => { for (let i = 0; i < 7; i++) { const k = addDays(hoje, i); if (dias.includes(wd(k))) return k; } return null; };

test('vários dias da semana: toda semana, só nesses dias, a partir do próximo deles', () => {
  let x = P.parseQuick('academia segunda quarta e sexta 7h');
  assert.deepEqual([x.title, x.repeat, x.dias, x.time], ['Academia', 'weekly', [1, 3, 5], '07:00']);
  assert.equal(x.date, proxDia([1, 3, 5]));
  x = P.parseQuick('academia de segunda a sexta 6h');
  assert.deepEqual([x.repeat, x.dias], ['weekly', [1, 2, 3, 4, 5]]);
  x = P.parseQuick('faxina no fim de semana');
  assert.deepEqual([x.repeat, x.dias], ['weekly', [0, 6]]);
  x = P.parseQuick('inglês toda terça e quinta 19h');
  assert.deepEqual([x.title, x.dias, x.time], ['Inglês', [2, 4], '19:00']);
});

test('compromisso com dias escolhidos aparece só nesses dias', () => {
  const it = { id: 'a', title: 'Academia', date: proxDia([1, 3, 5]), repeat: 'weekly', dias: [1, 3, 5] };
  for (let i = 0; i < 14; i++) {
    const k = addDays(it.date, i);
    assert.equal(occursOn(it, k), [1, 3, 5].includes(wd(k)), k);
  }
  // sem a lista de dias continua valendo o dia da semana da data (como sempre foi)
  const velho = { id: 'b', title: 'Aula', date: hoje, repeat: 'weekly' };
  assert.equal(occursOn(velho, addDays(hoje, 7)), true);
  assert.equal(occursOn(velho, addDays(hoje, 1)), false);
});

test('o assistente guarda os dias escolhidos (sem precisar da IA)', () => {
  const x = entende('academia segunda quarta e sexta 7h');
  assert.ok(x, 'resolvido no aparelho');
  assert.deepEqual([x.titulo, x.repetir, x.dias, x.hora], ['Academia', 'weekly', [1, 3, 5], '07:00']);
  // um período com fim ainda vai para a IA
  assert.equal(entende('inglês terça e quinta 19h até dezembro'), null);
});

test('daqui a / em N horas ou minutos', () => {
  const x = P.parseQuick('reunião daqui a 2 horas');
  assert.equal(x.title, 'Reunião');
  assert.match(x.time, /^\d{2}:\d{2}$/);
  assert.ok(x.date === hoje || x.date === addDays(hoje, 1));
  const y = P.parseQuick('tirar o bolo do forno em 15 minutos');
  assert.equal(y.title, 'Tirar o bolo do forno');
  assert.match(y.time, /^\d{2}:\d{2}$/);
});

test('semana que vem, mês que vem e "em março"', () => {
  assert.equal(P.parseQuick('ligar pro contador semana que vem').date, addDays(hoje, 7));
  assert.equal(P.parseQuick('ligar pro contador na próxima semana').date, addDays(hoje, 7));
  const mes = P.parseQuick('revisão do carro mês que vem').date;
  assert.equal(fromKey(mes).getMonth(), (fromKey(hoje).getMonth() + 1) % 12);
  const m = P.parseQuick('renovar CNH em março');
  assert.equal(m.title, 'Renovar CNH');
  assert.equal(m.date.slice(5), '03-01');
  assert.ok(m.date >= hoje);
});

test('períodos do dia: de manhã, à tarde, hoje à noite', () => {
  assert.equal(P.parseQuick('correr amanhã de manhã').time, '09:00');
  assert.equal(P.parseQuick('mercado amanhã à tarde').time, '15:00');
  assert.equal(P.parseQuick('jantar com a Ana hoje à noite').time, '20:00');
  assert.equal(P.parseQuick('dentista amanhã 3 da tarde').time, '15:00');
});

test('"café da manhã" fica no título; valor com vírgula; "até sexta" sai do título', () => {
  const c = P.parseQuick('café da manhã com Pedro amanhã 8h');
  assert.deepEqual([c.title, c.time, c.date], ['Café da manhã com Pedro', '08:00', addDays(hoje, 1)]);
  const v = P.parseQuick('pagar internet 99,90 dia 12');
  assert.deepEqual([v.valor, v.repeat, v.diaMes], [99.9, 'monthly', 12]);
  assert.equal(P.parseQuick('entregar trabalho até sexta').title, 'Entregar trabalho');
});
