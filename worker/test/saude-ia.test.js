import { test } from 'node:test';
import assert from 'node:assert/strict';
import { saudeIa, resumoSeguro } from '../src/saude-ia.js';
test('resumo pseudonimizado: só catálogo, marcas e dias (sem nome, e-mail, data ou texto livre)', () => {
  const r = resumoSeguro({ nome: 'Ana Souza', email: 'a@b.com', uid: 'xyz', sintomas: [{ nome: 'Cólica <b>x</b>', marcas: ['piorou', 'hack'], dias: 2, date: '2026-12-05', nota: 'segredo' }] });
  assert.equal(r, 'Cólica x (piorou), há 2 dia(s)');
  assert.doesNotMatch(r, /Ana|a@b|xyz|2026|segredo|hack/);
});
test('resposta da IA que parece diagnóstico ou ordem é descartada', async () => {
  const env = (t) => ({ AI: { run: async () => ({ response: t }) } });
  assert.equal((await saudeIa(env('Você tem uma infecção, tome antibiótico.'), { sintomas: [{ nome: 'Febre', dias: 1 }] })).texto, '');
  assert.equal((await saudeIa(env('Pare de usar a pílula.'), { sintomas: [{ nome: 'Febre', dias: 1 }] })).texto, '');
  assert.equal((await saudeIa(env('Que bom que você anotou tudo. Cuide-se com carinho.'), { sintomas: [{ nome: 'Febre', dias: 1 }] })).texto, 'Que bom que você anotou tudo. Cuide-se com carinho.');
});
test('sem IA ou sem sintomas: volta vazio (o app usa a frase do motor)', async () => {
  assert.equal((await saudeIa({}, { sintomas: [{ nome: 'Febre', dias: 1 }] })).texto, '');
  assert.equal((await saudeIa({ AI: { run: async () => { throw new Error('caiu'); } } }, { sintomas: [{ nome: 'Febre', dias: 1 }] })).texto, '');
});

import { casoSeguro, entenderQuadro } from '../src/saude-ia.js';
test('entender: o caso que vai para a IA não leva nome, datas nem texto livre', () => {
  const c = casoSeguro({ situacao: 'metodo', metodo: 'continua', sangra: 'pode-parar', nome: 'Ana Souza', uid: 'abc', sintomas: [{ nome: 'Escape fora da menstruação <b>x</b>', marcas: ['novo', 'hack'], dias: 2, intensidade: 3 }], observacoes: [{ titulo: 'Sangramento fora do esperado para o seu método', nivel: 'atencao', texto: 'em 05/12 ...' }] });
  assert.doesNotMatch(c, /Ana|abc|05\/12|hack|<b>/);
  assert.match(c, /continua/); assert.match(c, /Sangramento fora do esperado/);
});
test('entender: resposta com nome de doença ou remédio é descartada', async () => {
  const env = { AI: { run: async () => ({ response: 'Pode ser vaginose, use pomada.' }) } };
  assert.equal((await entenderQuadro(env, { situacao: 'natural', sintomas: [{ nome: 'Corrimento', dias: 1 }] })).texto, '');
  const ok = { AI: { run: async () => ({ response: 'Com a pílula contínua o esperado é não sangrar, por isso o escape chama atenção. Continue registrando e leve o resumo à consulta.' }) } };
  assert.match((await entenderQuadro(ok, { situacao: 'metodo', metodo: 'continua', sintomas: [{ nome: 'Escape', dias: 1 }] })).texto, /pílula contínua/);
});
