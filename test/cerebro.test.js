import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planeja, vale, corrige } from '../js/cerebro.js';
import { entendeAjuste } from '../js/chat-entende.js';
const ctx = { hoje: '2026-12-09', agora: 600, amigos: [{ uid: 'u1', name: 'Caio Silva' }, { uid: 'u2', name: 'Ana Souza' }] };
const p = (q) => planeja(q, ctx);
const um = (q, esp) => test(q, () => { const r = p(q); assert.ok(r && r.acoes.length >= 1, 'sem ação'); const a = r.acoes[0]; for (const [k, v] of Object.entries(esp)) assert.deepEqual(a[k], v, k); });
um('me lembra de comprar pão amanhã às 8', { titulo: 'Comprar pão', data: '2026-12-10', hora: '08:00' });
um('mareca dentista sexta 14h', { titulo: 'Dentista', data: '2026-12-11', hora: '14:00' });
um('lenbrar de pagar a conta dia 15 às 9', { data: '2026-12-15', hora: '09:00' });
um('academia segunda 7h obs: levar toalha', { titulo: 'Academia', data: '2026-12-14', descricao: 'Levar toalha' });
um('dentista amanhã 9h e coloca nas observações levar exame', { titulo: 'Dentista', descricao: 'Levar exame' });
um('cinema sábado 20h no parkshopping ver Avatar com o Caio', { cinema: true, local: 'ParkShopping', filme: 'Avatar', data: '2026-12-12', hora: '20:00' });
test('amigos com erro de digitação', () => { const a = p('marca futebol quinta 19h com a Ana e o caoi').acoes[0]; assert.deepEqual(a.convidar.map((f) => f.uid), ['u2', 'u1']); });
test('vários pedidos de uma vez', () => { const r = p('anota reunião amanhã 10h e academia quinta 7h'); assert.equal(r.acoes.length, 2); assert.ok(vale(r)); });
test('evento + ajuste juntos', () => { const r = p('jantar com a Ana amanha 20h e desliga as animações'); assert.equal(r.acoes[0].titulo, 'Jantar'); assert.deepEqual(r.ajustes, [{ k: 'local', chave: 'motion', liga: false }]); });
test('dois ajustes herdando o verbo', () => { const r = p('tira o som e as piadas'); assert.deepEqual(r.ajustes.map((a) => a.chave), ['sound', 'humor']); });
test('conversa solta não vira ação', () => { const r = p('oi tudo bem?'); assert.ok(!r || !vale(r)); });
test('corrige devolve texto', () => { assert.equal(typeof corrige('amanha', {}), 'string'); });
for (const [q, k, liga] of [['desliga os sons', 'sound', false], ['tira o som', 'sound', false], ['desliga as animações', 'motion', false], ['liga as animações de novo', 'motion', true], ['tira as piadas', 'humor', false], ['volta as piadas', 'humor', true]])
  test('ajuste: ' + q, () => assert.deepEqual(entendeAjuste(q), { k: 'local', chave: k, liga }));
test('lembrete com "ligar" não vira ajuste', () => assert.equal(entendeAjuste('me lembra de ligar pro pai'), null));

test('relato falado vira UM lembrete com dia, hora, lugar e o que levar', () => {
  const ctx = { hoje: '2026-12-18', agora: 23 * 60 };
  const r = planeja('Dia 22 agora de dezembro eu vou ter que ir lá em Madureira pra poder resolver o negócio do seguro da minha moto que eu fui furtado foi furtado não foi assaltado e eu preciso lá numa reunião aí eu vou ter que levar alguns documentos tipo cnh documento do carro do carro não dá moto boletim de ocorrência e comprovante de residência eu tenho que estar lá às 14h00', ctx);
  assert.equal(r.acoes.length, 1);
  const a = r.acoes[0];
  assert.equal(a.titulo, 'Resolver seguro da moto');
  assert.equal(a.data, '2026-12-22'); assert.equal(a.hora, '14:00'); assert.equal(a.local, 'Madureira');
  assert.match(a.descricao, /Levar: CNH, documento da moto, boletim de ocorrência, comprovante de residência/);
  const m = planeja('amanhã eu tenho que ir no médico lá no centro porque eu tô com uma dor nas costas faz uma semana e ele pediu pra eu levar os exames de sangue e a receita do remédio, a consulta é às 9 da manhã', ctx);
  assert.equal(m.acoes.length, 1); assert.equal(m.acoes[0].titulo, 'Médico'); assert.equal(m.acoes[0].hora, '09:00'); assert.equal(m.acoes[0].local, 'Centro');
  const g = planeja('dia 30 vou buscar minha irmã no aeroporto do Galeão o voo dela chega às 18h30 e depois a gente vai jantar com a família toda lá em casa', ctx);
  assert.equal(g.acoes.length, 1); assert.equal(g.acoes[0].titulo, 'Buscar irmã'); assert.equal(g.acoes[0].local, 'Aeroporto do Galeão');
  // lista de pedidos continua virando vários
  assert.equal(planeja('marca dentista terça às 4 e futebol sexta às 2 da tarde, coloca nas observações que tenho que levar a chuteira', ctx).acoes.length, 2);
});
