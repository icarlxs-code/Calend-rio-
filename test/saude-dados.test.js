import './_base.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
const P = await import('../js/personal.js');
const D = await import('../js/saude/dados.js');
const { todayKey, addDays } = await import('../js/utils.js');
const t = todayKey();
const C = { id: 'saude-consentimento', kind: 'saude', tipo: 'consentimento', aceito: true };

test('check-in: sem consentimento não agenda nada', () => { assert.deepEqual(P.avisosSaude(t, [], {}), []); });
test('check-in: texto discreto na tela bloqueada', () => {
  const A = P.avisosSaude(t, [C], {}); assert.ok(A.length);
  for (const a of A) { assert.equal(a.title, 'Como você está hoje?'); assert.doesNotMatch(a.title + a.body, /corrimento|sangr|dor|sintoma|menstru|sexo/i); }
});
test('check-in: frequência adaptativa (sintoma ativo = diário; sem = a cada 3 dias; sem resposta há 2 semanas = semanal)', () => {
  const ativo = P.avisosSaude(t, [C, { kind: 'saude', tipo: 'registro', sintoma: 'colica', date: t, status: 'presente' }], {});
  assert.equal(ativo.length, 6, 'pula hoje (já respondeu) e avisa os próximos 6 dias');
  assert.equal(P.avisosSaude(t, [C, { kind: 'saude', tipo: 'checkin', date: addDays(t, -2) }], {}).length, 3);
  assert.equal(P.avisosSaude(t, [C, { kind: 'saude', tipo: 'checkin', date: addDays(t, -30) }], {}).length, 1);
  assert.equal(P.avisosSaude(t, [C], { saudeCheckin: false }).length, 0, 'ela pode desligar');
});
test('dados: registrar, responder pergunta, memória e exclusão', () => {
  P.startPersonal();
  D.daConsentimento(); assert.ok(D.temConsentimento());
  D.registra('dor-cabeca', { intensidade: 6 });
  const q = D.perguntasDeHoje()[0]; assert.ok(q, 'gera pergunta para o sintoma');
  D.responde(q, q.tipo === 'escala' ? 5 : (q.op || ['sim'])[0]);
  const E = D.estado();
  assert.equal(E.registros.filter((r) => r.sintoma === 'dor-cabeca').length, 1);
  assert.equal(E.memoria.perguntas[q.chave], t, 'a pergunta fica na memória');
  assert.ok(!D.perguntasDeHoje().some((x) => x.chave === q.chave), 'não repete');
  assert.match(D.exporta(), /dor-cabeca/);
  D.apagaTudo(); assert.equal(D.estado().registros.length, 0); assert.ok(!D.temConsentimento());
});
