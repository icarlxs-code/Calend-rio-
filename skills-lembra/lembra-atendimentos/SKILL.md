---
name: lembra-atendimentos
description: Atendimentos de quem trabalha com clientes no Lembra: link de confirmação, aviso ao profissional, véspera com mensagem de WhatsApp, veio/faltou, relatório do mês e lista de clientes. Use ao mexer em profissional.js, views/profissional.js ou worker/src/atendimentos.js.
---

# Atendimentos e clientes

## Fluxo
1. A pessoa agenda e manda o link. O cliente confirma ou pede outro horário (`worker/src/atendimentos.js`: `criarReserva`, `respostaReserva`; chave `atend:<token>`).
2. O profissional recebe um aviso na hora quando o cliente responde.
3. Na véspera, o Lembra deixa pronta a mensagem de confirmação (`mensagemVespera`, `linkWhatsApp`) para ele enviar pelo próprio WhatsApp. O Lembra não envia por ele.
4. Depois do horário: "veio ou faltou?" (`pendentesPresenca`, `compareceu`, `faltou`).
5. `resumoDoMes` mostra confirmações, presenças, faltas e quanto isso vale; `listaClientes` agrupa o histórico por cliente (aba Clientes).

## Código
- Regras puras: `js/profissional.js`. Tela: `js/views/profissional.js`.
- Início enxuto do Trabalho: `inicioEnxuto()` (desligável em Ajustes → Início completo).
- Partes do plano Profissional ficam atrás de `hasPro()` (`js/billing.js`).

## Regras
- Dado de cliente (nome, telefone) é do profissional: não vai para log, teste ou exemplo reais.
- Link de resposta usa token aleatório de 32 caracteres hexadecimais e expira em 45 dias.
- Não mexer em preços, planos ou cobrança ao evoluir esta skill.

## Como testar
`node --test test/profissional.test.js` e, na pasta `worker`, `node --test test/atendimento-aviso.test.js`.
