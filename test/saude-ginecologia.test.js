/* Compêndio ginecológico avançado + Guia amplo de doenças ginecológicas: sinais de alarme nos 3 níveis
   (agora · mesmo dia · consulta programada), hipóteses ordenadas por risco e padrões que só aparecem com o tempo. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analisa, seguranca, relatorio, perfilReprodutivo, investigacao, catalogo } from '../js/saude/motor.js';
import { REGRAS, FONTES, GRUPOS } from '../js/saude/regras-clinicas.js';

const H = '2026-12-05';
const DIA = 864e5;
const d = (n) => new Date(Date.parse(H) + n * DIA).toISOString().slice(0, 10);
const reg = (sintoma, date, extra = {}) => ({ id: `${sintoma}-${date}`, tipo: 'registro', sintoma, date, status: 'presente', ...extra });
const regras = (est, opts) => seguranca(est, H, opts).map((a) => a.regra);

test('catálogo: sintomas e perguntas novos existem e os grupos só usam sintomas do catálogo', () => {
  const ids = new Set(catalogo.sintomas.map((s) => s.id));
  for (const s of ['nao-consegue-urinar', 'perda-controle-pernas', 'caroco-vulvar-doloroso', 'pele-vulvar-branca', 'barriga-inchando-estimulacao', 'saciedade-precoce', 'hematomas-faceis', 'sangramento-nariz']) assert.ok(ids.has(s), s);
  for (const L of Object.values(GRUPOS)) for (const s of L) assert.ok(ids.has(s), s);
  for (const r of REGRAS) for (const g of r.se) for (const it of g) if (it[0] === 's') assert.ok(ids.has(it.slice(2)), `${r.id}: ${it}`);
  assert.equal(catalogo.perguntas.sinais_dor.exp['Enjoo forte ou vômito'], 'vomito_junto');
  assert.ok(catalogo.conjuntos.dor.includes('dor_progressiva') && catalogo.conjuntos.sangramento.includes('sangra_relacao'));
});
test('toda regra nova tem fonte oficial (https) e hipóteses ordenadas', () => {
  for (const r of REGRAS) for (const f of r.fontes) assert.ok(FONTES[f]?.url?.startsWith('https://'), `${r.id}: ${f}`);
  for (const id of ['torcao-sinais', 'febre-pelve-vomito', 'dip-sinais', 'retencao-urinaria', 'cauda-equina', 'ferida-genital', 'sangramento-fora-hora', 'colica-limitante', 'dor-relacao', 'prolapso', 'materno-alerta']) {
    const r = REGRAS.find((x) => x.id === id); assert.ok(r, id); assert.ok(typeof r.possib === 'function' || r.possib.length, id);
  }
});

/* EMERGÊNCIA AGORA */
test('dor repentina e forte com vômito = possível torção: agora, com a torção como primeira hipótese', () => {
  const A = seguranca({ registros: [reg('dor-pelvica', H, { intensidade: 9, respostas: { subita: 'sim', vomito_junto: 'sim', local_dor: 'Pé da barriga, do lado direito' } })] }, H);
  assert.equal(A[0].regra, 'torcao-sinais'); assert.equal(A[0].nivel, 'emergencia');
  assert.match(A[0].possibilidades[0], /Torção do ovário/);
  assert.equal(A.filter((a) => /^(pelve|torcao)/.test(a.regra)).length, 1, 'a mesma dor não vira dois avisos');
  assert.ok(A[0].porque.some((p) => /vômito/.test(p)));
});
test('febre alta (39 °C) com dor no pé da barriga = agora; febre comum com dor = hoje', () => {
  assert.equal(seguranca({ registros: [reg('dor-pelvica', H, { intensidade: 6 }), reg('febre', H, { respostas: { temperatura: '39 °C ou mais' } })] }, H)[0].regra, 'febre-pelve-vomito');
  const A = seguranca({ registros: [reg('dor-pelvica', H, { intensidade: 5 }), reg('febre', H)] }, H);
  assert.equal(A[0].regra, 'febre-pelve'); assert.equal(A[0].nivel, 'hoje');
});
test('ACOG: absorvente a cada hora + falta de ar ou dor no peito = agora', () => {
  assert.equal(seguranca({ registros: [reg('sangramento-intenso', H, { respostas: { absorventes: 'sim' } }), reg('falta-ar', H)] }, H)[0].nivel, 'emergencia');
  assert.equal(seguranca({ registros: [reg('sangramento-intenso', H, { respostas: { absorventes: 'sim' } })] }, H)[0].regra, 'sangramento-forte', 'só o fluxo forte: hoje');
});
test('não conseguir urinar e perda de controle com fraqueza nas pernas = agora', () => {
  assert.deepEqual(regras({ registros: [reg('nao-consegue-urinar', H)] }), ['retencao-urinaria']);
  assert.equal(seguranca({ registros: [reg('perda-controle-pernas', H)] }, H)[0].nivel, 'emergencia');
});
test('estimulação ovariana: barriga inchando = hoje; com falta de ar = agora (um aviso só)', () => {
  assert.deepEqual(regras({ registros: [reg('barriga-inchando-estimulacao', H)] }), ['hiperestimulo']);
  assert.deepEqual(regras({ registros: [reg('barriga-inchando-estimulacao', H), reg('falta-ar', H)] }), ['hiperestimulo-grave']);
});
test('sinais maternos (CDC): grávida ou pós-parto com falta de ar = agora; febre no pós-parto = hoje', () => {
  assert.equal(seguranca({ perfil: { situacao: 'gravidez' }, registros: [reg('falta-ar', H)] }, H)[0].regra, 'materno-alerta');
  assert.equal(seguranca({ perfil: { situacao: 'posparto' }, registros: [reg('dor-cabeca', d(-1)), reg('dor-cabeca', H)] }, H)[0].regra, 'materno-alerta');
  assert.equal(seguranca({ perfil: { situacao: 'posparto' }, registros: [reg('febre', H)] }, H)[0].regra, 'materno-febre');
  assert.deepEqual(regras({ perfil: { situacao: 'natural' }, registros: [reg('falta-ar', H)] }), [], 'fora da gravidez, falta de ar sozinha não vira alerta materno');
});

/* MESMO DIA */
test('dor + corrimento + dor na relação = suspeita de DIP: hoje (e não repete a observação de dor e corrimento)', () => {
  const an = analisa({ registros: [reg('dor-pelvica', H, { intensidade: 5 }), reg('corrimento-amarelo-verde', H), reg('dor-relacao', H)] }, H);
  assert.equal(an.alertas[0].regra, 'dip-sinais'); assert.equal(an.alertas[0].nivel, 'hoje');
  assert.ok(!an.alertas.some((a) => a.regra === 'corrimento-alterado'), 'mesma família: fica o mais importante');
  assert.ok(!an.observacoes.some((o) => o.id === 'dor-e-corrimento'));
  assert.ok(an.alertas[0].porque.some((p) => /corrimento amarelo/.test(p)), 'o "por que" diz qual corrimento ela marcou');
});
test('calibração mantida: dor + corrimento sem terceiro sinal continua consulta, sem 192', () => {
  const an = analisa({ registros: [reg('dor-pelvica', H, { intensidade: 10 }), reg('corrimento-cinza', H)] }, H);
  assert.ok(!an.alertas.some((a) => a.nivel === 'emergencia' || a.regra === 'dip-sinais'));
  assert.ok(an.observacoes.some((o) => o.id === 'dor-e-corrimento'));
});
test('ferida ou bolha íntima = hoje; caroço dolorido na vulva = hoje', () => {
  const A = seguranca({ registros: [reg('ferida-intima', H)] }, H);
  assert.equal(A[0].regra, 'ferida-genital'); assert.equal(A[0].nivel, 'hoje'); assert.ok(A[0].possibilidades.some((p) => /Sífilis/.test(p)));
  assert.equal(seguranca({ registros: [reg('caroco-vulvar-doloroso', H)] }, H)[0].nivel, 'hoje');
});
test('corrimento na gravidez = hoje', () => {
  assert.equal(seguranca({ perfil: { situacao: 'gravidez' }, registros: [reg('corrimento-odor', H)] }, H)[0].nivel, 'hoje');
});

/* CONSULTA PROGRAMADA + hipóteses do corrimento pelo padrão */
test('corrimento: a hipótese que bate com o padrão vem primeiro, sem esconder as IST', () => {
  const p = (regs) => seguranca({ registros: regs.map((s) => reg(s, H)) }, H).find((a) => a.regra === 'corrimento-alterado').possibilidades;
  assert.match(p(['corrimento-cinza', 'corrimento-odor'])[0], /Vaginose/);
  assert.match(p(['corrimento-branco-grumoso', 'coceira-intima'])[0], /Candidíase/);
  assert.match(p(['corrimento-amarelo-verde', 'corrimento-odor', 'dor-urinar'])[0], /Tricomon/);
  for (const L of [['corrimento-cinza'], ['corrimento-branco-grumoso', 'coceira-intima']]) assert.ok(p(L).some((x) => /Clamídia/.test(x)));
});
test('sangramento depois da relação = consulta; depois da menopausa vira o aviso da menopausa', () => {
  assert.deepEqual(regras({ registros: [reg('sangramento-pos-relacao', H)] }), ['sangramento-fora-hora']);
  assert.deepEqual(regras({ registros: [reg('escape', H, { respostas: { sangra_relacao: 'sim' } })] }), ['sangramento-fora-hora']);
  assert.deepEqual(regras({ perfil: { situacao: 'menopausa' }, registros: [reg('sangramento-pos-relacao', H)] }), ['pos-menopausa']);
});
test('cólica que atrapalha, piora a cada mês ou não alivia = consulta; cólica comum não', () => {
  assert.deepEqual(regras({ registros: [reg('colica-forte', H)] }), ['colica-limitante']);
  assert.deepEqual(regras({ registros: [reg('colica', H, { respostas: { atrapalha: 'sim' } })] }), ['colica-limitante']);
  assert.deepEqual(regras({ registros: [reg('colica', H, { respostas: { dor_progressiva: 'Sim' } })] }), ['colica-limitante']);
  assert.deepEqual(regras({ registros: [reg('colica', H, { intensidade: 4 })] }), []);
});
test('dor na relação, peso na vagina e pele da vulva diferente = consulta', () => {
  assert.deepEqual(regras({ registros: [reg('dor-relacao', H)] }), ['dor-relacao']);
  assert.deepEqual(regras({ registros: [reg('peso-pelvico', H)] }), ['prolapso']);
  assert.deepEqual(regras({ registros: [reg('pele-vulvar-branca', H)] }), ['pele-vulvar']);
});

/* PADRÕES DE EVOLUÇÃO (o que ela foi anotando, cruzado com o ciclo) */
const obs = (est, opts = {}) => analisa(est, H, opts).observacoes;
test('corrimento com coceira 3 vezes em 12 meses = consulta (candidíase de repetição)', () => {
  const R = [d(-300), d(-150), d(-20)].flatMap((x) => [reg('corrimento-branco-grumoso', x), reg('coceira-intima', x)]);
  const o = obs({ registros: R }).find((x) => x.id === 'corrimento-volta');
  assert.ok(o); assert.equal(o.nivel, 'consulta'); assert.ok(o.possibilidades.some((p) => /Diabetes/.test(p))); assert.ok(o.fontes[0].url.startsWith('https://'));
  assert.ok(!obs({ registros: R.slice(2) }).some((x) => x.id === 'corrimento-volta'), 'duas vezes ainda não');
});
test('ardência ao urinar 2 vezes em 6 meses = consulta (infecção urinária de repetição)', () => {
  assert.ok(obs({ registros: [reg('dor-urinar', d(-120)), reg('dor-urinar', d(-10))] }).some((x) => x.id === 'urina-volta'));
});
test('cólica mais forte a cada ciclo (4 → 6 → 8) = consulta, com as datas de cada menstruação', () => {
  const periodos = [{ de: d(-60), ate: d(-56) }, { de: d(-32), ate: d(-28) }, { de: d(-4), ate: d(0) }];
  const R = [reg('colica', d(-59), { intensidade: 4 }), reg('colica', d(-31), { intensidade: 6 }), reg('colica', d(-3), { intensidade: 8 })];
  const o = obs({ registros: R }, { periodos }).find((x) => x.id === 'colica-piorando');
  assert.ok(o); assert.match(o.texto, /4, 6, 8/); assert.equal(o.base.length, 3);
  assert.ok(!obs({ registros: [R[0], R[2], reg('colica', d(-31), { intensidade: 9 })] }, { periodos }).some((x) => x.id === 'colica-piorando'), 'sem piora contínua, sem aviso');
});
test('cólica forte + dor na relação nos últimos 3 meses = conjunto que se investiga (endometriose)', () => {
  const o = obs({ registros: [reg('colica-forte', d(-40)), reg('dor-relacao', d(-12))] }).find((x) => x.id === 'dor-ciclica');
  assert.ok(o); assert.equal(o.possibilidades[0], 'Endometriose');
});
test('sem menstruar: 3 meses depois de ciclos regulares = consulta; com ciclos irregulares só aos 6 meses', () => {
  const reg28 = [{ de: d(-156), ate: d(-152) }, { de: d(-128), ate: d(-124) }, { de: d(-100), ate: d(-96) }];
  const o = obs({ registros: [] }, { periodos: reg28 }).find((x) => x.id === 'amenorreia');
  assert.ok(o); assert.equal(o.nivel, 'consulta'); assert.match(o.possibilidades[0], /Gravidez/); assert.match(o.texto, /não marcou/);
  const irr = [{ de: d(-190), ate: d(-186) }, { de: d(-150), ate: d(-146) }, { de: d(-125), ate: d(-121) }, { de: d(-100), ate: d(-96) }];
  const O = obs({ registros: [] }, { periodos: irr });
  assert.ok(!O.some((x) => x.id === 'amenorreia')); assert.ok(O.some((x) => x.id === 'atraso'));
});
test('ciclos acima de 35 dias se repetindo = consulta', () => {
  const P = [{ de: d(-130), ate: d(-126) }, { de: d(-88), ate: d(-84) }, { de: d(-46), ate: d(-42) }, { de: d(-4), ate: d(0) }];
  const o = obs({ registros: [] }, { periodos: P }).find((x) => x.id === 'ciclos-espacados');
  assert.ok(o); assert.match(o.possibilidades[0], /SOP/);
});
test('tentando engravidar: 7 meses aos 36 anos = avaliar; aos 30 ainda não; sem data vira pergunta', () => {
  const est = { perfil: { situacao: 'tentando', tentandoDesde: d(-215) }, registros: [] };
  assert.ok(obs(est, { idade: 36 }).some((x) => x.id === 'fertilidade'));
  assert.ok(!obs(est, { idade: 30 }).some((x) => x.id === 'fertilidade'));
  assert.ok(obs({ perfil: { situacao: 'tentando', tentandoDesde: d(-20) }, registros: [] }, { idade: 41 }).some((x) => x.id === 'fertilidade'));
  assert.ok(perfilReprodutivo({ perfil: { situacao: 'tentando' } }, H).pendencias.some((p) => p.campo === 'tentandoDesde'));
  assert.ok(investigacao({ perfil: { situacao: 'tentando' }, registros: [] }, H).some((q) => q.k === 'tentandoDesde'));
});
test('menopausa aos 42 = consulta (menopausa antes dos 45)', () => {
  const o = obs({ perfil: { situacao: 'menopausa' }, registros: [] }, { idade: 42 }).find((x) => x.id === 'menopausa-cedo');
  assert.ok(o); assert.match(o.titulo, /antes dos 45/);
  assert.ok(!obs({ perfil: { situacao: 'menopausa' }, registros: [] }, { idade: 52 }).some((x) => x.id === 'menopausa-cedo'));
});
test('barriga estufada há mais de 3 semanas, anotando de vez em quando = consulta', () => {
  const R = [-24, -20, -15, -9, -4, 0].map((n) => reg('estufamento', d(n)));
  const o = obs({ registros: R }).find((x) => x.id === 'distensao-persistente');
  assert.ok(o); assert.match(o.titulo, /3 semanas/);
  assert.ok(!obs({ registros: R.slice(3) }).some((x) => x.id === 'distensao-persistente'), 'há 9 dias ainda não');
});
test('marcar "sumiu" interrompe a contagem de persistência', () => {
  const R = [reg('estufamento', d(-30)), reg('estufamento', d(-24)), reg('estufamento', d(-20), { status: 'sumiu' }), reg('estufamento', d(-12)), reg('estufamento', d(-6)), reg('estufamento', H)];
  assert.ok(!obs({ registros: R }).some((x) => x.id === 'distensao-persistente'));
});
test('humor antes da menstruação em 2 ciclos, forte = consulta (o diário de 2 ciclos que se usa para avaliar TPM intensa)', () => {
  const menstruacoes = [d(-30), d(-2)];
  const R = [reg('irritabilidade', d(-35), { intensidade: 8 }), reg('irritabilidade', d(-6), { intensidade: 7 })];
  const O = obs({ registros: R }, { menstruacoes });
  const o = O.find((x) => x.id === 'humor-ciclo');
  assert.ok(o); assert.equal(o.nivel, 'consulta'); assert.ok(!O.some((x) => x.id === 'pre-menstrual:irritabilidade'), 'não repete a mesma coisa');
});
test('fluxo forte + manchas roxas = investigar coagulação; fluxo forte repetido + cansaço = anemia', () => {
  assert.ok(obs({ registros: [reg('sangramento-intenso', d(-30)), reg('hematomas-faceis', d(-3))] }).some((x) => x.id === 'fluxo-coagulacao'));
  const P = [{ de: d(-60), ate: d(-52) }, { de: d(-32), ate: d(-23) }];
  assert.ok(obs({ registros: [reg('cansaco', d(-2))] }, { periodos: P }).some((x) => x.id === 'fluxo-cansaco'));
  assert.ok(obs({ registros: [] }, { periodos: P }).some((x) => x.id === 'menstruacao-longa'));
});
test('ferida íntima há mais de 2 semanas e coceira há mais de 6 semanas = consulta', () => {
  assert.ok(obs({ registros: [reg('ferida-intima', d(-16)), reg('ferida-intima', d(-8)), reg('ferida-intima', H)] }).some((x) => x.id === 'ferida-nao-cicatriza'));
  assert.ok(obs({ registros: [-45, -36, -27, -18, -9, 0].map((n) => reg('coceira-intima', d(n))) }).some((x) => x.id === 'coceira-persistente'));
});
test('relatório leva as hipóteses ("o que investigar") junto de cada ponto de atenção', () => {
  const R = relatorio({ registros: [reg('ferida-intima', H)] }, H, { periodos: [] });
  const p = R.pontos.find((x) => x.titulo.startsWith('Ferida'));
  assert.ok(p.investigar.length >= 3);
});
test('nenhuma saída declara diagnóstico: hipóteses nunca vêm como certeza', () => {
  const an = analisa({ perfil: { situacao: 'tentando', tentandoDesde: d(-400) }, registros: [reg('dor-pelvica', H, { intensidade: 5 }), reg('corrimento-amarelo-verde', H), reg('dor-relacao', H), reg('estufamento', d(-25)), reg('estufamento', d(-15)), reg('estufamento', d(-5)), reg('estufamento', H)] }, H, { idade: 33 });
  const txt = JSON.stringify([an.alertas, an.observacoes]);
  assert.doesNotMatch(txt, /você tem (endometriose|candidíase|DIP|câncer|SOP)|diagnóstico (é|confirmado)/i);
});
