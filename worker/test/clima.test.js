/* Clima: previsão real da MET Norway (amostra do Rio, 07/12/2026), cidade pelo OpenStreetMap e alertas do INMET.
   Nenhuma chamada sai do teste: as respostas são simuladas, no formato real de cada fonte. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { normaliza, clima, alertasPara, dentro, cidadeDoNominatim, ufDe, uvReal, buscaCidade, limpaCache } from '../src/clima.js';

const MET = JSON.parse(fs.readFileSync(new URL('./fixtures/met-rio.json', import.meta.url)));
const AGORA = Date.parse('2026-12-07T09:50:00Z'); // 06:50 no Rio
const NOM = { address: { municipality: 'Rio de Janeiro', state: 'Rio de Janeiro', 'ISO3166-2-lvl4': 'BR-RJ', country: 'Brasil', country_code: 'br' } };

test('previsão: agora, próximas horas e dias no fuso da pessoa', () => {
  const n = normaliza(MET, { agora: AGORA, tz: -180 });
  assert.equal(n.atual.t, 22.1); assert.equal(n.atual.simbolo, 'lightrain'); assert.equal(n.atual.vento, 9); // 2,6 m/s ≈ 9 km/h
  assert.ok(n.atual.uv < 2, 'UV de céu limpo descontado pelas nuvens (99% de nuvens)');
  assert.ok(n.horas.length >= 24 && n.horas.every((h) => h.simbolo));
  const hoje = n.dias[0]; assert.equal(hoje.dia, '2026-12-07'); assert.ok(hoje.max >= 27 && hoje.min <= 23);
  assert.ok(n.dias.length >= 4); assert.ok(n.dias.some((d) => d.mm > 0));
  assert.equal(n.fonte, 'MET Norway');
  assert.equal(normaliza({}), null);
});
test('UV: céu limpo mantém, nublado reduz', () => { assert.equal(uvReal(10, 0), 10); assert.ok(uvReal(10, 100) < 3); assert.equal(uvReal(null, 50), null); });

test('cidade e sigla do estado', () => {
  assert.deepEqual(cidadeDoNominatim(NOM), { cidade: 'Rio de Janeiro', uf: 'RJ', estado: 'Rio de Janeiro', pais: 'BR' });
  assert.equal(cidadeDoNominatim({ address: { town: 'Paraty', state: 'Rio de Janeiro', country_code: 'br' } }).uf, 'RJ');
  for (const [e, u] of [['São Paulo', 'SP'], ['Minas Gerais', 'MG'], ['Bahia', 'BA'], ['Paraná', 'PR'], ['Pernambuco', 'PE'], ['Amazonas', 'AM'], ['Rio Grande do Sul', 'RS'], ['Distrito Federal', 'DF']]) assert.equal(ufDe(e), u, e);
  assert.equal(cidadeDoNominatim({ address: { state: 'X' } }), null);
});

const INMET = { hoje: [
  { id_aviso: 1, descricao: 'Chuvas Intensas', severidade: 'Perigo Potencial', data_inicio: '2026-12-07', hora_inicio: '06:00:00', data_fim: '2026-12-08', hora_fim: '10:00:00', municipios: 'Niterói - RJ (3303302), Rio de Janeiro - RJ (3304557), São Gonçalo - RJ (3304904)', riscos: ['Baixo risco de alagamentos.'], instrucoes: ['Em caso de rajadas de vento: não se abrigue debaixo de árvores.'] },
  { id_aviso: 2, descricao: 'Tempestade', severidade: 'Perigo', inicio: '2026-12-07T12:00:00.000-03:00', fim: '2026-12-07T23:00:00.000-03:00', municipios: 'Campinas - SP (3509502)', riscos: 'Risco de queda de árvores.' },
  { id_aviso: 3, descricao: 'Acumulado de Chuva', severidade: 'Grande Perigo', data_inicio: '2026-12-05', hora_inicio: '00:00:00', data_fim: '2026-12-06', hora_fim: '23:00:00', municipios: 'Rio de Janeiro - RJ (3304557)' },
  { id_aviso: 4, descricao: 'Vendaval', severidade: 'Perigo', data_inicio: '2026-12-07', hora_inicio: '10:00:00', data_fim: '2026-12-07', hora_fim: '22:00:00', municipios: '', poligono: [[-44, -23.2], [-42.8, -23.2], [-42.8, -22.5], [-44, -22.5]] },
] };
test('alertas: só os do lugar, que valem agora; vencidos somem; nível pela severidade oficial', () => {
  const a = alertasPara(INMET, { lat: -22.9, lon: -43.2, cidade: 'Rio de Janeiro', uf: 'RJ', agora: AGORA });
  assert.deepEqual(a.map((x) => [x.id, x.nivel]), [['4', 'laranja'], ['1', 'amarelo']]);
  assert.equal(a[1].evento, 'Chuvas Intensas'); assert.equal(a[1].fonte, 'INMET'); assert.match(a[1].instrucoes[0], /árvores/);
  assert.ok(a[1].fim > AGORA && a[1].inicio <= AGORA);
  assert.deepEqual(alertasPara(INMET, { lat: -23.55, lon: -46.63, cidade: 'São Paulo', uf: 'SP', agora: AGORA }), [], 'São Paulo: nenhum aviso do Rio nem de Campinas');
  assert.equal(alertasPara(INMET, { cidade: 'Campinas', uf: 'SP', agora: AGORA })[0].nivel, 'laranja');
  assert.deepEqual(alertasPara(null, {}), []);
  assert.equal(dentro(-22.9, -43.2, '-23.2,-44 -23.2,-42.8 -22.5,-42.8 -22.5,-44'), true);
  assert.equal(dentro(-10, -43.2, { type: 'Polygon', coordinates: [[[-44, -23.2], [-42.8, -23.2], [-42.8, -22.5], [-44, -22.5]]] }), false);
});

const resp = (j, ok = true, h = {}) => ({ ok, status: ok ? 200 : 503, json: async () => j, headers: { get: (k) => h[k] || null } });
test('rota /clima: junta tudo; INMET fora do ar = sem alerta (nunca inventa); previsão fora do ar = erro claro', async () => {
  const urls = [];
  const f = async (u, o) => { urls.push(u); assert.match(o.headers['User-Agent'], /^Lembra\//); if (u.includes('met.no')) return resp(MET); if (u.includes('nominatim')) return resp(NOM); throw new Error('INMET fora'); };
  const r = await clima({}, { lat: -22.9068, lon: -43.1729, tz: -180 }, f, AGORA);
  assert.equal(r.ok, true); assert.deepEqual(r.onde, { cidade: 'Rio de Janeiro', uf: 'RJ', estado: 'Rio de Janeiro', pais: 'BR' });
  assert.deepEqual(r.alertas, []); assert.equal(r.alertasOk, false);
  assert.ok(urls.some((u) => /lat=-22\.9\d&lon=-43\.1\d/.test(u)), 'ponto arredondado (~2 km) para a previsão');
  const r2 = await clima({}, { lat: -22.9068, lon: -43.1729 }, f, AGORA); assert.equal(r2.ok, true);
  assert.equal(urls.filter((u) => u.includes('met.no')).length, 1, 'a segunda vez vem do cache');
  const ruim = await clima({}, { lat: 10, lon: 20 }, async () => resp(null, false), AGORA);
  assert.equal(ruim.ok, false); assert.match(ruim.error, /previsão/);
  assert.equal((await clima({}, { lat: 'x', lon: 1 })).ok, false);
  limpaCache();
  const manual = await clima({}, { lat: -23.55, lon: -46.63, cidade: 'São Paulo', uf: 'sp' }, async (u) => { assert.ok(!u.includes('nominatim'), 'cidade escolhida: não pergunta ao OpenStreetMap'); return u.includes('met.no') ? resp(MET) : resp(INMET); }, AGORA);
  assert.deepEqual(manual.onde, { cidade: 'São Paulo', uf: 'SP' }); assert.equal(manual.alertasOk, true);
});
test('busca de cidade: só Brasil, sem repetir, ignora lixo', async () => {
  const f = async (u) => { assert.match(u, /countrycodes=br/); return resp([{ lat: '-19.9', lon: '-43.94', address: { city: 'Belo Horizonte', state: 'Minas Gerais', country_code: 'br' } }, { lat: '-19.91', lon: '-43.93', address: { city: 'Belo Horizonte', state: 'Minas Gerais', country_code: 'br' } }, { lat: 'x', address: {} }]); };
  assert.deepEqual(await buscaCidade('belo horizonte', f), [{ cidade: 'Belo Horizonte', uf: 'MG', estado: 'Minas Gerais', pais: 'BR', lat: -19.9, lon: -43.94 }]);
  assert.deepEqual(await buscaCidade('ab', f), []);
});
