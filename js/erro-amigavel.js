/* Erro técnico → frase amigável em português (puro: sem tela, os testes conferem).
   A pessoa nunca vê "Failed to fetch", "permission-denied" ou outro texto técnico/em inglês. */
const EN = /\b(the|is|not|of|undefined|null|failed|error|cannot|can't|unable|invalid|network|function|object|permission|denied|request|timeout|internal|unknown|exception|unavailable|quota|code|firebase|firestore|auth\/|fetch)\b/i;
const PT = /[ãõçáéíóúâêôà]|\b(não|nao|você|tente|internet|conexão|sua|seu|agora|de novo|erro ao|ainda)\b/i;

/** transforma qualquer erro numa frase amigável em português (pura: os testes conferem) */
export function mensagemAmigavel(e, padrao = 'Não deu certo agora. Tente de novo em instantes.') {
  const msg = String((e && (e.message || e.code)) || e || '').trim();
  const tudo = `${(e && e.code) || ''} ${msg}`;
  if (/failed to fetch|networkerror|load failed|network request failed|offline|unavailable|tempo esgotado|timeout|timed out|sem internet|ERR_INTERNET|ERR_NETWORK/i.test(tudo) || (typeof navigator !== 'undefined' && navigator.onLine === false)) return 'Sem internet agora. Assim que a conexão voltar, tente de novo.';
  if (/permission|insufficient|denied|unauthori[sz]ed|forbidden|\b40[13]\b/i.test(tudo)) return 'Não tenho permissão para isso agora. Entre de novo na sua conta e tente outra vez.';
  if (/quota|resource-exhausted|too many|\b429\b/i.test(tudo)) return 'Muita gente pedindo ao mesmo tempo. Espere um minutinho e tente de novo.';
  if (/not[-_ ]found|\b404\b/i.test(tudo)) return 'Não encontrei isso. Pode ter sido apagado.';
  // já é uma frase nossa, em português e sem termo técnico: mantém
  if (msg && msg.length <= 160 && PT.test(msg) && !EN.test(msg)) return msg;
  return padrao;
}

