/* Lembra Intelligence · memória da pessoa (opcional, reversível, por conta e por espaço)
   Só guarda o que a pessoa escolheu ("quando eu falar treino, sugira academia"). Nada de frase inteira, nada de treino global.
   Sem consentimento: vale só na sessão (memória do processo). Logout: limpa a sessão. */
const chave = (conta, espaco) => `lembra.intel.mem.${conta}.${espaco}`;
const consent = (conta, espaco) => `lembra.intel.consent.${conta}.${espaco}`;

export function criaMemoria(armazem) {
  const sessao = new Map();
  const le = (conta, espaco) => { try { return JSON.parse(armazem.get(chave(conta, espaco)) || '[]'); } catch { return []; } };
  return {
    temConsentimento: (conta, espaco) => armazem.get(consent(conta, espaco)) === '1',
    consentir(conta, espaco, sim) { if (sim) armazem.set(consent(conta, espaco), '1'); else { armazem.remove(consent(conta, espaco)); armazem.remove(chave(conta, espaco)); } },
    lista(conta, espaco) { return [...le(conta, espaco), ...(sessao.get(chave(conta, espaco)) || [])]; },
    salva(conta, espaco, pref) {
      const p = { id: `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`, de: String(pref.de).slice(0, 40), para: String(pref.para).slice(0, 60) };
      if (this.temConsentimento(conta, espaco)) armazem.set(chave(conta, espaco), JSON.stringify([...le(conta, espaco).filter((x) => x.de !== p.de), p]));
      else sessao.set(chave(conta, espaco), [...(sessao.get(chave(conta, espaco)) || []).filter((x) => x.de !== p.de), p]);
      return p;
    },
    apaga(conta, espaco, id) {
      const L = le(conta, espaco).filter((x) => x.id !== id);
      if (L.length) armazem.set(chave(conta, espaco), JSON.stringify(L)); else armazem.remove(chave(conta, espaco));
      sessao.set(chave(conta, espaco), (sessao.get(chave(conta, espaco)) || []).filter((x) => x.id !== id));
    },
    sugestao(conta, espaco, texto) { const t = String(texto || '').toLowerCase(); const m = this.lista(conta, espaco).find((x) => new RegExp(`\\b${x.de.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(t)); return m ? m.para : null; },
    sair() { sessao.clear(); },
  };
}
/* armazém do navegador; se o acesso falhar (modo privado, bloqueado), cai para a sessão */
export function armazemLocal() {
  const mem = new Map();
  const ok = (() => { try { const k = '__lembra_t'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return true; } catch { return false; } })();
  return ok ? { get: (k) => localStorage.getItem(k), set: (k, v) => localStorage.setItem(k, v), remove: (k) => localStorage.removeItem(k) }
    : { get: (k) => mem.get(k) ?? null, set: (k, v) => mem.set(k, v), remove: (k) => mem.delete(k) };
}
