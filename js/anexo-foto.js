/* Foto anexada a um lembrete, compromisso, atendimento ou lançamento (vinda do "Compartilhar" do Android).
   Usa o mesmo jeito que o app já guarda imagem nos itens (como a logo das empresas): um JPEG pequeno em
   data:image dentro do próprio item, conferido pelo mesmo filtro (safeLogo). Uma foto por item. */
import { safeLogo } from './sanitize.js';
import { icon } from './icons.js';
import { confirmDialog } from './components.js';

/** puro: a foto só vale se for uma imagem de verdade e pequena */
export const fotoOk = (src) => !!safeLogo(src);
/** puro: o item com a foto (ou igual, se a foto não servir) */
export const comFoto = (it, foto) => (fotoOk(foto) ? { ...it, foto } : { ...it });
/** puro: o item sem a foto (o campo sai de vez, não fica vazio) */
export const semFoto = (it) => { const { foto: _f, ...resto } = it || {}; return resto; };

export const fotoHtml = (src, { remover = true } = {}) => (fotoOk(src) ? `<figure class="anexo" data-anexo>
  <button type="button" class="anexo__ver" data-anexo-ver aria-label="Ver a foto"><img src="${src}" alt="Foto anexada" draggable="false"></button>
  ${remover ? `<button type="button" class="btn btn--ghost btn--sm anexo__tira" data-anexo-tira>${icon('trash', 14)} Remover foto</button>` : ''}
</figure>` : '');

/* a foto em tela cheia (mesmo visual da foto do chat); toque fecha */
export function verFoto(src) {
  if (!fotoOk(src)) return;
  const w = document.createElement('div'); w.className = 'stv is-in stv--ver'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Foto');
  w.innerHTML = `<button class="stv__x" data-x aria-label="Fechar">${icon('x', 24)}</button><div class="stv__img"><img src="${src}" alt="Foto anexada" draggable="false"></div>`;
  w.onclick = () => w.remove();
  (document.getElementById('sheets') || document.body).appendChild(w);
}

/** liga os botões da foto dentro de el; aoTirar() é chamado depois de a pessoa confirmar */
export function ligaFoto(el, src, aoTirar) {
  const box = el?.querySelector('[data-anexo]'); if (!box) return;
  box.querySelector('[data-anexo-ver]')?.addEventListener('click', () => verFoto(src));
  box.querySelector('[data-anexo-tira]')?.addEventListener('click', async () => {
    if (!(await confirmDialog({ title: 'Remover a foto?', text: 'O resto continua igual.', ok: 'Remover', danger: true }))) return;
    aoTirar();
  });
}
