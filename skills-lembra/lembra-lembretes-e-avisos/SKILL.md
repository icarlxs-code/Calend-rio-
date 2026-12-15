---
name: lembra-lembretes-e-avisos
description: Como os lembretes do Lembra viram avisos no celular. Use ao mexer em horários de aviso, na lista enviada ao servidor, no disparo com o app fechado ou na regra de aviso discreto.
---

# Lembretes e avisos do Lembra

## Quando usar
Ao criar, mudar ou depurar qualquer aviso: lembrete de compromisso, atraso, resumo do dia, véspera de atendimento, remédio.

## Como funciona
1. **No app** (`js/notifier.js`): `buildSchedule(now, dias = 4)` monta a lista dos próximos avisos (cada item tem `id`, `at`, `member`, `title`, `body`, `tag`, `url`, `kind`). `syncSchedule` envia a lista ao servidor, com atraso para não repetir envios.
2. **No servidor** (`worker/src/`, Cloudflare Worker): guarda a lista e dispara no horário, mesmo com o app fechado. `sendToMember` entrega o push.
3. **Avisos na hora**: `onEventChange`, `onNoteAdded` e `onActivity` avisam o parceiro assim que algo muda.
4. **Tipos (`kind`)**: `reminders`, avisos diários (`daily-*`), atrasos (`late-*`), véspera de atendimento (`vesp_<dia>`, às 18:00, só com plano Profissional).

## Regras que não mudam
- Aviso de saúde é discreto: nunca leva o nome do remédio (`functions/remedio.js`, LGPD).
- `id` estável por aviso, para não duplicar nem perder ao reenviar a lista.
- Aviso não pode inventar dado: usa só o que a pessoa cadastrou.
- Nada de chave, token ou e-mail nos textos ou nos testes (use `@teste.local`).

## Como testar
`npm test` (raiz) e `cd worker && node --test`. Testes relevantes: `test/remedios-calc.test.js`, `test/profissional.test.js`, `worker/test/atendimento-aviso.test.js`.
