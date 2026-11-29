/* Descobrir amigos e recompensas: sugestões por amigos em comum, busca por e-mail, perto de você (só a região),
   amigos próximos e o XP por convite (pago pelo servidor uma vez só, sem dar pra repetir removendo e adicionando). */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
const { handle } = await import('../src/index.js');
const kv = new Map();
const env = {
  CAL: { get: async (k, t) => (kv.has(k) ? (t === 'json' ? JSON.parse(kv.get(k)) : kv.get(k)) : null), put: async (k, v) => kv.set(k, v), delete: async (k) => kv.delete(k), scan: async (p) => [...kv.entries()].filter(([k]) => k.startsWith(p)) },
  TEAM: '[]', PROJECT_ID: 'demo', ALLOW_EMULATOR_TOKENS: '1', ALLOWED_ORIGINS: 'https://meulembra.com.br',
};
globalThis.fetch = async () => new Response(null, { status: 201 });
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const tok = (uid) => `${b64({ alg: 'none' })}.${b64({ email: `${uid}@teste.local`, user_id: uid, sub: uid, exp: Math.floor(Date.now() / 1000) + 3600 })}.`;
const call = async (path, uid, body = {}) => {
  const res = await handle(new Request(`https://w.dev${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://meulembra.com.br', Authorization: `Bearer ${tok(uid)}` }, body: JSON.stringify({ ws: '', ...body }) }), env);
  return { status: res.status, data: await res.json().catch(() => null) };
};
const H = (s) => createHash('sha256').update(s).digest('hex');
const [ANA, BIA, CIC, DUD, TEO] = ['anaDesc00000001', 'biaDesc00000001', 'cicDesc00000001', 'dudDesc00000001', 'teoDesc00000001'];
const amigos = async (a, b) => { await call('/friends/request', a, { uid: b }); await call('/friends/request', b, { uid: a }); };

test('convite: conta nova que entra pelo link → +300 pra quem convidou, +100 pra quem chegou; não repete', async () => {
  await call('/friends/card', ANA, { name: 'Ana Souza', since: Date.now() - 90 * 864e5 });
  const { token } = (await call('/friends/link', ANA)).data;
  await call('/friends/card', BIA, { name: 'Bia Lima', since: Date.now() });
  const o = (await call('/friends/open', BIA, { token })).data;
  assert.equal(o.premio, 100, 'avisa a quem chegou que ganha as boas-vindas');
  await call('/friends/answer', BIA, { from: ANA, ok: true });
  const pa = (await call('/friends/list', ANA)).data.premios, pb = (await call('/friends/list', BIA)).data.premios;
  assert.deepEqual(pa.map((x) => x.xp).sort(), [300, 40]);
  assert.deepEqual(pb.map((x) => x.xp).sort(), [100, 40]);
  assert.match(pa.find((x) => x.xp === 300).why, /Bia entrou no Lembra pelo seu convite/);
  // remover e adicionar de novo não paga de novo
  await call('/friends/remove', ANA, { uid: BIA });
  await amigos(ANA, BIA);
  assert.equal((await call('/friends/list', ANA)).data.premios.length, 2, 'sem XP repetido');
});

test('conta antiga que abre o convite não conta como "trazida" (só a amizade), mesmo mandando data falsa', async () => {
  kv.set(`known:u${CIC}`, String(Date.now() - 400 * 864e5)); // o servidor viu essa conta há 400 dias
  await call('/friends/card', CIC, { name: 'Cic', since: Date.now() }); // o app diz "conta nova": não vale
  const { token } = (await call('/friends/link', ANA)).data;
  const o = (await call('/friends/open', CIC, { token, since: Date.now() })).data;
  assert.equal(o.premio, 0);
  await call('/friends/answer', CIC, { from: ANA, ok: true });
  assert.deepEqual((await call('/friends/list', CIC)).data.premios.map((x) => x.xp), [40]);
});

test('sugestões: amigos de amigos com o motivo; dispensar some; bloqueado nunca aparece', async () => {
  await call('/friends/card', DUD, { name: 'Dudu', since: 1 });
  await amigos(BIA, DUD); await amigos(CIC, DUD);
  const s = (await call('/friends/suggest', ANA)).data.rows;
  assert.equal(s[0].uid, DUD);
  assert.equal(s[0].mutuos, 2);
  assert.match(s[0].motivo, /2 amigos em comum/);
  await call('/friends/dismiss', ANA, { uid: DUD });
  assert.equal((await call('/friends/suggest', ANA)).data.rows.length, 0);
  // menor de idade não é sugerido para adulto
  await call('/friends/card', TEO, { name: 'Teo', teen: true });
  await amigos(BIA, TEO);
  assert.ok(!(await call('/friends/suggest', CIC)).data.rows.some((r) => r.uid === TEO));
});

test('achar pelo e-mail embaralhado; menor e quem desligou não são achados', async () => {
  const h = H(`lembra-mail:${DUD.toLowerCase()}@teste.local`); // o e-mail do login (o servidor calcula, não confia no app)
  await call('/friends/card', DUD, { name: 'Dudu', emailHash: H('lembra-mail:outra@teste.local') });
  const r = (await call('/friends/email', ANA, { hash: h })).data.row;
  assert.equal(r.uid, DUD); assert.equal(r.rel, 'nenhum');
  await call('/friends/card', DUD, { name: 'Dudu', emailHash: h, achavel: false });
  assert.equal((await call('/friends/email', ANA, { hash: h })).data.row, null);
  const ht = H(`lembra-mail:${TEO.toLowerCase()}@teste.local`);
  await call('/friends/card', TEO, { name: 'Teo', teen: true });
  assert.equal((await call('/friends/email', ANA, { hash: ht })).data.row, null);
  // ninguém se passa pelo e-mail de outra pessoa mandando o "embaralhado" dela
  assert.equal((await call('/friends/email', ANA, { hash: H('lembra-mail:outra@teste.local') })).data.row, null);
});

test('celular: quem desligou ou é menor não é achado; não dá pra tomar o número de outra conta; 1 número por conta', async () => {
  const [P1, P2, P3] = ['fon1Desc0000001', 'fon2Desc0000001', 'fon3Desc0000001'];
  const n1 = H('lembra:21999990001'), n2 = H('lembra:21999990002'), n3 = H('lembra:21999990003');
  await call('/friends/card', P1, { name: 'Paula', phoneHash: n1 });
  let quem = 0; // a busca por contatos tem limite por minuto: cada conferência usa uma conta diferente
  const acha = async (h) => (await call('/friends/contacts', `bus${++quem}Desc000001`, { hashes: [h] })).data.rows.map((r) => r.uid);
  assert.deepEqual(await acha(n1), [P1]);
  // outra conta tenta pegar o número da Paula: continua sendo da Paula
  await call('/friends/card', P2, { name: 'Paula Falsa', phoneHash: n1 });
  assert.deepEqual(await acha(n1), [P1]);
  // trocar de número solta o antigo (não dá pra "colecionar" números)
  await call('/friends/card', P2, { name: 'Pedro', phoneHash: n2 });
  await call('/friends/card', P2, { name: 'Pedro', phoneHash: n3 });
  assert.deepEqual(await acha(n2), []); assert.deepEqual(await acha(n3), [P2]);
  // desligou "me encontrem": some também pelo celular
  await call('/friends/card', P1, { name: 'Paula', phoneHash: n1, achavel: false });
  assert.deepEqual(await acha(n1), []);
  // menor de idade nunca é achado pelo celular
  await call('/friends/card', P3, { name: 'Lia', phoneHash: H('lembra:21999990009'), teen: true });
  assert.deepEqual(await acha(H('lembra:21999990009')), []);
  // a resposta nunca diz quem é menor
  assert.ok(!('teen' in (await call('/friends/public', ANA, { uid: P2 })).data.card));
});

test('denúncia: 1 pessoa denunciando 2 vezes não derruba o story; 2 amigas diferentes derrubam; quem não é amigo não denuncia', async () => {
  const [D1, D2, D3, D4] = ['den1Desc0000001', 'den2Desc0000001', 'den3Desc0000001', 'den4Desc0000001'];
  await amigos(D1, D2); await amigos(D1, D3);
  const id = (await call('/friends/story-post', D1, { photo: 'data:image/jpeg;base64,AAAA', caption: 'oi' })).data.id;
  const noAr = async () => (await call('/friends/stories', D2)).data.rows.some((r) => r.uid === D1 && r.stories.some((x) => x.id === id));
  await call('/friends/report', D2, { owner: D1, id, motivo: 'spam' });
  await call('/friends/report', D2, { owner: D1, id, motivo: 'spam' });
  assert.equal(await noAr(), true, 'a mesma pessoa duas vezes não conta como duas');
  await call('/friends/report', D4, { owner: D1, id, motivo: 'spam' }); // não é amiga: não vê, não denuncia
  assert.equal(await noAr(), true);
  assert.equal((await call('/friends/report', D2, { owner: 'x:y', id })).status, 400);
  await call('/friends/report', D3, { owner: D1, id, motivo: 'spam' });
  assert.equal(await noAr(), false, 'duas amigas diferentes: sai do ar');
  assert.equal(JSON.parse(kv.get('reports')).filter((r) => r.id === id).length, 2, 'fila sem denúncia repetida');
});

test('remover, bloquear e dispensar só aceitam código de conta válido (não criam lixo no banco)', async () => {
  for (const p of ['/friends/remove', '/friends/block', '/friends/dismiss']) assert.equal((await call(p, ANA, { uid: 'a:b' })).status, 400, p);
  assert.ok(![...kv.keys()].some((k) => k.endsWith(':a:b')));
});

test('menor de idade não recebe pedido de amizade de adulto desconhecido (só pelo convite dela)', async () => {
  const [T1, A1] = ['tee1Desc0000001', 'adu1Desc0000001'];
  await call('/friends/card', T1, { name: 'Bia', teen: true, hide: true });
  await call('/friends/card', A1, { name: 'Carlos' });
  assert.equal((await call('/friends/request', A1, { uid: T1 })).status, 403);
  // pelo link que a própria menor mandou, dá
  const { token } = (await call('/friends/link', T1)).data;
  await call('/friends/open', A1, { token });
  await call('/friends/answer', A1, { from: T1, ok: true });
  assert.ok((await call('/friends/list', A1)).data.friends.some((f) => f.uid === T1));
});

test('perto de você: até 100 km, do mais perto ao mais longe, amigos também; sem coordenadas; sem menores; desligar tira', async () => {
  await call('/friends/perto', DUD, { lat: -22.9035, lon: -43.2096 });   // ~0 km
  await call('/friends/perto', CIC, { lat: -22.95, lon: -43.6 });       // ~40 km (e amigo da Bia)
  await call('/friends/perto', BIA, { lat: -23.5, lon: -46.6 });        // São Paulo: ~350 km → fora
  const r = (await call('/friends/perto', ANA, { lat: -22.9068, lon: -43.1729 })).data.rows;
  const ids = r.map((x) => x.uid);
  assert.deepEqual(ids.filter((u) => [DUD, CIC, BIA].includes(u)), [DUD, CIC], 'ordem por distância; SP fica de fora');
  assert.match(r.find((x) => x.uid === DUD).motivo, /a menos de 2 km|a \d km/);
  assert.match(r.find((x) => x.uid === CIC).motivo, /~40 km|~35 km|~45 km/);
  assert.ok(!/-22\.9|-43\./.test(JSON.stringify(r)), 'nunca devolve coordenadas');
  // amigo também aparece (marcado como amigo)
  await amigos(ANA, DUD);
  const r2 = (await call('/friends/perto', ANA, { lat: -22.9068, lon: -43.1729 })).data.rows;
  assert.equal(r2[0].uid, DUD); assert.equal(r2[0].rel, 'amigo'); assert.match(r2[0].motivo, /^Amigo · /);
  assert.equal((await call('/friends/perto', TEO, { lat: -22.9, lon: -43.2 })).status, 403);
  await call('/friends/perto', DUD, { on: false });
  assert.ok(!(await call('/friends/perto', ANA, { lat: -22.9068, lon: -43.1729 })).data.rows.some((x) => x.uid === DUD));
});

test('amigos próximos: marcar e desmarcar; só amigos', async () => {
  await call('/friends/close', ANA, { uid: BIA, on: true });
  assert.equal((await call('/friends/list', ANA)).data.friends.find((f) => f.uid === BIA).close, true);
  assert.equal((await call('/friends/close', ANA, { uid: TEO, on: true })).status, 400);
  await call('/friends/close', ANA, { uid: BIA, on: false });
  assert.equal((await call('/friends/list', ANA)).data.friends.find((f) => f.uid === BIA).close, false);
});

test('excluir a conta (LGPD): cartão, celular/e-mail embaralhados, localização, amizades e stories somem', async () => {
  const [EX, AM] = ['excl1Desc000001', 'excl2Desc000001'];
  const tel = H('lembra:21988887777');
  await call('/friends/card', EX, { name: 'Sai Daqui', phoneHash: tel });
  await amigos(EX, AM);
  await call('/friends/perto', EX, { lat: -22.9, lon: -43.2 });
  const sid = (await call('/friends/story-post', EX, { photo: 'data:image/jpeg;base64,AAAA' })).data.id;
  const mh = H(`lembra-mail:${EX.toLowerCase()}@teste.local`);
  assert.equal(kv.get(`phash:${tel}`), EX); assert.equal(kv.get(`mhash:${mh}`), EX); assert.ok(kv.has(`geop:${EX}`)); assert.ok(kv.has(`storyimg:${sid}`));
  assert.equal((await call('/account/delete', EX)).status, 200);
  for (const k of [`card:${EX}`, `phash:${tel}`, `mhash:${mh}`, `geop:${EX}`, `storyimg:${sid}`, `stories:${EX}`, `friends:${EX}`, `known:u${EX}`]) assert.equal(kv.has(k), false, `${k} apagado`);
  assert.ok(!JSON.parse(kv.get(`friends:${AM}`) || '[]').includes(EX), 'some da lista de amigos de quem era amigo');
  assert.ok(![...kv.entries()].some(([k, v]) => k.startsWith('geo1:') && JSON.parse(v).includes(EX)), 'some do "Perto de você"');
  // ninguém mais acha a conta pelo celular
  assert.deepEqual((await call('/friends/contacts', 'exclBusca000001', { hashes: [tel] })).data.rows, []);
});
