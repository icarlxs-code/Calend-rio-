import { linkDoAtendimento } from '../atendimento-resposta.js';
import { openSheet, sheetHead, toast } from '../components.js';
import { store } from '../store.js';
import { esc, todayKey } from '../utils.js';
import { lerPedido, horariosDeAtendimento } from '../atendimento.js';

const rotulos = { aguardando: 'Aguardando resposta', confirmado: 'Confirmado', remarcacao: 'Pediu outro horário', faltou: 'Faltou' };

export function abrirAtendimento({ revisar, evento, dataInicial, mensagem } = {}) {
  const hoje = todayKey();
  const doDia = store.eventsOn(evento?.date || hoje, { person: store.me || 'all' });
  const resumo = Object.entries(rotulos).map(([id, label]) =>
    `<li>${label} <strong>${doDia.filter(e => e.atendimento === id).length}</strong></li>`).join('');
  const api = openSheet({ html: sheetHead(evento ? 'Resposta do cliente' : 'Agendar pelo WhatsApp') + (evento ? `
    <form style="padding:1rem;display:grid;gap:1rem">
      <a class="btn btn--primary" data-whatsapp target="_blank" rel="noopener noreferrer">Compartilhar no WhatsApp</a>
      <details><summary>Respostas no dia do atendimento</summary><ul>${resumo}</ul></details>
      <details><summary>Editar resposta ou informar telefones</summary><label>Status <select name="status">${Object.entries(rotulos).map(([id, titulo]) => `<option value="${id}" ${id === evento.atendimento ? 'selected' : ''}>${titulo}</option>`).join('')}</select></label>
      <label>WhatsApp do cliente (opcional) <input name="cliente" type="tel"></label>
      <button type="button" class="btn" data-contato hidden>Escolher dos contatos</button>
      <label>Seu WhatsApp com DDD <input name="telefone" type="tel" autocomplete="tel"></label>


      <button class="btn btn--primary">Salvar status</button></details>
    </form>` : `
    <form style="padding:1rem;display:grid;gap:.85rem">
      <label>Mensagem do cliente <textarea name="pedido" rows="3" placeholder="Consigo sexta depois das 15h?"></textarea></label>


      <label>Dia <input name="data" type="date" required min="${todayKey()}" value="${dataInicial >= hoje ? esc(dataInicial) : hoje}"></label>
      <details><summary>Serviço e duração</summary>
      <label>Serviço <input name="servico" placeholder="Atendimento" maxlength="100"></label><label>Duração em minutos <input name="duracao" type="number" value="60" min="15" max="480" step="15" required></label></details>
      <details><summary>Janela de atendimento</summary>
        <label>De <input name="inicio" type="time" value="09:00" required></label>
        <label>Até <input name="fim" type="time" value="18:00" required></label>
      </details>
      <label>Horário livre <select name="horario" required></select></label>
      <p role="status"></p>
      <button type="submit" class="btn btn--primary">Reservar horário</button>
    </form>`), onMount: ({el, close}) => {
    const form = el.querySelector('form');
    const f = form.elements;
    if (evento) {
      const link = form.querySelector('[data-whatsapp]');
      const chave = 'lembra.whatsapp.atendimento.' + (store.user?.uid || store.me || 'local');
      try { f.telefone.value = localStorage.getItem(chave) || ''; } catch {}
      let automatico = null;
      const preparar = () => {
        link.hidden = true;
        link.removeAttribute('href');
        const digitos = f.telefone.value.replace(/\D/g, '');
        const telefone = /^\d{10,11}$/.test(digitos) ? '55'+digitos : digitos;

        const url = new URL('atendimento/', document.baseURI);
        url.hash = new URLSearchParams({ d:evento.date, h:evento.time, w:telefone });
        const cliente = f.cliente.value.replace(/\D/g, '');
        const destino = /^\d{10,11}$/.test(cliente) ? '55' + cliente : cliente;
        if (cliente && !/^55\d{10,11}$/.test(destino)) return;
        link.textContent = destino ? 'Abrir conversa com o cliente' : 'Escolher conversa no WhatsApp';
        const quando = evento.date.split('-').reverse().join('/') + ' às ' + evento.time;
        const retorno = automatico || (/^55\d{10,11}$/.test(telefone) ? url.href : '');
        link.href = 'https://wa.me/' + destino + '?text=' + encodeURIComponent('Seu horário: '+quando+'. '+(retorno ? 'Confirme ou peça outro horário: '+retorno : 'Pode confirmar por aqui?'));
        link.hidden = false;
      };
      f.telefone.addEventListener('input', preparar);
      f.cliente.addEventListener('input', preparar);
      const contatos = form.querySelector('[data-contato]');
      if (navigator.contacts?.select) {
        contatos.hidden = false;
        contatos.onclick = async () => {
          try {
            const [contato] = await navigator.contacts.select(['tel'], { multiple: false });
            if (contato?.tel?.[0]) { f.cliente.value = contato.tel[0]; preparar(); }
          } catch { /* Pode preencher o número manualmente. */ }
        };
      }
      link.addEventListener('click', () => { try { localStorage.setItem(chave, f.telefone.value); } catch {} });
      preparar();
      if (store.mode === 'cloud') {
        link.removeAttribute('href');
        link.textContent = 'Preparando confirmação…';
        Promise.race([linkDoAtendimento(evento), new Promise(resolve => setTimeout(resolve, 5500, null))])
          .then(href => { automatico=href; }).catch(()=>{}).finally(preparar);
      }
      form.onsubmit = async (e) => {
        e.preventDefault();
        const atual = store.event(evento.id);
        if (!atual || !store.canEdit('events', atual)) return;
        try { await store.upsert('events', {...atual, atendimento:f.status.value}); close(); toast('Status atualizado'); }
        catch { toast('Não deu para salvar o status. Tente novamente.'); }
      };
      return;
    }
    let pedido = {};
    const atualizar = () => {
      const data = f.data.value;
      const horarios = horariosDeAtendimento({ eventos:store.eventsOn(data).filter(e => !store.me || !e.assignees?.length || e.assignees.includes(store.me)),
        data, duracao:+f.duracao.value, inicio:f.inicio.value, fim:f.fim.value, pedido });
      const atual = f.horario.value;
      f.horario.innerHTML = horarios.map(h => `<option value="${esc(h)}">${esc(h)}</option>`).join('');
      if (horarios.includes(atual)) f.horario.value = atual;
      el.querySelector('[role=status]').textContent = horarios.length ? `${horarios.length} horários disponíveis. Revise a data e a duração.` : 'Nenhum horário livre nessa janela.';
      form.querySelector('[type=submit], .btn--primary').disabled = !horarios.length;
    };
    f.pedido.addEventListener('input', () => {
      pedido = lerPedido(f.pedido.value);
      if (pedido.data) f.data.value = pedido.data;
      f.horario.selectedIndex = -1;
      atualizar();
      if (!pedido.data) el.querySelector('[role=status]').textContent = 'Escolha a data do atendimento.';
    });
    form.onchange = (e) => { if (e.target !== f.horario) atualizar(); };
    form.onsubmit = e => {
      e.preventDefault();
      if (!f.horario.value) return;
      const opcoes = {date:f.data.value, time:f.horario.value, title:f.servico.value.trim() || 'Atendimento', salvarDireto:true, duration:+f.duracao.value, atendimento:'aguardando'};
      close();
      revisar(opcoes);
    };
    if (mensagem) {
      f.pedido.value = mensagem;
      f.pedido.dispatchEvent(new Event('input'));
    } else atualizar();
  } });
  return api;
}
