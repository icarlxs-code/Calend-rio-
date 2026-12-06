import { test } from 'node:test';
import assert from 'node:assert/strict';
import { funil, avisosDoMetodo, pausaDoMetodo, semMenstruarOk } from '../js/ciclo-saude.js';
const dia = (date, sintomas = [], nega = []) => ({ date, sintomas, nega });

test('funil: coceira + corrimento tipo nata aponta candidíase; cheiro forte fala contra', () => {
  const r = funil([dia('2026-12-03', ['coceira', 'grumoso'])], { hoje: '2026-12-03' });
  assert.equal(r.possiveis[0].id, 'candida');
  assert.ok(r.pergunta, 'faz uma pergunta para afunilar');
  const r2 = funil([dia('2026-12-03', ['odor', 'cremoso'])], { hoje: '2026-12-03' });
  assert.equal(r2.possiveis[0].id, 'vaginose');
});

test('funil: o corrimento some no dia seguinte e só fica a dor → descarta a infecção do corrimento', () => {
  const r = funil([dia('2026-12-03', ['cabeca', 'odor']), dia('2026-12-04', ['pelvica'])], { hoje: '2026-12-04' });
  assert.ok(r.descartadas.some((d) => d.id === 'vaginose'), JSON.stringify(r.descartadas));
  assert.ok(!r.possiveis.some((p) => p.id === 'vaginose'));
});

test('funil: responder "não tive" também descarta', () => {
  const r = funil([dia('2026-12-03', ['coceira']), dia('2026-12-04', [], ['coceira'])], { hoje: '2026-12-04' });
  assert.ok(!r.possiveis.some((p) => p.id === 'candida'));
  assert.ok(r.descartadas.some((d) => d.id === 'candida'));
});

test('funil: febre com dor pélvica gera alerta de atendimento hoje', () => {
  const r = funil([dia('2026-12-04', ['pelvica', 'febre', 'amarelado'])], { hoje: '2026-12-04' });
  assert.match(r.alerta, /hoje/);
  assert.ok(r.possiveis.some((p) => p.id === 'dip'));
});

test('funil: gravidez só entra com atraso; efeito do método só com método', () => {
  assert.ok(!funil([dia('2026-12-04', ['nausea', 'seios'])], { hoje: '2026-12-04' }).possiveis.some((p) => p.id === 'gravidez'));
  assert.ok(funil([dia('2026-12-04', ['nausea', 'seios'])], { hoje: '2026-12-04', atraso: 4 }).possiveis.some((p) => p.id === 'gravidez'));
  assert.ok(funil([dia('2026-12-04', ['escape'])], { hoje: '2026-12-04', metodo: 'implante' }).possiveis.some((p) => p.id === 'metodo'));
});

test('métodos: quem usa implante/DIU hormonal/trimestral pode não menstruar; pílula com pausa sabe a pausa', () => {
  assert.ok(semMenstruarOk('implante') && semMenstruarOk('siu') && semMenstruarOk('inj-tri') && !semMenstruarOk('cobre'));
  const p = pausaDoMetodo({ id: 'combinada', inicio: '2026-12-01', cartela: '21' }, '2026-12-23');
  assert.equal(p.emPausa, true); assert.equal(p.pausaDe, '2026-12-22'); assert.equal(p.proxima, '2026-12-29');
});

test('avisos do método: pílula todo dia no horário (menos na pausa), injeção antes da dose, validade do implante', () => {
  const pil = avisosDoMetodo({ id: 'combinada', inicio: '2026-12-01', cartela: '21', hora: '21:00' }, '2026-12-19');
  assert.ok(pil.some((a) => a.dia === '2026-12-21' && a.hora === '21:00'));
  assert.ok(!pil.some((a) => a.dia === '2026-12-23' && a.id.startsWith('met-dia')), 'na pausa não lembra a pílula');
  assert.ok(pil.some((a) => a.id.startsWith('met-pausa')));
  assert.ok(pil.every((a) => !/p[ií]lula/i.test(a.titulo + a.texto)), 'tela de bloqueio discreta');
  const anel = avisosDoMetodo({ id: 'anel', inicio: '2026-12-01', cartela: '21', hora: '21:00' }, '2026-12-19');
  assert.ok(anel.length && anel.every((a) => !/anel|adesivo|menstrua|cartela|diu|implante/i.test(a.titulo + a.texto)), 'nada íntimo na tela bloqueada');
  const inj = avisosDoMetodo({ id: 'inj-tri', dose: '2026-10-01' }, '2026-12-01');
  assert.ok(inj.some((a) => a.dia === '2026-12-30'));
  const imp = avisosDoMetodo({ id: 'implante', colocado: '2024-03-01' }, '2026-12-01');
  assert.ok(imp.some((a) => a.id.startsWith('met-val')));
});

import { orientaEsquecimento, anosDoMetodo } from '../js/ciclo-saude.js';
test('chip hormonal: validade informada gera aviso 2 meses antes', () => {
  assert.equal(anosDoMetodo({ id: 'chip' }), null);
  assert.equal(anosDoMetodo({ id: 'chip', anos: '2' }), 2);
  assert.equal(anosDoMetodo({ id: 'implante' }), 3);
  const av = avisosDoMetodo({ id: 'chip', colocado: '2026-01-10', anos: '1' }, '2026-01-11');
  const v = av.find((a) => a.id.startsWith('met-val-'));
  assert.ok(v); assert.equal(v.dia, '2026-11-11');
  assert.doesNotMatch(v.titulo + v.texto, /chip|pílula|menstrua|fértil/i);
});
test('tomei hoje: não lembra de novo no dia já marcado', () => {
  const cfg = { id: 'continua', hora: '21:00', tomadas: ['2026-03-01'] };
  const av = avisosDoMetodo(cfg, '2026-03-01');
  assert.ok(!av.some((a) => a.id === 'met-dia-2026-03-01'));
  assert.ok(av.some((a) => a.id === 'met-dia-2026-03-02'));
  for (const a of av) assert.doesNotMatch(a.titulo + a.texto, /pílula|menstrua|fértil/i);
});
test('esqueci a pílula: orientação por tipo', () => {
  assert.equal(orientaEsquecimento('combinada', { seguidas: 1, atrasoH: 24 }).grave, false);
  const g = orientaEsquecimento('combinada', { seguidas: 2, atrasoH: 48, restamNaCartela: 5 });
  assert.equal(g.grave, true); assert.ok(g.passos.some((p) => /7 dias/.test(p))); assert.ok(g.passos.some((p) => /sem fazer a pausa/.test(p)));
  const m = orientaEsquecimento('minipilula', { atrasoH: 5 });
  assert.equal(m.grave, true); assert.ok(m.passos.some((p) => /2 dias/.test(p)));
  assert.equal(orientaEsquecimento('cobre'), null);
});
