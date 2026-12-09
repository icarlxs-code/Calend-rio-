import { addDays, fromKey, todayKey, toMin, fromMin } from './utils.js';

const dias = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];

export function lerPedido(mensagem, hoje = todayKey()) {
  const texto = mensagem.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const diasCitados = dias.map((dia, i) => new RegExp('\\b' + dia + '\\b').test(texto) ? i : -1).filter(i => i >= 0);
  const alternativas = /\bou\b/.test(texto);
  let data = '';
  if (!alternativas && /\bamanha\b/.test(texto)) data = addDays(hoje, 1);
  else if (!alternativas && /\bhoje\b/.test(texto)) data = hoje;
  else if (!alternativas && diasCitados.length === 1) {
    const diferenca = (diasCitados[0] - fromKey(hoje).getDay() + 7) % 7;
    data = addDays(hoje, diferenca || 7);
  }
  const hora = texto.match(/\b([01]?\d|2[0-3])(?:\s*h(?:\s*([0-5]\d))?|:([0-5]\d))\b/);
  return { data, hora: hora ? fromMin(+hora[1] * 60 + Number(hora[2] || hora[3] || 0)) : '',
    depois: /\b(depois|apos|a partir)\b/.test(texto), antes: /\b(antes|ate)\b/.test(texto) };
}

export function horariosDeAtendimento({ eventos, data, inicio, fim, duracao, pedido, hoje = todayKey(), agora = new Date() }) {
  const livres = [];
  const limite = pedido.hora ? toMin(pedido.hora) : null;
  const primeiro = Math.max(toMin(inicio), pedido.depois && limite != null ? limite : 0,
    data === hoje ? agora.getHours() * 60 + agora.getMinutes() + 1 : 0);
  if (data < hoje || !Number.isFinite(duracao) || duracao <= 0) return livres;
  for (let min = Math.ceil(primeiro / 15) * 15; min + duracao <= toMin(fim); min += 15) {
    if (pedido.antes && limite != null && min + duracao > limite) break;
    if (eventos.some(e => {
      if (e.status === 'cancelado' || !e.time) return false;
      const a = toMin(e.time), b = a + (Number(e.duration) || 60);
      return min < b && min + duracao > a;
    })) continue;
    livres.push(fromMin(min));
  }
  if (limite != null && !pedido.depois && !pedido.antes) {
    livres.sort((a,b) => Math.abs(toMin(a)-limite)-Math.abs(toMin(b)-limite));
  }
  return livres;
}
