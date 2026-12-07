import './_base.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
const F = await import('../js/fichas.js');

test('fichas: reconhece o tipo pelo título (e barbearia para quem é tratado no masculino)', () => {
  const casos = { 'Manicure': 'unha', 'Pedicure e mão': 'unha', 'Cinema com a Ana': 'cinema', 'Massagem relaxante': 'massagem', 'Aniversário da Bia': 'aniversario', 'Dentista': 'dentista', 'Futebol de quinta': 'futebol', 'Entrevista de emprego': 'entrevista', 'Levar o Thor no veterinário': 'pet', 'Trocar óleo do carro': 'carro', 'Exame de sangue': 'exame', 'Limpeza de pele': 'estetica' };
  for (const [t, k] of Object.entries(casos)) assert.equal(F.detectaTipo(t, { pronome: 'f' })?.k, k, t);
  assert.equal(F.detectaTipo('Cortar o cabelo', { pronome: 'f' }).k, 'cabelo');
  assert.equal(F.detectaTipo('Cortar o cabelo', { pronome: 'm' }).k, 'barbeiro');
  assert.equal(F.detectaTipo('Fazer progressiva no cabelo', { pronome: 'm' }).k, 'cabelo');
  assert.equal(F.detectaTipo('Comprar pão'), null);
});

test('fichas: toda pergunta é opcional, valores fora da lista são descartados', () => {
  const r = F.limpaFicha('unha', { onde: 'Mãos', estilo: 'Francesinha', cor: '  nude  ', lixo: 1, outro: 'x' });
  assert.deepEqual(r, { tipo: 'unha', v: { onde: 'Mãos', estilo: 'Francesinha', cor: 'nude' } });
  assert.deepEqual(F.limpaFicha('unha', { onde: 'Joelho' }), { tipo: 'unha', v: {} });
  assert.equal(F.limpaFicha('naoexiste', {}), null);
});

test('fichas: avisos usam o que a pessoa respondeu, no gênero certo, e nunca deixam marcas de modelo', () => {
  const pools = F.TIPOS.flatMap((t) => Object.values(t.avisos || {}).flat());
  assert.ok(pools.length >= 250, `só ${pools.length} variações`);
  for (const t of F.TIPOS) {
    const v = {}; for (const c of t.campos) v[c.k] = c.tipo === 'multi' ? [c.ops[0]] : c.tipo === 'num' ? (c.min ?? 1) : c.tipo === 'um' ? c.ops[0] : 'teste';
    for (const pronome of ['m', 'f', 'n']) for (const st of Object.keys(t.avisos || {})) for (let d = 1; d <= 9; d++) {
      for (const vv of [v, {}]) {
        const r = F.avisoDaFicha({ id: 'p' + d, title: t.nome, date: `2026-12-0${d}`, time: '10:00', ficha: { tipo: t.k, v: vv } }, st, `2026-12-0${d}`, { pronome, hora: '10:00' });
        assert.ok(r && r.texto, `${t.k}/${st}`);
        assert.ok(!/[{}[\]]|undefined|null/.test(r.texto + (r.titulo || '')), `${t.k}/${st}: ${r.texto}`);
      }
    }
  }
  const it = { id: 'u1', title: 'Manicure', date: '2026-12-08', time: '14:00', ficha: { tipo: 'unha', v: { estilo: 'Francesinha' } } };
  const textos = new Set(); for (let d = 1; d <= 28; d++) textos.add(F.avisoDaFicha({ ...it, id: 'x' + d }, 'm30', '2026-12-08', { pronome: 'f' }).texto);
  assert.ok(textos.size >= 2, 'as frases variam');
  assert.match(F.avisoDaFicha({ ...it, ficha: { tipo: 'unha', v: {} } }, 'm0', '2026-12-08', { pronome: 'm' }).texto + F.avisoDaFicha({ ...it, id: 'z', ficha: { tipo: 'unha', v: {} } }, 'm0', '2026-12-08', { pronome: 'f' }).texto, /unha|Unha|rei|rainha|agora/);
});

test('fichas: cinema usa filme, cinema e com quem a pessoa vai', () => {
  const ci = { id: 'c1', title: 'Cinema', date: '2026-12-08', time: '20:00', ficha: { tipo: 'cinema', v: {} }, ingresso: { filme: 'Zootopia 2', local: 'Kinoplex Parque Shopping Campo Grande', sala: '5' } };
  const tudo = ['m60', 'm30', 'm0'].map((st) => F.avisoDaFicha(ci, st, '2026-12-08', { pronome: 'm', com: 'Ana' }).texto).join(' | ');
  assert.match(tudo, /Ana/);
  assert.match(tudo, /Zootopia 2|Kinoplex|filme|pipoca/);
  assert.deepEqual(F.genero('Bem-{g:vindo|vinda|vinde}', 'f'), 'Bem-vinda');
});
