/* Financeiro do Lembra: soma automática de tudo que tem valor.
   - Despesas = lembretes do Pessoal com valor (categoria "Pagar conta"/despesa).
   - Receitas = lembretes "A receber" + o que as EMPRESAS pagam (cadastrado na empresa: valor, mensal/quinzenal/avulso, dia).
   Só a pessoa vê: nada disso vai para a página do cliente. */
import { personal, occurrences, toggleDone, savePersonal } from './personal.js';
import { store } from './store.js';
import { todayKey, addDays, esc } from './utils.js';
import { openSheet, sheetHead, toast } from './components.js';
import { icon } from './icons.js';
import { numeroBR, reaisTxt } from './frase-conta.js';

export const brl = (v) => `R$ ${Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const ultimoDia = (mk) => { const [y, m] = mk.split('-').map(Number); return new Date(y, m, 0).getDate(); };
const mesDe = (k) => k.slice(0, 7);
export const somaMes = (mk, d) => { const [y, m] = mk.split('-').map(Number); const x = new Date(y, m - 1 + d, 1); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`; };
const NOMES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const nomeMes = (mk) => `${NOMES[Number(mk.slice(5)) - 1]} de ${mk.slice(0, 4)}`;

/* recebimento das empresas: { valor, freq: 'mensal'|'quinzenal'|'semanal'|'avulso', dia, dia2, data, desde } */
export const FREQS = { mensal: 'Todo mês', quinzenal: 'A cada 15 dias (2x no mês)', semanal: 'Toda semana', avulso: 'Uma vez (freela)' };
function recebimentosEmpresas(mk) {
  const out = [], fim = ultimoDia(mk);
  for (const c of store.state?.companies || []) {
    const p = c.pagamento; if (!p || !(Number(p.valor) > 0)) continue;
    const dias = [];
    const dd = (n) => `${mk}-${String(Math.min(fim, Math.max(1, Number(n) || 1))).padStart(2, '0')}`;
    if (p.freq === 'avulso') { if (p.data && mesDe(p.data) === mk) dias.push(p.data); }
    else if (p.freq === 'quinzenal') { dias.push(dd(p.dia || 15)); dias.push(dd(p.dia2 || 30)); }
    else if (p.freq === 'semanal') { const wd = Number(p.semana ?? 5); for (let d = 1; d <= fim; d++) { const k = dd(d); if (new Date(`${k}T12:00`).getDay() === wd) dias.push(k); } }
    else dias.push(dd(p.dia || 5));
    for (const k of dias) {
      if (p.desde && k < p.desde) continue;
      out.push({ tipo: 'in', id: `emp:${c.id}:${k}`, empresa: c, title: c.name, date: k, valor: Number(p.valor), done: (p.recebidos || []).includes(k), fonte: FREQS[p.freq] || 'Todo mês' });
    }
  }
  return out;
}
const ehReceita = (it) => it.cat === 'receber' || it.fin === 'in';
/* tudo com valor no mês, já somado */
export function resumo(mk = mesDe(todayKey())) {
  const occ = occurrences(`${mk}-01`, `${mk}-${String(ultimoDia(mk)).padStart(2, '0')}`).filter((o) => Number(o.item.valor) > 0);
  const L = [
    ...occ.map((o) => ({ tipo: ehReceita(o.item) ? 'in' : 'out', id: o.item.id, item: o.item, title: o.item.title, date: o.date, valor: Number(o.item.valor), done: o.done, fonte: o.item.cat === 'receber' ? 'A receber' : 'Conta / despesa' })),
    ...recebimentosEmpresas(mk),
  ].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  const soma = (f) => L.filter(f).reduce((s, x) => s + x.valor, 0);
  const r = {
    mk, L,
    entra: soma((x) => x.tipo === 'in'), recebido: soma((x) => x.tipo === 'in' && x.done),
    sai: soma((x) => x.tipo === 'out'), pago: soma((x) => x.tipo === 'out' && x.done),
  };
  r.aReceber = r.entra - r.recebido; r.aPagar = r.sai - r.pago;
  r.saldo = r.entra - r.sai;                 // quanto sobra no mês se tudo acontecer
  r.emMaos = r.recebido - r.pago;            // o que já entrou menos o que já saiu
  r.podeGastar = Math.max(0, r.emMaos - r.aPagar); // livre de verdade, guardando o que ainda vai pagar
  const porEmp = {};
  L.filter((x) => x.empresa).forEach((x) => { const k = x.empresa.id; porEmp[k] = porEmp[k] || { nome: x.empresa.name, total: 0, falta: 0 }; porEmp[k].total += x.valor; if (!x.done) porEmp[k].falta += x.valor; });
  r.porEmpresa = Object.values(porEmp).sort((a, b) => b.total - a.total);
  return r;
}
/* o que vence ou entra nos próximos dias (para o Lembra e o Início) */
export function proximos(dias = 3) {
  const t = todayKey(), lim = addDays(t, dias), mk = mesDe(t);
  const L = [...resumo(mk).L, ...(mesDe(lim) !== mk ? resumo(mesDe(lim)).L : [])];
  return L.filter((x) => !x.done && x.date >= t && x.date <= lim);
}
export function atrasadas() { const t = todayKey(); return resumo(mesDe(t)).L.filter((x) => x.tipo === 'out' && !x.done && x.date < t); }

function marcar(x) {
  if (x.empresa) {
    const c = store.company(x.empresa.id); const p = { ...(c.pagamento || {}) }; const s = new Set(p.recebidos || []);
    s.has(x.date) ? s.delete(x.date) : s.add(x.date); p.recebidos = [...s].slice(-60);
    return store.upsert('companies', { ...c, pagamento: p });
  }
  return toggleDone(x.item, x.date);
}

/* tela do Financeiro */
export function openFinancas() {
  let mk = mesDe(todayKey()), filtro = 'tudo';
  const linha = (x) => `<div class="fin__row${x.done ? ' is-done' : ''}">
      <button class="fin__chk" data-mark="${esc(x.id)}" data-d="${x.date}" aria-label="${x.tipo === 'in' ? 'Marcar como recebido' : 'Marcar como pago'}">${x.done ? icon('check', 16) : ''}</button>
      <div class="fin__txt"><strong>${esc(x.title)}</strong><small>${Number(x.date.slice(8))}/${x.date.slice(5, 7)} · ${esc(x.fonte)}${x.done ? (x.tipo === 'in' ? ' · recebido' : ' · pago') : x.date < todayKey() ? ' · atrasado' : ''}</small></div>
      <b class="fin__v fin__v--${x.tipo}">${x.tipo === 'in' ? '+' : '−'} ${brl(x.valor)}</b>
    </div>`;
  const html = () => {
    const r = resumo(mk);
    const vis = r.L.filter((x) => filtro === 'tudo' || (filtro === 'in' ? x.tipo === 'in' : x.tipo === 'out'));
    return `${sheetHead('Financeiro')}
    <div class="page page--sheet fin">
      <div class="fin__mes"><button class="iconbtn" data-m="-1" aria-label="Mês anterior">${icon('left', 20)}</button><strong>${esc(nomeMes(mk))}</strong><button class="iconbtn" data-m="1" aria-label="Próximo mês">${icon('right', 20)}</button></div>
      <div class="fin__saldo${r.saldo < 0 ? ' is-neg' : ''}"><small>Sobra no mês (entra − sai)</small><b>${brl(r.saldo)}</b><span>${icon('lock', 11)} Só você vê</span></div>
      <div class="fin__grid">
        <div class="fin__k fin__k--in"><small>Vai entrar</small><b>${brl(r.entra)}</b><span>já recebeu ${brl(r.recebido)} · falta ${brl(r.aReceber)}</span></div>
        <div class="fin__k fin__k--out"><small>Vai sair</small><b>${brl(r.sai)}</b><span>já pagou ${brl(r.pago)} · falta ${brl(r.aPagar)}</span></div>
        <div class="fin__k"><small>Em mãos agora</small><b>${brl(r.emMaos)}</b><span>recebido − pago</span></div>
        <div class="fin__k fin__k--ok"><small>Pode gastar</small><b>${brl(r.podeGastar)}</b><span>já guardando o que falta pagar</span></div>
      </div>
      ${r.porEmpresa.length ? `<h3 class="fx__h">${icon('building', 16)} A receber por empresa</h3><div class="fin__emp">${r.porEmpresa.map((e) => `<div><span>${esc(e.nome)}</span><b>${brl(e.total)}</b><small>${e.falta ? `falta ${brl(e.falta)}` : 'tudo recebido'}</small></div>`).join('')}</div>` : ''}
      <div class="fxtabs">${[['tudo', 'Tudo'], ['out', 'Contas'], ['in', 'Recebimentos']].map(([k, l]) => `<button class="${filtro === k ? 'is-on' : ''}" data-f="${k}">${l}</button>`).join('')}</div>
      ${vis.length ? vis.map(linha).join('') : `<p class="fhelp center">Nada com valor neste mês ainda.</p>`}
      <div class="fin__add">
        <button class="btn btn--soft btn--block" data-add="out">${icon('receipt', 18)} Nova conta / despesa</button>
        <button class="btn btn--soft btn--block" data-add="in">${icon('cash', 18)} Novo valor a receber</button>
      </div>
      <p class="fhelp">Dica: no Pessoal, é só escrever “luz R$ 200 dia 10” ou “receber R$ 1.500 da Padaria dia 15”. O valor entra aqui sozinho. Recebimentos fixos de cliente/empresa: abra a empresa → Editar → “Quanto essa empresa me paga”.</p>
    </div>`;
  };
  openSheet({
    html: html(),
    onMount: (s) => {
      const bind = () => {
        s.el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { mk = somaMes(mk, Number(b.dataset.m)); s.set(html()); bind(); }));
        s.el.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { filtro = b.dataset.f; s.set(html()); bind(); }));
        s.el.querySelectorAll('[data-mark]').forEach((b) => (b.onclick = async () => {
          const x = resumo(mk).L.find((y) => y.id === b.dataset.mark && y.date === b.dataset.d); if (!x) return;
          await marcar(x); toast(x.done ? 'Desmarcado' : x.tipo === 'in' ? `Recebido: ${brl(x.valor)} 💰` : `Pago: ${brl(x.valor)} ✓`);
          setTimeout(() => { s.set(html()); bind(); }, 250);
        }));
        s.el.querySelectorAll('[data-add]').forEach((b) => (b.onclick = () => novoLancamento(b.dataset.add, () => { s.set(html()); bind(); })));
      };
      bind();
    },
  });
}
function novoLancamento(tipo, depois) {
  const t = todayKey();
  const sh = openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog fin__novo"><h3>${tipo === 'in' ? 'Valor a receber' : 'Conta / despesa'}</h3>
      <label class="flabel">Descrição</label><input class="input" data-t placeholder="${tipo === 'in' ? 'Ex.: Freela Padaria' : 'Ex.: Luz, aluguel, cartão'}">
      <div class="row2"><div><label class="flabel">Valor</label><input class="input" data-v inputmode="decimal" placeholder="R$ 0,00"></div><div><label class="flabel">Dia</label><input class="input" type="date" data-d value="${t}"></div></div>
      <label class="flabel">Repete</label><select class="input" data-r><option value="none">Não repete</option><option value="monthly">Todo mês</option><option value="biweekly">A cada 2 semanas</option><option value="weekly">Toda semana</option></select>
      <button class="btn btn--primary btn--block" data-ok>Salvar</button><button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (a) => {
      a.el.querySelector('[data-ok]').onclick = () => {
        const title = a.el.querySelector('[data-t]').value.trim(), valor = numeroBR(a.el.querySelector('[data-v]').value), date = a.el.querySelector('[data-d]').value || t, repeat = a.el.querySelector('[data-r]').value;
        if (!title || !(valor > 0)) return toast('Escreva a descrição e o valor.');
        savePersonal({ title, date, time: tipo === 'in' ? null : '09:00', repeat, cat: tipo === 'in' ? 'receber' : 'pagar', valor, ...(repeat === 'monthly' ? { diaMes: Number(date.slice(8)) } : {}) });
        toast(`${tipo === 'in' ? 'A receber' : 'Conta'} salva: ${reaisTxt(valor)}`); a.close(); depois && setTimeout(depois, 200);
      };
    },
  });
  return sh;
}
/* cartão para o Início do Pessoal */
export function cartaoFinancas() {
  const r = resumo();
  const prox = proximos(3);
  return `<button class="pfin" data-action="financas">
    <span class="pfin__ic">${icon('cash', 20)}</span>
    <span class="pfin__b"><small>Financeiro · ${esc(NOMES[Number(r.mk.slice(5)) - 1])}</small><b>${r.L.length ? `Sobra ${brl(r.saldo)}` : 'Organize seu dinheiro'}</b>
    <span>${r.L.length ? `Falta pagar ${brl(r.aPagar)} · a receber ${brl(r.aReceber)}` : 'Contas, recebimentos e quanto pode gastar'}${prox.length ? ` · ${prox.length} nos próximos dias` : ''}</span></span>
    ${icon('right', 18)}
  </button>`;
}
