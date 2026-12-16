/* O app entende sozinho (sem IA) do jeito que as pessoas escrevem: 140 frases de verdade de vários estilos. */
import './_base.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FRASES, NOVAS } from './frases-pessoas.js';
const P = await import('../js/personal.js');
const { entende } = await import('../js/destino.js');
const { todayKey, addDays, fromKey } = await import('../js/utils.js');
const hoje = todayKey(), pad = (n) => String(n).padStart(2, '0');
const prox = (w, de = 0) => { for (let i = de; i < de + 8; i++) { const k = addDays(hoje, i); if (fromKey(k).getDay() === w) return k; } return null; };
const futMD = (md) => { const y = +hoje.slice(0, 4); const k = `${y}-${md}`; return k >= hoje ? k : `${y + 1}-${md}`; };
const diaN = (n) => { const d = fromKey(hoje); if (d.getDate() > n) { d.setDate(1); d.setMonth(d.getMonth() + 1); } d.setDate(n); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const datas = (e) => {
  if (e === 'hoje') return [hoje]; if (e === 'amanha') return [addDays(hoje, 1)];
  if (e.startsWith('+')) return [addDays(hoje, +e.slice(1))];
  if (e.startsWith('wd:')) return [prox(+e.slice(3)), prox(+e.slice(3), 1)];
  if (e.startsWith('dia:')) return [diaN(+e.slice(4))];
  if (e === 'mes+1') { const d = fromKey(hoje); d.setDate(1); d.setMonth(d.getMonth() + 1); return [`${d.getFullYear()}-${pad(d.getMonth() + 1)}`]; }
  return [futMD(e)];
};
const confere = (f, e) => {
  const q = P.parseQuick(f), erro = [];
  // "daqui a 2 horas" perto da meia-noite pode cair amanhã
  if (e.d && !datas(e.d).some((w) => q.date && q.date.startsWith(w)) && !(e.h?.startsWith('agora') && q.date === addDays(hoje, 1))) erro.push(`data ${q.date}`);
  if (e.h && (e.h.startsWith('agora') ? !q.time : q.time !== e.h)) erro.push(`hora ${q.time}`);
  if (e.r && q.repeat !== e.r) erro.push(`repete ${q.repeat}`);
  if (e.dias && JSON.stringify(q.dias) !== JSON.stringify(e.dias)) erro.push(`dias ${JSON.stringify(q.dias)}`);
  if (!q.title || /\b(amanh|hoje|\d{1,2}h\b|\d{1,2}hrs)/i.test(q.title)) erro.push(`título "${q.title}"`);
  return erro.length ? `${f} → ${erro.join('; ')}` : null;
};

test('100 frases de pessoas diferentes: dia, hora, repetição e título certos', () => {
  assert.deepEqual(FRASES.map(([f, e]) => confere(f, e)).filter(Boolean), []);
  assert.equal(FRASES.length, 100);
});

test('40 frases que não serviram de base para o ajuste também saem certas', () => {
  assert.deepEqual(NOVAS.map(([f, e]) => confere(f, e)).filter(Boolean), []);
});

test('pelo assistente, as 140 se resolvem no aparelho, com o dia', () => {
  const fora = [...FRASES, ...NOVAS].filter(([f, e]) => { const x = entende(f); return !x || (e.d && !x.data); }).map(([f]) => f);
  assert.deepEqual(fora, []);
});
