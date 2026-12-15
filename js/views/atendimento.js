/* Agendar pelo WhatsApp: cola a mensagem do cliente, escolhe o dia e um horário livre, reserva e manda a
   confirmação no WhatsApp com um link onde o cliente confirma ou pede outro horário (a resposta volta pra agenda). */
import { linkDoAtendimento } from '../atendimento-resposta.js';
import { openSheet, sheetHead, toast } from '../components.js';
import { store } from '../store.js';
import { esc, todayKey, addDays, fromKey, fmtTime, dayLabel } from '../utils.js';
import { lerPedido, horariosDeAtendimento } from '../atendimento.js';

const ROTULOS = { aguardando: 'Aguardando', confirmado: 'Confirmado', remarcacao: 'Pediu outro horário', faltou: 'Faltou' };
const WD = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const K_JANELA = 'lembra.wa.janela', K_FONE = () => 'lembra.whatsapp.atendimento.' + (store.user?.uid || store.me || 'local');
const ler = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const grava = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ok */ } };
const digitos = (s) => String(s || '').replace(/\D/g, '');
const comDDI = (s) => { const d = digitos(s); return /^\d{10,11}$/.test(d) ? '55' + d : /^55\d{10,11}$/.test(d) ? d : ''; };
export const ICON_WA = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>';
/* quem o cliente é (nome e número): vale para a próxima reserva salva neste aparelho */
let clienteDaReserva = null;

const mensagemPara = (ev, nome, link) => {
  const q = `${WD[fromKey(ev.date).getDay()]}, ${ev.date.split('-').reverse().slice(0, 2).join('/')} às ${fmtTime(ev.time)}`;
  const oi = nome ? `Olá, ${nome.split(' ')[0]}!` : 'Olá!';
  return `${oi} Seu horário${ev.title && ev.title !== 'Atendimento' ? ` de ${ev.title}` : ''} ficou para ${q}. ` + (link ? `Confirme ou peça outro horário por aqui: ${link}` : 'Pode confirmar por aqui?');
};

export function abrirAtendimento(o = {}) { return o.evento ? folhaResposta(o.evento) : folhaReserva(o); }

/* ---------- 1) reservar ---------- */
function folhaReserva({ revisar, dataInicial, mensagem } = {}) {
  const hoje = todayKey(), jan = ler(K_JANELA, { de: '09:00', ate: '18:00', dur: 60 });
  const st = { data: dataInicial && dataInicial >= hoje ? dataInicial : hoje, dur: jan.dur || 60, de: jan.de, ate: jan.ate, hora: '', pedido: {} };
  const dias = Array.from({ length: 14 }, (_, i) => addDays(hoje, i));
  const diaBtn = (d, i) => `<button type="button" class="wa__dia" data-dia="${d}"><small>${i === 0 ? 'hoje' : i === 1 ? 'amanhã' : WD[fromKey(d).getDay()]}</small><b>${fromKey(d).getDate()}</b></button>`;
  return openSheet({ className: 'sheet--wa', html: sheetHead('Agendar pelo WhatsApp') + `
    <form class="wa" novalidate>
      <div class="wa__bloco">
        <label class="flabel" for="wa-msg">Mensagem do cliente <span class="wa__opc">opcional</span></label>
        <textarea id="wa-msg" class="input wa__msg" name="pedido" rows="2" placeholder="Cole aqui. Ex.: “consigo sexta depois das 15h?”"></textarea>
        <p class="wa__lido" data-lido hidden></p>
      </div>
      <div class="wa__bloco">
        <span class="flabel">Dia</span>
        <div class="wa__dias" data-dias>${dias.map(diaBtn).join('')}</div>
      </div>
      <div class="wa__bloco wa__linha">
        <label class="wa__campo"><span class="flabel">Serviço</span><input class="input" name="servico" placeholder="Atendimento" maxlength="100"></label>
        <div class="wa__campo"><span class="flabel">Duração</span><div class="wa__durs" data-durs>${[30, 45, 60, 90, 120].map((m) => `<button type="button" class="wa__chip" data-dur="${m}">${m < 60 ? m + ' min' : Math.floor(m / 60) + (m % 60 ? 'h' + (m % 60) : ' h')}</button>`).join('')}</div></div>
      </div>
      <div class="wa__bloco">
        <div class="wa__tit"><span class="flabel">Horários livres</span><button type="button" class="btn-text btn-text--sm" data-janela>Atendo das <b data-de></b> às <b data-ate></b></button></div>
        <div class="wa__jan" data-jan hidden><label>De <input class="input" type="time" name="de"></label><label>Até <input class="input" type="time" name="ate"></label></div>
        <div class="wa__horas" data-horas></div>
      </div>
      <div class="wa__bloco wa__linha">
        <label class="wa__campo"><span class="flabel">Nome do cliente</span><input class="input" name="nome" autocomplete="off" placeholder="Opcional"></label>
        <label class="wa__campo"><span class="flabel">WhatsApp</span><input class="input" name="fone" type="tel" inputmode="tel" placeholder="(21) 99999-9999"></label>
      </div>
      <button type="button" class="btn-text btn-text--sm wa__contato" data-contato hidden>Escolher dos contatos</button>
      <div class="wa__rodape"><button type="submit" class="btn btn--primary btn--block wa__go" data-go disabled>Escolha um horário</button></div>
    </form>`, onMount: ({ el, close }) => {
    const form = el.querySelector('form'), f = form.elements;
    f.de.value = st.de; f.ate.value = st.ate;
    const pinta = () => {
      el.querySelectorAll('[data-dia]').forEach((b) => b.classList.toggle('is-on', b.dataset.dia === st.data));
      el.querySelectorAll('[data-dur]').forEach((b) => b.classList.toggle('is-on', +b.dataset.dur === st.dur));
      el.querySelector('[data-de]').textContent = fmtTime(st.de); el.querySelector('[data-ate]').textContent = fmtTime(st.ate);
      const eventos = store.eventsOn(st.data).filter((e) => !store.me || !e.assignees?.length || e.assignees.includes(store.me));
      const horas = horariosDeAtendimento({ eventos, data: st.data, duracao: st.dur, inicio: st.de, fim: st.ate, pedido: st.pedido });
      if (!horas.includes(st.hora)) st.hora = '';
      const lista = st.pedido.hora && !st.pedido.depois && !st.pedido.antes ? horas.slice(0, 12) : horas.slice().sort().slice(0, 24);
      el.querySelector('[data-horas]').innerHTML = lista.length
        ? lista.map((h) => `<button type="button" class="wa__hora${h === st.hora ? ' is-on' : ''}" data-hora="${h}">${fmtTime(h)}</button>`).join('')
        : `<p class="wa__vazio">Nenhum horário livre ${dayLabel(st.data).toLowerCase()} nessa janela. Tente outro dia.</p>`;
      const go = el.querySelector('[data-go]');
      go.disabled = !st.hora;
      go.textContent = st.hora ? `Reservar ${dayLabel(st.data).toLowerCase()} às ${fmtTime(st.hora)}` : 'Escolha um horário';
      el.querySelector(`[data-dia="${st.data}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center' });
    };
    const entende = () => {
      st.pedido = lerPedido(f.pedido.value || '');
      const p = st.pedido, lido = el.querySelector('[data-lido]');
      if (p.data && p.data >= hoje && p.data <= dias[dias.length - 1]) st.data = p.data;
      const partes = [p.data ? dayLabel(p.data) : '', p.hora ? `${p.depois ? 'depois das' : p.antes ? 'antes das' : 'perto das'} ${fmtTime(p.hora)}` : ''].filter(Boolean);
      lido.hidden = !partes.length; lido.textContent = partes.length ? `Entendi: ${partes.join(' · ')}` : '';
      if (p.hora && !p.depois && !p.antes) st.hora = '';
      pinta();
    };
    f.pedido.addEventListener('input', entende);
    el.querySelector('[data-dias]').onclick = (e) => { const b = e.target.closest('[data-dia]'); if (b) { st.data = b.dataset.dia; pinta(); } };
    el.querySelector('[data-durs]').onclick = (e) => { const b = e.target.closest('[data-dur]'); if (b) { st.dur = +b.dataset.dur; pinta(); } };
    el.querySelector('[data-horas]').onclick = (e) => { const b = e.target.closest('[data-hora]'); if (b) { st.hora = b.dataset.hora; pinta(); } };
    el.querySelector('[data-janela]').onclick = () => { const j = el.querySelector('[data-jan]'); j.hidden = !j.hidden; };
    const janela = () => { if (f.de.value && f.ate.value && f.de.value < f.ate.value) { st.de = f.de.value; st.ate = f.ate.value; pinta(); } };
    f.de.onchange = janela; f.ate.onchange = janela;
    const ct = el.querySelector('[data-contato]');
    if (navigator.contacts?.select) {
      ct.hidden = false;
      ct.onclick = async () => { try { const [c] = await navigator.contacts.select(['name', 'tel'], { multiple: false }); if (c?.tel?.[0]) f.fone.value = c.tel[0]; if (c?.name?.[0] && !f.nome.value) f.nome.value = c.name[0]; } catch { /* digita o número */ } };
    }
    form.onsubmit = (e) => {
      e.preventDefault();
      if (!st.hora) return;
      grava(K_JANELA, { de: st.de, ate: st.ate, dur: st.dur });
      clienteDaReserva = { date: st.data, time: st.hora, nome: f.nome.value.trim().slice(0, 60), fone: f.fone.value.trim() };
      close();
      revisar({ date: st.data, time: st.hora, title: f.servico.value.trim() || 'Atendimento', salvarDireto: true, duration: st.dur, atendimento: 'aguardando' });
    };
    if (mensagem) { f.pedido.value = mensagem; entende(); } else pinta();
  } });
}

/* ---------- 2) mandar a confirmação e acompanhar a resposta ---------- */
function folhaResposta(evento) {
  const cli = clienteDaReserva && clienteDaReserva.date === evento.date && clienteDaReserva.time === evento.time ? clienteDaReserva : null;
  clienteDaReserva = null;
  const nome0 = cli?.nome || evento.cliente?.nome || '', fone0 = cli?.fone || evento.cliente?.fone || '';
  return openSheet({ className: 'sheet--wa', html: sheetHead('Confirmar com o cliente') + `
    <div class="wa">
      <div class="wa__resumo">
        <b>${esc(evento.title || 'Atendimento')}</b>
        <span>${esc(dayLabel(evento.date))} às ${esc(fmtTime(evento.time))}</span>
      </div>
      <div class="wa__bloco wa__linha">
        <label class="wa__campo"><span class="flabel">Nome do cliente</span><input class="input" name="nome" value="${esc(nome0)}" placeholder="Opcional"></label>
        <label class="wa__campo"><span class="flabel">WhatsApp</span><input class="input" name="fone" type="tel" inputmode="tel" value="${esc(fone0)}" placeholder="(21) 99999-9999"></label>
      </div>
      <a class="btn btn--block wa__enviar is-busy" data-enviar target="_blank" rel="noopener noreferrer">${ICON_WA}<span>Preparando o link…</span></a>
      <p class="fhelp wa__dica" data-dica>O cliente recebe um link para confirmar ou pedir outro horário. A resposta aparece aqui sozinha.</p>
      <div class="wa__bloco">
        <span class="flabel">Resposta do cliente</span>
        <div class="wa__status" data-status>${Object.entries(ROTULOS).map(([k, t]) => `<button type="button" class="wa__chip st-${k}${(evento.atendimento || 'aguardando') === k ? ' is-on' : ''}" data-st="${k}">${t}</button>`).join('')}</div>
      </div>
      <details class="wa__mais" data-semnuvem hidden><summary>Sem conexão com a nuvem? Use seu número</summary>
        <label class="wa__campo"><span class="flabel">Seu WhatsApp com DDD</span><input class="input" name="meu" type="tel" inputmode="tel"></label>
        <p class="fhelp">O cliente responde direto pra você no WhatsApp.</p>
      </details>
    </div>`, onMount: ({ el }) => {
    const q = (n) => el.querySelector(`[name="${n}"]`), a = el.querySelector('[data-enviar]');
    q('meu').value = ler(K_FONE(), '') || '';
    let link = null, pronto = store.mode !== 'cloud';
    const monta = () => {
      const ev = store.event(evento.id) || evento, nome = q('nome').value.trim(), destino = comDDI(q('fone').value);
      const meu = comDDI(q('meu').value);
      let retorno = link;
      if (!retorno && meu) { const u = new URL('atendimento/', document.baseURI); u.hash = new URLSearchParams({ d: ev.date, h: ev.time, w: meu }); retorno = u.href; }
      a.classList.toggle('is-busy', !pronto);
      a.querySelector('span').textContent = !pronto ? 'Preparando o link…' : destino ? `Enviar para ${nome ? nome.split(' ')[0] : 'o cliente'} no WhatsApp` : 'Escolher a conversa no WhatsApp';
      if (pronto) a.href = `https://wa.me/${destino}?text=${encodeURIComponent(mensagemPara(ev, nome, retorno))}`; else a.removeAttribute('href');
      el.querySelector('[data-semnuvem]').hidden = !(pronto && !link);
    };
    ['nome', 'fone', 'meu'].forEach((n) => q(n).addEventListener('input', monta));
    a.addEventListener('click', (e) => {
      if (!pronto) { e.preventDefault(); return; }
      grava(K_FONE(), q('meu').value);
      const ev = store.event(evento.id);
      const cliente = { nome: q('nome').value.trim().slice(0, 60), fone: q('fone').value.trim().slice(0, 30) };
      if (ev && store.canEdit('events', ev) && (cliente.nome !== (ev.cliente?.nome || '') || cliente.fone !== (ev.cliente?.fone || ''))) store.upsert('events', { ...ev, cliente }).catch(() => {});
    });
    el.querySelector('[data-status]').onclick = async (e) => {
      const b = e.target.closest('[data-st]'); if (!b) return;
      const atual = store.event(evento.id);
      if (!atual || !store.canEdit('events', atual)) return;
      el.querySelectorAll('[data-st]').forEach((x) => x.classList.toggle('is-on', x === b));
      try { await store.upsert('events', { ...atual, atendimento: b.dataset.st }); toast(`Marcado: ${ROTULOS[b.dataset.st]}`); } catch { toast('Não deu para salvar agora. Tente de novo.'); }
    };
    monta();
    // o cliente informado na reserva já fica no atendimento (a lista de Clientes não depende de tocar em "Enviar")
    if (cli && (cli.nome || cli.fone)) { const e0 = store.event(evento.id); if (e0 && store.canEdit('events', e0) && !e0.cliente) store.upsert('events', { ...e0, cliente: { nome: String(cli.nome || '').slice(0, 60), fone: String(cli.fone || '').slice(0, 30) } }).catch(() => {}); }
    if (store.mode === 'cloud') {
      Promise.race([linkDoAtendimento(store.event(evento.id) || evento), new Promise((r) => setTimeout(r, 6000, null))])
        .then((h) => { link = h || null; }).catch(() => {}).finally(() => { pronto = true; monta(); });
    }
  } });
}
