/* Eventos com amigos: convidar, aceitar, recusar, cancelar, o que fizeram juntos e evento na conversa. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
const { handle } = await import('../src/index.js');
const { makeSocial } = await import('../src/social.js');
const { limpaEvento, quando } = await import('../src/juntos.js');

const db = new DatabaseSync(':memory:');
const sql = { exec(s, ...p) { const st = db.prepare(s); const rows = /^\s*(select)/i.test(s) ? st.all(...p) : (st.run(...p), []); return { toArray: () => rows, one: () => rows[0] }; } };
const kv = new Map();
const env = {
  CAL: { get: async (k, t) => (kv.has(k) ? (t === 'json' ? JSON.parse(kv.get(k)) : kv.get(k)) : null), put: async (k, v) => kv.set(k, String(v)), delete: async (k) => kv.delete(k), scan: async (p) => [...kv.entries()].filter(([k]) => k.startsWith(p)), list: async () => ({ keys: [] }) },
  SOCIAL: makeSocial(sql), AVISA: () => {}, VISIVEL: () => false,
  TEAM: '[]', PROJECT_ID: 'demo', ALLOW_EMULATOR_TOKENS: '1', ALLOWED_ORIGINS: 'https://meulembra.com.br',
};
globalThis.fetch = async () => new Response(null, { status: 201 });
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const tok = (uid) => `${b64({ alg: 'none' })}.${b64({ email: `${uid}@teste.local`, user_id: uid, sub: uid, exp: Math.floor(Date.now() / 1000) + 3600 })}.`;
const call = async (path, uid, body = {}) => {
  const res = await handle(new Request(`https://w.dev${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://meulembra.com.br', Authorization: `Bearer ${tok(uid)}` }, body: JSON.stringify(body) }), env);
  return { status: res.status, data: await res.json().catch(() => null) };
};
const [ANA, BIA, CIC, DUDA] = ['ana', 'bia', 'cic', 'duda'].map((x) => `${x}Uid000000000001`);
const amizade = (a, b) => { for (const [x, y] of [[a, b], [b, a]]) kv.set(`friends:${x}`, JSON.stringify([...new Set([y, ...JSON.parse(kv.get(`friends:${x}`) || '[]')])])); };
const FOTO = 'data:image/jpeg;base64,' + Buffer.from('foto').toString('base64');
for (const [u, n] of [[ANA, 'Ana Souza'], [BIA, 'Bia Lima'], [CIC, 'Cic Reis'], [DUDA, 'Duda Dias']]) await call('/friends/card', u, { name: n, photo: FOTO });
amizade(ANA, BIA); amizade(ANA, CIC);
const amanha = new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10);
const EV = { id: 'p_cine1', title: 'Cinema: Duna', date: amanha, time: '20:00', cat: 'compromisso', ingresso: { filme: 'Duna', poster: 'https://ingresso-a.akamaihd.net/x.jpg', local: 'Kinoplex', sala: '4', qtd: 2 }, ficha: { tipo: 'cinema', v: {} }, note: 'segredo' };

test('limpaEvento: guarda só o essencial, recusa lixo', () => {
  const e = limpaEvento(EV);
  assert.equal(e.note, undefined, 'observação é de cada um');
  assert.equal(e.ingresso.sala, '4');
  assert.equal(limpaEvento({ id: 'x', title: '', date: amanha }), null);
  assert.equal(limpaEvento({ id: '../x', title: 'a', date: amanha }), null);
  assert.equal(limpaEvento({ ...EV, ingresso: { poster: 'https://mal.com/x.jpg' } }).ingresso.poster, '');
  assert.match(quando(e), /às 20h$/);
});

test('convidar: só amigos; quem não é amigo fica de fora; convidado recebe na lista', async () => {
  const r = await call('/friends/junto-convidar', ANA, { ev: EV, para: [BIA, DUDA, ANA] });
  assert.equal(r.status, 200);
  assert.deepEqual(r.data.pessoas.map((p) => p.uid).sort(), [ANA, BIA].sort(), 'Duda não é amiga; a própria Ana é a dona');
  const l = (await call('/friends/junto-lista', BIA)).data.eventos;
  assert.equal(l.length, 1); assert.equal(l[0].eu, 'pend'); assert.equal(l[0].ev.title, 'Cinema: Duna');
  assert.equal((await call('/friends/junto-lista', DUDA)).data.eventos.length, 0);
  assert.ok(kv.get(`rostok:${ANA}`), 'cria o link da foto para a notificação');
});

test('aceitar: dono vê "ok"; vira "feito junto"; estranho não responde', async () => {
  assert.equal((await call('/friends/junto-responder', DUDA, { owner: ANA, id: EV.id, ok: true })).status, 404);
  const r = await call('/friends/junto-responder', BIA, { owner: ANA, id: EV.id, ok: true });
  assert.equal(r.data.eu, 'ok');
  const dono = (await call('/friends/junto-lista', ANA)).data.eventos[0];
  assert.equal(dono.pessoas.find((p) => p.uid === BIA).st, 'ok');
  const com = (await call('/friends/junto-com', ANA, { uid: BIA })).data;
  assert.equal(com.total, 1); assert.equal(com.proximos[0].t, 'Cinema: Duna');
  assert.equal((await call('/friends/junto-com', ANA, { uid: DUDA })).status, 403);
});

test('mudar o horário mantém quem aceitou; tirar alguém do evento remove da lista dele', async () => {
  await call('/friends/junto-convidar', ANA, { ev: { ...EV, time: '21:30' }, para: [BIA, CIC] });
  const v = (await call('/friends/junto-ver', BIA, { owner: ANA, id: EV.id })).data;
  assert.equal(v.ev.time, '21:30'); assert.equal(v.eu, 'ok');
  assert.equal((await call('/friends/junto-lista', CIC)).data.eventos[0].eu, 'pend');
  await call('/friends/junto-convidar', ANA, { ev: { ...EV, time: '21:30' }, para: [BIA] });
  assert.equal((await call('/friends/junto-lista', CIC)).data.eventos.length, 0);
});

test('recusar e cancelar: some do "feitos juntos"; convidado vê cancelado', async () => {
  await call('/friends/junto-responder', BIA, { owner: ANA, id: EV.id, ok: false });
  assert.equal((await call('/friends/junto-com', ANA, { uid: BIA })).data.total, 0);
  await call('/friends/junto-responder', BIA, { owner: ANA, id: EV.id, ok: true });
  assert.equal((await call('/friends/junto-com', BIA, { uid: ANA })).data.total, 1);
  await call('/friends/junto-cancelar', ANA, { id: EV.id });
  const l = (await call('/friends/junto-lista', BIA)).data.eventos;
  assert.equal(l[0].cancelado, true);
  assert.equal((await call('/friends/junto-com', BIA, { uid: ANA })).data.total, 0);
});

test('foto do convite: link público só com o token certo', async () => {
  const t = kv.get(`rostok:${ANA}`);
  const ok = await handle(new Request(`https://w.dev/public/rosto/${t}`), env);
  assert.equal(ok.status, 200); assert.equal(ok.headers.get('content-type'), 'image/jpeg');
  assert.equal((await handle(new Request('https://w.dev/public/rosto/aaaaaaaaaaaaaaaaaa'), env)).status, 404);
});

test('conversa: mandar um evento; a prévia mostra o título; dono do evento tem que ser um dos dois', async () => {
  const r = await call('/friends/msg-send', ANA, { com: BIA, tipo: 'evento', ev: EV, txt: 'bora?' });
  assert.equal(r.status, 200);
  const m = (await call('/friends/msg-list', BIA, { com: ANA })).data.msgs.pop();
  assert.equal(m.tipo, 'evento'); assert.equal(m.ev.title, 'Cinema: Duna'); assert.equal(m.ev.owner, ANA);
  assert.equal((await call('/friends/convs', BIA)).data.convs[0].txt, '📅 Cinema: Duna');
  assert.equal((await call('/friends/msg-send', ANA, { com: BIA, tipo: 'evento', ev: EV, owner: CIC })).status, 400);
});
