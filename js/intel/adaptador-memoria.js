/* Lembra Intelligence · armazenamento simulado (testes e avaliação local). Mesmo contrato do adaptador do app:
   versaoDe(id) · jaFeito(chave) · executa(item, chave) · desfaz(registro) · contaAtual()
   Opções de teste: falhar(itemId) lança antes de gravar; falharDepois(itemId) grava e depois lança (confirmação perdida). */
export function adaptadorMemoria({ conta = 'A', registros = [] } = {}) {
  const db = new Map(registros.map((x) => [x.id, { versao: 1, ...structuredClone(x) }]));
  const feitos = new Map();
  const falhas = new Set(), falhasDepois = new Set();
  let ativa = conta, n = 0;
  const log = [];
  const grava = (op, dados) => { log.push({ op, ...dados }); };
  return {
    db, feitos, log,
    get gravacoes() { return log.length; },
    falhar(id) { falhas.add(id); }, falharDepois(id) { falhasDepois.add(id); },
    trocaConta(c) { ativa = c; },
    async contaAtual() { return ativa; },
    async versaoDe(id) { return db.get(id)?.versao; },
    async jaFeito(chave) { return feitos.get(chave) || null; },
    async executa(it, chave, { conta: c } = {}) {
      if (c !== ativa) throw new Error('conta diferente');
      if (falhas.has(it.id)) { falhas.delete(it.id); throw new Error('falha simulada'); }
      let reg;
      if (['excluir'].includes(it.tipo)) {
        const antes = (it.alvos || []).map((a) => structuredClone(db.get(a.id))).filter(Boolean);
        antes.forEach((x) => db.delete(x.id)); grava('apagou', { ids: antes.map((x) => x.id) });
        reg = { op: 'apagou', antes };
      } else if (['baixa', 'dose', 'remarcar'].includes(it.tipo)) {
        const id = it.alvoId || it.alvos?.[0]?.id; const antes = structuredClone(db.get(id));
        if (!antes) throw new Error('alvo sumiu');
        const novo = { ...antes, versao: antes.versao + 1 };
        if (it.tipo === 'baixa') novo.pago = true;
        if (it.tipo === 'dose') novo.tomada = true;
        if (it.tipo === 'remarcar') { novo.data = it.data; novo.inicio = it.hora; }
        db.set(id, novo); grava('alterou', { id }); reg = { op: 'alterou', id, antes };
      } else if (it.tipo === 'ajuste') {
        const id = `aj:${it.chave}`; const antes = db.get(id) ? structuredClone(db.get(id)) : null;
        db.set(id, { id, tipo: 'ajuste', valor: it.valor, versao: (antes?.versao || 0) + 1 }); grava('ajuste', { id }); reg = { op: 'ajuste', id, antes };
      } else {
        const id = `n${++n}`;
        db.set(id, { id, ik: chave, tipo: it.tipo, titulo: it.titulo, data: it.data ?? null, inicio: it.hora ?? null, valorCentavos: it.valorCentavos ?? null, recorrencia: it.recorrencia || null, pago: it.tipo === 'saida' || it.tipo === 'entrada' ? true : it.tipo === 'conta' ? false : undefined, versao: 1 });
        grava('criou', { id }); reg = { op: 'criou', id };
      }
      feitos.set(chave, reg);
      if (falhasDepois.has(it.id)) { falhasDepois.delete(it.id); throw new Error('resposta perdida depois de gravar'); }
      return reg;
    },
    async desfaz(reg) {
      if (!reg) return false;
      if (reg.op === 'criou') db.delete(reg.id);
      else if (reg.op === 'apagou') reg.antes.forEach((x) => db.set(x.id, x));
      else if (reg.op === 'alterou' || reg.op === 'ajuste') { if (reg.antes) db.set(reg.id, reg.antes); else db.delete(reg.id); }
      for (const [k, v] of feitos) if (v === reg) feitos.delete(k);
      grava('desfez', { de: reg.op });
      return true;
    },
  };
}
