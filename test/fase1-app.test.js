/* Fase 1 do app nativo (2.92.1): rolagem guardada por aba, erros em português, telas que nunca ficam em branco,
   listas longas lisas e botão voltar que nunca fica "morto". */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mensagemAmigavel } from '../js/erro-amigavel.js';
import { assinatura, escolheAncora, correcao } from '../js/rolagem.js';

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('erros técnicos viram frases simples em português', () => {
  assert.match(mensagemAmigavel(new TypeError('Failed to fetch')), /Sem internet/);
  assert.match(mensagemAmigavel({ code: 'permission-denied', message: 'Missing or insufficient permissions.' }), /permissão/);
  assert.match(mensagemAmigavel({ code: 'resource-exhausted', message: 'Quota exceeded.' }), /minutinho/);
  assert.equal(mensagemAmigavel(new Error("Cannot read properties of undefined (reading 'x')"), 'Não consegui agora.'), 'Não consegui agora.');
  assert.equal(mensagemAmigavel(new Error('undefined is not an object')), 'Não deu certo agora. Tente de novo em instantes.');
  // mensagem nossa, já em português: fica como está
  assert.equal(mensagemAmigavel(new Error('Esse convite não existe mais.')), 'Esse convite não existe mais.');
  assert.equal(mensagemAmigavel(null, 'Sem resposta agora.'), 'Sem resposta agora.');
});

/* elementos de mentira: só o que a rolagem usa */
const el = (tag, attrs, texto, top, h = 60) => ({ tagName: tag.toUpperCase(), textContent: texto, getAttribute: (k) => attrs[k] ?? null, getBoundingClientRect: () => ({ top: top(), height: h, bottom: top() + h }) });

test('rolagem: guarda o item do topo e calcula quanto corrigir quando a tela cresce ao carregar', () => {
  let desloc = 0; // conteúdo que entrou em cima (ex.: stories) empurra tudo para baixo
  const L = [0, 1, 2, 3, 4].map((i) => el('article', { 'data-id': `ev${i}`, 'data-action': 'open-event' }, `Compromisso ${i}`, () => i * 80 - 130 + desloc));
  const a = escolheAncora(L, 0);
  assert.equal(a.sig, assinatura(L[2])); // ev0 e ev1 estão acima do topo; ev2 é o primeiro visível
  assert.equal(a.dy, 30);
  assert.equal(correcao(L, a), 0);
  desloc = 110;
  assert.equal(correcao(L, a), 110); // rolar 110 px para baixo devolve o item ao mesmo lugar
  assert.equal(correcao([], a), null); // tela redesenhada sem o item: cai para o número de pixels
});

test('rolagem: títulos repetidos são diferenciados pela posição', () => {
  const L = [el('h3', {}, 'Manhã', () => -50), el('h3', {}, 'Manhã', () => 40)];
  const a = escolheAncora(L, 0);
  assert.equal(a.n, 1);
});

test('a troca de aba usa a rolagem nova (âncora) e as telas quebradas mostram um aviso, não tela branca', () => {
  const app = ler('js/app.js');
  assert.match(app, /rolagem\[de\] = rola\.guarda\(\)/);
  assert.match(app, /rola\.restaura\(/);
  assert.match(app, /catch \(e\) \{ return telaComErro\(e\); \}/);
  assert.match(app, /'tela-de-novo':/);
  assert.doesNotMatch(app, /Detalhe: \$\{esc\(String\(err/); // nada de detalhe técnico na tela de "Não consegui conectar"
  const est = ler('js/estado.js');
  assert.match(est, /Essa tela não abriu direito/);
  assert.match(est, /Tentar de novo/);
});

test('nenhuma tela mostra e.message cru para a pessoa (fora do painel do dono)', () => {
  for (const f of ['js/friends.js', 'js/privado.js', 'js/mensagens.js', 'js/stories.js', 'js/musica.js', 'js/perto.js', 'js/juntos.js', 'js/frase.js', 'js/perfil-amigo.js', 'js/views/settings.js', 'js/views/ranking.js']) {
    const s = ler(f);
    assert.doesNotMatch(s, /toast\(e\.message[),]/, f);
    assert.doesNotMatch(s, /e\.message \|\| '/, f);
  }
});

test('listas longas: itens depois dos primeiros só são desenhados perto da tela (sem mudar nada na lista)', () => {
  const css = ler('css/app.css');
  for (const sel of ['.block > .ecard:nth-of-type(n+13)', '.plist > .prow:nth-child(n+13)', '.fz__row:nth-child(n+13)', '.fh__row:nth-child(n+13)', '.chat > .msg:nth-last-child(n+30)']) assert.ok(css.includes(sel), sel);
  assert.match(css, /content-visibility: auto; contain-intrinsic-block-size: auto 76px/);
  // os bonecos em repouso esperam enquanto a pessoa rola
  assert.match(ler('js/sininho.js'), /now < rolandoAte/);
});

test('botão voltar: telas obrigatórias não travam o voltar e o cartão de Natal fecha', () => {
  const n = ler('js/nativo.js');
  assert.match(n, /'\[data-volta\]'/); // perguntas em etapas: voltar = passo anterior
  assert.match(n, /obrigatoria:/);
  assert.match(n, /return avisoSair\(A, C\)/);
  assert.match(n, /Toque de novo para sair/);
  assert.match(ler('js/natal.js'), /class="btn btn--primary" data-close>/);
});

test('o app nativo continua com tudo: bandeiras desligadas e endereço interno fixo', () => {
  const cw = ler('app-nativo/copiar-web.mjs');
  assert.match(cw, /semCompras: false, semCiclo: false/);
  const cfg = JSON.parse(ler('app-nativo/capacitor.config.json'));
  assert.equal(cfg.server.hostname, 'app.meulembra.com.br');
  const man = ler('app-nativo/android/app/src/main/AndroidManifest.xml');
  for (const f of ['android.hardware.camera', 'android.hardware.location', 'android.hardware.location.gps']) assert.match(man, new RegExp(`${f.replace(/\./g, '\\.')}" android:required="false"`));
  assert.match(man, /enableOnBackInvokedCallback="true"/);
  assert.match(man, /windowSoftInputMode="adjustResize"/);
  assert.match(ler('app-nativo/android/app/build.gradle'), /minifyEnabled false/);
});
