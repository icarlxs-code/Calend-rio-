/* Lembra Intelligence · sugestão proativa: compromissos que se sobrepõem
   Só usa horários reais (início e fim) que estão no aparelho. Tocar nas pontas (14h30 e 14h30) não é conflito.
   Uma sugestão por conflito até mudar algo relevante (o id muda quando um dos horários muda). Não move nada. Puro. */
import { hhmm, somaDias } from './tempo.js';

export const idConflito = (a, b) => [a, b].sort((x, y) => (x.id < y.id ? -1 : 1)).map((e) => `${e.id}@${e.data}T${e.inicio}-${e.fim}`).join('|');

export function conflitos(eventos, { hoje }, { dispensados = new Set(), silencio = false, dias = 7 } = {}) {
  if (silencio) return [];
  const lim = somaDias(hoje, dias);
  const L = (eventos || []).filter((e) => e.data >= hoje && e.data <= lim && Number.isFinite(e.inicio) && Number.isFinite(e.fim) && e.fim > e.inicio)
    .sort((a, b) => (a.data + String(a.inicio).padStart(4, '0') < b.data + String(b.inicio).padStart(4, '0') ? -1 : 1));
  const out = [];
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
    const a = L[i], b = L[j];
    if (a.data !== b.data) continue;
    if (!(a.inicio < b.fim && b.inicio < a.fim)) continue; // só encostar não é sobrepor
    const id = idConflito(a, b);
    if (dispensados.has(id)) continue;
    const [pri, seg] = a.inicio <= b.inicio ? [a, b] : [b, a];
    const min = Math.min(pri.fim, seg.fim) - seg.inicio;
    out.push({ id, a: pri.id, b: seg.id, data: a.data, minutos: min,
      texto: seg.inicio >= pri.inicio && seg.inicio < pri.fim && pri.fim <= seg.fim
        ? `${seg.titulo} começa ${min} minutos antes de ${pri.titulo.toLowerCase()} acabar (${hhmm(pri.fim)}). Quer revisar os horários?`
        : `${pri.titulo} e ${seg.titulo} se sobrepõem por ${min} minutos. Quer revisar os horários?` });
  }
  return out;
}
