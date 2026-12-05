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
