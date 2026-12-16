# Design System: Lembra

Fonte única de referência visual. Valores exatos em `design/tokens.json` (formato W3C Design Tokens,
importável no Penpot), gerado de `css/app.css` por `node scripts/tokens.mjs` e conferido em todo `npm test`.
**Nenhuma tela nova ignora este documento.** Componente que já existe e funciona é reaproveitado, não refeito.

## 1. Atmosfera

Agenda do dia a dia, para celular primeiro. Calma, organizada, rápida; parecida com os apps nativos de
agenda do iPhone e do Google. Densidade equilibrada, simetria, uma ação principal por tela.
A personalidade vem do mascote Lembra e do laranja, nunca de enfeites.

## 2. Cores e papéis

Dois espaços com o mesmo esqueleto:

| Papel | Trabalho (claro) | Pessoal (claro) | Uso |
|---|---|---|---|
| Fundo da tela | Cinza claro `--bg` #F4F4F6 | Creme `--bg` #FFF8F3 | fundo de toda página |
| Superfície | Branco `--surface` #FFFFFF | Branco #FFFFFF | cartões, listas, janelas |
| Superfície 2/3 | #F0F0F3 / #E6E6EB | #FFF0E6 / #FFE2CE | campos, chips, trilhos |
| Texto | Quase preto `--text` #121216 | Marrom escuro #1F1310 | títulos e corpo |
| Texto 2 / 3 | #55555F / #8B8B96 | #6A4B3F / #A8877A | apoio e detalhes |
| Destaque | Laranja `--accent` #E85A0C | Laranja `--ink` #FF6B1A | ação principal, aba ativa, hoje |
| Certo / Alerta / Perigo | `--ok` #138A4B · `--warn` #C2410C · `--danger` #D92D20 | iguais | estados |

- Escuro: fundo preto (#000000) com superfícies #16161A / #0F0F10 e o mesmo laranja.
- Tema: Claro, Escuro ou Automático (segue o celular).
- **Um só destaque por tela**: o laranja. Verde/vermelho só para estado (feito, atrasado, erro).
- Texto branco sobre laranja: só em botão/selo com texto **negrito ≥ 15 px**. Contraste medido: #F76707 3,0:1 · #E85A0C 3,6:1 · #FF6B1A (Pessoal) **2,85:1, abaixo do mínimo** — ajuste a decidir na Fase 4. Texto pequeno ou normal sobre laranja usa o laranja escuro #C2410C (5,2:1).
- Cores por tipo de compromisso (`--t-*`) só no marcador do item, nunca no fundo inteiro.

## 3. Tipografia

- **Marca e números:** Nunito (pesos 600–1000), arquivo local, sem depender de rede.
- **Texto:** fonte do sistema (San Francisco, Roboto).
- Hierarquia por peso e cor, não por tamanho gigante. Corpo mínimo 15 px; legenda mínima 12 px.
- Números primeiro quando a informação é número (valor, hora, dia).

## 4. Espaço, forma e camadas

- Margem lateral `--gutter` 16 px em todas as telas; todos os blocos alinhados na mesma margem.
- Escala de espaços 4 / 8 / 16 / 24 px. Nada de valores soltos.
- Cantos: cartões `--radius` 16 px; controles `--radius-sm` 12 px; janela de baixo 22 px no topo; botão redondo 50%.
- Sombra leve `--shadow` só quando a camada importa (cartão sobre fundo, janela). Janelas e avisos: `--shadow-lg`.

## 5. Componentes

| Componente | Regra |
|---|---|
| Botão principal | fundo laranja, texto branco negrito, um por tela; afunda (escala .97) ao tocar |
| Botão suave | `--surface-2`, texto `--text`; ações secundárias |
| Linha de lista | ícone + título + detalhe + seta; a linha inteira é o alvo do toque |
| Interruptor | 51×31 dentro de uma linha `<label>` (a linha inteira liga e desliga) |
| Campo | rótulo acima; erro abaixo, em vermelho; nunca só placeholder como rótulo |
| Chip / filtro | preenchido quando ativo; altura visual 36 px, área de toque ≥ 44 px |
| Janela (folha) | sobe de baixo no celular; no computador abre no meio com X no canto e Esc fecha |
| Aviso (toast) | embaixo, acima da barra de abas; texto curto + no máximo uma ação (ex.: Desfazer) |
| Barra de abas | 5 posições simétricas, rótulo sempre visível; no computador vira menu lateral |
| Vazio | frase curta dizendo o que fazer + um botão; sem tracejado, sem ilustração genérica |
| Carregando | esqueleto no formato do conteúdo; nada de rodinha girando sozinha |

## 6. Movimento

Animação serve para explicar o que aconteceu, nunca para enfeitar. Só `transform` e `opacity`.

- Troca de aba: tela atual some em 70 ms; a nova aparece em 200 ms subindo 6 px.
- Janela de baixo: abre em 380 ms com curva suave; fecha mais rápido do que abre.
- Toque: afunda em 120 ms (escala .965) e volta com mola curta.
- Fechar sempre mais rápido e mais discreto que abrir; nunca atrasar um fechamento.
- Quem pediu "menos animação" no celular (ou desligou em Ajustes) vê as mudanças sem animação.
- Valores em `design/tokens.json → movimento`. Escala de referência: transitions.dev (micro 80 · rápido 150 · padrão 250 · médio 350 · lento 400 ms).

## 7. Mascote Lembra

- É o mascote oficial: não redesenhar, não trocar cor, não deformar.
- Aparece em momentos de significado: boas-vindas, conquista, conclusão, mensagens essenciais.
- Nunca no meio de formulários, nunca cobrindo conteúdo ou botões, sempre dispensável.
- Animação dele respeita "menos animação".

## 8. Acessibilidade (obrigatório)

- Área de toque mínima 44×44 px no celular (pode ser invisível em volta do desenho).
- Todo botão só de ícone tem `aria-label`; todo campo tem rótulo.
- Foco de teclado visível (anel de 3 px) no computador.
- Contraste mínimo 4,5:1 para texto normal e 3:1 para texto grande/negrito.
- Nada só por cor: estado sempre tem texto ou ícone junto.

## 9. Proibido

- Gradiente ou brilho sem função; sombras neon.
- Excesso de informação; cartão sem função; botão repetido para a mesma ação.
- Elemento clicável que não parece clicável (ou o contrário).
- Espaçamentos fora da escala; margens diferentes entre blocos da mesma tela.
- Cara de "tela feita por IA": títulos genéricos ("Eleve sua produtividade"), números inventados, três cartões iguais lado a lado sem motivo.
- Texto técnico ou em inglês na tela do usuário.
- Animação que segura a pessoa esperando.

## 10. Como manter

1. Mudou uma cor/medida no CSS → `node scripts/tokens.mjs` → commit do `design/tokens.json` junto.
2. Penpot: importe `design/tokens.json` (Tokens → Importar). Ao mudar lá, exporte, aplique os valores no CSS e rode o script; o teste confere.
3. Stitch (opcional): use este DESIGN.md como contexto ao gerar telas; o resultado passa por esta lista antes de entrar no app.
