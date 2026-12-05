/* Dados de saúde da pessoa. Ficam no MESMO lugar protegido da agenda pessoal (pessoal/{uid}/itens, só a dona
   lê e escreve — regra do Firestore; no modo local, no cofre do aparelho), como itens kind:'saude' com um
   campo `tipo`: perfil · metodo · med · evento · registro · checkin · memoria · alerta · consentimento.
   Assim herdam sincronização, fila offline, lixeira e isolamento por conta que já existem — sem serviço novo.
   O uid nunca vem do cliente: o caminho é montado a partir da sessão autenticada (cloud.js). */
import { personal, savePersonal, removePersonal } from '../personal.js';
import { todayKey, addDays } from '../utils.js';
import { analisa, relatorio, catalogo, investigacao, VERSAO_MOTOR } from './motor.js';

const S = () => personal.items.filter((x) => x.kind === 'saude');
const doTipo = (t) => S().filter((x) => x.tipo === t);
const um = (id) => personal.items.find((x) => x.id === id) || null;
const IDS_CATALOGO = new Set(catalogo.sintomas.map((s) => s.id));

export function menstruacoes() {
  const d = [...new Set(personal.items.filter((x) => x.kind === 'ciclo' && x.menstru).map((x) => x.date))].sort(), s = new Set(d);
  return d.filter((k) => !s.has(addDays(k, -1)));
}
/* o método que já existia no Meu ciclo vale como método atual se não houver outro cadastrado aqui */
function metodosComLegado() {
  const M = doTipo('metodo');
  const leg = um('ciclo-metodo');
  if (leg && leg.metodo && leg.metodo !== 'nenhum' && !M.some((m) => m.ativo !== false && !m.fim)) M.push({ id: 'ciclo-metodo', tipo: 'metodo', metodo: leg.metodo, inicio: leg.inicio || null, insercao: leg.colocado || null, ultimaAplicacao: leg.dose || null, legado: true });
  return M;
}
/* sintomas marcados no Meu ciclo antigo que existem no catálogo entram no histórico também */
function registrosComLegado() {
  const R = doTipo('registro');
  const tem = new Set(R.map((r) => `${r.sintoma}|${r.date}`));
  for (const c of personal.items) if (c.kind === 'ciclo' && Array.isArray(c.sintomas)) for (const k of c.sintomas) if (IDS_CATALOGO.has(k) && !tem.has(`${k}|${c.date}`)) R.push({ id: `leg-${c.id}-${k}`, tipo: 'registro', sintoma: k, date: c.date, status: 'presente', origem: 'ciclo' });
  return R;
}
export function estado() {
  return {
    perfil: um('saude-perfil'), metodos: metodosComLegado(), meds: doTipo('med'), eventos: doTipo('evento'),
    registros: registrosComLegado(), checkins: doTipo('checkin'), memoria: um('saude-memoria') || { perguntas: {} },
    alertas: doTipo('alerta'), consentimento: um('saude-consentimento'),
  };
}
export const temConsentimento = () => !!um('saude-consentimento')?.aceito;
export const daConsentimento = () => savePersonal({ id: 'saude-consentimento', kind: 'saude', tipo: 'consentimento', aceito: true, em: new Date().toISOString(), versao: 1 });

export const ve = (hoje = todayKey(), nome = '') => analisa(estado(), hoje, { nome, menstruacoes: menstruacoes() });
export const relat = (hoje = todayKey(), nome = '', dias = 90) => relatorio(estado(), hoje, { nome, dias, menstruacoes: menstruacoes() });
export const perguntasDeHoje = (hoje = todayKey(), max = 3) => investigacao(estado(), hoje, { max });

export const salvaPerfil = (p) => savePersonal({ ...(um('saude-perfil') || {}), ...p, id: 'saude-perfil', kind: 'saude', tipo: 'perfil' });
export const salva = (tipo, d) => savePersonal({ ...d, kind: 'saude', tipo });
export const apaga = (id) => removePersonal(id);

function lembraPergunta(chave, hoje) {
  const m = um('saude-memoria') || { perguntas: {} };
  savePersonal({ ...m, id: 'saude-memoria', kind: 'saude', tipo: 'memoria', perguntas: { ...(m.perguntas || {}), [chave]: hoje } });
}
/* registra (ou atualiza) o sintoma do dia */
export function registra(sintoma, { hoje = todayKey(), intensidade = null, status = 'presente', origem = 'manual', nota = '' } = {}) {
  const r = doTipo('registro').find((x) => x.sintoma === sintoma && x.date === hoje);
  return savePersonal({ ...(r || { kind: 'saude', tipo: 'registro', sintoma, date: hoje, respostas: {} }), status, origem, ...(intensidade != null ? { intensidade } : {}), ...(nota ? { nota } : {}), at: Date.now() });
}
/* guarda a resposta de uma pergunta adaptativa (q vem de investigacao()) */
export function responde(q, valor, hoje = todayKey()) {
  lembraPergunta(q.chave, hoje);
  if (q.tipo === 'seguimento') {
    const st = valor === 'Sumiu' ? 'sumiu' : valor === 'Melhorou' ? 'melhorou' : 'presente';
    const ant = doTipo('registro').filter((r) => r.sintoma === q.sintoma).sort((a, b) => (a.date < b.date ? 1 : -1))[0];
    const it = ant?.intensidade;
    return registra(q.sintoma, { hoje, status: st, origem: 'checkin', intensidade: it == null ? null : valor === 'Piorou' ? Math.min(10, it + 2) : valor === 'Melhorou' ? Math.max(0, it - 2) : it });
  }
  if (q.tipo === 'padrao') return valor === 'Sim' ? registra(q.sintoma, { hoje, origem: 'checkin' }) : null;
  if (q.tipo === 'perfil') { // datas do método: grava no método atual
    const m = metodosComLegado().find((x) => x.ativo !== false && !x.fim);
    if (!m) return null;
    const { legado, ...base } = m;
    return savePersonal({ ...base, id: legado ? undefined : m.id, kind: 'saude', tipo: 'metodo', [q.k]: q.k === 'intervaloDias' ? Number(valor) : valor });
  }
  if (q.sintoma) {
    const r = doTipo('registro').find((x) => x.sintoma === q.sintoma && x.date === hoje) || registra(q.sintoma, { hoje, origem: 'checkin' });
    return savePersonal({ ...r, respostas: { ...(r.respostas || {}), [q.k]: valor }, ...(q.k === 'intensidade' ? { intensidade: Number(valor) } : {}) });
  }
  const id = `ck-${hoje}`, c = um(id) || { id, kind: 'saude', tipo: 'checkin', date: hoje, respostas: {} };
  return savePersonal({ ...c, respostas: { ...(c.respostas || {}), [q.k]: valor } });
}
export function checkinGeral(estadoTxt, hoje = todayKey()) {
  const id = `ck-${hoje}`, c = um(id) || { id, kind: 'saude', tipo: 'checkin', date: hoje, respostas: {} };
  return savePersonal({ ...c, estado: estadoTxt, at: Date.now() });
}
/* guarda os alertas do motor de segurança (uma vez por regra por dia), para histórico e relatório */
export function guardaAlertas(alertas, hoje = todayKey()) {
  for (const a of alertas) { const id = `al-${hoje}-${a.regra}`; if (!um(id)) savePersonal({ id, kind: 'saude', tipo: 'alerta', regra: a.regra, versao: a.versao, nivel: a.nivel, msg: a.msg, date: hoje, motor: VERSAO_MOTOR, status: 'mostrado' }); }
}
/* LGPD: exportar (portabilidade) e apagar tudo */
export const exporta = () => JSON.stringify({ exportadoEm: new Date().toISOString(), saude: S() }, null, 2);
export function apagaTudo() { for (const x of S()) removePersonal(x.id, { via: 'lote' }); }
