/* Computador: páginas próprias de Finanças, Remédios, Hábitos e Meu ciclo.
   O conteúdo continua o mesmo do celular; aqui ele ganha um topo do módulo (cor, ilustração, resumo do dia em números
   e o botão principal) e é arrumado em duas colunas: o principal à esquerda e o apoio à direita.
   Só roda com a tela larga; no celular nada muda. */
import { todayKey, esc } from './utils.js';
import { icon } from './icons.js';

const larga = () => typeof matchMedia === 'function' && matchMedia('(min-width: 1100px)').matches;
const tenta = async (f, d) => { try { return await f(); } catch (e) { console.warn('pagina', e); return d; } };
const dataCurta = (k) => (k ? new Date(`${k}T12:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }).replace('.', '') : '');

/* o que vai para a coluna da direita (apoio) em cada módulo; o resto fica na esquerda */
const LADO = {
  remedios: '.sec-como, .sec-priv',
  habitos: '.sec-priv, .sec-como',
  ciclo: '.cv, .cz3-grid, .cz4-list, .cz3-saude, .cz4-cui, .fhelp',
  financas: '.fz__alertas, .fz__sec, .fz__analise, .cb',
};
/* ficam em cima, ocupando a largura toda */
const TOPO = '.fz2-top';

async function dados(mod) {
  const t = todayKey();
  if (mod === 'remedios') {
    const { remedios } = await import('./remedios.js');
    const { dosesDoDia, reposicao, ativoEm } = await import('./remedios-calc.js');
    const L = remedios(), doses = L.flatMap((r) => tentaS(() => dosesDoDia(r, t), []));
    const agora = new Date().toTimeString().slice(0, 5);
    const prox = doses.filter((x) => !x.s && String(x.h) >= agora).map((x) => x.h).sort()[0];
    const repor = L.filter((r) => tentaS(() => reposicao(r, t)?.repor && ativoEm(r, t), false)).length;
    return {
      cor: '#1C7ED6', ic: 'lbRemedio', nome: 'Remédios', cta: /Adicionar remédio/i, ctaTx: 'Adicionar remédio',
      tit: L.length ? 'Seus remédios em dia' : 'Organize seus remédios',
      sub: L.length ? `${L.length} ${L.length === 1 ? 'remédio cadastrado' : 'remédios cadastrados'}. Eu aviso na hora de cada dose.` : 'Cadastre o primeiro: eu aviso na hora certa e quando estiver acabando.',
      n: [[doses.length ? `${doses.filter((x) => x.s).length} de ${doses.length}` : '0', 'Doses de hoje'], [prox || '—', 'Próxima dose'], [String(repor), 'Para repor']],
    };
  }
  if (mod === 'habitos') {
    const { meusHabitos } = await import('./meus-habitos.js');
    const { previstoEm, feitoEm, ofensiva, pendenteHoje } = await import('./meus-habitos-calc.js');
    const L = meusHabitos().filter((h) => !h.pausado);
    const hoje = L.filter((h) => previstoEm(h, t) && (h.freq !== 'semanal' || pendenteHoje(h, t) || feitoEm(h, t)));
    const melhor = Math.max(0, ...L.map((h) => tentaS(() => ofensiva(h, t).n, 0)));
    return {
      cor: '#F76707', ic: 'lbHabito', nome: 'Hábitos', cta: /Novo hábito/i, ctaTx: 'Novo hábito',
      tit: L.length ? 'Seus hábitos de hoje' : 'Crie seus hábitos',
      sub: L.length ? 'Marque o que fez e veja a ofensiva crescer.' : 'Água, leitura, caminhada: marque todo dia e veja a ofensiva crescer.',
      n: [[hoje.length ? `${hoje.filter((h) => feitoEm(h, t)).length} de ${hoje.length}` : '0', 'Feitos hoje'], [`${melhor} ${melhor === 1 ? 'dia' : 'dias'}`, 'Maior ofensiva'], [String(L.length), 'Hábitos ativos']],
    };
  }
  if (mod === 'ciclo') {
    const { previsao } = await import('./ciclo.js');
    const p = tentaS(() => previsao(t), {}) || {};
    const sem = p.semDados;
    return {
      cor: '#D6336C', ic: 'lbCiclo', nome: 'Meu ciclo', cta: null,
      tit: sem ? 'Comece a acompanhar seu ciclo' : p.menstruando ? 'Você está menstruada' : p.gravida ? 'Teste positivo' : `Fase: ${{ folicular: 'antes do período fértil', 'lútea': 'depois do período fértil' }[p.fase] || p.fase || 'acompanhando'}`,
      sub: sem ? 'Marque o 1º dia da última menstruação e eu começo a prever.' : p.atraso ? `Atraso de ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'}.` : 'Previsão feita com os seus registros. Só você vê.',
      n: [[p.diaCiclo ? `Dia ${p.diaCiclo}` : '—', 'Dia do ciclo'], [p.pilula ? `${dataCurta(p.proxDe)} a ${dataCurta(p.proxAte)}` : p.prox ? dataCurta(p.prox) : '—', 'Próxima menstruação'], [p.media ? `${Math.round(p.media)} dias` : '—', 'Ciclo médio']],
    };
  }
  if (mod === 'financas') {
    const { resumo, saldoAtual, brl } = await import('./financas.js');
    const r = tentaS(() => resumo(), null), s = tentaS(saldoAtual, null);
    const mes = new Date().toLocaleDateString('pt-BR', { month: 'long' });
    return {
      cor: '#2F9E44', ic: 'lbFinancas', nome: 'Finanças', cta: null,
      tit: `Seu dinheiro em ${mes}`,
      sub: 'Contas, entradas e quanto dá para gastar por dia. Só você vê.',
      n: [[s != null ? brl(s) : '—', 'Saldo nas contas'], [r ? brl(r.aReceber) : '—', 'A receber'], [r ? brl(r.aPagar) : '—', 'A pagar']],
    };
  }
  return null;
}
function tentaS(f, d) { try { return f(); } catch { return d; } }

const hero = (mod, d) => `<section class="pghero" data-pghero style="--m:${d.cor}">
  <div class="pghero__tx">
    <span class="pghero__eye"><i>${icon(d.ic, 16)}</i>${esc(d.nome)} ${icon('lock', 12)} <small>só você vê</small></span>
    <h1>${esc(d.tit)}</h1>
    <p>${esc(d.sub)}</p>
    <div class="pghero__n">${d.n.map(([v, l]) => `<span><b>${esc(v)}</b><small>${esc(l)}</small></span>`).join('')}</div>
    ${d.cta ? `<button type="button" class="pghero__cta" data-pgcta>${icon('plus', 18)} ${esc(d.ctaTx)}</button>` : ''}
  </div>
  <figure class="pghero__art"><img src="./assets/secoes/detalhe-${mod}.gif" alt="" width="200" height="200" decoding="async"></figure>
</section>`;

/* monta (ou remonta, quando o módulo redesenha o conteúdo) a página do módulo aberto */
export async function arrumaPagina(wrap) {
  if (!larga() || !wrap) return;
  const mod = wrap.dataset.pagina, page = wrap.querySelector('.sheet__inner > .page');
  if (!page || page.dataset.pg === 'pend' || page.querySelector(':scope > .pgcols')) return;
  page.dataset.pg = 'pend';
  const d = await tenta(() => dados(mod), null);
  if (!page.isConnected) return;
  page.dataset.pg = '1';
  if (page.querySelector(':scope > .pgcols')) return;
  page.classList.add('pgpage', `pgpage--${mod}`);
  if (d) page.style.setProperty('--m', d.cor);
  // colunas: o que é apoio vai para a direita; um título (h3) acompanha o bloco que vem logo depois dele
  const filhos = [...page.children].filter((c) => !c.matches('.sec-capa, .sd3-top:not(.fz2-top)'));
  const lado = LADO[mod] || '';
  const cols = document.createElement('div'); cols.className = 'pgcols';
  const main = document.createElement('div'); main.className = 'pgcol pgcol--main';
  const side = document.createElement('div'); side.className = 'pgcol pgcol--side';
  const topo = [];
  filhos.forEach((c, i) => {
    if (c.matches(TOPO)) { topo.push(c); return; }
    const alvo = c.matches('h3') ? filhos[i + 1] : c;
    (alvo && lado && alvo.matches(lado) ? side : main).append(c);
  });
  if (!side.children.length) cols.classList.add('pgcols--uma');
  cols.append(main, side);
  page.append(...topo, cols);
  if (d) {
    page.insertAdjacentHTML('afterbegin', hero(mod, d));
    const cta = page.querySelector('[data-pgcta]');
    if (cta) cta.onclick = () => { const b = [...page.querySelectorAll('.pgcols button')].find((x) => d.cta.test(x.textContent)); b ? b.click() : cta.remove(); };
  }
}
