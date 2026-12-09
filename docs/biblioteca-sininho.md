# Biblioteca do Sininho

Inventário do Lembra 2.85.0 em 9 de dezembro de 2026. A unidade de contagem é o gesto nomeado do ator. Cada direção de apontar tem seu próprio comando. Roupa, cenário e fala podem acompanhar o mesmo gesto.

## Gestos e microrreações

**34 entradas** no motor principal. [js/sininho.js](https://github.com/icarlxs-code/Calend-rio-/blob/83231b0eee098dd8ac72c0f4c52bb36a1e727ceb/js/sininho.js)

**25 gestos do catálogo público** — `revira`, `tchau`, `pulo`, `riso`, `nao`, `sim`, `pop`, `pensa`, `boceja`, `timido`, `pisca`, `olhaLados`, `dor`, `cinico`, `maoBoca`, `susto`, `coca`, `balanca`, `sobrancelha`, `aponta`, `apontaEsq`, `cocaOlho`, `queixo`, `cruza`, `biceps`

**4 gestos adicionais aceitos por act** — `alivio`, `orgulho`, `soco`, `vibra`

**5 microrreações próprias da rotina espontânea** — `piscaLento`, `cabeca`, `sorriso`, `suspiro`, `bufa`

## Movimento contínuo e interação

O ator também respira em repouso, acompanha um ponto com os olhos, anda, corre e reage quando alguém o pega, arrasta, solta ou faz bater numa borda. A duração e a intensidade variam durante a execução. [js/sininho.js](https://github.com/icarlxs-code/Calend-rio-/blob/83231b0eee098dd8ac72c0f4c52bb36a1e727ceb/js/sininho.js)

## Rosto e fala

**29 estados no mapa EMO** — `atento`, `feliz`, `acena`, `comemora`, `danca`, `amor`, `sono`, `calmo`, `cansado`, `sonolento`, `desconfiado`, `triste`, `bravo`, `tonto`, `surpreso`, `apaixonado`, `rico`, `estrelado`, `descolado`, `zonzo`, `chorando`, `nervoso`, `esforco`, `nocaute`, `nojo`, `medo`, `confiante`, `duvida`, `emocionado`

**15 formas de boca** — `fechada`, `aberta`, `riso`, `a`, `e`, `o`, `oo`, `beijo`, `tristinha`, `choro`, `grito`, `lingua`, `dentes`, `cerrado`, `canto`. O ator pode alternar formas durante a fala. O balão de texto usa uma rotina própria de digitação. [js/lembra/atuacao.js](https://github.com/icarlxs-code/Calend-rio-/blob/83231b0eee098dd8ac72c0f4c52bb36a1e727ceb/js/lembra/atuacao.js)

## Clima e objetos

Cada entrada abaixo combina uma expressão com um gesto, uma pose, um objeto ou uma fala. As etapas são listadas na ordem do código. [js/clima/cartao.js](https://github.com/icarlxs-code/Calend-rio-/blob/83231b0eee098dd8ac72c0f4c52bb36a1e727ceb/js/clima/cartao.js)

**Chuva com guarda-chuva · 6 etapas**

1. Logo hoje?!
2. Vai parar quando?
3. Será que parou?
4. Ai, molhou minha cabeça!
5. Abre, abre!
6. Molhou meu pé…

**Temporal · 3 etapas**

1. Que trovão!
2. Segura o guarda-chuva!
3. Melhor ficar em casa

**Calor · 6 etapas**

1. Que sol, socorro…
2. Uma aguinha…
3. Ahh, bem melhor!
4. Protetor, pra não queimar
5. Passando no corpo todo
6. Abanando aqui…

**Outras atitudes cadastradas por condição**

- Vento — 5
- Chuva — 5
- Tempestade — 4
- Calor — 5
- Sol — 4
- Frio — 3
- Neve — 3
- Neblina — 2
- Nublado — 3
- Noite — 3

O código contém 37 entradas nessas listas e 15 etapas nos três roteiros ordenados. A seleção depende do clima, do horário, do vento e do objeto equipado. Há entradas que reutilizam o mesmo gesto.

## Figurinos e peças

**33 figurinos no mapa ROUPAS** — `barba`, `tintura`, `corte`, `manicure`, `vingadores`, `aranha`, `pascoa`, `consciencia`, `aniversario`, `viagem`, `fe`, `agua`, `comida`, `treino`, `sono`, `saude`, `beleza`, `dinheiro`, `estudo`, `trabalho`, `amor`, `amigos`, `conquista`, `calma`, `manha`, `compras`, `pet`, `obra`, `digita`, `grava`, `le`, `torcida`, `forca`. As peças de mão incluem garrafa, guarda-chuva, tesoura e esmalte. [js/roupas.js](https://github.com/icarlxs-code/Calend-rio-/blob/83231b0eee098dd8ac72c0f4c52bb36a1e727ceb/js/roupas.js)

## Onde fica armazenado

- [js/sininho.js](https://github.com/icarlxs-code/Calend-rio-/blob/83231b0eee098dd8ac72c0f4c52bb36a1e727ceb/js/sininho.js) — comandos do ator, expressão, interação e texto.
- [js/lembra/vivo.js](https://github.com/icarlxs-code/Calend-rio-/blob/83231b0eee098dd8ac72c0f4c52bb36a1e727ceb/js/lembra/vivo.js) — articulações, apoio dos pés, fechamento dos dedos e ponto de pegada.
- [js/clima/contexto.js](https://github.com/icarlxs-code/Calend-rio-/blob/83231b0eee098dd8ac72c0f4c52bb36a1e727ceb/js/clima/contexto.js) — escolha da vestimenta e dos objetos pelo tempo.
- [js/mascote.js](https://github.com/icarlxs-code/Calend-rio-/blob/83231b0eee098dd8ac72c0f4c52bb36a1e727ceb/js/mascote.js) — escolha da reação na experiência do usuário.
- [js/ocasioes.js](https://github.com/icarlxs-code/Calend-rio-/blob/83231b0eee098dd8ac72c0f4c52bb36a1e727ceb/js/ocasioes.js) — datas, assuntos e sequências para compromissos.
- [assets/mascot](https://github.com/icarlxs-code/Calend-rio-/blob/83231b0eee098dd8ac72c0f4c52bb36a1e727ceb/assets/mascot) — artes usadas pelo motor.
