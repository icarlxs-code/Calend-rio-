import './_base.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
const C = await import('../js/conversa.js');
const H = '2026-12-14';
function roda(falas) {
  let c = C.nova(), r;
  const saida = [];
  for (const f of falas) { r = C.responde(c, f, H); saida.push(r); c = r.salvar ? C.confirmado(r.c, { ...r.salvar, id: 'x' }) : r.c; }
  return saida;
}
test('salário: pergunta a hora, o valor e se repete; salva certo', () => {
  const s = roda(['amanhã eu recebo meu salário', '14h', '3 mil', 'sim']);
  assert.match(s[0].fala, /Que horas/); assert.match(s[1].fala, /quanto vai receber/); assert.match(s[2].fala, /todo mês/);
  assert.deepEqual(s[3].salvar, { title: 'Receber meu salário', date: '2026-12-15', time: '14:00', repeat: 'monthly', cat: 'receber', valor: 3000, diaMes: 15 });
});
test('cinema: pede o dia e a hora; frase completa salva direto', () => {
  const s = roda(['vou pro cinema', 'sexta', 'às 19h30']);
  assert.match(s[0].fala, /Pra quando/); assert.equal(s[2].salvar.date, '2026-12-18'); assert.equal(s[2].salvar.time, '19:30');
  const d = roda(['vou pro cinema sábado às 20h']);
  assert.equal(d[0].salvar.date, '2026-12-19'); assert.equal(d[0].salvar.time, '20:00');
});
test('depois de salvar: corrige a hora, "sim" não vira item, cancela desfaz', () => {
  const s = roda(['lembra de ligar pra mãe sexta', '18', 'muda pra 19h']);
  assert.equal(s[2].atualizar.time, '19:00');
  const v = roda(['dia 20 pago o aluguel', 'sem horário', 'R$ 1.500', 'sim']);
  assert.equal(v[2].salvar.valor, 1500); assert.ok(!v[3].salvar); assert.match(v[3].fala, /Por nada/);
  const x = roda(['academia hoje', '8h', 'apaga']);
  assert.ok(x[2].desfazer);
});
test('pergunta vai para o assistente; resposta sem sentido não trava', () => {
  assert.ok(roda(['o que eu tenho amanhã?'])[0].perguntaAssistente);
  const s = roda(['dentista', 'quinta', 'blabla', 'blabla']);
  assert.equal(s[3].salvar.time, null);
});
