# Lembra Intelligence: relatório

## Atualização 4.19.0 (16/12/2026): ligado para todo mundo
- **Ligado por padrão.** Quem quiser desliga em Opções do assistente → "Entender no aparelho".
- **O que o motor não entende segue para o chat de antes.** Isso vale para conhecimento geral e para perguntas de orçamento ("quero sair hoje e gastar 350"). Nada é gravado nem mostrado pelo motor nesses casos.
- **Dose:** "tomei a losartana das 8" marca a dose no Meus remédios. Às 16h, ele entende que é a das 8 da manhã. Desfazer volta o remédio como estava.
- **Repetição:**
  - "só esta" pula aquela data (campo `pula`, lido por `occursOn`);
  - "as próximas" encerra a série na véspera (`until`), ou apaga a série se for a primeira data;
  - "a série inteira" vai para a lixeira.
  - As datas pedidas ("do dia 24") são respeitadas.
- **Convite:** usa os amigos do Lembra (Juntos). Desfazer manda de volta a lista de convidados anterior. Não testei de ponta a ponta, porque o teste não tem amigos nem servidor; o caso está coberto no teste do motor.
- **Conflito de horário:** quando dois compromissos dos próximos 7 dias se sobrepõem, aparece uma vez no assistente, com "Ver o horário" e "Agora não".
- **Testes:**
  - app 509/509, servidor 305/305, `intel:verifica` com "Tudo certo";
  - `test/intel-app.test.js` com 9 testes novos;
  - navegador a 390 px, claro e escuro, sem internet: dose, só esta, as próximas e desfazer gravaram certo, sem nenhuma chamada externa.
- Os números da avaliação (A/B/C) não mudaram.


Data: 16/12/2026. Base: `946a5fc5` (4.18.0). Nada foi publicado: commit só local, sem push, deploy nem PR.

## Conversa real de teste (app empacotado, 390 px, sem internet)
Relógio fixado em 16/12/2026 16h. Service worker instalado e depois rede cortada.

| Você escreve | O Lembra mostra |
|---|---|
| Amanhã preciso abastecer a moto, pagar a internet de 120 reais e levar a Helena ao médico às 15h. | **Quinta, 17 de dezembro**<br>Abastecer a moto · sem horário<br>Pagar internet · R$ 120,00 · a pagar<br>Levar Helena ao médico · 15h<br>**Confirmar 3 itens** · Editar · Cancelar |
| A internet é 129,90 e o médico passou pras quatro da tarde. | Mesma prévia, com R$ 129,90 e 16h |
| Tira o abastecimento. | "Tirei 'Abastecer a moto' da lista. Nada foi apagado da sua agenda." · **Confirmar 2 itens** |
| Pode deixar. | "Quer que eu salve os 2 itens? Toque em Confirmar no cartão, ou em Cancelar." (não grava) |
| *(toca em Confirmar 2 itens)* | "Salvo: 2 itens" + Desfazer. Gravou só a conta Internet (R$ 129,90, a pagar, não paga) e "Levar Helena ao médico" às 16:00. Ninguém foi convidado. |
| desfaz | "Desfeito. Tudo voltou como estava." Os 2 itens saíram (vão para a lixeira de 24 h, como no resto do app). |

**Antes:** sem IA no servidor, o chat do plano gratuito respondia "Onde eu guardo isso?" ou criava um item por vez. Com a IA ligada, o texto ia para o Claude no servidor com o histórico inteiro.

**Prints:** `/tmp/claude-0/-home-user-Calend-rio-/011a7697-c492-52ce-a287-b216a906fb10/scratchpad/intel-ui/` (`light-*.png`, `dark-*.png`).

## O que funciona, o que está atrás de opção, o que ficou indisponível
- **Funciona** (com testes automáticos):
  - prévia única editável, edição por texto (valor, hora, data, "o segundo", "tira X") e × por linha;
  - Confirmar com token da versão, cancelar, desfazer o lote;
  - toque duplo sem duplicar, falha parcial repetindo só o que faltou, alvo que mudou depois da prévia;
  - troca de conta, resposta antiga descartada;
  - consultas de conta, gasto do mês, valor e agenda;
  - abster em conhecimento geral;
  - recusa de dose e de transferência;
  - citação tratada como texto, condição ("se chover") não executada;
  - datas difíceis: virada de dia e de ano, 29/02, data inválida, hora ambígua;
  - centavos inteiros, parcelas, recorrência mensal;
  - memória opcional e apagável;
  - sugestão de conflito de horário (só no núcleo, ver abaixo);
  - `decidir()` com perguntas tipadas.
- **Atrás de opção de teste:** o modo local inteiro. Ligue em Opções do assistente → "Assistente local (teste)", ou abra o app com `?intel=1`. Desligado, o chat é o de antes.
- **Indisponível no app** (o núcleo entende, mas o adaptador do app recusa e mostra a falha do item):
  - registrar dose;
  - enviar convite;
  - apagar só uma ocorrência ou as próximas de uma série.

  O motivo é que dependem de módulos que gravam por conta própria (remédios, Juntos); integrar exige um adaptador de leitura e escrita separado.
- **Sugestão de conflito (H01–H03):** testada no núcleo, sem tela ainda.

## Arquivos principais
- **Núcleo:**
  - `js/intel/texto.js`, `numeros.js`, `tempo.js`, `regras.js`, `plano.js`: entendimento puro;
  - `decidir.js`: perguntas tipadas, registro fechado de tarefas;
  - `rascunho.js`: estados, token, idempotência, desfazer;
  - `conflitos.js`, `preferencias.js`.
- **Modelo:** `js/intel/vetor.js`, `modelo.js` (carrega e valida checksum), `assets/intel/modelo.json` e `assets/intel/manifesto.json`.
- **Conversa e app:**
  - `js/intel/sessao.js`: um roteador só;
  - `adaptador-app.js`: grava no espaço pessoal só no Confirmar;
  - `adaptador-memoria.js`: simulado, para testes;
  - `chat-local.js`: ponte com o chat;
  - `js/views/assistant.js`: modo local primeiro, cartão `.icard` e histórico remoto sem mensagens locais.
  - `css/app.css` e `sw.js` (modelo no cache offline).
- **Dados, treino e testes:** `scripts/intel/gera-dados.mjs`, `treina.mjs`, `avalia.mjs`, `verifica.mjs` e `test/intel-aceitacao.test.js`.

## Comandos
```
npm run intel:dados      # gera o conjunto (semente 7, 54 famílias) em dist-intel/ (fora do git)
npm run intel:treina     # treina em CPU (~6 s) e grava assets/intel/modelo.json + manifesto.json
npm run intel:avalia     # tabela A/B/C → docs/dev/intel-avaliacao.json
npm run intel:verifica   # comando único: falha em violação crítica
npm test && (cd worker && npm test)
```
- **Testar offline:** `npm run build`, abra o app com `?intel=1`, espere o service worker instalar e ligue o modo avião.
- **Voltar ao fluxo anterior:** desligue a opção (ou `localStorage.removeItem('lembra.intel.local')`). Para tirar do código, basta reverter o commit: nada fora de `js/intel/` depende dele.

## Resultados medidos (partição de teste)
752 frases de 15 famílias que o treino nunca viu. "Erros aceitos" conta respostas erradas dadas com segurança; abster não conta como erro aceito.

**Atos públicos** (consulta, pedido, relato, correção, outro, desconhecido):

| Sistema | macro-F1 | acurácia | cobertura | precisão no que respondeu | erros aceitos |
|---|---|---|---|---|---|
| A: chat atual (`ehConsulta` + `cerebro.planeja`) | 0,254 | 0,420 | 0,586 | 0,678 | 142 |
| B: só regras novas | 0,749 | 0,798 | 0,824 | 0,940 | 37 |
| **C: regras + modelo (o que roda)** | **0,771** | **0,827** | **0,854** | **0,942** | **37** |
| M: só modelo | 0,288 | 0,290 | 0,293 | 0,909 | 20 |

**Atos finos** (15 classes): B 0,782, C 0,799, M 0,372 de macro-F1.

- **Calibração do modelo:** Brier 0,489 e ECE 0,059 (10 faixas).
- **O que o modelo acrescenta:** 3 pontos de cobertura sem nenhum erro aceito a mais.
- **Limitações honestas:**
  - o modelo sozinho é fraco, porque o limiar é alto (0,90) e a validação é pequena;
  - B e C passaram por uma rodada de ajuste de regras olhando os erros do teste, então são otimistas;
  - A só sabe "consulta ou pedido".

## Os 64 casos
Todos passam em `test/intel-aceitacao.test.js`, com rede proibida e espião de gravação:
- A01 a A08 aprovados
- B01 a B08 aprovados
- C01 a C08 aprovados
- D01 a D08 aprovados
- E01 a E08 aprovados
- F01 a F08 aprovados, mais F07b (gravou mas a resposta se perdeu)
- G01 a G08 aprovados
- H01 a H08 aprovados

Os casos A01–A04, o Confirmar, o desfazer, B01 e E08 também passaram pela interface real no navegador.

**15 testes próprios:**
- IDs repetidos, opção correta ausente e tarefas numéricas;
- centavos na ida e na volta, voz × texto;
- modelo incompatível, recusa clínica;
- edição depois de confirmar, token inválido após edição, prévia que expira;
- conexão que volta, capacidade indisponível;
- pesos reais mudando a resposta (zerados, a resposta muda);
- tamanho e tempo do modelo.

## Artefato, custo e rede
- **Modelo:** `1.0.0+1ec06357`, 246 KiB (158 KiB com gzip), D = 8192, tarefas `ato` (15 rótulos) e `dominio` (7). Checksum SHA-256 conferido ao carregar.
- **Código do motor:** 15 arquivos, cerca de 120 KB sem minificar, carregados só quando o modo local é usado.
- **Desempenho no Node 22 (Linux, 300 amostras de 272 caracteres):** p50 0,40 ms, p95 0,76 ms aquecido, carga do modelo 6 ms, primeira mensagem 3 ms. A meta era p95 abaixo de 150 ms.
- **Desempenho no navegador:** não medi o tempo separadamente; a prévia apareceu dentro do primeiro 1,5 s de espera do teste.
- **Custo de IA por mensagem:** zero. Não há chave, API de IA nem proxy.
- **Treino:** CPU local, 6 s. Os dados não saíram da máquina.
- **Chamadas externas no teste do navegador com o modo local:** nenhuma. A checagem `/health` do chat remoto deixa de ser feita quando o modo local está ligado.

## Limitações do teste
- O iPhone real **não foi testado**. Só Chromium via Playwright e Node.
- Roteiro manual para o iPhone:
  1. Abra com `?intel=1`.
  2. Espere 10 s e feche o app.
  3. Ligue o modo avião.
  4. Abra o app e repita a conversa da tabela acima.
  5. Confira a agenda pessoal e desfaça.
- Os dados de treino são sintéticos: frases reais de pessoas podem ter outros jeitos de escrever.

## Maior risco e próxima melhoria
- **Risco:** frases reais fora dos padrões das regras. A cobertura medida é de 85%, e o resto abstém. Isso é seguro, mas pode frustrar.
- **Melhoria com mais benefício:** juntar frases reais com consentimento e anonimizadas (ou escritas pela equipe), em famílias novas, para retreinar e medir de novo. A meta seria subir a cobertura sem aumentar os erros aceitos. Em seguida, ligar dose e convite no adaptador do app.
