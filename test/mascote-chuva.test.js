import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Lembra, pegaGuardaChuva } from '../js/lembra/vivo.js';
import { vestimenta } from '../js/clima/contexto.js';

test('a haste acompanha a mesma palma que o rig desenha, dos dois lados', () => {
  const l = new Lembra();
  l.s.segura = { l: 'chuva', r: 'chuva' };
  for (let i = 0; i < 90; i++) {
    l.s.ext = { l: { d: Math.sin(i / 5) * .6, d2: .1 }, r: { d: Math.sin(i / 5) * .6, d2: .1 } };
    const p = l.passo(1 / 60);
    for (const lado of ['l', 'r']) {
      const b = p.braco[lado];
      const a = pegaGuardaChuva(b, lado, 'aberto', .3, 3);
      assert.ok(Math.abs(Math.hypot(a.x - b.W[0], a.y - b.W[1]) - 50) < 1e-8);
      assert.equal(Math.sign(a.angulo), lado === 'l' ? 1 : -1);
      assert.ok(Math.abs(a.angulo) <= .56 + 1e-8);
    }
  }
});
test('menos movimento elimina a inércia do guarda-chuva', () => {
  const b = { W: [4, 6], ang: Math.PI };
  const a = pegaGuardaChuva(b, 'l', 'aberto', .3, 3, true);
  assert.deepEqual(a, pegaGuardaChuva(b, 'l', 'aberto', .3, -3, true));
  assert.equal(a.angulo, .46);
});
test('cinema com chuva prevista não troca o céu atual nem abre o guarda-chuva antes da chuva', () => {
  const sug = { cat: 'cinema', fen: 'chuva' };
  assert.deepEqual(vestimenta({ k: 'parcial' }, sug).mao, { l: 'guardachuvaF', r: 'ingresso' });
  assert.deepEqual(vestimenta({ k: 'chuva' }, sug).mao, { l: 'guardachuva', r: 'ingresso' });
  assert.deepEqual(vestimenta({ k: 'tempestade' }, sug).mao, { l: 'guardachuvaVento', r: 'ingresso' });
  assert.equal(vestimenta({ k: 'parcial' }, null).mao.l, '');
});
