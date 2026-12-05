/* O quadro evolutivo: o de ontem entra em sincronia com o de hoje (e com o de amanhã).
   Dados fictícios: nenhuma pessoa real. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quadro, CICLO_PARA_CATALOGO, CATALOGO_PARA_SINAL } from '../js/saude/quadro.js';
import { analisa, catalogo } from '../js/saude/motor.js';

const H = '2026-12-10';
const dia = (n) => new Date(Date.parse(H) + n * 864e5).toISOString().slice(0, 10);
const r = (sintoma, n, status = 'presente') => ({ sintoma, date: dia(n), status });

test('ontem cólica, hoje dor de cabeça e tontura: o quadro junta os dois dias', () => {
  const Q = quadro([r('colica', -1), r('dor-cabeca', 0), r('tontura', 0)], { hoje: H });
  assert.equal(Q.ativo, true);
  assert.equal(Q.inicio, dia(-1));
  assert.deepEqual(Q.hoje.novos.sort(), ['dor de cabeça', 'tontura']);
  assert.deepEqual(Q.hoje.continuam, ['cólica'], 'a cólica de ontem continua valendo hoje');
  assert.match(Q.resumo, /Ontem você estava com cólica\. Hoje apareceu dor de cabeça e tontura, e cólica continua\./);
  assert.equal(Q.dias.length, 2);
  assert.ok(Q.dias[1].itens.every((x) => x.novo));
  assert.ok(Q.dias[0].itens.every((x) => !x.novo), 'no primeiro dia não há com o que comparar');
});

test('um sinal novo hoje muda as possibilidades e o app diz o porquê', () => {
  const Q = quadro([r('coceira-intima', -1), r('ardencia-intima', -1), r('corrimento-amarelo-verde', 0)], { hoje: H });
  assert.ok(Q.funil.possiveis.some((p) => p.id === 'trico'), 'corrimento amarelado hoje + coceira e ardência de ontem');
  const entrou = Q.mudancas.find((m) => m.tipo === 'entrou' && m.id === 'trico');
  assert.ok(entrou, 'avisa o que entrou na lista');
  assert.match(entrou.txt, /por causa de corrimento amarelado/);
  // e o contrário: coceira + nata ontem, cheiro forte hoje — vaginose fica descartada, com o motivo
  const Q2 = quadro([r('coceira-intima', -1), r('corrimento-branco-grumoso', -1), r('corrimento-odor', 0)], { hoje: H });
  assert.match(Q2.funil.descartadas.find((d) => d.id === 'vaginose')?.motivo || '', /falam contra/);
});

test('dor no pé da barriga anteontem + febre hoje = alerta que não existia antes (em todos os motores)', () => {
  const regs = [r('dor-pelvica', -2), r('febre', 0)];
  const Q = quadro(regs, { hoje: H });
  assert.match(Q.funil.alerta || '', /Febre com dor no pé da barriga/);
  assert.equal(Q.mudancas[0].tipo, 'alerta', 'o alerta novo vem primeiro');
  const an = analisa({ registros: regs }, H);
  assert.ok(an.alertas.length, 'o motor de segurança também cruza os dias');
  assert.ok(an.alertas.every((a) => a.nivel !== 'emergencia'), 'sem sinal de alarme confirmado, não é 192');
});

test('"passou" fecha o sintoma: sai do quadro e a possibilidade é descartada', () => {
  const Q = quadro([r('coceira-intima', -2), r('corrimento-branco-grumoso', -2), r('coceira-intima', -1, 'sumiu'), r('corrimento-branco-grumoso', -1, 'sumiu'), r('dor-cabeca', 0)], { hoje: H });
  assert.ok(!Q.funil.possiveis.some((p) => p.id === 'candida'));
  assert.ok(Q.funil.descartadas.some((d) => d.id === 'candida'));
  assert.deepEqual(Q.hoje.ativos, ['dor de cabeça']);
  assert.ok(Q.dias.find((d) => d.date === dia(-1)).sumiram.includes('coceira'));
});

test('sintoma não anotado de novo continua por 3 dias; depois disso sai do quadro sozinho', () => {
  assert.ok(quadro([r('cansaco', -3), r('tontura', 0)], { hoje: H }).hoje.ativos.includes('cansaço'));
  assert.ok(!quadro([r('cansaco', -5), r('tontura', 0)], { hoje: H }).hoje.ativos.includes('cansaço'));
});

test('o quadro começa na sequência atual: buraco de mais de 7 dias separa uma história da outra', () => {
  const Q = quadro([r('colica', -20), r('dor-cabeca', -2), r('dor-cabeca', 0)], { hoje: H });
  assert.equal(Q.inicio, dia(-2));
  const Q2 = quadro([r('colica', -12), r('colica', -6), r('dor-cabeca', 0)], { hoje: H });
  assert.equal(Q2.inicio, dia(-12), 'anotando de semana em semana, é a mesma história');
  assert.equal(quadro([r('colica', -9)], { hoje: H }).ativo, false, 'nada recente: sem quadro aberto');
});

test('sintoma que se arrasta por semanas é apontado (doenças que evoluem devagar)', () => {
  const Q = quadro([0, -6, -12, -18, -24].map((n) => r('dor-pelvica', n)), { hoje: H });
  const L = Q.longos.find((x) => x.k === 'pelvica');
  assert.ok(L && L.dias >= 21);
  assert.ok(Q.mudancas.some((m) => m.tipo === 'longo' && /semanas/.test(m.txt)));
});

test('cansaço e tontura com fluxo intenso: possível anemia entra no funil (sem fluxo, não)', () => {
  assert.ok(quadro([r('sangramento-intenso', -2), r('cansaco', -1), r('tontura', 0)], { hoje: H }).funil.possiveis.some((p) => p.id === 'anemia'));
  assert.ok(!quadro([r('cansaco', -1), r('tontura', 0)], { hoje: H }).funil.possiveis.some((p) => p.id === 'anemia'));
});

test('febre ontem + dor no corpo hoje: virose; se hoje for dor no pé da barriga, vira alerta e a dor fala contra virose', () => {
  assert.ok(quadro([r('febre', -1), r('dor-muscular', 0)], { hoje: H }).funil.possiveis.some((p) => p.id === 'virose'));
  const Q = quadro([r('febre', -1), r('dor-muscular', -1), r('dor-pelvica', 0)], { hoje: H });
  assert.match(Q.funil.alerta || '', /Febre com dor no pé da barriga/);
  const v = Q.funil.possiveis.find((p) => p.id === 'virose');
  assert.ok(!v || v.contraSinais.includes('pelvica'));
});

test('o Meu ciclo e a Minha saúde falam a mesma língua (todo sinal do ciclo existe no catálogo)', () => {
  const ids = new Set(catalogo.sintomas.map((s) => s.id));
  for (const [k, v] of Object.entries(CICLO_PARA_CATALOGO)) assert.ok(ids.has(v), `${k} → ${v} não existe no catálogo`);
  for (const v of Object.keys(CATALOGO_PARA_SINAL)) assert.ok(ids.has(v), `${v} não existe no catálogo`);
});

test('nunca afirma diagnóstico', () => {
  const Q = quadro([r('coceira-intima', -1), r('corrimento-branco-grumoso', 0), r('febre', 0)], { hoje: H });
  const tudo = [Q.resumo, ...Q.mudancas.map((m) => m.txt)].join(' ');
  assert.doesNotMatch(tudo, /você tem |diagn[óo]stico de|com certeza/i);
});
