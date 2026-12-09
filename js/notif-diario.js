/* "Ver o que o servidor enviou": o diário de entrega dos últimos 3 dias (só tipo e resultado, nunca o texto).
   Mostra se os avisos estão saindo, sendo segurados (limite, tipo desligado) ou se a Apple/Google recusou. */
import { mensagemAmigavel } from './erro-amigavel.js';
import { api, permission, deviceRegistered, register } from './avisos.js';
import { openSheet, sheetHead, toast } from './components.js';
import { esc } from './utils.js';
const NOME = { morning: 'Bom dia', night: 'Boa noite', water: 'Água', lunch: 'Almoço', dinner: 'Jantar', motivation: 'Motivação', counsel: 'Conselho', mind: 'Mente', verse: 'Versículo', selfcare: 'Pausa', habit: 'Hábito', agenda: 'Agenda', checkin: 'Algo pra marcar', streak: 'Sequência', rank: 'Ranking', social: 'Pessoas', amigo: 'Mensagens do dia' };
const hora = (t) => new Date(t).toLocaleString('pt-BR', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
export async function abreDiario() {
  let d;
  try { d = await api('/notif/diario', {}); } catch (e) { return toast(mensagemAmigavel(e, 'Não consegui ver agora.')); }
  const L = (d.diario || []).slice().reverse(), hoje = new Date().toDateString();
  const deHoje = L.filter((x) => new Date(x.at).toDateString() === hoje), ok = deHoje.filter((x) => /^[1-9]/.test(x.r)).length;
  // o estado DESTE celular vem primeiro: sem permissão ou sem cadastro, nada chega aqui, por melhor que o servidor esteja
  const perm = permission();
  if (perm === 'granted' && !deviceRegistered()) await register().catch(() => {});
  const local = perm === 'denied' ? 'Este celular bloqueou as notificações do Lembra. Ligue em Ajustes do iPhone → Notificações → Lembra.'
    : perm !== 'granted' ? 'Este celular ainda não deu permissão de notificação. Toque em "Ativar" nas notificações.'
    : !deviceRegistered() ? 'Este celular não conseguiu se cadastrar no servidor. Abra de novo com internet.' : '';
  const resumo = local ? local : !d.aparelhos.length ? 'Este servidor não tem nenhum aparelho seu com avisos ligados. Toque em "Ativar" nas notificações.'
    : !d.perfil ? 'As mensagens do dia estão paradas: o app ainda não mandou seu perfil. Abra o Lembra uma vez com internet.'
    : `Hoje: ${ok} de ${deHoje.length} tentativas chegaram ao serviço de avisos do celular.`;
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('O que o servidor enviou')}<div class="page page--sheet fz">
      <section class="fz__card"><b>${esc(resumo)}</b><p class="fhelp">${d.aparelhos.length} aparelho(s) cadastrado(s).${d.proximo ? ` Próxima verificação: ${hora(d.proximo)}.` : ''}</p>
      <p class="fhelp">"Chegou ao serviço" quer dizer que a Apple/Google aceitou. Se aceitou e não apareceu, confira Ajustes do iPhone → Notificações → Lembra e o modo Foco.</p></section>
      ${L.map((x) => `<div class="fz__row"><div class="fz__rt"><strong>${esc(NOME[x.k] || x.k)}</strong><small>${hora(x.at)} · ${esc(x.r)}</small></div></div>`).join('') || '<p class="fhelp">Nada registrado nos últimos 3 dias.</p>'}
    </div>`,
  });
}
