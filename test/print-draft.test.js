import test from 'node:test';
import assert from 'node:assert/strict';
import { safeHandle } from '../worker/src/index.js';
import { MAX_PRINT_BODY, printImage, cleanPrintDraft, readPrintJson, extractPrintDraft, reservePrint } from '../worker/src/print-draft.js';

const image = 'data:image/jpeg;base64,/9j/AAAAAAAA';
const envOf = () => {
  const kv = new Map();
  return { ALLOW_EMULATOR_TOKENS: '1', CAL: {
    async get(k) { return kv.get(k) ?? null; },
    async put(k, v) { kv.set(k, v); },
  } };
};
const mockOutput = (obj) => ({ choices: [{ finish_reason: 'stop', message: { content: JSON.stringify(obj) } }] });

test('print: aceita só JPEG limitado e deixa datas impossíveis/horários ambíguos em branco', () => {
  assert.equal(printImage({ image }), image);
  assert.throws(() => printImage({ image: 'https://example.invalid/image.jpg' }), { status: 400 });
  assert.throws(() => printImage({ image: 'data:image/svg+xml;base64,PHN2Zz4=' }), { status: 400 });
  assert.deepEqual(cleanPrintDraft({ title: '  Captação  ', date: '2027-02-29', time: '24:00', extra: 1 }),
    { title: 'Captação', date: '', time: '' });
  assert.deepEqual(cleanPrintDraft({ title: null, date: '2028-02-29', time: '08:17' }),
    { title: '', date: '2028-02-29', time: '08:17' });
});

test('print: limite real de leitura mesmo sem Content-Length', async () => {
  const req = new Request('https://example.invalid/print/draft', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: new ReadableStream({ start(c) { c.enqueue(new Uint8Array(MAX_PRINT_BODY + 1)); c.close(); } }), duplex: 'half',
  });
  await assert.rejects(readPrintJson(req), { status: 413 });
});

test('print: Cloudflare recebe só imagem e instruções; recusa não vira data', async () => {
  const r = await extractPrintDraft({ AI_PRINT: { async run(model, sent, opts) {
    assert.equal(model, '@cf/google/gemma-4-26b-a4b-it');
    assert.equal(sent.store, false);
    assert.equal(sent.response_format.json_schema.strict, true);
    assert.equal(opts.rejectIfBusy, true);
    assert.deepEqual(sent.messages[1].content[1], { type: 'image_url', image_url: { url: image } });
    return { choices: [{ message: { refusal: 'recusado' } }] };
  } } }, image);
  assert.deepEqual(r, { title: '', date: '', time: '' });
  await assert.rejects(extractPrintDraft({ AI_PRINT: { run: async () => ({ response: 'texto não estruturado' }) } }, image), { status: 502 });
  await assert.rejects(extractPrintDraft({ AI_PRINT: { run: async () => { throw Object.assign(new Error('limite'), { code: 3036 }); } } }, image), { status: 429 });
});

test('print: limites diário por pessoa e global em concorrência', async () => {
  const env = { ...envOf(), PRINT_MAX_PER_USER: '1', PRINT_MAX_PER_DAY: '2' };
  const res = await Promise.allSettled([reservePrint(env, 'a'), reservePrint(env, 'a'), reservePrint(env, 'b'), reservePrint(env, 'c')]);
  assert.deepEqual(res.map((x) => x.status), ['fulfilled', 'rejected', 'fulfilled', 'rejected']);
});

test('print: rota real exige login e usa binding sem chave nem contexto da agenda', async () => {
  const env = envOf();
  const b64 = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
  const token = b64({ alg: 'none' }) + '.' + b64({ sub: 'main', exp: Date.now() / 1000 + 600 }) + '.';
  const req = (bearer) => new Request('https://example.invalid/print/draft', { method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(bearer ? { Authorization: 'Bearer ' + bearer } : {}) },
    body: JSON.stringify({ image, history: 'private', context: 'private' }),
  });
  assert.equal((await safeHandle(req(), env)).status, 401);
  assert.equal((await safeHandle(req(token), env)).status, 503);
  let calls = 0;
  const res = await safeHandle(req(token), { ...env, AI_PRINT: { run: async (_model, payload) => {
    calls++;
    assert.ok(!JSON.stringify(payload).includes('private'));
    return mockOutput({ title: 'Captação', date: '2026-12-10', time: '08:17' });
  } } });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { draft: { title: 'Captação', date: '2026-12-10', time: '08:17' } });
  assert.equal(calls, 1);
});
