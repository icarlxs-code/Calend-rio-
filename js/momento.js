/* Momentos: tela curta de confirmação com GIF animado, frase e "Continuar".
   Leve: um overlay só, some sozinho em alguns segundos, toque fora ou Esc fecha.
   `umaVezPorDia` evita repetir o mesmo momento no mesmo dia (ex.: cada dose de remédio). */
import { esc, todayKey } from './utils.js';

const TXT = {
  sucesso: ['Feito!', 'Tudo anotado.'],
  remedio: ['Remédio tomado!', 'Você se cuidou hoje.'],
  dinheiro: ['Dinheiro anotado!', 'Seu saldo já está atualizado.'],
  habito: ['Hábito feito!', 'Mais um dia na sua ofensiva.'],
  evento: ['Evento salvo!', 'Eu te lembro na hora certa.'],
  conquista: ['Conquista!', 'Você mandou bem.'],
  dupla: ['Agora vocês são dupla!', 'A agenda de vocês está junta.'],
  ciclo: ['Parabéns, sua menstruação tá regulada!', 'Seu ciclo está dentro do seu ritmo de sempre.'],
  papanicolau: ['Parabéns, você se cuidou!', 'Exame em dia.'],
  'ciclo-atrasada': ['Sua menstruação está atrasada', 'Atrasos acontecem por estresse, rotina ou método. Se tiver dúvida, um teste ou uma conversa com seu médico ajudam. Estou aqui com você.'],
  'conta-antecipada': ['Pagou antes! Que orgulho.', 'Conta paga antes do vencimento.'],
  'conta-atrasada-paga': ['Ufa, conta em dia!', 'Uma preocupação a menos.'],
};

const chave = (k) => `lembra.momento.${k}`;
const reduz = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };

export function momento(k, { titulo, texto, umaVezPorDia = false, ms = 3800 } = {}) {
  if (typeof document === 'undefined') return;
  if (umaVezPorDia) { try { if (localStorage.getItem(chave(k)) === todayKey()) return; localStorage.setItem(chave(k), todayKey()); } catch { /* sem armazenamento: mostra */ } }
  document.querySelector('.momento')?.remove();
  const [t0, s0] = TXT[k] || TXT.sucesso;
  const calmo = k === 'ciclo-atrasada';
  const el = document.createElement('div');
  el.className = `momento${calmo ? ' momento--calmo' : ''}${reduz() ? ' is-parado' : ''}`;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-live', 'polite');
  el.innerHTML = `<div class="momento__card"><img class="momento__gif" src="./assets/momentos/${k}.gif" alt="" width="160" height="160" decoding="async">
    <b class="momento__t">${esc(titulo || t0)}</b><small class="momento__s">${esc(texto || s0)}</small>
    <button type="button" class="btn btn--primary momento__ok">Continuar</button></div>`;
  let fim;
  const fecha = () => { clearTimeout(fim); el.classList.add('is-saindo'); setTimeout(() => el.remove(), 220); document.removeEventListener('keydown', esc_); };
  const esc_ = (e) => { if (e.key === 'Escape') fecha(); };
  el.addEventListener('click', (e) => { if (e.target === el || e.target.closest('.momento__ok')) fecha(); });
  document.addEventListener('keydown', esc_);
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('is-on'));
  if (!calmo) fim = setTimeout(fecha, ms);
  return fecha;
}
