/* Atendimentos de quem trabalha com clientes: véspera, faltas, relatório do mês e lista de clientes.
   Só regras (sem tela), para testar sem navegador. */
import { addDays } from './utils.js';
import { WORK } from './constants.js';

const PRESENCA = ['faltou', 'compareceu'];
const digitos = (s) => String(s || '').replace(/\D/g, '');
const tira = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const WD = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

/* é um atendimento marcado com cliente (vindo da reserva pelo WhatsApp) e ainda de pé */
export const temAtendimento = (e) => !!e && !!e.atendimento && e.status !== 'cancelado' && !e.deletedAt;
export const compareceu = (e) => e.atendimento === 'compareceu' || (e.status === 'feito' && e.atendimento !== 'faltou');
export const faltou = (e) => e.atendimento === 'faltou';
export const fimDoAtendimento = (e) => new Date(`${e.date}T${e.time || '23:59'}:00`).getTime() + (Number(e.duration) || 60) * 60e3;

/* o horário já passou e ninguém disse se o cliente veio: o app pergunta "veio ou faltou?" */
export function pendentesPresenca(events, agora = Date.now()) {
  return events.filter((e) => temAtendimento(e) && e.time && !PRESENCA.includes(e.atendimento) && e.status !== 'feito' && fimDoAtendimento(e) <= agora)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
}

/* véspera: os atendimentos de amanhã que ainda esperam confirmação do cliente */
export function aConfirmarAmanha(events, hoje) {
  const amanha = addDays(hoje, 1);
  return events.filter((e) => temAtendimento(e) && e.date === amanha && e.time && ['aguardando', 'remarcacao', ''].includes(e.atendimento || ''))
    .sort((a, b) => a.time.localeCompare(b.time));
}
export function mensagemVespera(ev, nome, link) {
  const q = `${WD[new Date(`${ev.date}T12:00:00`).getDay()]}, ${ev.date.split('-').reverse().slice(0, 2).join('/')} às ${ev.time}`;
  const oi = nome ? `Olá, ${String(nome).trim().split(' ')[0]}!` : 'Olá!';
  return `${oi} Passando para lembrar do seu horário amanhã (${q}). ` + (link ? `Confirme ou peça outro horário por aqui: ${link}` : 'Você confirma?');
}
export const linkWhatsApp = (fone, texto) => {
  const d = digitos(fone), n = /^\d{10,11}$/.test(d) ? '55' + d : /^55\d{10,11}$/.test(d) ? d : '';
  return `https://wa.me/${n}?text=${encodeURIComponent(texto)}`;
};

/* quanto vale um atendimento: o valor do próprio atendimento ou o valor padrão que a pessoa definiu */
export const valorDe = (e, padrao = 0) => (Number(e.valor) > 0 ? Number(e.valor) : Number(padrao) || 0);

/* relatório do mês (AAAA-MM): confirmações, comparecimentos, faltas e quanto as faltas custaram */
export function resumoDoMes(events, mes, padrao = 0, agora = Date.now()) {
  const doMes = events.filter((e) => temAtendimento(e) && String(e.date).slice(0, 7) === mes);
  const faltas = doMes.filter(faltou), vieram = doMes.filter(compareceu);
  const confirmados = doMes.filter((e) => e.atendimento === 'confirmado' || compareceu(e));
  const soma = (L) => L.reduce((t, e) => t + valorDe(e, padrao), 0);
  const total = vieram.length + faltas.length;
  return { total: doMes.length, confirmacoes: confirmados.length, compareceram: vieram.length, faltas: faltas.length,
    perdido: soma(faltas), recebido: soma(vieram), taxaFalta: total ? Math.round((faltas.length / total) * 100) : 0,
    semResposta: pendentesPresenca(doMes, agora).length };
}

/* lista de clientes, juntando as reservas do mesmo número (ou do mesmo nome, se não houver número) */
export function listaClientes(events) {
  const mapa = new Map();
  for (const e of events) {
    if (!temAtendimento(e) || !e.cliente || !(e.cliente.nome || e.cliente.fone)) continue;
    const chave = digitos(e.cliente.fone).slice(-11) || tira(e.cliente.nome);
    const c = mapa.get(chave) || { chave, nome: '', fone: '', historico: [] };
    if (!c.nome && e.cliente.nome) c.nome = e.cliente.nome;
    if (!c.fone && e.cliente.fone) c.fone = e.cliente.fone;
    c.historico.push(e);
    mapa.set(chave, c);
  }
  return [...mapa.values()].map((c) => {
    c.historico.sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
    return { ...c, nome: c.nome || 'Sem nome', atendimentos: c.historico.filter(compareceu).length, faltas: c.historico.filter(faltou).length, ultimo: c.historico[0]?.date || '' };
  }).sort((a, b) => b.ultimo.localeCompare(a.ultimo) || a.nome.localeCompare(b.nome, 'pt-BR'));
}

/* ---------- início enxuto do Trabalho (opção em Ajustes → Início completo) ---------- */
const K_COMPLETO = 'lembra.inicioCompleto';
export const inicioCompleto = () => { try { return localStorage.getItem(K_COMPLETO) === '1'; } catch { return false; } };
export const defineInicioCompleto = (v) => { try { localStorage.setItem(K_COMPLETO, v ? '1' : '0'); } catch { /* ok */ } };
/* enxuto por padrão; a agência (espaço principal) e quem escolheu o início completo seguem como antes */
export const inicioEnxuto = () => !inicioCompleto() && !WORK.main;
