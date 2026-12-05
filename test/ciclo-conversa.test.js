import { test } from 'node:test';
import assert from 'node:assert/strict';
import { perguntas, conselhoEvolucao, lerTexto } from '../js/ciclo-conversa.js';

const H = '2026-12-05';
test('menstruação aberta: pergunta se ainda desce; se marcou hoje, oferece "hoje foi o último dia"', () => {
  const ab = { ini: '2026-12-03', fim: '2026-12-04' };
  const q = perguntas({ hoje: H, regs: [{ date: '2026-12-03', menstru: true }, { date: '2026-12-04', menstru: true }], previsao: { aberto: ab, fimPrev: '2026-12-07', dur: 5 } });
  assert.equal(q[0].tipo, 'fim'); assert.deepEqual(q[0].ops.map((o) => o[0]), ['desce', 'fim-hoje', 'fim-ontem', 'fim-outro']);
  const q2 = perguntas({ hoje: H, regs: [{ date: H, menstru: true }], previsao: { aberto: { ini: '2026-12-03', fim: H }, fimPrev: '2026-12-07', dur: 5 } });
  assert.match(q2[0].t, /3º dia/); assert.deepEqual(q2[0].ops.map((o) => o[0]), ['fim-hoje', 'fim-ontem', 'fim-outro']); assert.match(q2[0].d, /7 dez/);
});

test('sintoma de ontem: pergunta se melhorou; não pergunta o que ela já anotou hoje nem o que é bom', () => {
  const regs = [{ date: '2026-12-04', sintomas: ['colica', 'feliz', 'cabeca'] }, { date: H, sintomas: ['cabeca'] }];
  const q = perguntas({ hoje: H, regs });
  assert.deepEqual(q.map((x) => x.s), ['colica']);
  assert.match(q[0].t, /^A cólica de ontem melhorou\?/);
  assert.equal(perguntas({ hoje: H, regs, respostas: { [q[0].id]: 'sumiu' } }).length, 0, 'respondeu: não pergunta de novo');
});

test('dias seguidos contam e o conselho fica mais firme; febre piorando pede atendimento', () => {
  const regs = ['2026-12-02', '2026-12-03', '2026-12-04'].map((date) => ({ date, sintomas: ['colica'] }));
  const q = perguntas({ hoje: H, regs })[0];
  assert.equal(q.seguidos, 3);
  assert.ok(conselhoEvolucao(q, 'igual').consulta, '4 dias de cólica: marcar consulta');
  const f = perguntas({ hoje: H, regs: [{ date: '2026-12-04', sintomas: ['febre'] }] })[0];
  assert.ok(conselhoEvolucao(f, 'pior').alerta);
  assert.ok(!conselhoEvolucao(f, 'sumiu').alerta);
});

test('consulta que passou e preventivo atrasado viram pergunta', () => {
  const q = perguntas({ hoje: H, consultas: [{ id: 'c1', title: 'Consulta ginecologista', date: '2026-12-04' }], cuidados: [{ k: 'preventivo', atrasado: true, feito: null }] });
  assert.deepEqual(q.map((x) => x.tipo), ['cons', 'prev']);
  assert.match(q[1].d, /NIC/);
  assert.equal(perguntas({ hoje: H, cuidados: [{ k: 'preventivo', atrasado: true }], adiados: { [`prev-2026-12`]: '2027-01-04' } }).length, 0);
});

test('o que ela escreve vira sintomas, entendendo "sem" e "não tive"', () => {
  assert.deepEqual(lerTexto('Acordei com cólica e dor de cabeça, sem enjoo').sim.sort(), ['cabeca', 'colica']);
  assert.deepEqual(lerTexto('Acordei com cólica e dor de cabeça, sem enjoo').nao, ['nausea']);
  assert.deepEqual(lerTexto('cólica muito forte, não consigo levantar').sim, ['colicaforte']);
  assert.ok(lerTexto('tô com um corrimento tipo nata e coçando muito').sim.includes('grumoso'));
  assert.ok(lerTexto('arde quando vou fazer xixi').sim.includes('urina'));
  assert.deepEqual(lerTexto('não tive dor de cabeça hoje, só cansada').sim, ['cansaco']);
  assert.ok(lerTexto('sangrou um pouco, uma borra marrom').sim.includes('escape'));
});
