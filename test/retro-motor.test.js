// Retrospectiva animada: dados (elegibilidade e casos-limite), plano (cenas condicionais e linha do tempo),
// tempo (curvas), som (determinismo e sincronia por construção). Só pessoas fictícias.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { montaDados, filtraPublico, maiorSequencia, classificaPerfil } from '../js/retro/dados.js';
import { planeja, linhaDoTempo, CENAS, TR } from '../js/retro/plano.js';
import { bezier, sai, mola, MOLAS, fmt, clamp } from '../js/retro/tempo.js';
import { renderizaSom, GER } from '../js/retro/som.js';
import { cartoes } from '../js/retro/motor.js';
import { PESSOAS, livro } from '../tools/retro/exemplos.mjs';

const ids = (p) => p.cenas.map((c) => c.id);

test('curvas: bezier e mola começam em 0 e terminam em 1', () => {
  for (const f of [sai, bezier(0.65, 0, 0.35, 1)]) { assert.ok(Math.abs(f(0)) < 1e-6); assert.ok(Math.abs(f(1) - 1) < 1e-6); }
  assert.ok(sai(0.5) > 0.5, 'saída desacelera');
  assert.equal(mola(0, MOLAS.assenta), 0);
  assert.ok(Math.abs(mola(3, MOLAS.assenta) - 1) < 0.01);
  assert.equal(fmt(1234567), '1.234.567');
  assert.equal(clamp(2), 1);
});

test('sequência: só dias seguidos do próprio ano, sem duplicatas', () => {
  assert.equal(maiorSequencia(['2026-01-01', '2026-01-02', '2026-01-02', '2026-01-03', '2026-01-05'], 2026), 3);
  assert.equal(maiorSequencia(['2025-12-31', '2026-01-01'], 2026), 1);
  assert.equal(maiorSequencia(['2026-02-28', '2026-03-01'], 2026), 2);
  assert.equal(maiorSequencia([], 2026), 0);
});

test('pessoa ativa: 13 cenas, 60–90 s, números vêm do livro-razão', () => {
  const d = montaDados(PESSOAS.camila), p = planeja(d);
  assert.equal(p.cenas.length, 13);
  assert.ok(p.dur >= 60 && p.dur <= 90, `duração ${p.dur}`);
  assert.equal(d.concluidas, Object.keys(PESSOAS.camila.ledger.x).length);
  assert.equal(d.meses.reduce((a, b) => a + b, 0), d.concluidas);
  assert.equal(ids(p)[0], 'abertura'); assert.equal(ids(p).at(-1), 'encerramento');
});

test('usuário novo: sem cenas sem amostra (nada inventado)', () => {
  const d = montaDados(PESSOAS.nova), p = planeja(d);
  assert.equal(d.mesTop, null); assert.equal(d.comunidade, null); assert.equal(d.taxa, null); assert.equal(d.habitos, null);
  for (const x of ['mes', 'comunidade', 'habitos', 'evolucao', 'perfil', 'prioridades']) assert.ok(!ids(p).includes(x), x);
  assert.ok(ids(p).includes('abertura') && ids(p).includes('encerramento'));
});

test('só agenda (zero conclusões): sem conquistas nem taxa', () => {
  const d = montaDados(PESSOAS.so_agenda), p = planeja(d);
  assert.equal(d.concluidas, null); assert.equal(d.taxa, null); assert.ok(!ids(p).includes('conquistas')); assert.ok(ids(p).includes('organizacao'));
});

test('nome longo e números enormes não quebram', () => {
  const d = montaDados(PESSOAS.intensa);
  assert.ok(d.nome.split(' ').length <= 3 && d.nome.length <= 40);
  assert.equal(fmt(d.compromissos), '1.234.567');
  assert.ok(cartoes(d).every((c) => c.v.length <= 12));
});

test('entradas inválidas viram vazio, nunca número falso', () => {
  const d = montaDados({ ano: 2026, nome: '', ledger: null, compromissos: -5, nivel: { ini: 'x', fim: NaN } });
  assert.equal(d.compromissos, null); assert.equal(d.concluidas, null); assert.equal(d.nivel, null); assert.equal(d.perfil, null); assert.equal(d.nome, null);
});

test('comunidade: só com amostra ≥ 100 e percentil de topo real', () => {
  const base = { ...PESSOAS.camila };
  assert.equal(montaDados({ ...base, comunidade: { percentil: 5, metrica: 'x', amostra: 40 } }).comunidade, null);
  assert.equal(montaDados({ ...base, comunidade: { percentil: 80, metrica: 'x', amostra: 5000 } }).comunidade, null);
  assert.equal(montaDados({ ...base, comunidade: null }).comunidade, null);
});

test('categoria personalizada recebe nome legível', () => {
  const d = montaDados({ ano: 2026, nome: 'Ana', ledger: livro({ conclusoes: 40, cats: { ceramica: 3, reuniao: 1 } }), compromissos: 40 });
  assert.ok(d.categorias.some((c) => c.nome === 'Ceramica'));
});

test('privacidade: categorias sensíveis saem do compartilhamento sem escolha explícita', () => {
  const d = montaDados(PESSOAS.camila);
  assert.ok(d.categorias.some((c) => c.sensivel), 'camila tem remédios');
  assert.ok(!filtraPublico(d, {}).categorias.some((c) => c.sensivel));
  assert.ok(filtraPublico(d, { sensiveis: true }).categorias.some((c) => c.sensivel));
});

test('perfil: regra verificável com motivo; nenhum perfil sem critério', () => {
  const p = classificaPerfil({ ofensiva: 45, concluidas: 10, compromissos: 10 });
  assert.equal(p.id, 'disciplinado'); assert.match(p.motivo, /45/);
  assert.equal(classificaPerfil({ ofensiva: 1, concluidas: 1, compromissos: 1, medidos: 0, taxa: null, nCategorias: 1, metas: 0, pausa: 0, antecedencia: null }), null);
});

test('plano: cenas se sobrepõem pela transição e cada som cai num beat da própria cena', () => {
  const p = planeja(montaDados(PESSOAS.camila));
  for (let i = 1; i < p.cenas.length; i++) assert.ok(Math.abs(p.cenas[i].ini - (p.cenas[i - 1].fim - TR)) < 1e-9);
  for (const q of p.cues) { const c = p.cenas.find((x) => x.id === q.cena); assert.ok(q.t >= c.ini - 1.2 && q.t <= c.fim + 0.01, `${q.cena} ${q.tipo} ${q.t}`); }
  const linhas = linhaDoTempo(p);
  assert.equal(linhas.length, p.cues.length);
  for (const l of linhas) { assert.equal(l.frame, Math.round(l.t * 60)); assert.ok(l.visual && l.som); }
});

test('plano: --so limita às cenas pedidas', () => {
  const p = planeja(montaDados(PESSOAS.camila), { so: ['abertura', 'organizacao', 'encerramento'] });
  assert.deepEqual(ids(p), ['abertura', 'organizacao', 'encerramento']);
});

test('todas as cenas têm cond, beats e duração', () => {
  for (const c of CENAS) { assert.equal(typeof c.cond, 'function'); assert.ok(c.dur > 3); assert.ok(Object.keys(c.b).length); }
});

test('som: determinístico, com a duração do vídeo e ataque no instante do evento', () => {
  const p = planeja(montaDados(PESSOAS.nova)), sr = 8000;
  const a = renderizaSom(p, sr), b = renderizaSom(p, sr);
  assert.equal(a.L.length, Math.ceil((p.dur + 0.5) * sr));
  assert.deepEqual(a.L.slice(0, 4000), b.L.slice(0, 4000));
  for (const t of ['impact', 'hit', 'pop', 'click']) {
    let s = 1; const x = GER[t](48000, () => ((s = (s * 16807) % 2147483647) / 2147483647), {});
    let pk = 0; for (const v of x) pk = Math.max(pk, Math.abs(v));
    let i = 0; while (Math.abs(x[i]) < pk * 0.1) i++;
    assert.ok(i / 48 <= 8, `${t}: ataque em ${i / 48} ms`);
  }
});
