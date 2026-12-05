# Minha saúde — desenho das telas (v2)

Problemas da v1, vistos nos prints:
- No topo ficava um parágrafo longo do mascote/IA; a ação principal ficava escondida no meio.
- Muitos blocos disputavam atenção ao mesmo tempo: alerta, frase, pergunta, busca, carrossel de categorias, listas e rodapé.
- Uma pergunta aparecia sem contexto, sem dizer sobre qual sintoma era e sem caminho para voltar.
- Nada se desfazia. Não dava para corrigir nem apagar um registro ou uma resposta.

## Regras que valem para todas as telas
1. **Uma ação principal por tela**: um único botão cheio (rosa). O resto é secundário (contorno) ou link.
2. **Ordem de prioridade do topo para baixo**:
   1. segurança (só aparece se existir);
   2. o que fazer hoje;
   3. o que está sendo acompanhado;
   4. ferramentas.
3. **Nada é gravado sem a pessoa ver o resumo e confirmar.** Depois de gravar, aparece um toast com **Desfazer** por 6 segundos.
4. **Tudo que foi registrado pode ser alterado e apagado**, no próprio item. Apagar sempre pede confirmação.
5. **Fluxos de várias etapas**:
   - uma pergunta por tela;
   - barra de progresso ("2 de 4");
   - botões **Voltar** e **Pular** sempre no mesmo lugar;
   - fechar no meio não grava nada.
6. Texto curto. O mascote fala no máximo uma linha. Explicações longas ficam atrás de um "Saiba mais".
7. Cada linha da lista mostra nome, situação (chip colorido) e "desde quando". Tocar abre o detalhe.

---

## Tela 1 — Início da Minha saúde (hub)
```
┌──────────────────────────────────────┐
│ Fechar        Minha saúde            │
├──────────────────────────────────────┤
│ [ALERTA — só se houver]              │
│  ⚠ Procure atendimento hoje          │
│  Febre com dor no pé da barriga.     │
│  [ Ligar 192 ]  Fonte ›              │
├──────────────────────────────────────┤
│ HOJE                                 │
│ (mascote) Como você está hoje?       │
│ [ Estou bem ]  [ Sentindo algo ]     │  ← sem registro hoje
│   — ou —                             │
│ (mascote) 2 perguntas sobre Cólica   │
│ [ Responder · 1 min ]                │  ← com perguntas pendentes
│   — ou —                             │
│ ✓ Tudo anotado hoje · Registrar outro│
├──────────────────────────────────────┤
│ ACOMPANHANDO                         │
│ Cólica        [Piorou] desde 5/12 7/10 ›│
│ Dor de cabeça [Novo]   desde 6/12     ›│
│ + Registrar sintoma                  │
├──────────────────────────────────────┤
│ SEUS DADOS                           │
│ [Meu perfil] [Histórico]             │
│ [Consulta PDF] [Privacidade]         │
├──────────────────────────────────────┤
│ 🔒 Só você vê · não é diagnóstico    │
└──────────────────────────────────────┘
```
**Cliques**

| Toque | O que acontece |
|---|---|
| Estou bem | grava o check-in "bem" + toast "Anotado · Desfazer" |
| Sentindo algo | abre o fluxo **Registrar sintoma** (tela 2) |
| Responder | abre o fluxo **Perguntas** (tela 3) |
| Linha do sintoma | abre o **Detalhe** (tela 4) |
| Registrar sintoma | abre a tela 2 |
| Meu perfil | abre a tela 5 |
| Histórico | abre a tela 6 |
| Consulta | abre a tela 7 |
| Privacidade | abre a tela 8 |

---

## Tela 2 — Registrar sintoma (passo a passo)
```
Passo 1/3  O que você está sentindo?
  [🔍 buscar…]
  Mais comuns: [Cólica] [Dor de cabeça] [Corrimento] [Inchaço] …
  Por área (grade 2 colunas): Região íntima · Sangramento · Dor · Cabeça · Xixi · Mama · Barriga · Humor · Sono · Pele · Outros
  → tocar numa área mostra a lista dela (com Voltar)
Passo 2/3  Quanto está incomodando?   (escala 0–10, legenda "leve / forte") · [Não sei dizer]
Passo 3/3  Confira                       Cólica · intensidade 6 · hoje   [Alterar]
           [ Salvar ]   (principal)
```
- Depois de salvar, a pessoa volta para o hub com o toast "Cólica anotada · Desfazer".
- Se o sintoma tem perguntas, o card Hoje passa a mostrar "Responder".
- **Voltar** no topo esquerdo. **Fechar** não salva.

## Tela 3 — Perguntas (uma por vez)
```
Sobre: Cólica            2 de 3   ▓▓▓▓░░
Piora ao se mexer ou ao apertar a barriga?
[ Sim ] [ Não ]
Pular esta    ·    ‹ Voltar
```
- A última tela é o resumo das respostas, cada uma com **Alterar**, e o botão **Salvar respostas**.
- Só então grava, com toast **Desfazer**.

## Tela 4 — Detalhe do sintoma
```
‹  Cólica                               ⋯ (Apagar sintoma)
[Piorou]  desde 5/12 · 3 dias nos últimos 7
Evolução: gráfico de barras da intensidade nos últimos 14 dias
Suas respostas   (cada uma com Alterar)
Registros        (cada dia: intensidade · Editar · Apagar)
[ Atualizar hoje ] (principal)    [ Já passou ] (secundário)
```

## Tela 5 — Meu perfil
```
Fase e método        Menstruação natural            [Editar]
Datas importantes    Próxima injeção 30/12 …   (só se houver)
Cirurgias e exames   lista (Apagar em cada) · + Adicionar
Remédios em uso      lista (Apagar em cada) · + Adicionar
```
Editar a fase e o método abre um passo a passo:
1. fase;
2. método;
3. datas;
4. resumo e Salvar.

## Tela 6 — Histórico
- Lista por mês dos sintomas que já passaram, com o chip "Passou".
- Abaixo, os alertas mostrados, cada um com data.

## Tela 7 — Preparar minha consulta
Mostra uma prévia do resumo e dois botões:
- **Salvar PDF** (principal);
- **Compartilhar** (secundário).

## Tela 8 — Privacidade
Três opções:
- **Baixar meus dados**;
- **Apagar tudo** (vermelho, com confirmação digitada);
- **Desligar os avisos de saúde**.

## Meu ciclo (a página de entrada)
- O cartão **Minha saúde** sobe para logo abaixo dos botões rápidos.
- A "Dica do Lembra" não aparece quando repete o que o cartão "Quando desceu sua última menstruação?" já diz.
