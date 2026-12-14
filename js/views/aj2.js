/* Ajustes no design V2: cartão de perfil no topo e cada assunto como uma linha
   com ícone colorido e uma frase curta do que tem dentro. Vale para o Pessoal e o Trabalho. */
import { store } from '../store.js';
import { avatar } from '../components.js';
import { icon } from '../icons.js';
import { esc } from '../utils.js';
import { offensive, levelInfo } from '../game.js';

const tenta = (f, d) => { try { return f(); } catch { return d; } };

/* Cartão do topo: quem é você, nível, sequência e quanto já tem guardado */
export function perfilHero({ pessoal = false, n = 0, nTxt = '' } = {}) {
  const me = store.member(store.me);
  const L = tenta(levelInfo, null);
  const o = tenta(offensive, { days: 0 });
  const nome = me?.name || 'Você';
  const sub = store.user?.email || (pessoal ? 'Só você vê o Pessoal' : 'Neste celular');
  const foto = me ? avatar(me.id, 64) : `<span class="aj2__ini">${icon('user', 28)}</span>`;
  return `<section class="aj2" aria-label="Seu perfil">
    <div class="aj2__top">
      <button class="aj2__av" data-action="profile" aria-label="Perfil e conquistas">${foto}</button>
      <div class="aj2__id"><b>${esc(nome)}</b><small>${esc(sub)}</small></div>
      ${store.solo && !store.visita ? `<button class="aj2__ed" data-action="edit-profile">${icon('edit', 15)} Editar</button>` : ''}
    </div>
    <div class="aj2__stats">
      ${L ? `<button class="aj2__st" data-action="profile"><span>Nível</span><b>${L.level}</b><i class="l-xp"><i style="width:${Math.round(L.pct * 100)}%"></i></i></button>` : ''}
      <button class="aj2__st" data-action="profile"><span>Sequência</span><b>${o.days || 0}<small> ${o.days === 1 ? 'dia' : 'dias'}</small></b></button>
      <div class="aj2__st"><span>${esc(nTxt || (pessoal ? 'Guardados' : 'Na agenda'))}</span><b>${n}</b></div>
    </div>
  </section>`;
}

/* cor do ícone e frase curta de cada assunto (pelo título que já existe) */
const LINHAS = [
  [/avisos no celular|^notifica/i, '#FF9500', 'Lembretes, resumo do dia e mensagens'],
  [/uso de hoje/i, '#FFB800', 'Quanto do assistente você já usou hoje'],
  [/ícone próprio/i, '#FF2D55', 'O Pessoal como se fosse outro app'],
  [/privacidade/i, '#8E8E93', 'Quem consegue ver o que você anota'],
  [/sua conta|quem está usando/i, '#0A84FF', 'Seu acesso e os aparelhos conectados'],
  [/assistente/i, '#5856D6', 'O que o assistente faz por você'],
  [/calendário do iphone/i, '#FF3B30', 'Alarmes no app Calendário do celular'],
  [/sincroniza/i, '#30B0C7', 'Se tudo está salvo na nuvem'],
  [/instalar/i, '#34C759', 'Ícone na Tela de Início e avisos'],
  [/melhores horários/i, '#E0A800', 'Os horários que costumam render mais'],
  [/dados e backup/i, '#5AC8FA', 'Baixar ou trazer de volta uma cópia'],
  [/versão/i, '#636366', 'Qual Lembra está neste celular'],
  [/aparência/i, '#AF52DE', 'Claro, escuro e sons'],
  [/dia de trabalho/i, '#FF9F0A', 'Expediente, almoço e folgas'],
  [/seu plano/i, '#17A35C', 'Assinatura e o que está liberado'],
];

/* chamada depois que os assuntos viram linhas que abrem (recolhe, no app.js) */
export function decoraAjustes(view) {
  view.querySelectorAll('.page .acc > .block__title').forEach((h) => {
    if (h.dataset.aj2) return;
    h.dataset.aj2 = '1';
    const ic = h.querySelector(':scope > .ic:first-child');
    const txt = [...h.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').trim();
    const L = LINHAS.find(([re]) => re.test(txt));
    if (ic) { const t = document.createElement('span'); t.className = 'aj2-ic'; t.style.setProperty('--c', L ? L[1] : '#8E8E93'); ic.replaceWith(t); t.append(ic); }
    // o texto solto do título vira "nome + frase curta"
    [...h.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).forEach((n) => n.remove());
    const box = document.createElement('span'); box.className = 'aj2-tx';
    box.innerHTML = `<b>${esc(txt)}</b>${L ? `<small>${esc(L[2])}</small>` : ''}`;
    const seta = h.querySelector(':scope > .ic:last-child');
    if (seta) seta.before(box); else h.append(box);
  });
}
