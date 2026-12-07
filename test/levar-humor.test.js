import { test } from 'node:test';
import assert from 'node:assert/strict';
import { avisoSair, regraSair, itensSair, sugerirLevar } from '../js/levar.js';
import { comHumor, humorDe, diasDificeis, respostaHumor, balaoComHumor, avisoNoite, pesado, perguntaHumor, rotuloHumor } from '../js/humor-dia.js';
import { avisosLevar } from '../js/remedios-calc.js';

test('antes de sair: cinema lembra carregador e o dinheiro da pipoca, 1h30 antes', () => {
  const a = avisoSair({ id: 'c1', title: 'Cinema com a Bia', time: '20:00' }, '2026-12-10');
  assert.equal(a.date, '2026-12-10'); assert.equal(a.time, '18:30');
  assert.match(a.titulo, /cinema/i);
  assert.match(a.texto, /carregador/i); assert.match(a.texto, /pipoca/i);
  const b = avisoSair({ id: 'c2', title: 'Cinema', time: '21:00', ingresso: { filme: 'Wicked' } }, '2026-12-10');
  assert.match(b.texto, /carregador|pipoca/i);
});
test('antes de sair: cedo vira véspera; viagem e prova sempre na véspera; sem horário só a véspera', () => {
  const c = avisoSair({ id: 'm1', title: 'Consulta no dermatologista', time: '08:00' }, '2026-12-10');
  assert.equal(c.date, '2026-12-09'); assert.equal(c.time, '21:00'); assert.match(c.texto, /documento/i);
  const v = avisoSair({ id: 'v1', title: 'Viagem pra Bahia' }, '2026-12-10');
  assert.equal(v.date, '2026-12-09'); assert.equal(v.time, '20:00');
  const p = avisoSair({ id: 'p1', title: 'Prova do ENEM', time: '13:00' }, '2026-12-10');
  assert.equal(p.date, '2026-12-09'); assert.match(p.texto, /caneta/i);
  assert.equal(avisoSair({ id: 'x', title: 'Cinema' }, '2026-12-10'), null); // sem horário: não sabe quando sai
  // dorme cedo: a véspera vem antes
  assert.equal(avisoSair({ id: 'v2', title: 'Viagem' }, '2026-12-10', { dorme: '20:30' }).time, '19:30');
});
test('antes de sair: a lista da própria pessoa vale (e some quando tudo foi marcado)', () => {
  const a = avisoSair({ id: 'j', title: 'Jantar', time: '20:00', levar: [{ t: 'Presente', ok: false }, { t: 'Vinho', ok: true }] }, '2026-12-10');
  assert.match(a.texto, /presente/); assert.doesNotMatch(a.texto, /vinho/i);
  assert.equal(avisoSair({ id: 'j', title: 'Jantar', time: '20:00', levar: [{ t: 'Vinho', ok: true }] }, '2026-12-10'), null);
});
test('antes de sair: nada para repetição diária, remédio, aviso desligado, feito, ou sem regra', () => {
  assert.equal(avisoSair({ id: 'a', title: 'Academia', time: '18:00', repeat: 'daily', levar: [{ t: 'Toalha', ok: false }] }, '2026-12-10'), null);
  assert.equal(avisoSair({ id: 'b', title: 'Cinema', time: '20:00', repeat: 'weekly' }, '2026-12-10'), null); // repetição sem lista própria
  assert.ok(avisoSair({ id: 'b', title: 'Pelada', time: '20:00', repeat: 'weekly', levar: [{ t: 'Chuteira', ok: false }] }, '2026-12-10'));
  assert.equal(avisoSair({ id: 'r', kind: 'remedio', title: 'Cinema', time: '20:00' }, '2026-12-10'), null);
  assert.equal(avisoSair({ id: 'c', title: 'Cinema', time: '20:00', remind: 'none' }, '2026-12-10'), null);
  assert.equal(avisoSair({ id: 'c', title: 'Cinema', time: '20:00', done: true }, '2026-12-10'), null);
  assert.equal(avisoSair({ id: 'l', title: 'Ligar pra mãe', time: '20:00' }, '2026-12-10'), null);
});
test('regras: sem confundir exame da OAB, direção no Detran, vacina do cachorro ou filme em casa', () => {
  assert.equal(regraSair({ title: 'Exame da OAB' }).k, 'prova');
  assert.equal(regraSair({ title: 'Exame de direção no Detran' }).k, 'documentos');
  assert.equal(regraSair({ title: 'Vacina do cachorro' }), null);
  assert.equal(regraSair({ title: 'Ver filme em casa' }), null);
  assert.equal(regraSair({ title: 'Exame de sangue' }).k, 'jejum');
  assert.equal(regraSair({ title: 'Ultrassom' }).k, 'saude');
  assert.equal(regraSair({ title: 'qualquer', ficha: { tipo: 'cinema' } }).k, 'cinema');
  assert.ok(sugerirLevar('Cinema no shopping').includes('Dinheiro da pipoca'));
  assert.ok(!sugerirLevar('Ver filme em casa').includes('Ingresso no celular'));
});
test('itensSair: a lista do compromisso ou a sugestão do tipo, para marcar na tela', () => {
  assert.deepEqual(itensSair({ title: 'x', levar: [{ t: 'A', ok: true }] }), [{ t: 'A', ok: true }]);
  const L = itensSair({ title: 'Cinema' });
  assert.ok(L.length >= 3 && L.every((x) => x.ok === false));
  assert.deepEqual(itensSair({ title: 'Ligar pra mãe' }), []);
});

test('humor: guarda só 21 dias, lê o de hoje e conta os dias difíceis', () => {
  const P = { humor: { '2026-11-01': 'feliz', '2026-12-05': 'triste', '2026-12-06': 'preocupado', 'lixo': 'x' } };
  const h = comHumor(P, 'triste', '2026-12-07');
  assert.deepEqual(Object.keys(h).sort(), ['2026-12-05', '2026-12-06', '2026-12-07']);
  assert.equal(humorDe({ humor: h }, '2026-12-07'), 'triste');
  assert.equal(humorDe({ humor: { '2026-12-07': 'invalido' } }, '2026-12-07'), null);
  assert.equal(diasDificeis({ humor: h }, '2026-12-07'), 3);
  assert.deepEqual(comHumor(P, 'nada', '2026-12-07'), P.humor); // humor desconhecido não grava
});
test('humor: resposta acolhe, oferece desabafar e o CVV só com vários dias difíceis', () => {
  const t = respostaHumor('triste', { nome: 'Ana', semente: '2026-12-07', dificeis: 1 });
  assert.equal(t.desabafar, true); assert.equal(t.cvv, false); assert.match(t.texto, /Ana/);
  assert.equal(respostaHumor('triste', { dificeis: 3 }).cvv, true);
  const f = respostaHumor('feliz', { semente: 'x' });
  assert.equal(f.desabafar, false); assert.equal(f.cvv, false);
  assert.equal(respostaHumor('nada'), null);
});
test('humor: dia pesado tira a pressão do balão; à noite pergunta se melhorou (discreto)', () => {
  assert.ok(pesado('cansado') && pesado('triste') && pesado('preocupado') && !pesado('feliz') && !pesado(null));
  assert.match(balaoComHumor('cansado', { atrasados: 2 }), /sem pressão/);
  assert.match(balaoComHumor('triste', { pendentes: 1 }), /no seu ritmo/);
  assert.equal(balaoComHumor('feliz', { atrasados: 2 }), null);
  const n = avisoNoite('triste'); assert.equal(n.time, '19:30');
  assert.doesNotMatch(`${n.titulo} ${n.texto}`, /triste|pesad|preocup/i); // a tela bloqueada não conta o humor
  assert.equal(avisoNoite('preocupado', { dorme: '21:00' }).time, '19:00');
  assert.equal(avisoNoite('cansado'), null); assert.equal(avisoNoite('feliz'), null);
  assert.match(perguntaHumor('Ana', 8, 's'), /Ana/);
  assert.equal(rotuloHumor('cansado', 'f'), 'Cansada'); assert.equal(rotuloHumor('cansado', 'm'), 'Cansado'); assert.equal(rotuloHumor('cansado', ''), 'Com cansaço');
});
test('folga que ela contou: o "leva o remédio" não toca nesse dia', () => {
  const rot = { workStart: '08:00', workEnd: '18:00', daysOff: [0] };
  const L = [{ id: 'r1', kind: 'remedio', nome: 'X', intervaloH: 24, inicio: '12:00', desde: '2026-12-01', hist: [] }];
  const com = avisosLevar(L, '2026-12-07', rot, { agora: new Date('2026-12-07T00:00:00').getTime(), nDias: 1 });
  assert.equal(com.length, 1);
  const sem = avisosLevar(L, '2026-12-07', rot, { agora: new Date('2026-12-07T00:00:00').getTime(), nDias: 1, folgas: ['2026-12-07'] });
  assert.equal(sem.length, 0);
});
test('cinema: TODAS as variações falam do carregador e da pipoca', () => {
  for (let i = 0; i < 60; i++) {
    const a = avisoSair({ id: `c${i}`, title: 'Cinema', time: '20:00', ingresso: i % 2 ? { filme: 'Wicked' } : null }, '2026-12-10');
    assert.match(a.texto, /carregador/i, a.texto); assert.match(a.texto, /pipoca/i, a.texto);
  }
});
