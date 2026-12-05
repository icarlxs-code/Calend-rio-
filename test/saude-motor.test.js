import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analisa, perfilReprodutivo, analiseTemporal, investigacao, seguranca, correlacoes, relatorio, buscaSintomas, episodios, ativosEm, catalogo } from '../js/saude/motor.js';
import { REGRAS, FONTES } from '../js/saude/regras-clinicas.js';

const H = '2026-12-05';
const reg = (sintoma, date, extra = {}) => ({ id: `${sintoma}-${date}`, tipo: 'registro', sintoma, date, status: 'presente', ...extra });

test('catálogo: 20 categorias, ids únicos, perguntas existentes e ligação ao HPO', () => {
  assert.equal(catalogo.categorias.length, 20);
  const ids = catalogo.sintomas.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const s of catalogo.sintomas) { assert.ok(catalogo.conjuntos[s.q], `conjunto ${s.q} de ${s.id}`); if (s.hpo) assert.ok(catalogo.hpo[s.hpo], `termo ${s.hpo}`); }
  for (const L of Object.values(catalogo.conjuntos)) for (const k of L) assert.ok(catalogo.perguntas[k], `pergunta ${k}`);
  assert.ok(catalogo.sintomas.filter((s) => s.hpo).length >= 70);
  assert.match(catalogo.fonte.versao, /^\d{4}-\d{2}-\d{2}$/);
});
test('busca por sinônimo em português e pelo termo do HPO', () => {
  assert.equal(buscaSintomas('cefaleia')[0].id, 'dor-cabeca');
  assert.equal(buscaSintomas('headache')[0].id, 'dor-cabeca');
  assert.equal(buscaSintomas('xixi com sangue')[0].id, 'sangue-urina');
});
test('regras: toda regra tem fonte oficial, versão e status de validação pendente', () => {
  for (const r of REGRAS) { assert.ok(r.fontes.length); for (const f of r.fontes) assert.ok(FONTES[f]?.url?.startsWith('https://'), f); assert.ok(r.versao); assert.equal(r.validacao.status, 'aguardando-validacao-clinica'); }
});

/* 1-7: perfis */
test('1. perfil que menstrua (natural)', () => { const p = perfilReprodutivo({ perfil: { situacao: 'natural' } }, H); assert.equal(p.sangraEsperado, 'normal'); assert.equal(p.metodo, null); });
test('2. perfil que não menstrua (menopausa)', () => { const p = perfilReprodutivo({ perfil: { situacao: 'menopausa' } }, H); assert.equal(p.sangraEsperado, 'nao'); });
test('3. implante: validade pela data de inserção e pendência sem data', () => {
  const p = perfilReprodutivo({ metodos: [{ metodo: 'implante', insercao: '2024-01-10' }] }, H);
  assert.equal(p.sangraEsperado, 'pode-parar'); const r = p.datas.find((d) => d.k === 'retirada'); assert.equal(r.data, '2027-01-10');
  assert.ok(perfilReprodutivo({ metodos: [{ metodo: 'implante' }] }, H).pendencias.some((x) => x.campo === 'insercao'));
});
test('4. DIU hormonal com retirada informada vale a informada', () => {
  const p = perfilReprodutivo({ metodos: [{ metodo: 'siu', insercao: '2022-03-01', retiradaPrevista: '2030-03-01' }] }, H);
  assert.equal(p.datas.find((d) => d.k === 'retirada').data, '2030-03-01');
});
test('5. injeção mensal: próxima pela última aplicação + intervalo PRESCRITO (sem presumir)', () => {
  const sem = perfilReprodutivo({ metodos: [{ metodo: 'inj-mensal', ultimaAplicacao: '2026-11-10' }] }, H);
  assert.ok(sem.pendencias.some((x) => x.campo === 'intervaloDias')); assert.ok(!sem.datas.some((d) => d.k === 'proximaAplicacao'));
  const com = perfilReprodutivo({ metodos: [{ metodo: 'inj-mensal', ultimaAplicacao: '2026-11-01', intervaloDias: 30 }] }, H);
  const d = com.datas.find((x) => x.k === 'proximaAplicacao'); assert.equal(d.data, '2026-12-01'); assert.equal(d.atraso, 4);
});
test('6. injeção trimestral', () => { const p = perfilReprodutivo({ metodos: [{ metodo: 'inj-tri', ultimaAplicacao: '2026-10-01', intervaloDias: 90 }] }, H); assert.equal(p.datas[0].data, '2026-12-30'); assert.equal(p.sangraEsperado, 'pode-parar'); });
test('7. pílula contínua: esquecimentos dos últimos 30 dias', () => {
  const p = perfilReprodutivo({ metodos: [{ metodo: 'continua', inicio: '2026-01-01', esquecimentos: ['2026-11-20', '2026-12-01', '2026-09-01'] }] }, H);
  assert.equal(p.datas.find((d) => d.k === 'esquecimentos').n, 2); assert.equal(p.sangraEsperado, 'pode-parar');
});

/* 8-12: sintomas e evolução */
test('8. registro de sintoma vira ativo e novo', () => { const t = analiseTemporal({ registros: [reg('dor-cabeca', H, { intensidade: 5 })] }, H); assert.deepEqual(t[0].marcas, ['novo']); assert.ok(ativosEm([reg('dor-cabeca', H)], H).has('dor-cabeca')); });
test('9. vários sintomas no mesmo dia e correlação (sem causa)', () => {
  const R = ['2026-11-20', '2026-11-28', H].flatMap((d) => [reg('dor-pelvica', d), reg('corrimento-odor', d)]);
  const c = correlacoes(R); assert.equal(c[0].juntos, 3); assert.match(c[0].txt, /apareceram juntos/);
});
test('10. alteração de intensidade: piorou e melhorou', () => {
  assert.ok(analiseTemporal({ registros: [reg('colica', '2026-12-04', { intensidade: 3 }), reg('colica', H, { intensidade: 7 })] }, H)[0].marcas.includes('piorou'));
  assert.ok(analiseTemporal({ registros: [reg('colica', '2026-12-04', { intensidade: 8 }), reg('colica', H, { intensidade: 4 })] }, H)[0].marcas.includes('melhorou'));
});
test('11. desaparecimento de sintoma', () => {
  const R = [reg('coceira-intima', '2026-12-02'), reg('coceira-intima', '2026-12-04', { status: 'sumiu' })];
  const t = analiseTemporal({ registros: R }, H)[0]; assert.ok(t.marcas.includes('sumiu')); assert.equal(t.aberto, false); assert.ok(!ativosEm(R, H).has('coceira-intima'));
});
test('12. retorno de sintoma e recorrência', () => {
  const R = [reg('dor-cabeca', '2026-10-01'), reg('dor-cabeca', '2026-10-02', { status: 'sumiu' }), reg('dor-cabeca', '2026-11-01'), reg('dor-cabeca', '2026-11-02', { status: 'sumiu' }), reg('dor-cabeca', H)];
  const t = analiseTemporal({ registros: R }, H)[0]; assert.ok(t.marcas.includes('voltou')); assert.ok(t.marcas.includes('recorrente')); assert.equal(t.episodios, 3);
});

/* 13: perguntas adaptativas */
test('13. perguntas adaptativas: poucas, urgentes antes, condicionais e sem repetir', () => {
  const est = { registros: [reg('corrimento-odor', H, { respostas: { cor: 'Acinzentado' } })] };
  const P = investigacao(est, H);
  assert.ok(P.length <= 3); assert.ok(!P.some((q) => q.k === 'cor'), 'cor já respondida'); assert.ok(!P.some((q) => q.k === 'odor_pos'), 'condicional sem a resposta-gatilho');
  assert.equal(P[0].k, 'dor_pelvica', 'pergunta de segurança primeiro');
  const mem = { perguntas: Object.fromEntries(P.map((q) => [q.chave, H])) };
  const P2 = investigacao({ ...est, memoria: mem }, H); assert.ok(P2.every((q) => !P.some((x) => x.chave === q.chave)), 'não repete as já feitas');
  const P3 = investigacao({ registros: [reg('corrimento-odor', H, { respostas: { odor: 'sim', cor: 'Acinzentado', consistencia: 'Cremoso' } })], memoria: mem }, H);
  assert.ok(P3.some((q) => q.k === 'odor_pos') || P3.length === 3);
});
test('13b. seguimento: sintoma de ontem pergunta "e hoje?"', () => {
  const P = investigacao({ registros: [reg('dor-cabeca', '2026-12-04')] }, H);
  assert.equal(P[0].tipo, 'seguimento'); assert.match(P[0].t, /Ontem você contou/);
});

/* 18: segurança */
test('18. sinais de alerta: emergência interrompe perguntas não essenciais', () => {
  const est = { registros: [reg('dor-pelvica', H, { respostas: { subita: 'sim' } })] };
  const A = seguranca(est, H); assert.equal(A[0].nivel, 'emergencia'); assert.equal(A[0].regra, 'pelve-emergencia');
  assert.deepEqual(investigacao(est, H), []);
  assert.equal(analisa(est, H).comunicacao.humor, 'preocupado');
});
test('18b. gravidez + sangramento, febre + dor pélvica, crise emocional', () => {
  assert.ok(seguranca({ perfil: { situacao: 'gravidez' }, registros: [reg('sangramento-gravidez', H)] }, H).some((a) => a.regra === 'gravidez-dor-sangue'));
  assert.equal(seguranca({ registros: [reg('febre', H), reg('dor-pelvica', H)] }, H)[0].nivel, 'hoje');
  const c = seguranca({ registros: [reg('pensamentos-morte', H)] }, H)[0]; assert.equal(c.regra, 'crise-emocional'); assert.match(c.msg, /188/);
});
test('18c. sem sinal de alerta, nenhuma mensagem tranquiliza sobre doença', () => {
  const an = analisa({ registros: [reg('dor-cabeca', H, { intensidade: 3 })] }, H);
  assert.equal(an.alertas.length, 0); assert.doesNotMatch(JSON.stringify(an.comunicacao), /não é nada|descart|normal, fique tranquila/i);
});

/* 16-17: comparação histórica e relatório */
test('16. comparação histórica por janelas (hoje, ontem, 3/7/30/90 dias)', () => {
  const R = [reg('insonia', H), reg('insonia', '2026-12-04'), reg('insonia', '2026-11-20'), reg('insonia', '2026-09-20')];
  const j = analiseTemporal({ registros: R }, H)[0].janelas; assert.deepEqual([j.hoje, j.ontem, j.d3, j.d7, j.d30, j.d90, j.total], [1, 1, 2, 2, 3, 4, 4]);
});
test('16b. relação de tempo com o método (não causa) e padrão perto da menstruação', () => {
  const t = analiseTemporal({ registros: [reg('dor-cabeca', '2026-11-25'), reg('dor-cabeca', '2026-10-27', { status: 'presente' })], metodos: [{ metodo: 'combinada', inicio: '2026-10-01' }], menstruacoes: ['2026-11-01', '2026-11-29'] }, H)[0];
  assert.match(t.aposMetodo.txt, /não quer dizer que um causou/); assert.equal(t.perto_menstruacao, 2);
});
test('17. relatório separa o que ela informou da análise e traz versões', () => {
  const R = relatorio({ metodos: [{ metodo: 'implante', insercao: '2025-01-01' }], eventos: [{ categoria: 'cirurgia', titulo: 'Retirada de cisto', data: '2024-05-10' }], meds: [{ nome: 'Ferro' }], registros: [reg('escape', H, { intensidade: 2, respostas: { dias_sangrando: 3 } })] }, H, { nome: 'Ana' });
  assert.ok(R.informado.metodo); assert.equal(R.informado.eventos[0].titulo, 'Retirada de cisto'); assert.equal(R.informado.registros[0].sintoma, 'Escape fora da menstruação');
  assert.ok(Array.isArray(R.analise.evolucao)); assert.match(R.aviso, /não é diagnóstico/); assert.ok(R.versoes.versaoRegras);
});
test('auditoria não guarda conteúdo íntimo', () => {
  const an = analisa({ registros: [reg('corrimento-odor', H, { nota: 'segredo' })] }, H);
  assert.doesNotMatch(JSON.stringify(an.auditoria), /corrimento|segredo/);
});
test('episódios: até 3 dias sem notícia ainda é o mesmo episódio', () => {
  const E = episodios([reg('acne', '2026-11-01'), reg('acne', '2026-11-03'), reg('acne', '2026-11-10')]).get('acne');
  assert.equal(E.length, 2); assert.equal(E[0].dias, 3);
});
