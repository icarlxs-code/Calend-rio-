// Fase 3: o travamento nativo chega ao painel do dono e o Java está ligado
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const le = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const J = 'app-nativo/android/app/src/main/java/br/com/meulembra/app/';

test('o Android guarda o travamento e o plugin entrega uma vez só', () => {
  const t = le(J + 'Travamento.java');
  assert.match(t, /setDefaultUncaughtExceptionHandler/);
  assert.match(t, /remove\("msg"\)/); // apagou depois de entregar
  assert.match(le(J + 'MainActivity.java'), /Travamento\.instala\(this\)/);
  assert.match(le(J + 'LembraPlugin.java'), /void pegaTravamento\(PluginCall call\)/);
});

test('o app manda o travamento para o painel e não guarda dados da agenda', () => {
  assert.match(le('js/nativo.js'), /nativa\('pegaTravamento'\)/);
  assert.match(le('js/errlog.js'), /export function reportaNativo/);
  assert.doesNotMatch(le(J + 'Travamento.java'), /getMessage\(\)/); // a mensagem pode ter texto do usuário: só classe e linhas
});
