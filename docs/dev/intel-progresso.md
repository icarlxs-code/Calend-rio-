# Lembra Intelligence: progresso

Arquivo curto de acompanhamento, sem dados pessoais. Se a sessão for retomada, confronte com o código e siga do primeiro item aberto.

## Ponto de partida
- Branch `claude/ultima-alteracao-qq7tpg`, base `946a5fc5` (PR #49), versão 4.18.0.
- Antes de mexer: `npm test` 421/421 e `cd worker && npm test` 305/305. Nenhum teste falhava.

## Caminhos que gravam (mapa)
Caminho do envio no `js/views/assistant.js`, em ordem:
1. `entende` (desfazer/qual)
2. `chat-pergunta` (só leitura)
3. `ehConsulta`
4. `cerebro.planeja`/`vale`, que vira o cartão `agent.js`
5. `chat-sinc.responde`, que **grava direto** a dose e o humor
6. `dados-ia-app.respondeComDados`, que **grava direto** (`lanca`)
7. `entendeConta`
8. coleta de conta, que **grava ao fim** (`guarda`)
9. `escolha`
10. `askClaude` (abre o app do Claude e copia a agenda)
11. `store.askAssistant` (servidor, com o histórico inteiro)

No modo local, a mensagem vai só para `js/intel/` e nenhum desses caminhos é chamado.

## Decisões
- **Motor:** regras primeiro, puras e testáveis. O classificador linear (TF-IDF com hashing, int8, temperatura) só entra quando a regra diz "desconhecido". Ele nunca vira ação, só um texto seguro.
- **Liga/desliga:** o modo local fica atrás de opção de teste (Opções do assistente → "Assistente local (teste)", ou `?intel=1`). Desligado, o chat fica idêntico ao anterior.
- **Dados de treino:** frases originais em 54 famílias, com variações geradas por programa. A separação é por família: as famílias de teste nunca entram no treino. Os textos dos 64 casos de aceitação não estão nos dados (`intel:verifica` confere).
- **Classes com poucas famílias:** validação e calibração usam o 4º modelo de cada família de treino. É uma separação por modelo, mais fraca que por família, e fica documentada.
- **Ajuste nas regras depois do teste:** houve uma rodada de ajuste guiada pelos erros da partição de teste (transferência, "caiu/entrou", agradecimentos, conhecimento geral). Por isso os números de B e C são otimistas.

## Verificações reais
- `npm run intel:verifica`: 79 testes (64 casos + 15 próprios) passam, o modelo é válido, o motor não faz chamada externa e as instruções ficam fora do pacote.
- `npm test` 500/500 e `cd worker && npm test` 305/305.
- Navegador (Chromium/Playwright, 390 px, claro e escuro), com service worker real e rede cortada:
  - a conversa A01 → A02 → A03 → A04 → Confirmar → desfaz funcionou;
  - nada foi gravado antes do Confirmar;
  - o Confirmar gravou exatamente os 2 itens visíveis;
  - o desfazer voltou tudo;
  - houve zero pedidos externos.

## Etapa em curso / próxima tarefa
- **Concluído:** núcleo, treino, avaliação, sessão, adaptadores, integração no chat, testes, prints e relatório.
- **Próximo:**
  - testar num iPhone real (não foi testado);
  - ligar a sugestão de conflito (H01–H03) numa tela (o núcleo está pronto e testado);
  - dose e convite no adaptador do app (hoje mostram "indisponível no modo local").
