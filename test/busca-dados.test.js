import { test } from 'node:test';
import assert from 'node:assert/strict';
import { procura, textoResposta } from '../js/busca-dados.js';
import { ehConsulta } from '../js/intencao.js';
const I = [
  { onde: 'Financeiro', titulo: 'Renda', texto: 'entrada renda receber ganho', valor: 3900, repete: 'weekly', data: '2026-12-01' },
  { onde: 'Financeiro', titulo: 'Conta de luz', texto: 'conta pagar', valor: 142.3, repete: 'monthly', data: '2026-12-19' },
  { onde: 'Agenda', titulo: 'Dentista', data: '2026-12-18', hora: '15:00' },
];
test('de onde você tirou renda toda semana 3900 explica o item', () => {
  const q = 'De onde você tirou renda toda semana 3900';
  assert.equal(ehConsulta(q), true);
  const a = procura(q, I); assert.equal(a[0].titulo, 'Renda');
  assert.match(textoResposta(q, a), /Tirei do que está anotado[\s\S]*Renda\*\* · R\$ 3\.900,00 · toda semana/);
});
test('acha compromisso e não acha o que não existe', () => {
  assert.equal(procura('quando é o dentista?', I)[0].titulo, 'Dentista');
  assert.equal(procura('quando é a academia?', I).length, 0);
});
