// Foto compartilhada anexada ao lembrete, atendimento ou lançamento (2.94.0)
import { test, mock } from 'node:test';
import assert from 'node:assert/strict';

let ultima = null;
mock.module('../js/components.js', { namedExports: {
  openSheet: (o) => { const btns = {}; const el = { querySelectorAll: (q) => (q === '[data-op]' ? [...o.html.matchAll(/data-op="(\w+)"/g)].map((m) => (btns[m[1]] = { dataset: { op: m[1] }, addEventListener: (_e, f) => { btns[m[1]].click = f; } })) : []) }; ultima = { html: o.html, btns, close() {} }; return { el, close() {} }; },
  toast: () => {}, confirmDialog: async () => true,
} });
const { fotoOk, comFoto, semFoto, fotoHtml } = await import('../js/anexo-foto.js');
const { recebe } = await import('../js/compartilhado.js');
const { sanitizeItem } = await import('../js/sanitize.js');

const FOTO = 'data:image/jpeg;base64,' + 'A'.repeat(400) + '==';

test('a foto só vale se for imagem de verdade; tirar a foto apaga o campo', () => {
  assert.equal(fotoOk(FOTO), true);
  assert.equal(fotoOk('javascript:alert(1)'), false);
  assert.equal(fotoOk('data:image/svg+xml;base64,AAAA'), false);
  assert.equal(fotoOk('data:image/jpeg;base64,' + 'A'.repeat(400001)), false);
  assert.deepEqual(comFoto({ id: 'p_1' }, FOTO), { id: 'p_1', foto: FOTO });
  assert.deepEqual(comFoto({ id: 'p_1' }, 'x'), { id: 'p_1' });
  assert.deepEqual(comFoto({ id: 'p_1' }, null), { id: 'p_1' });
  const sem = semFoto({ id: 'p_1', title: 'Dentista', foto: FOTO });
  assert.deepEqual(sem, { id: 'p_1', title: 'Dentista' }); assert.ok(!('foto' in sem));
});

test('a foto aparece no item com "Remover foto" (só para quem pode editar)', () => {
  assert.match(fotoHtml(FOTO), /<img src="data:image\/jpeg/);
  assert.match(fotoHtml(FOTO), /Remover foto/);
  assert.doesNotMatch(fotoHtml(FOTO, { remover: false }), /Remover foto/);
  assert.equal(fotoHtml('"><script>'), '');
  assert.equal(fotoHtml(undefined), '');
});

test('compromisso do trabalho guarda só foto válida e não ganha campo quando não tem', () => {
  const base = { id: 'e_1', date: '2026-12-10', time: '15:00', type: 'outro', title: 'Cliente' };
  assert.equal(sanitizeItem('events', { ...base, foto: FOTO }).foto, FOTO);
  assert.equal(sanitizeItem('events', { ...base, foto: 'data:text/html;base64,AAAA' }).foto, null);
  assert.ok(!('foto' in sanitizeItem('events', base)));
});

test('a foto que chegou pelo Compartilhar vai junto para o que a pessoa escolher', async () => {
  const chamadas = [];
  const ctx = (espaco) => ({
    espaco, encolhe: async () => FOTO,
    lembretePessoal: (p) => chamadas.push(['pessoal', p]), lembreteTrabalho: (p) => chamadas.push(['trabalho', p]),
    financeiro: (t, f) => chamadas.push(['fin', t, f]), atendimento: (t, f) => chamadas.push(['at', t, f]),
  });
  await recebe({ texto: 'Pix de R$ 45,90 para Padaria', imagens: ['file://x.jpg'] }, ctx('personal'));
  assert.match(ultima.html, /comp__img/);
  ultima.btns.fin.click(); ultima.btns.lembrete.click();
  await recebe({ texto: 'Pode marcar amanhã 15h?', imagens: ['file://x.jpg'] }, ctx('work'));
  ultima.btns.at.click(); ultima.btns.lembrete.click();
  await recebe({ imagens: ['file://x.jpg'] }, ctx('personal'));
  ultima.btns.lembrete.click();
  await recebe({ texto: 'Comprar pão' }, ctx('personal'));
  ultima.btns.lembrete.click();
  assert.deepEqual(chamadas[0], ['fin', 'Pix de R$ 45,90 para Padaria', FOTO]);
  assert.equal(chamadas[1][0], 'pessoal'); assert.equal(chamadas[1][1].foto, FOTO);
  assert.deepEqual(chamadas[2], ['at', 'Pode marcar amanhã 15h?', FOTO]);
  assert.equal(chamadas[3][0], 'trabalho'); assert.equal(chamadas[3][1].foto, FOTO);
  assert.equal(chamadas[4][1].foto, FOTO); assert.equal(chamadas[4][1].title, 'Ver a imagem');
  assert.ok(!('foto' in chamadas[5][1])); // sem foto, nada de campo vazio
});
