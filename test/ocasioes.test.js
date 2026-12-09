import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ocasiao, comentario } from '../js/ocasioes.js';
test('estações usam o calendário local, incluindo a Páscoa móvel', () => {
  for (const [data,tema] of [['2026-12-17',''],['2026-12-18','natal'],['2026-12-26',''],['2026-12-31','virada'],['2027-01-01','virada'],['2026-04-05','pascoa'],['2027-03-28','pascoa']]) assert.equal(ocasiao(new Date(data+'T12:00:00')).tema,tema);
  assert.match(ocasiao(new Date(2026,10,18)).fala,/dois dias.*Consciência Negra/);
  assert.match(comentario('Cinema: Homem-Aranha'),/Homem-Aranha/);
});
import { consultaFeriado, atuacaoDoCompromisso } from '../js/ocasioes.js';
test('consulta atravessa o ano e encontra a sexta-feira móvel', () => {
  assert.match(consultaFeriado('Qual é o próximo feriado?',new Date(2026,11,30)),/Ano Novo/);
  assert.match(consultaFeriado('Quando é o próximo feriado nacional?',new Date(2027,2,23)),/Paixão de Cristo/);
  assert.match(ocasiao(new Date(2027,2,24)).fala,/dois dias.*Paixão/);
  assert.equal(consultaFeriado('agende uma viagem no feriado'), '');
});
test('a sequência tem três gestos diferentes e respeita assuntos sérios', () => {
  for (const titulo of ['Cinema','Estudar','Compras']) {
    for (const n of [0,.25,.5,.99]) assert.equal(new Set(atuacaoDoCompromisso(titulo,false,()=>n)).size,3);
  }
  assert.deepEqual(atuacaoDoCompromisso('Consulta',true),['sim','pisca']);
});
import { figurinoDoTitulo } from '../js/ocasioes.js';
test('a ocasião seleciona o figurino correspondente', () => {
  for(const [titulo,figurino] of [['Homem-Aranha','aranha'],['Os Vingadores','vingadores'],['Cortar o cabelo','corte'],['Manicure','manicure'],['Ir ao mercado','compras']]) assert.equal(figurinoDoTitulo(titulo),figurino);
  assert.equal(ocasiao(new Date(2027,10,20)).tema,'consciencia');
});
