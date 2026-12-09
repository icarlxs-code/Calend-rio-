/* Copia o site já compilado para app-nativo/www: é o que vai DENTRO do app (abre sem internet;
   a internet serve só para sincronizar). Deixa de fora o que é só do site (vídeos de anúncio, loja, LP).
   Variáveis: LEMBRA_CICLO=1 volta o Meu ciclo; LEMBRA_COMPRAS=1 volta as compras. */
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { relative, sep } from 'node:path';

const raiz = new URL('../', import.meta.url).pathname, www = new URL('www/', import.meta.url).pathname;
const FORA = [/^media\/lembra-anuncio[^/]*\.mp4$/, /^media\/(loja|lp|screens|intro5)(\/|$)/, /^media\/intro\.mp4$/, /(^|\/)\.DS_Store$/, /\.(psd|zip|mov)$/i];
const fica = (src) => { const r = relative(raiz, src).split(sep).join('/'); return !FORA.some((re) => re.test(r)); };

rmSync(www, { recursive: true, force: true }); mkdirSync(www, { recursive: true });
const ITENS = ['index.html', 'manifest.webmanifest', 'version.json', 'config.js', 'dist', 'css', 'icons', 'media', 'assets', 'vendor', 'privacidade', 'termos', 'suporte', 'excluir-conta', 'atendimento'];
for (const p of ITENS) if (existsSync(raiz + p)) cpSync(raiz + p, www + p, { recursive: true, filter: fica });

// bandeira de build: o app sabe que é nativo antes de qualquer script
const versao = JSON.parse(readFileSync(raiz + 'version.json', 'utf8')).version || '';
const flag = { plataforma: 'android', semCompras: process.env.LEMBRA_COMPRAS !== '1', semCiclo: process.env.LEMBRA_CICLO !== '1', versao };
const idx = readFileSync(www + 'index.html', 'utf8');
if (!/<head>/i.test(idx)) throw new Error('index.html sem <head>');
writeFileSync(www + 'index.html', idx.replace(/<head>/i, `<head><script>window.__LEMBRA_NATIVO=${JSON.stringify(flag)}</script>`));

// no app não há service worker: este se desregistra se algum dia for instalado
writeFileSync(www + 'sw.js', "self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',()=>{self.registration.unregister();});\n");
console.log('www pronto', flag);
