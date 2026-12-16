# Retrospectiva animada do Lembra

Vídeo de fim de ano em 13 cenas condicionais. É feito só com código: Canvas 2D e síntese de som.
Não usa editor de vídeo, gerador de vídeo por IA nem template. Os números nunca vêm de IA.

## Arquitetura (um motor só)

| Arquivo | Papel |
|---|---|
| `js/retro/tempo.js` | Curvas de easing (bezier), molas em forma fechada, pseudo-aleatório determinístico, `fmt` pt-BR |
| `js/retro/dados.js` | `montaDados(entrada)`: livro-razão do ano → números. Elegibilidade, perfis e `filtraPublico` (privacidade) |
| `js/retro/plano.js` | Cenas (duração, beats, sons, condição, máscara de saída), `planeja()`, `linhaDoTempo()` |
| `js/retro/motor.js` | `desenha(ctx, t, plano, dados, A)`: função pura do tempo que pinta o quadro 1080×1920 |
| `js/retro/som.js` | Síntese: whoosh, riser, impact, hit, pop, click, tick, chime, assinatura do sino, sub, trilha em Ré maior a 120 BPM |
| `js/retro/player.js` | Player no app: tela cheia, controles, som, compartilhar com escolha do que aparece |
| `tools/retro/render.mjs` | Exportação MP4 e folhas de revisão. Usa o mesmo motor em Node (`@napi-rs/canvas`) e ffmpeg |
| `tools/retro/qa.mjs` | QA automático do MP4 de verdade |
| `tools/retro/exemplos.mjs` | Pessoas FICTÍCIAS para desenvolver e testar |

O app e o vídeo exportado desenham com o mesmo código. Por isso o que a pessoa vê no celular é o mesmo
quadro do MP4. O QA mede isso comparando o quadro do motor com o do arquivo.

## Dados e elegibilidade (sem amostra = a cena some)

**De onde vêm:**
- Conclusões: livro-razão local `lembra.retro.{ano}.{uid}`, gravado em `js/retro.js`. Só conta o que é da
  própria pessoa (`meu(e)`), sem duplicatas (chave por id) e dentro do ano.
- Compromissos: eventos próprios do ano na agenda, sem os cancelados, mais os itens do Pessoal do ano.

**Regras para cada número aparecer:**
- **Taxa no horário:** pelo menos 10 tarefas com horário medido.
- **Sequência:** pelo menos 2 dias seguidos. A cena de consistência exige pelo menos 3.
- **Mês mais produtivo:** pelo menos 10 conclusões, espalhadas em pelo menos 2 meses.
- **Hábitos:** pelo menos 7 dias.
- **Comunidade:** só com amostra de pelo menos 100 pessoas e percentil de topo entre 1% e 50%. Sem isso,
  nada é mostrado: nenhum ranking é inventado.
- **Perfil:**
  - Ordem fixa de regras verificáveis, cada uma com o motivo em texto, por exemplo "Você usou o Lembra 79 dias seguidos".
  - Só aparece com pelo menos 5 conclusões ou 5 compromissos.
  - Não é diagnóstico: a tela diz "Não é um teste de personalidade".
- **Entradas inválidas** (negativas, NaN, texto) viram `null`, nunca um número.

## Privacidade

- Montado no aparelho. Nada vai ao servidor para gerar o vídeo.
- Ao compartilhar, a pessoa marca o que aparece. "Saúde, remédios e contas" começa desmarcado e as
  categorias sensíveis (`CAT_SENSIVEIS`) saem da imagem.
- O nome pode ser escondido.

## Cenas (storyboard)

Cada cena sai por uma máscara motivada por um objeto da própria cena. Exemplos: o "0" laranja do ano vira
o círculo que abre a próxima cena, e a barra do mês vencedor vira um retângulo.

1. **Abertura:** anéis do sino; os dígitos do ano caem como blocos e viram círculos; "{nome}, esse foi o seu ano." Nome longo é encurtado em vez de diminuir a letra.
2. **Organização:** dias do calendário chegam com mola e se juntam no contador de compromissos.
3. **Conquistas:** lista com checks; empilha; contador de tarefas; anel "no horário".
4. **Consistência:** grade de dias acende em serpente; onda no pico; dias seguidos.
5. **Mês:** barras disputam a liderança; o vencedor fica e o nome do mês sobe.
6. **Prioridades:** formas viram um treemap das 5 categorias principais.
7. **Evolução:** o mascote sobe; a barra de XP enche; "Nível N" com squash.
8. **Hábitos:** linha semanal desenhada; ponto final com onda.
9. **Momentos:** sinos em círculo; aniversários lembrados no dia e datas especiais.
10. **Perfil:** tensão, emblema procedural do perfil, nome com tracking que colapsa, motivo verificável.
11. **Comunidade:** 100 pontos, os de topo em tinta; "entre os N%".
12. **Resumo:** até 6 cartões, centrados quando são poucos. É o compartilhável.
13. **Encerramento:** traço do sino → sino → mascote acenando; "Cada lembrete, uma história. Cada conquista, uma evolução."; marca.

**Duração:**
- Pessoa ativa: 60–90 s (a demonstração tem 76 s).
- Pessoa com poucos dados: vídeo mais curto (30–40 s). Preferimos honesto e curto a encher com números que não existem.

## Linha do tempo e som

- `linhaDoTempo(plano)` gera, para cada evento: instante, quadro (60 fps), cena, evento visual, evento
  sonoro, intensidade, duração e curva. O render grava esse arquivo em `out/retro/{pessoa}-linha-do-tempo.json`.
- Os sons são posicionados nos mesmos beats que disparam a animação, por isso o som segue a imagem por construção.
- Uma transição sonora entra automaticamente a cada troca de cena.
- A trilha abaixa (ducking) em volta dos impactos.
- **Mixagem:** trilha a 70%.
- **Master do vídeo:** ganho linear calculado para −14 LUFS integrados, seguido de limitador de pico. Ficou
  com mais dinâmica que o loudnorm dinâmico.
- **No app:** limitador suave (`masterizaSimples`).

## Exportação e escala

- **Hoje:** o player toca no aparelho e compartilha imagens (cena ou resumo). O MP4 sai pelo `tools/retro/render.mjs`.
- **Desenho para MP4 por usuário (ainda não ligado em produção):**
  - Nada é pré-renderizado.
  - O MP4 só é gerado quando a pessoa pede, numa fila assíncrona:
    - chave de deduplicação = hash(conta + ano + escolhas de privacidade + versão do motor);
    - progresso consultável;
    - arquivo em cache por 30 dias;
    - download só para a conta autenticada dona.
  - O render é determinístico (mesma entrada → mesmo arquivo), por isso o cache é seguro.
- Um render de 76 s a 1080×1920@60 levou cerca de 1 min de CPU nesta máquina (rascunho 540×960@30: 17 s).

## Como rodar

```
cd tools/retro && npm i
node render.mjs --pessoa camila --sheet               # folhas de contato nos beats
node render.mjs --pessoa camila --janela 5.3,6.1,0.0667  # transição quadro a quadro
node render.mjs --pessoa camila --video ../../out/retro/camila-final.mp4
node qa.mjs --pessoa camila --video ../../out/retro/camila-final.mp4
```

Pessoas fictícias: `camila` (ativa), `nova` (novata), `intensa` (nome longo, números enormes, nível 100),
`so_agenda` (zero conclusões).

## Relatório de QA (o que foi de fato executado)

**Revisão visual por folhas de contato** (imagens vistas, não vídeo assistido):
- Rodadas: 3 (camila) mais as outras 3 pessoas.

| Problema encontrado | Correção |
|---|---|
| Contador mostrava pedaço do dígito vizinho e uma coluna parada meio girada (ex.: 387) | Odômetro mecânico com "vai um" e máscara justa |
| Rótulo "dias seguidos" batendo no número | Espaço entre número e rótulo |
| Composição pesada no topo | Abertura e gráficos descidos e maiores |
| Nomes de categoria minúsculos e ícone sobre o texto | Rótulos legíveis no treemap, ícone some em blocos baixos |
| Nota do perfil ilegível | Nota maior, 2 linhas |
| Nome longo encolhido | Nome encurtado |
| Grade de poucos dias desalinhada | Grade centrada |
| Resumo vazio para quem tem 2 cartões | Cartões centrados |

**Transições:** sequências densas a cada 1/15 s em abertura→organização e mês→prioridades. As máscaras saem
do objeto certo, sem quadro vazio.

**MP4 final da camila** (`tools/retro/qa.mjs`): 11 de 11 checagens.
- 1080×1920, 60 fps, H.264 High yuv420p, AAC 48 kHz estéreo, 76 s, moov no início.
- −14,2 LUFS integrados, LRA 4 LU, pico verdadeiro −1,9 dBTP.
- Ataque dos sons gerados em 0–1 ms.
- 40 sons medidos no MP4 contra o master por alinhamento de envelope: atraso de 0 ms, pior caso 1 ms (meta: ≤ 16,7 ms).
  - Uma primeira versão do medidor acusou falha, pegando o bumbo da trilha e o período das notas.
  - O medidor foi corrigido (envelope + menor diferença quadrática), não o resultado.
- Quadro do MP4 igual ao quadro do motor no mesmo índice, em 5 cenas (o vizinho ±1 dá PSNR menor).
- Forma de onda com cenas e sons marcados: `out/retro/camila-onda.png`.

**Player no navegador** (Chromium, tamanho de celular, pessoa fictícia):
- Testados avançar, ir ao resumo, pausar, som, compartilhar e fechar, sem erros de console.
- Leitor de tela recebe a frase da cena.
- Com "reduzir movimento", mostra quadros parados.

**Testes automatizados:** `test/retro-motor.test.js` (15 testes): curvas, sequência, as 4 pessoas,
entradas inválidas, comunidade, categoria personalizada, privacidade, perfil, sincronia do plano, `--so`,
determinismo e ataque do som.

**Não verificado aqui:**
- O vídeo não foi assistido nem ouvido por uma pessoa: as conclusões vêm de quadros e medições.
- Celulares reais.
- Os uploads no Instagram, TikTok e WhatsApp em si. O formato segue as especificações deles: H.264
  yuv420p, AAC, 9:16, faststart.
- A referência do YouTube: o acesso foi bloqueado pela rede desta sessão e o vídeo não foi visto.
