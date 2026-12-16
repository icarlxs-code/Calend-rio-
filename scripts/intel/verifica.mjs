/* Verificação única do Lembra Intelligence: falha (código 1) em qualquer violação crítica.
   npm run intel:verifica */
import fs from 'fs';
import { execSync } from 'child_process';
import { carregaModelo } from '../../js/intel/modelo.js';

const falhas = [], ok = (c, msg) => { console.log(`${c ? 'ok  ' : 'FALHA'} ${msg}`); if (!c) falhas.push(msg); };
// 1) bateria de aceitação (64 casos + próprios), sem rede
try { const out = execSync('node --test --test-force-exit test/intel-aceitacao.test.js', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); const m = /# pass (\d+)[\s\S]*# fail (\d+)/.exec(out); ok(m && m[2] === '0', `aceitação: ${m ? `${m[1]} passaram, ${m[2]} falharam` : 'sem resultado'}`); }
catch (e) { const m = /# pass (\d+)[\s\S]*# fail (\d+)/.exec(String(e.stdout)); ok(false, `aceitação: ${m ? `${m[1]} passaram, ${m[2]} falharam` : 'erro ao rodar'}`); }
// 2) modelo: formato, checksum, tamanho
const bruto = fs.readFileSync('assets/intel/modelo.json', 'utf8');
try { const m = await carregaModelo(JSON.parse(bruto)); ok(true, `modelo ${m.versao} carrega e o checksum confere`); } catch (e) { ok(false, `modelo inválido: ${e.codigo || e.message}`); }
ok(Buffer.byteLength(bruto) < 2 * 1024 * 1024, `modelo com ${(Buffer.byteLength(bruto) / 1024).toFixed(0)} KiB (limite 2 MiB)`);
// 3) o motor não fala com a internet: nenhum endereço externo nem chamada de IA no código do motor
const arquivos = fs.readdirSync('js/intel').filter((f) => f.endsWith('.js'));
const proibido = /https?:\/\/|anthropic|openai|typesafe|api\.claude|askClaude|askAssistant|claude-link|navigator\.clipboard/i;
for (const f of arquivos) { const t = fs.readFileSync(`js/intel/${f}`, 'utf8'); ok(!proibido.test(t), `js/intel/${f} sem chamada externa`); }
const fetches = arquivos.filter((f) => /\bfetch\(/.test(fs.readFileSync(`js/intel/${f}`, 'utf8')));
ok(fetches.join() === 'modelo.js', `só modelo.js busca arquivo (o próprio modelo, mesma origem): ${fetches.join(', ') || 'nenhum'}`);
// 4) no modo local o chat não cai em outro caminho e não manda histórico local
const a = fs.readFileSync('js/views/assistant.js', 'utf8');
ok(/if \(localOn\(\) && \(await enviaLocal\(q, a\)\)\) return;/.test(a), 'assistant.js: modo local é o primeiro roteador');
ok(/if \(!temRascunho && \(r\.tipo === 'abster' \|\| r\.fora\)\) \{ redrawChat\(a\); return false; \}/.test(a), 'assistant.js: só passa adiante o que o motor não entendeu (sem prévia aberta)');
ok(/localStorage\.getItem\(CHAVE\) !== '0'/.test(fs.readFileSync('js/intel/chat-local.js', 'utf8')), 'chat-local.js: ligado por padrão');
ok(/chat\.filter\(\(m\) => !m\.error && !m\.local\)/.test(a), 'assistant.js: histórico remoto exclui mensagens locais');
// 5) o documento de instruções não vai no pacote nem no cache
const sw = fs.readFileSync('sw.js', 'utf8');
ok(!/Lembra\.txt|Prompt de implementa/i.test(sw) && !fs.existsSync('Lembra.txt'), 'instruções fora do pacote e do cache');
ok(sw.includes("'assets/intel/modelo.json'"), 'modelo no cache offline do service worker');
// 6) os casos de aceitação não entram no treino
if (fs.existsSync('dist-intel/dados.json')) {
  const dados = JSON.parse(fs.readFileSync('dist-intel/dados.json', 'utf8')).exemplos.map((e) => e.texto.toLowerCase());
  const casos = ['abastecer a moto, pagar a internet de 120', 'qual a capital da noruega', 'xpto blurf', 'transfere 200 reais pro caio', 'me lembra de entregar o relatório amanhã ao meio-dia'];
  ok(!casos.some((c) => dados.some((d) => d.includes(c))), 'nenhum texto da bateria de aceitação no conjunto de treino');
}
console.log(falhas.length ? `\n${falhas.length} violação(ões) crítica(s).` : '\nTudo certo.');
process.exit(falhas.length ? 1 : 0);
