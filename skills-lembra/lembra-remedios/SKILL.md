---
name: lembra-remedios
description: Remédios no Lembra: modelo de dados, frequência (todo dia, dia sim/dia não, a cada X dias, dias da semana), horários livres, estoque e avisos discretos. Use ao mexer em js/remedios*.js.
---

# Remédios

## Modelo (`js/remedios-calc.js`, funções puras, sem tela)
`{ nome, dose, inicio:'08:00', intervaloH, dias, desde:'AAAA-MM-DD', estoque, porDose, avisarDias, hist:[{d,h,s:'tomei'|'pulei',at}] }`

Opcionais (2.97.0). Sem eles, o remédio funciona exatamente como antes:
- `horas: ['08:00','20:00']`: horários livres, no lugar de `inicio` + `intervaloH`.
- `freq: { tipo:'diaria'|'alternado'|'cadaX'|'semana', cada, dias:[0..6], ref }`: em quais dias toma. `ref` é o dia-base de "dia sim, dia não" e "a cada X dias".

## Funções
`horarios(r)`, `ativoEm(r, dia)`, `dosesDoDia(r, dia)`, `marca(...)` (tomei/pulei, mexe no estoque), `aderencia(...)`, `reposicao(r, hoje)` (leva a frequência em conta), `espacoH(r)`, `rotuloFreq(r)`, `avisosRemedios(...)`, `avisosLevar(...)`.

## Interface
`js/remedios.js` (lista, "Tomei/Pulei", cadastro com frequência e horários livres). Busca na lista da Anvisa: `js/remedios-busca.js`.

## Regras
- O nome do remédio nunca aparece na tela de bloqueio, a menos que a pessoa escolha mostrar.
- O Lembra não sugere remédio nem dose: segue a receita da pessoa.
- Não gravar dado de saúde em log, teste ou exemplo.

## Como testar
`node --test test/remedios-calc.test.js test/remedios-frequencia.test.js`
