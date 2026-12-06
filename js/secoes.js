/* Identidade de cada seção: capa e ilustração de lista vazia (artes em assets/secoes, fundo escuro; sempre numa moldura escura) */
export const capa = (k, alt) => `<figure class="sec-capa"><img src="./assets/secoes/capa-${k}.webp" alt="${alt}" width="1000" height="400" loading="lazy" decoding="async"></figure>`;
export const vazio = (k, titulo, texto, acao = '') => `<div class="sec-vazio"><span class="sec-vazio__img"><img src="./assets/secoes/vazio-${k}.webp" alt="" width="480" height="480" loading="lazy" decoding="async"></span><b>${titulo}</b><small>${texto}</small>${acao}</div>`;
