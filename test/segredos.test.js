/* Segurança contínua: nenhuma chave secreta pode entrar no repositório.
   Roda em todo "npm test" (e na publicação). Confere só arquivos rastreados pelo git.
   A chave web do Firebase (AIza…) é pública por natureza e fica de fora. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';

const PADROES = [
  ['chave da Anthropic', /sk-ant-[A-Za-z0-9_-]{20,}/],
  ['chave da OpenAI', /\bsk-(?:proj-)?[A-Za-z0-9]{32,}/],
  ['chave secreta da Stripe', /\b(?:sk|rk)_live_[A-Za-z0-9]{16,}/],
  ['segredo de webhook da Stripe', /\bwhsec_[A-Za-z0-9]{24,}/],
  ['token do GitHub', /\b(?:ghp|gho|ghs|ghu|github_pat)_[A-Za-z0-9_]{30,}/],
  ['token do Slack', /\bxox[abprs]-[A-Za-z0-9-]{20,}/],
  ['chave da AWS', /\bAKIA[0-9A-Z]{16}\b/],
  ['token da Cloudflare', /CLOUDFLARE_API_TOKEN\s*[=:]\s*["']?[A-Za-z0-9_-]{30,}/],
  ['chave do Stitch', /X-Goog-Api-Key:\s*(?!\$\{)[A-Za-z0-9_-]{20,}/],
  ['chave privada', /-----BEGIN (?:RSA |EC |OPENSSH |)PRIVATE KEY-----/],
  ['senha de assinatura Android', /(?:storePassword|keyPassword)\s*[=:]\s*["']?[^\s"'$]{4,}/],
];
const PULA = /(^|\/)(node_modules|dist|vendor)\/|\.(png|jpe?g|webp|gif|ico|mp4|webm|mp3|woff2?|ttf|pdf|zip|apk|aab|wasm)$|\.min\.(js|css)$|^test\/segredos\.test\.js$/;

test('nenhuma chave secreta nos arquivos do repositório', () => {
  const arquivos = execFileSync('git', ['ls-files'], { encoding: 'utf8', maxBuffer: 64 << 20 }).split('\n').filter((f) => f && !PULA.test(f));
  const achados = [];
  for (const f of arquivos) {
    let t; try { if (statSync(f).size > 4 << 20) continue; t = readFileSync(f, 'utf8'); } catch { continue; }
    for (const [nome, re] of PADROES) if (re.test(t)) achados.push(`${f}: ${nome}`);
  }
  assert.deepEqual(achados, [], 'Tire a chave do arquivo e guarde nos segredos do ambiente:\n' + achados.join('\n'));
});

test('arquivos de segredo continuam fora do git', () => {
  const ign = readFileSync('.gitignore', 'utf8');
  for (const x of ['functions/.env', '*.keystore', '*.jks', 'assinatura-play/']) assert.ok(ign.includes(x), `${x} precisa estar no .gitignore`);
  const rastreados = execFileSync('git', ['ls-files'], { encoding: 'utf8', maxBuffer: 64 << 20 }).split('\n');
  assert.deepEqual(rastreados.filter((f) => /(^|\/)\.env(\.|$)|\.dev\.vars|\.keystore$|\.jks$/.test(f)), []);
});
