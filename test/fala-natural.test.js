/* 4.0.2: frases ditas ao microfone viram o lembrete certo (título limpo, dia, hora e tipo) */
import './_base.js';
import test from 'node:test';
import assert from 'node:assert/strict';
const { parseQuick } = await import('../js/personal.js');
const { todayKey, addDays } = await import('../js/utils.js');
const t = todayKey();
test('frases do dia a dia', () => {
  const c = (f, o) => { const r = parseQuick(f); for (const [k, v] of Object.entries(o)) assert.equal(r[k], v, `${f} → ${k}: ${r[k]}`); };
  c('amanhã eu vou receber meu salário', { title: 'Receber meu salário', date: addDays(t, 1), cat: 'receber' });
  c('Amanhã eu vou receber meu salário pra anotar na agenda', { title: 'Receber meu salário', date: addDays(t, 1) });
  c('eu falei que amanhã eu recebo meu salário', { title: 'Receber meu salário', date: addDays(t, 1) });
  c('dia 20 pago o aluguel', { title: 'Pagar o aluguel', cat: 'pagar', repeat: 'monthly' });
  c('lembra de ligar pra mãe sexta', { title: 'Ligar pra mãe' });
  c('me lembra de tomar remédio às 8 da noite', { title: 'Tomar remédio', time: '20:00' });
  c('amanhã às duas da tarde médico', { title: 'Médico', date: addDays(t, 1), time: '14:00' });
  c('hoje à noite academia', { title: 'Academia', date: t, time: '20:00' });
  c('meio dia almoço com a Ana', { title: 'Almoço com a Ana', time: '12:00' });
  c('preciso comprar pão amanhã cedo', { title: 'Comprar pão', time: '08:00' });
  c('coloca na agenda reunião segunda que vem às 10', { title: 'Reunião', time: '10:00' });
  c('anota aí que sábado tem churrasco na casa do Pedro', { title: 'Churrasco na casa do Pedro' });
  c('café da manhã com a equipe sexta', { title: 'Café da manhã com a equipe' });
  c('boa tarde amanhã dentista', { title: 'Dentista', time: null });
  c('vou receber 1500 reais do cliente na sexta', { cat: 'receber', valor: 1500 });
  assert.equal(parseQuick('daqui a 2 horas tirar o bolo do forno').title, 'Tirar o bolo do forno');
  assert.ok(parseQuick('daqui a 2 horas tirar o bolo do forno').time);
});
