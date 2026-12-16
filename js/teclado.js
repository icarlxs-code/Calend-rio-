/* Teclado em formulários (celular e computador)
   - Enter num campo leva ao próximo campo da mesma ficha, como o "Próximo" do iPhone e do Android.
   - No último campo, Enter conclui: no celular fecha o teclado; no computador aperta o botão de salvar.
   - Campos de uma linha só (busca, conversa, "anotar rápido") continuam enviando com Enter.
   O teclado do celular mostra "Próximo" ou "Concluir" (enterkeyhint) de acordo. */
const CAMPOS = 'input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]):not([type=button]):not([type=submit]):not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly]), select:not([disabled])';
const TEXTO = 'input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]):not([type=button]):not([type=submit]):not([disabled]), textarea:not([disabled])';
// campos que já têm um Enter próprio (mandar, buscar, adicionar item)
const FORA = '[data-chat], .chat, .conv, .msgbar, .privado, .pv, .stv, .busca, .pcbusca, .achar, .msel, [data-enter="livre"]';
const SALVAR = /^(salvar|entrar|criar|adicionar|agendar|continuar|concluir|pronto|cadastrar|guardar|anotar|enviar código|confirmar)\b/i;

const visivel = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
const caixaDe = (el) => el.closest('form') || el.closest('.sheet, [role="dialog"], .ficha, .login, .ob') || null;
const camposDe = (caixa) => [...caixa.querySelectorAll(CAMPOS)].filter(visivel);
const deUmaLinha = (caixa) => [...caixa.querySelectorAll(TEXTO)].filter(visivel).length < 2;
const toque = () => matchMedia('(pointer: coarse)').matches;

function botaoSalvar(caixa) {
  const lugar = caixa.closest('.sheet, [role="dialog"], .login, .ob') || caixa;
  const bs = [...lugar.querySelectorAll('button, [role="button"], input[type=submit]')].filter((b) => visivel(b) && !b.disabled);
  return bs.find((b) => b.type === 'submit' && b.form === caixa) || bs.find((b) => b.matches('[data-save]')) || bs.find((b) => SALVAR.test((b.textContent || b.value || '').trim())) || null;
}

export function proximoCampo(el) {
  const caixa = caixaDe(el);
  if (!caixa) return null;
  const lista = camposDe(caixa);
  return lista[lista.indexOf(el) + 1] || null;
}

function aoFocar(e) {
  const el = e.target;
  if (el?.tagName !== 'INPUT' || el.hasAttribute('enterkeyhint') || el.closest(FORA)) return;
  const caixa = caixaDe(el);
  if (el.type === 'search') { el.setAttribute('enterkeyhint', 'search'); return; }
  if (!caixa || deUmaLinha(caixa)) return;
  el.setAttribute('enterkeyhint', proximoCampo(el) ? 'next' : 'done');
}

function aoApertar(e) {
  const el = e.target;
  if (e.key !== 'Enter' || e.defaultPrevented || e.isComposing || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
  if (el?.tagName !== 'INPUT' || el.type === 'search' || el.closest(FORA)) return;
  const dica = el.getAttribute('enterkeyhint');
  if (dica === 'send' || dica === 'search' || dica === 'go') return;
  const caixa = caixaDe(el);
  if (!caixa || deUmaLinha(caixa)) return;
  const nx = proximoCampo(el);
  if (nx) {
    e.preventDefault();
    nx.focus({ preventScroll: true });
    try { nx.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch { /* ok */ }
    return;
  }
  // último campo: conclui. Formulário com botão de enviar de verdade (ex.: login) segue o caminho normal do navegador
  if (caixa.tagName === 'FORM' && caixa.querySelector('[type=submit]')) return;
  e.preventDefault();
  if (toque()) { el.blur(); return; }
  const b = botaoSalvar(caixa);
  if (b) b.click();
}

export function ligaTeclado() {
  if (typeof document === 'undefined' || window.__tecladoLigado) return;
  window.__tecladoLigado = true;
  document.addEventListener('focusin', aoFocar);
  document.addEventListener('keydown', aoApertar);
}
