import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planeja, vale, corrige } from '../js/cerebro.js';
const ctx = { hoje: '2026-12-09', agora: 600, amigos: [] };
const casos = ['me lembra de comprar pão amanhã às 8', 'mareca dentista sexta 14h', 'anota reunião amanhã 10h e academia quinta 7h', 'lenbrar de pagar a conta dia 15', 'cinema sábado 20h'];
for (const q of casos) test('entende: ' + q, () => { const r = planeja(q, ctx); assert.ok(r && Array.isArray(r.acoes)); });
test('vários pedidos', () => { const r = planeja('anota reunião amanhã 10h e academia quinta 7h', ctx); assert.ok(r.acoes.length >= 2); });
test('corrige não quebra', () => { assert.equal(typeof corrige('amanha', {}), 'string'); });
test('conversa solta não vira ação', () => { assert.ok(!vale(planeja('oi tudo bem?', ctx)) || !planeja('oi tudo bem?', ctx).acoes.length); });
