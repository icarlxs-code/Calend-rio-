/* Emoções: um carinho rápido que só a pessoa recebe (nunca aparece no perfil para os outros).
   Texto em terceira pessoa, sem gênero ("Henrique sente saudade de você").
   teen: liberada também para contas de 13 a 17 anos (só as de apoio). Lista usada pelo app e pelo servidor. */
export const EMOCOES = {
  saudade: { ic: '🥹', t: 'sente saudade de você', curto: 'Saudade', teen: true },
  falta: { ic: '💭', t: 'sente sua falta', curto: 'Sinto sua falta', teen: false },
  ama: { ic: '❤️', t: 'ama você', curto: 'Amo você', teen: false },
  carinho: { ic: '🤗', t: 'tem um carinho enorme por você', curto: 'Carinho enorme', teen: true },
  especial: { ic: '💛', t: 'disse que você é especial', curto: 'Você é especial', teen: true },
  ora: { ic: '🙏', t: 'ora por você', curto: 'Oro por você', teen: true },
  sucesso: { ic: '✨', t: 'deseja muito sucesso pra você', curto: 'Sucesso!', teen: true },
  orgulho: { ic: '🏆', t: 'tem orgulho de você', curto: 'Orgulho de você', teen: true },
  pensando: { ic: '💫', t: 'está pensando em você', curto: 'Pensando em você', teen: false },
  fotos: { ic: '📸', t: 'ama suas fotos', curto: 'Amo suas fotos', teen: false },
  stories: { ic: '🎬', t: 'ama seus stories', curto: 'Amo seus stories', teen: false },
  forca: { ic: '💪', t: 'mandou força pra você', curto: 'Força!', teen: true },
};
export const ORDEM_EMOCOES = ['saudade', 'falta', 'ama', 'carinho', 'especial', 'pensando', 'ora', 'forca', 'sucesso', 'orgulho', 'fotos', 'stories'];
