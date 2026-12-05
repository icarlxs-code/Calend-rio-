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
test('várias escolhas: o sinal marcado vira alerta; "Nenhum destes" não alarma e não repete as perguntas', async () => {
  const M = await import('../js/saude/motor.js');
  P.startPersonal(); D.daConsentimento();
  D.registra('dor-pelvica', { intensidade: 6 });
  const acha = () => D.proximasPerguntas([], { max: 12 }).find((x) => x.k === 'sinais_dor');
  const q = acha(); assert.ok(q, 'a pergunta de sinais aparece para a dor');
  D.salvaRespostas([{ q, v: [] }]);
  let an = D.ve();
  assert.ok(!an.alertas.some((a) => a.nivel === 'emergencia'), 'nenhum sinal: sem 192');
  const r = D.estado().registros.find((x) => x.sintoma === 'dor-pelvica');
  assert.equal(r.respostas.subita, 'não'); assert.equal(r.respostas.dor_ombro, 'não');
  assert.ok(!D.proximasPerguntas([], { max: 12 }).some((x) => ['subita', 'dor_ombro', 'tontura_sangue'].includes(x.k)), 'as perguntas já respondidas pela lista não voltam');
  assert.deepEqual(M.respostasVisiveis(r.respostas).map(([k]) => k), ['sinais_dor'], 'o resumo mostra só a lista, sem repetir cada sinal');
  // mudou: agora tem dor na ponta do ombro → emergência com o porquê
  const alt = D.alteraResposta('dor-pelvica', 'sinais_dor', ['Dor na ponta do ombro']);
  assert.ok(alt);
  an = D.ve();
  const em = an.alertas.find((a) => a.nivel === 'emergencia');
  assert.ok(em, 'sinal de alarme marcado → atendimento agora');
  assert.equal(em.titulo, 'Dor no pé da barriga com sinal de alarme');
  assert.ok(em.porque.some((p) => /ombro/.test(p)), 'explica por quê');
  alt.desfaz();
  assert.ok(!D.ve().alertas.some((a) => a.nivel === 'emergencia'), 'desfazer volta como estava');
  D.apagaTudo();
});
test('relatório: aviso de dor no pé da barriga não repete a observação "dor forte hoje"', () => {
  P.startPersonal(); D.daConsentimento();
  savePersonal2({ kind: 'saude', tipo: 'registro', sintoma: 'dor-pelvica', date: addDays(t, -1), intensidade: 8, status: 'presente', respostas: {} });
  savePersonal2({ kind: 'saude', tipo: 'registro', sintoma: 'dor-pelvica', date: t, intensidade: 9, status: 'presente', respostas: {} });
  const an = D.ve();
  assert.ok(an.alertas.some((a) => a.regra === 'pelve-subita' && a.nivel === 'hoje'));
  assert.ok(!an.observacoes.some((o) => o.id === 'dor-forte'));
  const R = D.relat();
  assert.equal(R.pontos.filter((p) => /dor forte/i.test(p.titulo)).length, 1);
  D.apagaTudo();
});
function savePersonal2(x) { return P.savePersonal(x); }
test('Meu ciclo + Minha saúde numa linha só: "Dor pélvica" do ciclo vira dor-pelvica; "não tive" fecha o sintoma; apagar volta no dia certo', () => {
  P.startPersonal();
  const ontem = addDays(t, -1);
  P.savePersonal({ id: 'cq1', kind: 'ciclo', date: ontem, sintomas: ['pelvica', 'cabeca'] });
  P.savePersonal({ id: 'cq2', kind: 'ciclo', date: t, sintomas: ['febre'], nega: ['cabeca'] });
  const R = D.estado().registros.filter((r) => r._cid === 'cq1' || r._cid === 'cq2');
  assert.ok(R.some((r) => r.sintoma === 'dor-pelvica' && r.date === ontem));
  assert.ok(R.some((r) => r.sintoma === 'dor-cabeca' && r.date === t && r.status === 'sumiu'), '"não tive" vira "passou"');
  assert.ok(D.ve(t).alertas.length, 'dor de ontem + febre de hoje: o motor cruza os dois dias');
  const pel = R.find((r) => r.sintoma === 'dor-pelvica');
  D.apagaRegistro(pel);
  assert.deepEqual(P.personal.items.find((x) => x.id === 'cq1').sintomas, ['cabeca'], 'apaga o sinal do ciclo pelo nome dele');
  P.removePersonal('cq1'); P.removePersonal('cq2');
});
