/* "Seus ritmos": o que o Lembra aprendeu sobre os cuidados da pessoa (cabelo, unha, sobrancelha, dentista…).
   Para cada um: a última vez, de quanto em quanto tempo ela faz, quando é o próximo e como está (em dia,
   chegando, hoje, atrasado). Ações: "Já fiz" (anota como feito e o ritmo se ajusta), "Marcar" (abre o editor
   já preenchido), "Depois" (adia o aviso) e "Não lembrar" (silencia esse assunto; dá pra voltar).
   É para cá que leva a notificação "Esqueceu de cortar o cabelo?". Tudo no aparelho, com a agenda da pessoa. */
import { openSheet, sheetHead, toast } from './components.js';
import { icon } from './icons.js';
import { esc, todayKey, addDays, diffDays } from './utils.js';
import { personal, savePersonal, savePrefs, meusRitmos, primeiroNome } from './personal.js';
import { habitosDe, fraseHabito, ritmoTxt, verboDe } from './habitos.js';
import { itemTile } from './views/personal.js';
import { sininho, vivo, alive } from './sininho.js';

const MESC = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const curto = (d) => `${+d.slice(8, 10)} ${MESC[+d.slice(5, 7) - 1]}`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const ORDEM = (h) => (h.situacao === 'em-dia' ? 4 : h.atraso >= 0 ? 0 : h.situacao === 'chegando' ? 1 : 3);

/** o selo de situação: texto + tom (ok, vem, hoje, atraso, longe) */
export function seloRitmo(h, t = todayKey()) {
  if (h.situacao === 'em-dia') return { txt: `Marcado · ${curto(h.marcado)}`, tom: 'ok' };
  if (h.atraso > 0) return { txt: h.atraso === 1 ? '1 dia de atraso' : `${h.atraso} dias de atraso`, tom: 'atraso' };
  if (h.atraso === 0) return { txt: 'É hoje', tom: 'hoje' };
  const f = diffDays(t, h.previsto);
  if (f === 1) return { txt: 'Amanhã', tom: 'vem' };
  if (f <= 7) return { txt: `Em ${f} dias`, tom: 'vem' };
  return { txt: `Próximo · ${curto(h.previsto)}`, tom: 'longe' };
}

function cartao(h, t) {
  const s = seloRitmo(h, t), [, pass] = verboDe(h);
  const como = h.aprendido ? `aprendi com ${h.vezes} vezes` : '1ª vez · vou afinando';
  return `<li class="rit__it rit__it--${s.tom}" data-k="${esc(h.chave)}">
    <div class="rit__top">${itemTile({ title: h.titulo, cat: h.cat }, 40)}<span class="rit__t"><b>${esc(cap(h.nome))}</b><small>${esc(cap(ritmoTxt(h)))} · ${esc(como)}</small></span><span class="rit__st rit__st--${s.tom}">${esc(s.txt)}</span></div>
    <div class="rit__datas"><span><small>Última vez</small><b>${esc(curto(h.ultimo))}</b><em>${h.feito ? esc(pass) : 'marcado'}</em></span><span><small>${h.situacao === 'em-dia' ? 'Próxima (marcada)' : 'Dia de costume'}</small><b>${esc(curto(h.situacao === 'em-dia' ? h.marcado : h.previsto))}</b><em>${h.situacao === 'em-dia' ? 'já na agenda' : h.atraso > 0 ? 'passou' : h.atraso === 0 ? 'hoje' : `faltam ${diffDays(t, h.previsto)} dias`}</em></span></div>
    ${h.situacao === 'em-dia' ? '' : `<div class="rit__acts"><button type="button" class="rit__b rit__b--ok" data-fiz>${icon('check', 15)} Já fiz</button><button type="button" class="rit__b" data-marca>${icon('calendar', 15)} Marcar</button><button type="button" class="rit__b" data-adia>${icon('clock', 15)} Depois</button><button type="button" class="rit__b rit__b--x" data-cala aria-label="Não lembrar mais de ${esc(h.nome)}">${icon('mudo', 15)}</button></div>`}
  </li>`;
}

export function openRitmo(foco = '') {
  alive();
  const html = () => {
    const t = todayKey(), L = meusRitmos(t).sort((a, b) => ORDEM(a) - ORDEM(b) || b.atraso - a.atraso);
    const cala = personal.prefs.ritmoCala || {}, calados = habitosDe(personal.events, t).filter((h) => cala[h.chave]);
    const urg = L.find((h) => h.situacao !== 'em-dia' && h.situacao !== 'longe');
    const nome = primeiroNome();
    const fala = urg ? fraseHabito(urg, nome, t)?.texto : L.length ? `Tudo no ritmo${nome ? `, ${nome}` : ''}! Quando chegar o dia de algum cuidado, eu te aviso 💛` : 'Ainda estou aprendendo seus ritmos. Quando você marcar cabelo, unha, sobrancelha, dentista… eu percebo de quanto em quanto tempo você faz.';
    return `${sheetHead('Seus ritmos')}
    <div class="page page--sheet rit">
      <div class="rit__hero"><div class="rit__fig">${sininho(urg && urg.atraso > 0 ? 'desconfiado' : 'feliz', { size: 76 })}</div><p class="rit__bub">${esc(fala || '')}</p></div>
      ${L.length ? `<ul class="rit__list">${L.map((h) => cartao(h, t)).join('')}</ul>` : `<div class="rit__vazio">${icon('repeat', 22)}<p><b>Como funciona</b><br>Marcou “Cortar cabelo” dia 10? No dia 10 do mês seguinte, se ainda não tiver marcado de novo, eu pergunto: “Esqueceu de cortar o cabelo?”. Funciona com unha, sobrancelha, depilação, cílios, dentista e o que você repetir.</p></div>`}
      ${calados.length ? `<div class="rit__cal"><small>Você pediu pra eu não lembrar</small>${calados.map((h) => `<span class="rit__calit"><b>${esc(cap(h.nome))}</b><button type="button" class="btn-text btn-text--sm" data-volta="${esc(h.chave)}">Voltar a lembrar</button></span>`).join('')}</div>` : ''}
      <p class="fhelp rit__rod">${icon('lock', 12)} Calculado no seu celular, só com a sua agenda.</p>
    </div>`;
  };
  const s = openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (a) => {
      const el = a.el;
      const liga = () => {
        { const f = el.querySelector('.rit__fig [data-snh]'); if (f) vivo(f, { aponta: el.querySelector('.rit__it'), gestos: ['pisca', 'olhaLados', 'sobrancelha'] }); }
        const t = todayKey();
        const acha = (k) => meusRitmos(t).find((h) => h.chave === k);
        el.querySelectorAll('.rit__it').forEach((li) => {
          const k = li.dataset.k, h = acha(k); if (!h) return;
          li.querySelector('[data-fiz]')?.addEventListener('click', () => escolheDia(li, h));
          li.querySelector('[data-marca]')?.addEventListener('click', () => { s.close(); import('./views/personal.js').then((m) => m.openPersonalEditor(null, { title: h.titulo, cat: h.cat, date: h.previsto >= t ? h.previsto : t })); });
          li.querySelector('[data-adia]')?.addEventListener('click', () => escolheAdia(li, h));
          li.querySelector('[data-cala]')?.addEventListener('click', () => {
            const antes = personal.prefs.ritmoCala || {};
            savePrefs({ ritmoCala: { ...antes, [k]: true } }); redesenha();
            toast(`Tá bom, não lembro mais de ${h.nome}.`, { action: 'Desfazer', onAction: () => { savePrefs({ ritmoCala: antes }); redesenha(); } });
          });
        });
        el.querySelectorAll('[data-volta]').forEach((b) => b.addEventListener('click', () => { const c = { ...(personal.prefs.ritmoCala || {}) }; delete c[b.dataset.volta]; savePrefs({ ritmoCala: c }); redesenha(); toast('Voltei a acompanhar esse cuidado 💛'); }));
        // veio da notificação: destaca o cuidado e rola só a janela (o topo da folha não sai do lugar)
        if (foco) { const li = el.querySelector(`.rit__it[data-k="${CSS.escape(foco)}"]`); if (li) { li.classList.add('is-foco'); const y = li.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop - 96; if (y > 0) el.scrollTo({ top: y, behavior: 'smooth' }); } foco = ''; }
      };
      const redesenha = () => { const sc = el.scrollTop; const box = el.querySelector('.rit'); if (!box) return; const tmp = document.createElement('div'); tmp.innerHTML = html(); const novo = tmp.querySelector('.rit'); if (novo) box.replaceWith(novo); liga(); el.scrollTop = sc; };
      // "Já fiz": hoje, ontem ou outro dia → vira um compromisso feito (o ritmo se ajusta sozinho)
      const escolheDia = (li, h) => {
        const box = li.querySelector('.rit__acts'); const t = todayKey();
        box.innerHTML = `<span class="rit__q">Quando você ${esc(verboDe(h)[1])}?</span><button type="button" class="rit__b rit__b--ok" data-d="${t}">Hoje</button><button type="button" class="rit__b" data-d="${addDays(t, -1)}">Ontem</button><label class="rit__b rit__b--data">${icon('calendar', 14)}<input type="date" max="${t}" min="${h.ultimo}" aria-label="Outro dia"></label>`;
        const fez = (d) => {
          if (!d || d > t || d <= h.ultimo) return toast('Escolhe um dia depois da última vez 😉');
          savePersonal({ title: h.titulo, cat: h.cat || 'beleza', date: d, time: '', repeat: 'none', remind: 'none', note: '', done: true, origem: 'ritmo' });
          const ad = { ...(personal.prefs.ritmoAdia || {}) }; if (ad[h.chave]) { delete ad[h.chave]; savePrefs({ ritmoAdia: ad }); }
          setTimeout(() => { redesenha(); const n = meusRitmos(todayKey()).find((x) => x.chave === h.chave); toast(n ? `Anotado! Te lembro de novo perto de ${curto(n.previsto)} 💛` : 'Anotado! 💛'); }, 60);
        };
        box.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => fez(b.dataset.d)));
        box.querySelector('input[type=date]')?.addEventListener('change', (e) => fez(e.target.value));
      };
      // "Depois": adia o aviso (3 dias, 1 semana, 15 dias)
      const escolheAdia = (li, h) => {
        const box = li.querySelector('.rit__acts'); const t = todayKey();
        box.innerHTML = `<span class="rit__q">Te lembro de novo em…</span>${[[3, '3 dias'], [7, '1 semana'], [15, '15 dias']].map(([n, l]) => `<button type="button" class="rit__b" data-n="${n}">${l}</button>`).join('')}`;
        box.querySelectorAll('[data-n]').forEach((b) => b.addEventListener('click', () => { const d = addDays(t, +b.dataset.n); savePrefs({ ritmoAdia: { ...(personal.prefs.ritmoAdia || {}), [h.chave]: d } }); redesenha(); toast(`Combinado: te lembro em ${curto(d)} ⏰`); }));
      };
      liga();
    },
  });
  return s;
}
