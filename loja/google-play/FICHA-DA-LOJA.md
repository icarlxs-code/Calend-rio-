# Lembra na Google Play — materiais da ficha da loja

Tudo aqui é para colar no Play Console quando a conta de desenvolvedor existir. Nada foi enviado à Play.

## Identificação do app

| Campo | Valor |
|---|---|
| Nome do app (até 30 caracteres) | `Lembra: agenda e lembretes` |
| Package name | `br.com.meulembra.app` (definitivo: não muda depois do primeiro envio) |
| Tipo | App (não jogo) · Gratuito |
| Categoria | **Produtividade** |
| Tags sugeridas | Agenda, Calendário, Lembretes, Planejador, Lista de tarefas |
| E-mail de contato | meulembra@gmail.com |
| Site | https://meulembra.com.br/ |
| Política de privacidade | https://meulembra.com.br/privacidade/ |
| Página de exclusão de conta (obrigatória) | https://meulembra.com.br/excluir-conta/ |
| Idioma padrão | Português (Brasil) – pt-BR |

## Descrição curta (até 80 caracteres)

```
Agenda com lembretes que sabem a sua rotina: trabalho, ciclo, contas e listas.
```
(78 caracteres)

## Descrição completa (até 4.000 caracteres)

```
O Lembra é a agenda que se adapta à sua profissão e à sua rotina. Você conta como é o seu dia uma vez, e ele calcula o momento certo de avisar: nem cedo demais, nem em cima da hora.

AGENDA DE TRABALHO COM A SUA CARA
• Compromissos, clientes e empresas organizados do jeito da sua profissão.
• O próximo horário livre aparece sozinho na hora de marcar.
• Agenda compartilhada para quem trabalha em dupla ou em equipe.

LEMBRETES QUE ENTENDEM VOCÊ
• Escreva do seu jeito: "dentista amanhã às 15h", "conta de luz todo dia 10" — o Lembra entende e agenda.
• Avisos no seu ritmo, com frases que combinam com você.
• Avisos íntimos e de saúde são discretos na tela bloqueada.

MEU CICLO E MINHA SAÚDE
• Previsão da menstruação que aprende com você a cada mês, com a precisão mostrada na tela.
• Registro de sintomas, método contraceptivo e consultas.
• Lembrete do preventivo (Papanicolau) e resumo para levar à consulta.
• O Lembra não faz diagnóstico: ele organiza o que você registra e indica quando procurar atendimento.

DINHEIRO SEM SUSTO
• Contas do mês, gastos e entradas em um só lugar.
• Diga "gastei 45 na farmácia" e o assistente lança na hora.
• Pergunte "quanto gastei esse mês?" e receba a resposta com os seus números.

MODO PESSOAL
• Aniversários, listas e compromissos pessoais que só você vê.

AMIGOS E CONQUISTAS
• Stories do que você concluiu, emblemas e ranking — tudo opcional.

PRIVACIDADE EM PRIMEIRO LUGAR
• Não vendemos dados e não mostramos anúncios.
• Você baixa ou apaga tudo quando quiser, direto no app.
• Feito de acordo com a LGPD.
```

> Sem promoção, preço, "melhor", "nº 1", selo ou emoji no nome, nas capturas e nos textos (política de metadados da Google Play).

## Recursos gráficos

| Item | Especificação da Play | Situação |
|---|---|---|
| Ícone do app | PNG 32 bits, 512×512, até 1 MB | Pronto: `loja/google-play/icone-512.png` |
| Gráfico de destaque (feature graphic) | **1024×500**, JPG ou PNG **sem transparência**, até 15 MB | A fazer (especificação abaixo) |
| Capturas de tela de telefone | **2 a 8** (recomendado 4 ou mais), JPG ou PNG 24 bits sem transparência, lados entre 320 e 3.840 px, lado maior no máximo 2× o menor. Recomendado **1080×1920** (9:16) | A fazer (lista abaixo). As capturas atuais em `media/screens/` (540×1170) **não servem**: proporção 2,17:1, acima do limite de 2:1, e resolução baixa |
| Tablet 7" e 10" | Opcional | Não necessário para o primeiro envio |
| Vídeo promocional | Opcional (link do YouTube) | — |

### Gráfico de destaque (1024×500)
- Fundo creme da marca (#FFF6EE) com o padrão ilustrado laranja usado nos stories.
- Mascote (sininho) à direita, inteiro, ocupando cerca de 40% da altura, **com pelo menos 60 px de margem** em todos os lados.
- Texto à esquerda, em Nunito 900, no máximo 2 linhas: **"Você vive, eu lembro."** e, abaixo, menor, "Agenda · Ciclo · Contas · Listas".
- Nada importante nas bordas (a Play pode cortar ou sobrepor o botão de play quando há vídeo); não repetir o ícone do app; sem preço, sem "grátis", sem selos de ranking (proibidos pela política de metadados).

### Capturas de tela de telefone (1080×1920, em ordem)
1. **Hoje** — agenda do dia com compromissos de uma profissão. Legenda: "A agenda com a cara da sua profissão".
2. **Escrever do seu jeito** — assistente entendendo "dentista amanhã às 15h". Legenda: "Escreva do seu jeito, o Lembra agenda".
3. **Meu ciclo** — previsão e calendário do ciclo. Legenda: "Seu ciclo, previsto e explicado".
4. **Dinheiro** — contas do mês e saldo. Legenda: "Contas do mês sem susto".
5. **Calendário do mês**. Legenda: "O mês inteiro de uma vez".
6. **Modo Pessoal** — aniversários e listas. Legenda: "O que é seu, só você vê".
7. (opcional) **Notificação discreta** na tela bloqueada.
8. (opcional) **Conquistas/amigos**.

Regras: usar conta de demonstração com dados fictícios (nunca dados de usuárias reais); sem barra de status com notificações pessoais; sem preços nem a palavra "grátis" na imagem.

## Classificação de conteúdo (questionário IARC)

Respostas sugeridas, conforme o que o app faz hoje:

| Pergunta | Resposta | Motivo |
|---|---|---|
| Categoria do app | Utilitário, produtividade, comunicação ou outro | — |
| Violência, medo, sexo, linguagem imprópria, drogas, apostas | Não | — |
| Os usuários podem interagir ou trocar conteúdo? | **Sim** | Mensagens privadas, stories com fotos, comentários e curtidas entre amigos |
| Compartilha a localização atual do usuário com outros usuários? | **Não** | "Perto de você" é opcional, desligado por padrão, e guarda só um ponto arredondado (~1 km), sem mostrar a localização a ninguém |
| Permite compras digitais? | **Sim** | Planos Essencial, Profissional e Pioneiros |
| Conteúdo gerado por usuários com moderação/denúncia? | Sim, há denúncia de mensagens | — |

Resultado esperado: classificação **Livre/12+** (no Brasil, ClassInd), com o aviso "Interação de usuários" e "Compras no app".

### Público-alvo e conteúdo
- Faixa etária alvo: **18 anos ou mais** (marcar também 13–17 se quiser incluir adolescentes; o app bloqueia menores de 13 e já tem modo anônimo para 13–17). **Não** marcar faixas abaixo de 13 anos (evita a política Famílias).
- Anúncios: **Não contém anúncios**.
- Declaração de **app de saúde** (obrigatória na Play): marcar "Saúde menstrual / acompanhamento do ciclo" e "Bem-estar". Informar que não é dispositivo médico e não faz diagnóstico.
- Declaração de **serviços financeiros**: marcar "Nenhum" — o app só organiza gastos que a própria pessoa digita; não movimenta dinheiro.

## Segurança dos dados (formulário Data safety)

Perguntas gerais:
- Coleta ou compartilha dados do usuário? **Sim.**
- Todos os dados são criptografados em trânsito? **Sim** (HTTPS em tudo).
- O usuário pode pedir a exclusão dos dados? **Sim** — no app (Ajustes → Privacidade e dados) e em https://meulembra.com.br/excluir-conta/.
- Compartilhamento com terceiros: **Sim, marcar como compartilhado** o que vai para a inteligência artificial (Cloudflare Workers AI e Anthropic): o Google trata IA de terceiros como compartilhamento. Firebase/Google Cloud, Cloudflare (servidor), Stripe e Google Play atuam como prestadores de serviço.
- Envio para IA: só com consentimento no app (tela "Inteligência artificial"; para saúde, uma permissão separada em "Explicar com IA").

Dados coletados (todos **não vendidos**, **não usados para publicidade**):

| Tipo na Play | Dado | Obrigatório? | Finalidade |
|---|---|---|---|
| Informações pessoais → Nome | nome, apelido | Obrigatório | Funcionalidade do app, gerenciamento da conta |
| Informações pessoais → Endereço de e-mail | e-mail do login | Obrigatório | Gerenciamento da conta, comunicação com o desenvolvedor |
| Informações pessoais → Número de telefone | celular | Opcional | Funcionalidade (encontrar amigos) |
| Informações pessoais → Outras informações | CPF (um teste grátis por pessoa), data de nascimento, profissão, cargo, local de trabalho, rotina | Parte obrigatória (CPF e nascimento), resto opcional | Funcionalidade, gerenciamento da conta, prevenção de fraude |
| Informações financeiras → Histórico de compras | plano comprado | Opcional | Funcionalidade, gerenciamento da conta |
| Informações financeiras → Outras informações financeiras | gastos, entradas e contas que a pessoa digita | Opcional | Funcionalidade do app |
| Saúde e condicionamento físico → Informações de saúde | ciclo menstrual, sintomas, método contraceptivo, consultas, remédios | Opcional | Funcionalidade do app. **Compartilhado** com a IA só no "Explicar com IA", com permissão própria (resumo sem nome) |
| Mensagens → Outras mensagens no app | mensagens privadas e comentários (apagados em 24 h) | Opcional | Funcionalidade do app |
| Fotos e vídeos → Fotos | fotos de perfil, stories e mensagens; imagem do Importar print | Opcional | Funcionalidade do app. A imagem do print é **compartilhada** com a IA e processada de forma temporária |
| Arquivos de áudio → Gravações de voz | áudios de mensagens | Opcional | Funcionalidade do app |
| Localização → Localização aproximada | ponto arredondado (~1 km) do "Perto de você" | Opcional (desligado por padrão) | Funcionalidade do app |
| Contatos | apenas códigos SHA-256 dos números escolhidos, comparados e **não guardados** | Opcional | Funcionalidade (encontrar amigos). Marcar "processado de forma temporária" |
| Atividade no app → Interações | telas e botões usados, contagens de uso | Obrigatório | Análise, funcionalidade |
| Atividade no app → Outro conteúdo gerado pelo usuário | compromissos, listas, bilhetes, aniversários; perguntas ao assistente | Obrigatório | Funcionalidade do app. Perguntas ao assistente e títulos da agenda são **compartilhados** com a IA, só com consentimento |
| Informações e desempenho do app → Registros de falhas / Diagnóstico | erros do app | Obrigatório | Análise |
| IDs do dispositivo ou outros IDs | token de notificação (push) | Opcional | Funcionalidade (notificações) |

A senha não é coletada pelo Lembra (fica no Firebase Authentication) e os dados do cartão não passam pelo Lembra (ficam na Stripe/Google).

## Antes de enviar a primeira versão (checklist)

1. Criar a conta de desenvolvedor (US$ 25) — **só o Henrique**.
2. Criar o app com o package `br.com.meulembra.app` e ativar o **Play App Signing**.
3. Enviar o `.aab` para a faixa de **teste fechado** (ver `ASSINATURA.md`). O teste interno serve só para conferir antes, mas **não conta** para os 14 dias.
4. Copiar a impressão digital SHA-256 da **chave de assinatura do app** (Play Console → Configuração → Integridade do app) e adicioná-la ao `.well-known/assetlinks.json` (sem apagar a que já está lá). Sem isso, o app instalado pela Play abre com a barra de endereço do navegador.
5. Ligar o Google Play Billing (ver abaixo) antes de vender planos dentro do app.
6. Preencher ficha, classificação, público-alvo, declaração de saúde e segurança dos dados com o que está acima.
7. Teste fechado com pelo menos 12 testadores inscritos sem parar por 14 dias (a conta é pessoal: exigência da Play para contas pessoais criadas depois de 13/11/2023). Convidar **15 a 20 pessoas**: se o número cair abaixo de 12, quem entra no lugar começa a contar do zero. Cada testador precisa aceitar o convite, instalar e **abrir o app em vários dias**, entrando com o mesmo e-mail do Gmail usado no convite (o Painel do dono mostra os dias de uso por e-mail). Anotar tudo em `DIARIO-DO-TESTE.md`.
8. Conta de demonstração para o revisor: criar uma conta com a ficha já preenchida (CPF de teste válido só para essa conta), liberar o acesso cortesia pelo Painel do dono e colocar e-mail e senha em Play Console → Acesso ao app. Nunca usar dados de pessoas reais.
9. Rodar `npx cap sync android` e conferir o manifesto final no Android Studio (aba "Merged Manifest" do `AndroidManifest.xml`): não pode aparecer `READ_MEDIA_IMAGES`, `READ_MEDIA_VIDEO`, `READ_MEDIA_VISUAL_USER_SELECTED` nem `READ_EXTERNAL_STORAGE`.
10. Depois do primeiro envio, ler o **relatório de pré-lançamento** no Play Console (roda o app em celulares de verdade) e corrigir o que ele apontar.

## Pagamentos dentro do app (pendente)

A política de pagamentos da Play exige o **Google Play Billing** para assinaturas digitais vendidas dentro do app. Hoje o site cobra pela Stripe. Para não violar a política, a versão 2.58.6 **bloqueia a compra pela Stripe quando o Lembra está aberto pelo app da Play** (detecção do TWA em `js/loja.js`) e mostra: "Por enquanto, os planos não podem ser comprados pelo app da Google Play. Seu acesso continua liberado." Como tudo é grátis até 31/12/2026, ninguém fica sem acesso.

Para ligar a venda pela Play depois que a conta existir:
1. Cadastrar os produtos no Play Console com os códigos de `js/loja.js` (`lembra.essencial.mensal`, `lembra.essencial.anual`, `lembra.profissional.mensal`, `lembra.profissional.anual`, `lembra.pioneiros`, `lembra.dupla.mensal`, `lembra.equipe.mensal`).
2. Ativar `"playBilling": { "enabled": true }` em `features` do `twa-manifest.json`, rodar `bubblewrap update` e gerar um novo AAB (versionCode 2).
3. Implementar a compra no TWA com a Digital Goods API + Payment Request e validar o token no servidor (`/billing/store-verify`, que já recebe `plataforma: 'android'`).
