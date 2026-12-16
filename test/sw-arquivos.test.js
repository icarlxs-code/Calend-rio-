// O service worker só instala se TODOS os arquivos obrigatórios da lista existirem.
// Um arquivo apagado que fica na lista trava a atualização em todos os celulares.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const sw = readFileSync(resolve(root, 'sw.js'), 'utf8');
const shell = sw.slice(sw.indexOf('const SHELL = ['), sw.indexOf('];', sw.indexOf('const SHELL = [')));
const lista = [...shell.matchAll(/'([^']+)'/g)].map((m) => m[1])
  // só caminhos completos (pasta/arquivo.ext); pedaços de nomes montados por código ficam de fora
  .filter((u) => /^[\w.-]+\/[^'\s]*\.\w+$/.test(u) && !u.startsWith('dist/'));

test('service worker: todo arquivo da lista de instalação existe', () => {
  assert.ok(lista.length > 10);
  const faltando = lista.filter((u) => !existsSync(resolve(root, u.replace(/\.min\.css$/, '.css'))) && !existsSync(resolve(root, u)));
  assert.deepEqual(faltando, []);
});

test('service worker: todo estilo do index.html está na lista de instalação', () => {
  const html = readFileSync(resolve(root, 'index.html'), 'utf8');
  const css = [...html.matchAll(/href="(css\/[^"]+\.css)"/g)].map((m) => m[1].replace(/(?<!\.min)\.css$/, '.min.css'));
  for (const c of css) assert.ok(lista.includes(c), `${c} fora do sw.js`);
});
