/* Financeiro do Lembra: soma automática de tudo que tem valor.
   - Despesas = lembretes do Pessoal com valor (categoria "Pagar conta"/despesa).
   - Receitas = lembretes "A receber" + o que as EMPRESAS pagam (cadastrado na empresa: valor, mensal/quinzenal/avulso, dia).
   Só a pessoa vê: nada disso vai para a página do cliente. */
import { personal, occurrences, toggleDone, savePersonal, removePersonal } from './personal.js';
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
const nomeMes = (mk) => { const n = NOMES[Number(mk.slice(5)) - 1]; return `${n[0].toUpperCase()}${n.slice(1)} de ${mk.slice(0, 4)}`; };

/* recebimento das empresas: { valor, freq: 'mensal'|'quinzenal'|'semanal'|'avulso', dia, dia2, data, desde } */
export const FREQS = { mensal: 'Todo mês', quinzenal: 'A cada 15 dias (2x no mês)', semanal: 'Toda semana', avulso: 'Uma vez (freela)' };
export const TIPOS_RENDA = { clt: 'Salário (carteira assinada)', prolabore: 'Pró-labore / empresa', autonomo: 'Autônomo / MEI', aposentadoria: 'Aposentadoria / benefício', aluguel: 'Aluguel que recebo', outro: 'Outra renda fixa' };
const rendas = () => personal.items.filter((x) => x.kind === 'renda');
export const saldoInfo = () => personal.items.find((x) => x.kind === 'saldo') || null;
/* dias em que um valor fixo cai no mês (empresa ou renda fixa) */
function diasDe(p, mk) {
  const fim = ultimoDia(mk), dias = [];
  const dd = (n) => `${mk}-${String(Math.min(fim, Math.max(1, Number(n) || 1))).padStart(2, '0')}`;
  if (p.freq === 'avulso') { if (p.data && mesDe(p.data) === mk) dias.push(p.data); }
  else if (p.freq === 'quinzenal') { dias.push(dd(p.dia || 15)); dias.push(dd(p.dia2 || 30)); }
  else if (p.freq === 'semanal') { const wd = Number(p.semana ?? 5); for (let d = 1; d <= fim; d++) { const k = dd(d); if (new Date(`${k}T12:00`).getDay() === wd) dias.push(k); } }
  else dias.push(dd(p.dia || 5));
  return [...new Set(dias)].filter((k) => !p.desde || k >= p.desde);
}
function recebimentosEmpresas(mk) {
  const out = [];
  for (const c of store.state?.companies || []) {
    const p = c.pagamento; if (!p || !(Number(p.valor) > 0)) continue;
    for (const k of diasDe(p, mk)) out.push({ tipo: 'in', id: `emp:${c.id}:${k}`, empresa: c, title: c.name, date: k, valor: Number(p.valor), done: (p.recebidos || []).includes(k), fonte: FREQS[p.freq] || 'Todo mês' });
  }
  for (const r of rendas()) {
    if (!(Number(r.valor) > 0)) continue;
    for (const k of diasDe(r, mk)) out.push({ tipo: 'in', id: `renda:${r.id}:${k}`, renda: r, title: r.title || TIPOS_RENDA[r.tipoRenda] || 'Renda fixa', date: k, valor: Number(r.valor), done: (r.recebidos || []).includes(k), fonte: `${TIPOS_RENDA[r.tipoRenda] || 'Renda fixa'} · ${FREQS[r.freq] || 'Todo mês'}` });
  }
  return out;
}
const ehReceita = (it) => it.fin === 'in' || (it.fin !== 'out' && it.cat === 'receber');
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
  if (x.renda) {
    const r = personal.items.find((y) => y.id === x.renda.id); if (!r) return null; const st = new Set(r.recebidos || []);
    st.has(x.date) ? st.delete(x.date) : st.add(x.date);
    return savePersonal({ ...r, recebidos: [...st].sort().slice(-60) });
  }
  return toggleDone(x.item, x.date);
}
/* saldo atual = saldo que a pessoa informou + tudo que entrou − tudo que saiu (marcado) desde aquele dia */
export function saldoAtual() {
  const s = saldoInfo(); if (!s) return null;
  const t = todayKey(); let total = Number(s.valor) || 0, mk = mesDe(s.date || t), n = 0;
  while (mk <= mesDe(t) && n++ < 36) {
    for (const x of resumo(mk).L) {
      if (!x.done || x.date > t) continue;
      // no dia em que informou o saldo, só conta o que foi lançado depois de informar
      const conta = x.date > s.date || (x.date === s.date && x.item && (x.item.createdAt || 0) > (s.at || 0));
      if (conta) total += x.tipo === 'in' ? x.valor : -x.valor;
    }
    mk = somaMes(mk, 1);
  }
  return total;
}

/* tela do Financeiro */
export function openFinancas() {
  let mk = mesDe(todayKey()), filtro = 'tudo';
  const linha = (x) => `<div class="fin__row${x.done ? ' is-done' : ''}">
      <button class="fin__chk" data-mark="${esc(x.id)}" data-d="${x.date}" aria-label="${x.tipo === 'in' ? 'Marcar como recebido' : 'Marcar como pago'}">${x.done ? icon('check', 16) : ''}</button>
      <div class="fin__txt"><strong>${esc(x.title)}</strong><small>${Number(x.date.slice(8))}/${x.date.slice(5, 7)} · ${esc(x.fonte)}${x.done ? (x.tipo === 'in' ? ' · recebido' : ' · pago') : x.date < todayKey() ? (x.tipo === 'in' ? ' · ainda não marcou' : ' · atrasado') : ''}</small></div>
      <b class="fin__v fin__v--${x.tipo}">${x.tipo === 'in' ? '+' : '−'} ${brl(x.valor)}</b>
    </div>`;
  const diasTxt = (r) => (r.freq === 'quinzenal' ? `dias ${r.dia || 15} e ${r.dia2 || 30}` : r.freq === 'semanal' ? `toda ${['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][Number(r.semana ?? 5)]}` : `todo dia ${r.dia || 5}`);
  const html = () => {
    const r = resumo(mk), si = saldoInfo(), sa = saldoAtual();
    const vis = r.L.filter((x) => filtro === 'tudo' || (filtro === 'in' ? x.tipo === 'in' : x.tipo === 'out'));
    const rs = rendas();
    return `${sheetHead('Financeiro')}
    <div class="page page--sheet fin">
      ${si ? `<button class="fin__conta${sa < 0 ? ' is-neg' : ''}" data-saldo><small>${icon('bank', 13)} Tenho nas contas agora</small><b>${brl(sa)}</b><span>Você informou ${brl(si.valor)} em ${Number(si.date.slice(8))}/${si.date.slice(5, 7)} · toque para ajustar</span></button>`
        : `<button class="fin__conta fin__conta--vazio" data-saldo><small>${icon('bank', 13)} Saldo das contas</small><b>Quanto você tem hoje?</b><span>Some todas as suas contas e informe aqui. O app vai somando e tirando sozinho.</span></button>`}
      <div class="fin__acoes">
        <button data-agora="in"><i class="is-in">${icon('plus', 18)}</i>Entrou agora<small>Pix, venda, dinheiro</small></button>
        <button data-agora="out"><i class="is-out">${icon('receipt', 18)}</i>Gastei agora<small>compra, Pix enviado</small></button>
        <button data-renda><i class="is-in">${icon('briefcase', 18)}</i>Salário / renda fixa<small>cai sozinho todo mês</small></button>
        <button data-fixa><i class="is-out">${icon('calendar', 18)}</i>Conta que repete<small>luz, aluguel, cartão</small></button>
      </div>
      ${rs.length ? `<h3 class="fx__h">${icon('briefcase', 16)} Minhas rendas fixas</h3><div class="fin__rendas">${rs.map((x) => `<button data-er="${esc(x.id)}"><span><strong>${esc(x.title || TIPOS_RENDA[x.tipoRenda] || 'Renda fixa')}</strong><small>${esc(diasTxt(x))}</small></span><b>${brl(x.valor)}</b></button>`).join('')}</div>` : ''}
      <div class="fin__mes"><button class="iconbtn" data-m="-1" aria-label="Mês anterior">${icon('left', 20)}</button><strong>${esc(nomeMes(mk))}</strong><button class="iconbtn" data-m="1" aria-label="Próximo mês">${icon('right', 20)}</button></div>
      <div class="fin__saldo${r.saldo < 0 ? ' is-neg' : ''}"><small>Sobra no mês (entra − sai)</small><b>${brl(r.saldo)}</b><span>${icon('lock', 11)} Só você vê</span></div>
      <div class="fin__grid">
        <div class="fin__k fin__k--in"><small>Vai entrar</small><b>${brl(r.entra)}</b><span>já recebeu ${brl(r.recebido)} · falta ${brl(r.aReceber)}</span></div>
        <div class="fin__k fin__k--out"><small>Vai sair</small><b>${brl(r.sai)}</b><span>já pagou ${brl(r.pago)} · falta ${brl(r.aPagar)}</span></div>
        <div class="fin__k"><small>${si ? 'Livre nas contas' : 'Em mãos no mês'}</small><b>${brl(si ? sa - r.aPagar : r.emMaos)}</b><span>${si ? 'saldo menos o que falta pagar' : 'recebido − pago'}</span></div>
        <div class="fin__k fin__k--ok"><small>Pode gastar</small><b>${brl(Math.max(0, si ? sa - r.aPagar : r.podeGastar))}</b><span>já guardando o que falta pagar</span></div>
      </div>
      ${r.porEmpresa.length ? `<h3 class="fx__h">${icon('building', 16)} A receber por empresa</h3><div class="fin__emp">${r.porEmpresa.map((e) => `<div><span>${esc(e.nome)}</span><b>${brl(e.total)}</b><small>${e.falta ? `falta ${brl(e.falta)}` : 'tudo recebido'}</small></div>`).join('')}</div>` : ''}
      <div class="fxtabs">${[['tudo', 'Tudo'], ['out', 'Contas'], ['in', 'Entradas']].map(([k, l]) => `<button class="${filtro === k ? 'is-on' : ''}" data-f="${k}">${l}</button>`).join('')}</div>
      ${vis.length ? vis.map(linha).join('') : `<p class="fhelp center">Nada com valor neste mês ainda. Use os botões lá em cima.</p>`}
      <p class="fhelp">Toque no círculo para marcar como pago/recebido. Dica: no Pessoal, escreva “luz R$ 200 dia 10” e o valor entra aqui sozinho. O Lembra avisa antes de vencer e quando tiver dinheiro pra receber.</p>
    </div>`;
  };
  openSheet({
    html: html(),
    onMount: (s) => {
      const re = () => setTimeout(() => { s.set(html()); bind(); }, 200);
      const bind = () => {
        s.el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { mk = somaMes(mk, Number(b.dataset.m)); s.set(html()); bind(); }));
        s.el.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { filtro = b.dataset.f; s.set(html()); bind(); }));
        s.el.querySelectorAll('[data-mark]').forEach((b) => (b.onclick = async () => {
          const x = resumo(mk).L.find((y) => y.id === b.dataset.mark && y.date === b.dataset.d); if (!x) return;
          await marcar(x); toast(x.done ? 'Desmarcado' : x.tipo === 'in' ? `Recebido: ${brl(x.valor)} 💰` : `Pago: ${brl(x.valor)} ✓`);
          re();
        }));
        s.el.querySelectorAll('[data-agora]').forEach((b) => (b.onclick = () => novoLancamento(b.dataset.agora, 'agora', re)));
        const fx = s.el.querySelector('[data-fixa]'); if (fx) fx.onclick = () => novoLancamento('out', 'fixa', re);
        const rd = s.el.querySelector('[data-renda]'); if (rd) rd.onclick = () => editarRenda(null, re);
        s.el.querySelectorAll('[data-er]').forEach((b) => (b.onclick = () => editarRenda(rendas().find((x) => x.id === b.dataset.er), re)));
        const sd = s.el.querySelector('[data-saldo]'); if (sd) sd.onclick = () => editarSaldo(re);
      };
      bind();
    },
  });
}
function editarSaldo(depois) {
  const si = saldoInfo(), sa = saldoAtual();
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog fin__novo"><h3>Quanto você tem nas contas?</h3>
      <p class="fhelp">Some o saldo de todas as suas contas (banco, carteira digital, dinheiro em casa). Daqui pra frente o app soma o que entra e tira o que sai.</p>
      <label class="flabel">Total hoje</label><input class="input" data-v inputmode="decimal" placeholder="R$ 0,00" value="${si ? esc(String(sa.toFixed(2)).replace('.', ',')) : ''}">
      <button class="btn btn--primary btn--block" data-ok>Salvar saldo</button>
      ${si ? '<button class="btn btn--ghost btn--block" data-del>Não quero usar saldo</button>' : ''}
      <button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (a) => {
      a.el.querySelector('[data-v]').focus();
      a.el.querySelector('[data-ok]').onclick = () => {
        const v = numeroBR(a.el.querySelector('[data-v]').value);
        if (!(v >= 0) || a.el.querySelector('[data-v]').value.trim() === '') return toast('Escreva o valor.');
        savePersonal({ id: 'fin-saldo', kind: 'saldo', valor: v, date: todayKey(), at: Date.now() });
        toast(`Saldo salvo: ${brl(v)}`); a.close(); depois && depois();
      };
      const d = a.el.querySelector('[data-del]'); if (d) d.onclick = () => { removePersonal('fin-saldo'); a.close(); depois && depois(); };
    },
  });
}
function editarRenda(r, depois) {
  const v = r || { tipoRenda: 'clt', freq: 'mensal', dia: 5, dia2: 20, semana: 5 };
  const opt = (o, sel) => Object.entries(o).map(([k, l]) => `<option value="${k}"${k === sel ? ' selected' : ''}>${esc(l)}</option>`).join('');
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog fin__novo"><h3>${r ? 'Renda fixa' : 'Salário / renda fixa'}</h3>
      <label class="flabel">O que é</label><select class="input" data-tipo>${opt(TIPOS_RENDA, v.tipoRenda)}</select>
      <label class="flabel">Nome (opcional)</label><input class="input" data-t placeholder="Ex.: Salário Padaria Central" value="${esc(r?.title || '')}">
      <label class="flabel">Valor que cai ${v.freq === 'quinzenal' ? 'em cada parte' : 'cada vez'}</label><input class="input" data-v inputmode="decimal" placeholder="R$ 0,00" value="${r ? esc(String(r.valor).replace('.', ',')) : ''}">
      <label class="flabel">Quando cai</label><select class="input" data-fq>${opt({ mensal: 'Uma vez por mês', quinzenal: 'Duas vezes por mês (ex.: 15 e 30)', semanal: 'Toda semana' }, v.freq)}</select>
      <div class="row2" data-dias><div><label class="flabel" data-l1>Dia</label><input class="input" data-d1 type="number" min="1" max="31" inputmode="numeric" value="${v.dia || 5}"></div><div data-w2><label class="flabel">2º dia</label><input class="input" data-d2 type="number" min="1" max="31" inputmode="numeric" value="${v.dia2 || 20}"></div></div>
      <div data-sem><label class="flabel">Dia da semana</label><select class="input" data-ws>${opt({ 1: 'Segunda', 2: 'Terça', 3: 'Quarta', 4: 'Quinta', 5: 'Sexta', 6: 'Sábado', 0: 'Domingo' }, String(v.semana ?? 5))}</select></div>
      <button class="btn btn--primary btn--block" data-ok>Salvar</button>
      ${r ? '<button class="btn btn--ghost btn--block fin__del" data-del>Apagar esta renda</button>' : ''}
      <button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (a) => {
      const $ = (q) => a.el.querySelector(q);
      const ajusta = () => { const f = $('[data-fq]').value; $('[data-dias]').hidden = f === 'semanal'; $('[data-w2]').hidden = f !== 'quinzenal'; $('[data-sem]').hidden = f !== 'semanal'; $('[data-l1]').textContent = f === 'quinzenal' ? '1º dia' : 'Todo dia'; };
      $('[data-fq]').onchange = ajusta; ajusta();
      $('[data-ok]').onclick = () => {
        const valor = numeroBR($('[data-v]').value), freq = $('[data-fq]').value;
        if (!(valor > 0)) return toast('Escreva o valor.');
        const t = todayKey();
        savePersonal({ ...(r || { kind: 'renda', desde: `${mesDe(t)}-01`, recebidos: [] }), tipoRenda: $('[data-tipo]').value, title: $('[data-t]').value.trim(), valor, freq,
          dia: Math.min(31, Math.max(1, Number($('[data-d1]').value) || 5)), dia2: Math.min(31, Math.max(1, Number($('[data-d2]').value) || 20)), semana: Number($('[data-ws]').value) });
        toast(`Renda salva: ${brl(valor)} ✓`); a.close(); depois && depois();
      };
      const d = $('[data-del]'); if (d) d.onclick = () => { removePersonal(r.id); toast('Renda apagada'); a.close(); depois && depois(); };
    },
  });
}
function novoLancamento(tipo, modo, depois) {
  const t = todayKey(), agora = modo === 'agora';
  const titulo = agora ? (tipo === 'in' ? 'Entrou dinheiro' : 'Gastei') : (tipo === 'in' ? 'Valor a receber' : 'Conta que repete');
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog fin__novo"><h3>${titulo}</h3>
      <label class="flabel">Valor</label><input class="input fin__valor" data-v inputmode="decimal" placeholder="R$ 0,00">
      <label class="flabel">${agora ? (tipo === 'in' ? 'De onde veio' : 'Com o quê') : 'O que é'}</label><input class="input" data-t placeholder="${agora ? (tipo === 'in' ? 'Ex.: Pix da cliente Ana' : 'Ex.: Mercado, gasolina') : 'Ex.: Luz, aluguel, cartão'}">
      <div class="row2"><div><label class="flabel">${agora ? 'Quando' : 'Próximo vencimento'}</label><input class="input" type="date" data-d value="${t}"></div>
      <div><label class="flabel">Repete</label><select class="input" data-r>${agora ? '<option value="none">Não</option>' : ''}<option value="monthly">Todo mês</option><option value="biweekly">A cada 2 semanas</option><option value="weekly">Toda semana</option>${agora ? '' : '<option value="none">Só desta vez</option>'}</select></div></div>
      <button class="btn btn--primary btn--block" data-ok>Salvar</button><button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (a) => {
      a.el.querySelector('[data-v]').focus();
      a.el.querySelector('[data-ok]').onclick = () => {
        const valor = numeroBR(a.el.querySelector('[data-v]').value), date = a.el.querySelector('[data-d]').value || t, repeat = a.el.querySelector('[data-r]').value;
        const title = a.el.querySelector('[data-t]').value.trim() || (tipo === 'in' ? 'Entrada' : 'Gasto');
        if (!(valor > 0)) return toast('Escreva o valor.');
        const jaFoi = agora && date <= t && repeat === 'none';
        savePersonal({ title, date, time: agora || tipo === 'in' ? null : '09:00', repeat, cat: tipo === 'in' ? 'receber' : 'pagar', fin: tipo, valor, ...(jaFoi ? { done: true } : {}), ...(repeat === 'monthly' ? { diaMes: Number(date.slice(8)) } : {}) });
        toast(`${tipo === 'in' ? 'Entrada' : agora ? 'Gasto' : 'Conta'} salva: ${reaisTxt(valor)}`); a.close(); depois && depois();
      };
    },
  });
}
/* cartão para o Início do Pessoal */
export function cartaoFinancas() {
  const r = resumo();
  const prox = proximos(3);
  return `<button class="pfin" data-action="financas">
    <span class="pfin__ic">${icon('cash', 20)}</span>
    <span class="pfin__b"><small>Financeiro · ${esc(NOMES[Number(r.mk.slice(5)) - 1])}</small><b>${saldoInfo() ? `Nas contas ${brl(saldoAtual())}` : r.L.length ? `Sobra ${brl(r.saldo)}` : 'Organize seu dinheiro'}</b>
    <span>${r.L.length ? `Falta pagar ${brl(r.aPagar)} · a receber ${brl(r.aReceber)}` : 'Contas, recebimentos e quanto pode gastar'}${prox.length ? ` · ${prox.length} nos próximos dias` : ''}</span></span>
    ${icon('right', 18)}
  </button>`;
}
