import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

const RAIZ = new URL('../skills-lembra/', import.meta.url);
const pastas = readdirSync(RAIZ, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

test('cada skill do Lembra tem SKILL.md com nome igual à pasta e descrição', () => {
  assert.ok(pastas.length >= 4);
  for (const p of pastas) {
    const f = new URL(`${p}/SKILL.md`, RAIZ); assert.ok(existsSync(f), `${p} sem SKILL.md`);
    const t = readFileSync(f, 'utf8'), m = t.match(/^---\nname: (.+)\ndescription: (.+)\n---\n/);
    assert.ok(m, `${p}: cabeçalho inválido`); assert.equal(m[1], p); assert.ok(m[2].length > 40);
  }
});
test('as skills não trazem chave, senha, e-mail nem telefone', () => {
  for (const p of [...pastas.map((x) => `${x}/SKILL.md`), '../README.md']) {
    const t = readFileSync(new URL(p, RAIZ), 'utf8');
    assert.ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(t), `${p}: e-mail`);
    assert.ok(!/(sk-|AIza|ghp_|xox[bp]-|AKIA)[\w-]{8,}/.test(t), `${p}: chave`);
    assert.ok(!/\(?\d{2}\)?\s?9?\d{4}-?\d{4}/.test(t), `${p}: telefone`);
  }
});
