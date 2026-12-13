---
name: lembra-assistente
description: O assistente do Lembra: entende pedidos escritos do jeito da pessoa (com erro de digitação, vários pedidos numa frase), mostra o que vai fazer, confirma e permite desfazer. Use ao mexer em cerebro.js, agent.js, chat-entende.js ou chat-sinc.js.
---

# Assistente do Lembra

## Camadas
1. **Entender** (`js/cerebro.js`, puro): `planeja(texto, ctx)` corrige digitação e abreviações ("vc", "hj", "amnh"), reconhece sinônimos e vários pedidos numa frase. Devolve `{ acoes, ajustes, avisos }`. Roda no aparelho, sem IA e sem enviar nada para fora.
2. **Frases do chat** (`js/chat-entende.js`, puro): consultas (agenda, atrasados, próximo, remédios, cinema), ajustes (tema, avisos, água, mascote) e textos de resposta.
3. **Agir** (`js/agent.js`): `planAction` transforma uma ação em mudança na agenda (`criar`, `mover`, `concluir`, `excluir`, `editar`, `pessoal`, `bilhete`). `executa` aplica; `desfaz` volta atrás.
4. **Conversar com os dados da conta** (`js/chat-sinc.js`): lê agenda, remédios e ajustes da própria pessoa e responde na hora.
5. **Tela** (`js/views/assistant.js`): cartão de confirmação e botão desfazer.

## Regras
- Sempre mostrar um resumo antes de mudar a agenda; apagar muitas coisas ou séries pede segunda confirmação (`pedeSegunda`).
- Toda mudança tem "desfazer".
- Privacidade: o entendimento é local. Só o que a pessoa escolher mandar para a IA sai do aparelho.
- Texto para a pessoa em português do Brasil, sem jargão técnico.

## Como testar
`node --test test/cerebro.test.js test/agent.test.js test/chat-entende.test.js`
