/* Lembra Intelligence ligado no app: repetição (só esta / as próximas), dose, convite, conflito e o que passa adiante.
   O motor recebe um retrato como o do adaptador do app (repetição já aberta nas próximas datas). Sem rede. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { criaSessao } from '../js/intel/sessao.js';
import { adaptadorMemoria } from '../js/intel/adaptador-memoria.js';
import { occursOn } from '../js/inicio-pessoal.js';

globalThis.fetch = async () => { throw new Error('rede proibida no teste'); };
const rel = { hoje: '2026-12-16', agoraMin: 16 * 60, agora: Date.parse('2026-12-16T16:00:00-03:00') };
const academia = ['2026-12-17', '2026-12-24', '2026-12-31'].map((data) => ({ id: 'ev_acad', titulo: 'Academia', data, inicio: 7 * 60, fim: 8 * 60, serie: true, versao: 1 }));
function sessao(dados) {
  const ad = adaptadorMemoria({ conta: 'A' });
  return criaSessao({ conta: 'A', relogio: () => rel, dados: () => ({ eventos: [], financas: [], doses: [], contatos: [], ...dados }), adaptador: ad, modelo: null, sugestoesAtivas: () => true });
}

test('repetição: "só esta" pula a data; "até" encerra', () => {
  const it = { date: '2026-12-03', repeat: 'weekly', pula: ['2026-12-17'], until: '2026-12-30' };
  assert.equal(occursOn(it, '2026-12-10'), true);
  assert.equal(occursOn(it, '2026-12-17'), false);
  assert.equal(occursOn(it, '2026-12-24'), true);
  assert.equal(occursOn(it, '2026-12-31'), false);
});

test('apagar a academia de amanhã pergunta o escopo e guarda a data certa', async () => {
  const s = sessao({ eventos: academia });
  const r = await s.enviar('apaga a academia de amanhã');
  assert.match(r.texto || '', /se repete/);
  const r2 = await s.enviar('só esta');
  assert.ok(r2.cartao, 'mostra a prévia');
  const it = s.rascunho.itens[0];
  assert.equal(it.tipo, 'excluir'); assert.equal(it.escopo, 'ocorrencia');
  assert.equal(it.alvos[0].id, 'ev_acad'); assert.equal(it.alvos[0].data, '2026-12-17');
});

test('apagar a academia de quinta que vem (24/12) usa essa data, não a primeira', async () => {
  const s = sessao({ eventos: academia });
  await s.enviar('cancela a academia do dia 24');
  await s.enviar('as próximas');
  const it = s.rascunho.itens[0];
  assert.equal(it.escopo, 'futuras'); assert.equal(it.alvos[0].data, '2026-12-24');
});

test('dose: "tomei a losartana das 8" vira registro de dose com o alvo do remédio', async () => {
  const s = sessao({ doses: [{ id: 'r1|2026-12-16|08:00', remedio: 'Losartana', data: '2026-12-16', hora: 480, tomada: false, versao: 3 }], capacidades: ['agenda', 'doses'] });
  const r = await s.enviar('tomei a losartana das 8');
  assert.ok(r.cartao, r.texto);
  const it = s.rascunho.itens[0];
  assert.equal(it.tipo, 'dose'); assert.equal(it.alvoId, 'r1|2026-12-16|08:00');
});

test('convite: "convide a Ana para o cinema" usa o amigo do Lembra e o compromisso salvo', async () => {
  const s = sessao({ eventos: [{ id: 'ev_cine', titulo: 'Cinema', data: '2026-12-18', inicio: 19 * 60, fim: null, serie: false, versao: 1 }], contatos: [{ id: 'uid_ana', nome: 'Ana Souza' }], capacidades: ['agenda', 'convites'] });
  const r = await s.enviar('convide a Ana para o cinema');
  assert.ok(r.cartao, r.texto);
  const it = s.rascunho.itens[0];
  assert.equal(it.tipo, 'convite'); assert.equal(it.pessoas[0].contatoId, 'uid_ana'); assert.equal(it.alvos[0].id, 'ev_cine');
});

test('conflito: academia e reunião que se sobrepõem viram uma sugestão', () => {
  const s = sessao({ eventos: [academia[0], { id: 'ev_reu', titulo: 'Reunião', data: '2026-12-17', inicio: 7 * 60 + 30, fim: 9 * 60, serie: false, versao: 1 }] });
  const L = s.sugestoes();
  assert.equal(L.length, 1); assert.match(L[0].texto, /Reunião/);
});

test('conhecimento geral sai marcado como "fora" (o chat de antes pode responder)', async () => {
  const s = sessao({});
  const r = await s.enviar('me explica a capital da Noruega');
  assert.ok(r.fora || r.tipo === 'abster', JSON.stringify(r));
});

test('dose: "das 8" às 16h fica com a das 8 da manhã (a das 20h ainda não chegou)', async () => {
  const s = sessao({ doses: ['08:00', '20:00'].map((h) => ({ id: `r1|2026-12-16|${h}`, remedio: 'Losartana', data: '2026-12-16', hora: Number(h.slice(0, 2)) * 60, tomada: false, versao: 1 })) });
  await s.enviar('tomei a losartana das 8');
  assert.equal(s.rascunho?.itens[0]?.alvoId, 'r1|2026-12-16|08:00');
});

test('"quero sair hoje e gastar 350" não vira conta: o chat de antes responde (orçamento)', async () => {
  for (const q of ['quero sair hoje e gastar 350', 'posso gastar 200 no fim de semana?', 'será que dá pra comprar um tênis de 300 reais']) {
    const s = sessao({});
    const r = await s.enviar(q);
    assert.equal(r.tipo, 'abster', `${q} → ${JSON.stringify(r).slice(0, 200)}`);
    assert.equal(s.rascunho, null);
  }
  const s = sessao({});
  const r = await s.enviar('me lembra de pagar a conta de 350 amanhã');
  assert.ok(r.cartao, 'pedido de lembrete continua virando prévia');
});
