/* A tela de avisos nunca pode travar o app: dá para dispensar ("Agora não")
   em qualquer estado — pedir, bloqueado ou instalar — e usar tudo normalmente.
   Quem dispensa só é perguntado de novo depois da janela (7 dias; 30 no bloqueado).
   Quem aceita (granted) não vê a tela; sem suporte a push, também não. */
import './_base.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';

// navegador de mentira com suporte a push (o _base.js não cria navigator)
const UA_DESK = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const UA_IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
// o navigator do Node é só-leitura: troca por um de mentira
Object.defineProperty(globalThis, 'navigator', { value: { userAgent: UA_DESK, serviceWorker: {}, standalone: undefined }, configurable: true, writable: true });
globalThis.PushManager = class {};
globalThis.Notification = { permission: 'default', requestPermission: async () => 'default' };

const { store } = await import('../js/store.js');
store.mode = 'cloud';
store.user = { uid: 'u-teste' };
store.me = 'henrique';
const M = await import('../js/avisos-obrigatorio.js');

const CHAVE = 'lembra.avisoDispensa.u-teste';
const limpa = () => { try { localStorage.removeItem(CHAVE); } catch { /* ok */ } };
const gravaVelha = (k, dias) => localStorage.setItem(CHAVE, JSON.stringify({ k, at: Date.now() - dias * 864e5 }));

test('sem permissão: pede; "Agora não" dispensa e a tela some', () => {
  limpa();
  globalThis.Notification.permission = 'default';
  globalThis.navigator.userAgent = UA_DESK;
  assert.equal(M.falta(), 'pedir');
  M.dispensar();
  assert.equal(M.falta(), null);
  assert.equal(JSON.parse(localStorage.getItem(CHAVE)).k, 'pedir');
});

test('permissão negada: mostra bloqueado; dispensa libera; depois de 30 dias pergunta de novo', () => {
  limpa();
  globalThis.Notification.permission = 'denied';
  assert.equal(M.falta(), 'bloqueado');
  M.dispensar();
  assert.equal(M.falta(), null);
  gravaVelha('bloqueado', 31);
  assert.equal(M.falta(), 'bloqueado');
  limpa();
});

test('permissão concedida: não há o que pedir', () => {
  limpa();
  globalThis.Notification.permission = 'granted';
  assert.equal(M.falta(), null);
});

test('iPhone sem instalar: pede instalação; "Agora não" dispensa', () => {
  limpa();
  globalThis.Notification.permission = 'default';
  globalThis.navigator.userAgent = UA_IPHONE;
  assert.equal(M.falta(), 'instalar');
  M.dispensar();
  assert.equal(M.falta(), null);
  globalThis.navigator.userAgent = UA_DESK;
});

test('dispensa de um estado não esconde outro estado', () => {
  limpa();
  globalThis.Notification.permission = 'default';
  assert.equal(M.falta(), 'pedir');
  M.dispensar();
  assert.equal(M.falta(), null);
  globalThis.Notification.permission = 'denied';
  assert.equal(M.falta(), 'bloqueado');
  limpa();
});

test('depois de dispensar "instalar", abrir pelo ícone (instalado) vira "pedir", não trava em "instalar"', () => {
  limpa();
  globalThis.Notification.permission = 'default';
  globalThis.navigator.userAgent = UA_IPHONE;
  globalThis.navigator.standalone = false;
  assert.equal(M.falta(), 'instalar');
  M.dispensar(); // é o que o botão "Entendi, vou instalar" faz agora: fecha a tela
  assert.equal(M.falta(), null);
  // instalou e abriu pelo ícone: o estado 'instalar' some (a dispensa dele nem importa mais)
  globalThis.navigator.standalone = true;
  assert.equal(M.falta(), 'pedir');
  globalThis.navigator.standalone = undefined;
  globalThis.navigator.userAgent = UA_DESK;
  limpa();
});

test('sem suporte a push: não há o que pedir', () => {
  limpa();
  const PM = globalThis.PushManager, N = globalThis.Notification;
  delete globalThis.PushManager;
  delete globalThis.Notification;
  assert.equal(M.falta(), null);
  globalThis.PushManager = PM;
  globalThis.Notification = N;
});
