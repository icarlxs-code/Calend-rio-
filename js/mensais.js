/* Emblemas do mês: usou o Lembra em 10 dias ou mais naquele mês → ganha o emblema do mês (arte própria para cada mês). */
export const META_MES = 10;
export const MESES = [
  { nome: 'Janeiro', tema: 'Ano novo, agenda nova', cor: '#1C9BD6' },
  { nome: 'Fevereiro', tema: 'Carnaval organizado', cor: '#E5468F' },
  { nome: 'Março', tema: 'Volta com tudo', cor: '#F76B15' },
  { nome: 'Abril', tema: 'Doce de Páscoa', cor: '#A0642D' },
  { nome: 'Maio', tema: 'Mês das flores', cor: '#E8A400' },
  { nome: 'Junho', tema: 'Arraiá do Lembra', cor: '#E5484D' },
  { nome: 'Julho', tema: 'Férias de inverno', cor: '#4F46E5' },
  { nome: 'Agosto', tema: 'Ventania', cor: '#12A594' },
  { nome: 'Setembro', tema: 'Primavera chegou', cor: '#2EAF5A' },
  { nome: 'Outubro', tema: 'Criança por dentro', cor: '#7A4BE0' },
  { nome: 'Novembro', tema: 'Reta final', cor: '#0B8FD0' },
  { nome: 'Dezembro', tema: 'Natal em dia', cor: '#C8102E' },
];
export const mesSrc = (i) => `media/mes/${String(i + 1).padStart(2, '0')}.webp`;
/* dias = lista de 'AAAA-MM-DD' em que a pessoa usou o app */
export function mesesDoAno(dias, ano = new Date().getFullYear(), hoje = new Date()) {
  const conta = new Array(12).fill(0);
  for (const d of new Set(dias || [])) if (d.startsWith(`${ano}-`)) conta[Number(d.slice(5, 7)) - 1]++;
  return MESES.map((m, i) => {
    const futuro = ano > hoje.getFullYear() || (ano === hoje.getFullYear() && i > hoje.getMonth());
    const atual = ano === hoje.getFullYear() && i === hoje.getMonth();
    return { ...m, i, dias: conta[i], ok: conta[i] >= META_MES, futuro, atual };
  });
}
