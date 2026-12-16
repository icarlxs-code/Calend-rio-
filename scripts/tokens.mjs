/* Design System do Lembra: gera design/tokens.json (formato W3C Design Tokens, o mesmo que o Penpot
   importa e exporta) a partir das variáveis que o app já usa em css/app.css.
   Uso:  node scripts/tokens.mjs          → regrava design/tokens.json
         node scripts/tokens.mjs --check  → só confere (o teste test/tokens.test.js faz o mesmo)
   O CSS continua sendo o que o app carrega; o teste garante que os dois nunca se separam. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const CSS = 'css/app.css', OUT = 'design/tokens.json';

/** lê as variáveis "--nome: valor;" do primeiro bloco cujo seletor é exatamente `sel` */
export function bloco(css, sel) {
  const i = css.indexOf(sel + ' {');
  if (i < 0) throw new Error('bloco não encontrado: ' + sel);
  let d = 0, j = css.indexOf('{', i);
  const ini = j;
  for (; j < css.length; j++) { if (css[j] === '{') d++; else if (css[j] === '}' && --d === 0) break; }
  const out = {};
  for (const m of css.slice(ini + 1, j).matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/gi)) out[m[1]] = m[2].trim();
  return out;
}

const tipo = (v) => (/^#[0-9a-f]{3,8}$/i.test(v) || /^rgba?\(/i.test(v) ? 'color'
  : /^-?\d+(\.\d+)?px$/.test(v) ? 'dimension'
  : /^env\(|^var\(|^calc\(/.test(v) ? 'reference'
  : /gradient\(/.test(v) ? 'gradient' : /^\d|^0 /.test(v) && /rgba?\(/.test(v) ? 'shadow' : 'other');

const grupo = (vars, desc) => Object.fromEntries(Object.entries(vars).map(([k, v]) => [k, { $value: v, $type: tipo(v), ...(desc ? {} : {}) }]));

export function gerar(css = readFileSync(CSS, 'utf8')) {
  return {
    $description: 'Lembra — Design System oficial. Gerado de css/app.css por scripts/tokens.mjs. Não edite à mão: mude o CSS (ou importe do Penpot e rode o script) e o teste confere.',
    trabalho: {
      claro: grupo(bloco(css, ':root')),
      escuro: grupo(bloco(css, ':root[data-theme="dark"]')),
    },
    pessoal: {
      claro: grupo(bloco(css, ':root[data-space="personal"]')),
      escuro: grupo(bloco(css, ':root[data-space="personal"][data-theme="dark"]')),
    },
    tipografia: {
      marca: { $value: 'Nunito', $type: 'fontFamily', $description: 'títulos, números e marca (pesos 600–1000)' },
      texto: { $value: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', $type: 'fontFamily', $description: 'texto corrido: fonte do sistema' },
    },
    movimento: {
      'folha-abrir': { $value: { duration: '380ms', timingFunction: [0.32, 0.72, 0, 1] }, $type: 'transition', $description: 'janela de baixo (celular) abrindo' },
      'aba-sair': { $value: { duration: '70ms', timingFunction: [0.4, 0, 0.2, 1] }, $type: 'transition', $description: 'tela atual some na troca de aba' },
      'aba-entrar': { $value: { duration: '200ms', timingFunction: [0.2, 0.7, 0.2, 1] }, $type: 'transition', $description: 'tela nova aparece subindo 6 px' },
      'toque': { $value: { duration: '120ms', timingFunction: [0, 0, 0.58, 1] }, $type: 'transition', $description: 'botão afundando ao tocar (escala .965)' },
    },
  };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const novo = JSON.stringify(gerar(), null, 2) + '\n';
  if (process.argv.includes('--check')) {
    const atual = readFileSync(OUT, 'utf8');
    if (atual !== novo) { console.error('design/tokens.json desatualizado: rode node scripts/tokens.mjs'); process.exit(1); }
    console.log('tokens em dia');
  } else { mkdirSync('design', { recursive: true }); writeFileSync(OUT, novo); console.log('gravado', OUT); }
}
