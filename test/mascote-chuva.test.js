import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Lembra, pegaGuardaChuva, pivoDaMao, fechamentoDaMao } from '../js/lembra/vivo.js';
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
  assert.equal(a.angulo, .21);
});
test('cinema com chuva prevista não troca o céu atual nem abre o guarda-chuva antes da chuva', () => {
  const sug = { cat: 'cinema', fen: 'chuva' };
  assert.deepEqual(vestimenta({ k: 'parcial' }, sug).mao, { l: 'guardachuvaF', r: 'ingresso' });
  assert.deepEqual(vestimenta({ k: 'chuva' }, sug).mao, { l: 'guardachuva', r: 'ingresso' });
  assert.deepEqual(vestimenta({ k: 'tempestade' }, sug).mao, { l: 'guardachuvaVento', r: 'ingresso' });
  assert.equal(vestimenta({ k: 'parcial' }, null).mao.l, '');
});

test('uma mão em movimento leva o mesmo centro de pega a cada quadro', () => {
  for (const lado of ['l','r']) {
    let ultima;
    for (let i = 0; i <= 36; ++i) {
      const punho = { W: [120 + 4*i, 260 + 13 * Math.sin(i/7)], ang: -.8 + i / 70 };
      const pega = pegaGuardaChuva(punho, lado, 'aberto', .3, .3 + .1*Math.sin(i/5));
      assert.deepEqual({ x: pega.x, y: pega.y }, pivoDaMao(punho));
      if (ultima) assert.ok(pega.x > ultima.x, `a haste deve ir para a direita com o punho (${lado})`);
      assert.ok(Number.isFinite(pega.angulo) && Math.cos(pega.angulo) > 0);
      ultima = pega;
    }
  }
});
test('a pegada fecha por dedo e o movimento reduzido assenta a mão', () => {
  assert.deepEqual(fechamentoDaMao(0), { falanges: [0, 0, 0, 0], polegar: 0 });
  const meio = fechamentoDaMao(.18);
  for (let i = 1; i < meio.falanges.length; i++) assert.ok(meio.falanges[i] > meio.falanges[i-1]);
  assert.ok(meio.polegar > meio.falanges[0]);
  assert.deepEqual(fechamentoDaMao(.5), { falanges: [1, 1, 1, 1], polegar: 1 });
  assert.deepEqual(fechamentoDaMao(0, true), fechamentoDaMao(.5));
});
