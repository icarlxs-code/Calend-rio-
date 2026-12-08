import test from 'node:test';
import assert from 'node:assert/strict';
import { safeHandle } from '../worker/src/index.js';
import { MAX_PRINT_BODY, printImage, cleanPrintDraft, readPrintJson, extractPrintDraft, reservePrint } from '../worker/src/print-draft.js';

const image = 'data:image/jpeg;base64,/9j/AAAAAAAA';
const envOf = () => {
  const kv = new Map();
  return { OPENAI_API_KEY: 'test-fake', ALLOW_EMULATOR_TOKENS: '1', CAL: {
    async get(k) { return kv.get(k) ?? null; },
    async put(k, v) { kv.set(k, v); },
  } };
};
const mockOutput = (text) => Response.json({ status: 'completed', output: [{
  type: 'message', role: 'assistant', content: [{ type: 'output_text', text: JSON.stringify(text) }],
}] });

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

test('print: OpenAI recebe somente a imagem; recusa não vira data inventada', async () => {
  const r = await extractPrintDraft(envOf(), image, async (url, o) => {
    assert.equal(url, 'https://api.openai.com/v1/responses');
    const sent = JSON.parse(o.body);
    assert.equal(sent.store, false);
    assert.equal(sent.text.format.strict, true);
    assert.deepEqual(sent.input, [{ role: 'user', content: [{ type: 'input_image', image_url: image, detail: 'high' }] }]);
    return Response.json({ output: [{ type: 'message', role: 'assistant', content: [{ type: 'refusal' }] }] });
  });
  assert.deepEqual(r, { title: '', date: '', time: '' });
});

test('print: limites diário por pessoa e global em concorrência', async () => {
  const env = { ...envOf(), PRINT_MAX_PER_USER: '1', PRINT_MAX_PER_DAY: '2' };
  const res = await Promise.allSettled([reservePrint(env, 'a'), reservePrint(env, 'a'), reservePrint(env, 'b'), reservePrint(env, 'c')]);
  assert.deepEqual(res.map((x) => x.status), ['fulfilled', 'rejected', 'fulfilled', 'rejected']);
});

test('print: rota real exige login, não mostra segredo e retorna só rascunho', async (t) => {
  const env = envOf();
  const b64 = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
  const token = b64({ alg: 'none' }) + '.' + b64({ sub: 'main', exp: Date.now() / 1000 + 600 }) + '.';
  const req = (bearer) => new Request('https://example.invalid/print/draft', { method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(bearer ? { Authorization: 'Bearer ' + bearer } : {}) },
    body: JSON.stringify({ image, history: 'private', context: 'private' }),
  });
  assert.equal((await safeHandle(req(), env)).status, 401);
  assert.equal((await safeHandle(req(token), { ...env, OPENAI_API_KEY: '' })).status, 503);
  const f = t.mock.method(globalThis, 'fetch', async (url, opts) => {
    assert.equal(url, 'https://api.openai.com/v1/responses');
    assert.ok(!opts.body.includes('private'));
    return mockOutput({ title: 'Captação', date: '2026-12-10', time: '08:17' });
  });
  const res = await safeHandle(req(token), env);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { draft: { title: 'Captação', date: '2026-12-10', time: '08:17' } });
  assert.equal(f.mock.callCount(), 1);
});
