// Fase 2 (app Android): canais, alarme em tela cheia, dados do widget, App Links e cadeado
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canalDe, ehNaHora, origem, separaAlarmes, montaWidget, rotaDeLink, CANAIS, pendentesTxt } from '../js/nativo-regras.js';
import { segueLivre } from '../js/cadeado.js';

test('cada aviso cai no canal certo (Lembretes, Agenda, Social, Novidades)', () => {
  assert.deepEqual(CANAIS.map((c) => c.name), ['Lembretes', 'Agenda', 'Social', 'Novidades']);
  assert.equal(canalDe({ kind: 'reminders', tag: 'rem-1' }), 'lembra-lembretes');
  assert.equal(canalDe({ kind: 'daily', tag: 'daily-morning' }), 'lembra-agenda');
  assert.equal(canalDe({ tag: 'p-manha' }), 'lembra-agenda');
  assert.equal(canalDe({ tag: 'parc-abc' }), 'lembra-social');
  assert.equal(canalDe({ tag: 'meta-equipe' }), 'lembra-social');
  assert.equal(canalDe({ tag: 'p-xyz' }), 'lembra-lembretes');
});

test('só o aviso "na hora" vira alarme, e só se a pessoa ligou', () => {
  const trab = { id: 'r_ev1_0_202612101430_henrique', at: 1, title: 'Agora: Reunião', url: './#/e/ev1' };
  const antes = { id: 'r_ev1_30_202612101430_henrique', at: 0, title: 'Daqui a 30 min', url: './#/e/ev1' };
  const pess = { id: 'p-abc-2026-12-10-m0', at: 2, title: 'Dentista', url: './#/p/abc/2026-12-10' };
  assert.ok(ehNaHora(trab) && ehNaHora(pess) && !ehNaHora(antes));
  assert.deepEqual(origem(pess), { p: 'abc', d: '2026-12-10' });
  const desl = separaAlarmes([trab, antes, pess], false);
  assert.equal(desl.alarmes.length, 0); assert.equal(desl.locais.length, 3);
  const lig = separaAlarmes([trab, antes, pess], true);
  assert.deepEqual(lig.alarmes.map((a) => a.ev), ['ev1', 'p:abc']);
  assert.equal(lig.alarmes[1].data, '2026-12-10');
  assert.deepEqual(lig.locais, [antes]);
});

test('widget: dias separados, em ordem, dia todo primeiro e remédio sem o nome', () => {
  const dias = ['2026-12-09', '2026-12-10'];
  const d = montaWidget({
    dias,
    trabalho: [{ ev: { id: 'a', date: '2026-12-09', time: '15:00', title: 'Reunião', status: 'feito' }, cor: '#123456' }, { ev: { id: 'b', date: '2026-12-11', time: '09:00', title: 'Fora' } }],
    pessoal: [{ item: { id: 'x', title: 'Losartana 50mg', time: '08:00' }, date: '2026-12-09', done: false, discreto: true, rotulo: '💊 Seu remédio' }, { item: { id: 'y', title: 'Aniversário' }, date: '2026-12-09', done: false, cor: 'vermelho' }],
  });
  const h = d.dias['2026-12-09'];
  assert.deepEqual(h.map((i) => i.h), ['', '08:00', '15:00']);
  assert.equal(h[1].titulo, '💊 Seu remédio');
  assert.ok(!JSON.stringify(d).includes('Losartana'));
  assert.equal(h[0].cor, '#FF6B1A'); // cor inválida volta para a do app
  assert.equal(h[2].feito, true); assert.equal(h[2].url, '#/e/a');
  assert.equal(h[1].url, '#/p/x/2026-12-09');
  assert.deepEqual(d.dias['2026-12-10'], []);
  assert.equal(pendentesTxt(1), '1 pendente'); assert.equal(pendentesTxt(3), '3 pendentes');
});

test('App Links: convite e links com # abrem no app; senha nova e páginas do site ficam no navegador', () => {
  assert.equal(rotaDeLink('https://meulembra.com.br/#/amigo/abc123'), '#/amigo/abc123');
  assert.equal(rotaDeLink('https://meulembra.com.br/convite/#' + 'a'.repeat(32)), '#/convite/' + 'a'.repeat(32));
  assert.equal(rotaDeLink('https://meulembra.com.br/?utm_source=convite#/c/tok'), '#/c/tok');
  assert.equal(rotaDeLink('https://meulembra.com.br/'), '#/');
  assert.equal(rotaDeLink('https://meulembra.com.br/?senha=nova&email=x%40teste.local'), null);
  assert.equal(rotaDeLink('https://meulembra.com.br/privacidade/'), null);
  assert.equal(rotaDeLink('https://outro.com/#/amigo/x'), null);
});

test('cadeado: volta livre só se saiu há menos de 1 minuto e ainda está no tempo', () => {
  const agora = 1_000_000;
  assert.equal(segueLivre({ livreAte: agora + 1000, saiuEm: agora - 30e3, agora }), true);
  assert.equal(segueLivre({ livreAte: agora + 1000, saiuEm: agora - 90e3, agora }), false);
  assert.equal(segueLivre({ livreAte: agora - 1, saiuEm: agora - 1000, agora }), false);
  assert.equal(segueLivre({ livreAte: agora + 1000, saiuEm: 0, agora }), false);
});
