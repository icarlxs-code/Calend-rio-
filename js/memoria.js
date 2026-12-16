/* "O que o Lembra lembra de você": a própria pessoa liga, vê, edita e apaga a memória do assistente.
   Nada é guardado sem o "sim" dela. Saúde e finanças só entram se ela mesma confirmar. */
import { openSheet, sheetHead, toast } from './components.js';
import { api } from './avisos.js';
import { esc } from './utils.js';

const NOMES = { rotina: 'Rotina', preferencia: 'Gostos', pessoas: 'Pessoas', trabalho: 'Trabalho', saude: 'Saúde', financas: 'Dinheiro', outro: 'Outros' };

export function htmlMemoria(m) {
  if (!m || !m.consent) {
    return `<p class="fhelp">Se você deixar, o Lembra guarda pequenas coisas sobre você (como “treino às 7h”) para te ajudar melhor. Você vê tudo aqui, muda e apaga quando quiser. Saúde e dinheiro só entram se você mesmo confirmar.</p>
      <button type="button" class="btn btn--primary btn--block" data-mop="consentir">Deixar o Lembra lembrar</button>`;
  }
  const itens = m.itens || [];
  return `<form class="mem__add" data-madd><input class="input" name="t" maxlength="200" placeholder="Escreva algo para o Lembra lembrar" aria-label="Nova lembrança"><button class="btn btn--primary" type="submit">Guardar</button></form>
    ${itens.length ? `<div class="list">${itens.map((i) => `<div class="list__row" data-id="${esc(i.id)}"><span><b>${esc(i.texto)}</b><small>${esc(NOMES[i.cat] || 'Outros')} · ${i.tipo === 'inferido' ? 'o Lembra percebeu' : 'você confirmou'}</small></span>
      ${i.tipo === 'inferido' ? `<button type="button" class="btn btn--soft btn--sm" data-mop="confirmar" data-id="${esc(i.id)}">Está certo</button>` : `<button type="button" class="btn btn--soft btn--sm" data-medit="${esc(i.id)}">Mudar</button>`}
      <button type="button" class="btn btn--soft btn--sm" data-mop="apagar" data-id="${esc(i.id)}" aria-label="Apagar">Apagar</button></div>`).join('')}</div>` : '<p class="fhelp">Ainda não tem nada guardado.</p>'}
    <div class="list"><button type="button" class="list__row" data-mop="apagarTudo"><span><b>Apagar tudo</b><small>Some tudo o que está guardado</small></span></button>
    <button type="button" class="list__row" data-mop="revogar"><span><b>Não quero mais</b><small>Desliga a memória e apaga tudo</small></span></button></div>`;
}

export function abreMemoria() {
  let m = null;
  const a = openSheet({ html: `${sheetHead('O que o Lembra lembra de você')}<div class="page page--sheet mem" data-mcorpo><p class="fhelp">Carregando…</p></div>` });
  const corpo = () => a.el.querySelector('[data-mcorpo]');
  const pinta = () => { corpo().innerHTML = htmlMemoria(m); };
  const manda = async (op) => {
    try { const r = await api('/memoria', op); if (r && r.ok) { m = r.memoria; pinta(); return true; } } catch { /* sem internet */ }
    toast('Não consegui agora. Tente de novo em instantes.'); return false;
  };
  manda({ op: 'ver' });
  a.el.addEventListener('click', async (ev) => {
    const b = ev.target.closest('[data-mop],[data-medit]'); if (!b) return;
    if (b.dataset.medit) {
      const it = m.itens.find((i) => i.id === b.dataset.medit); const t = it && prompt('Mudar para:', it.texto);
      if (t && t.trim()) manda({ op: 'editar', id: it.id, item: { texto: t, cat: it.cat } });
      return;
    }
    const op = b.dataset.mop;
    if ((op === 'apagarTudo' || op === 'revogar') && !confirm(op === 'revogar' ? 'Desligar a memória e apagar tudo?' : 'Apagar tudo o que está guardado?')) return;
    if (await manda({ op, id: b.dataset.id }) && op === 'revogar') toast('Pronto, apaguei tudo.');
  });
  a.el.addEventListener('submit', (ev) => {
    const f = ev.target.closest('[data-madd]'); if (!f) return; ev.preventDefault();
    const t = f.t.value.trim(); if (t) manda({ op: 'adicionar', item: { texto: t } });
  });
  return a;
}
