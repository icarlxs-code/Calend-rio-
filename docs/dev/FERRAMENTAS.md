# Ferramentas de desenvolvimento do Lembra

Estas ferramentas servem **a quem programa o Lembra** (pessoas e agentes de IA).
Nenhuma delas vai para o app, para o servidor ou para os usuários.

| Ferramenta | Para que serve | Onde está configurada | Licença |
|---|---|---|---|
| Context Mode | o agente de programação lê arquivos grandes, logs e saídas de testes sem lotar a memória da conversa; índice local em SQLite | `.claude/settings.json` (plugin) | Elastic 2.0: uso interno liberado; não pode ser revendido como serviço |
| Stitch (Google) | gerar e revisar telas a partir do Design System | `.mcp.json` (sem chave) | skills Apache 2.0 |
| Claude BugHunter | método de auditoria de segurança, só em teste | `docs/dev/AUDITORIA-SEGURANCA.md` | MIT / CC-BY 4.0 |
| Teste de segredos | impede que chaves entrem no repositório | `test/segredos.test.js` (roda em todo `npm test`) | nosso |

## Context Mode

- Liga sozinho quando o Claude Code abre o projeto e aceita o plugin (marketplace `mksglu/context-mode`).
- Exige Node 24.15 ou mais novo na máquina de quem programa.
- Os índices ficam em `~/.context-mode` na máquina de quem programa: **nada sai do computador**.
- **Não usar o "Context Mode Gateway"** (serviço pago separado que envia as conversas para o servidor deles).
- Ele não tem lista de arquivos ignorados. Por isso o `.claude/settings.json` bloqueia a leitura de
  `.env`, `.dev.vars`, chaves de assinatura Android e `worker/deploy.txt`. Dados de produção
  nunca estão no repositório; não copie exportações de usuários para a pasta do projeto.
- Não confundir com a memória dos usuários (Fase 5): o Context Mode atende só os agentes de desenvolvimento.

## Stitch

1. Crie a chave em stitch.withgoogle.com → Settings → API Keys (conta do dono do Lembra).
2. Guarde a chave **só** como variável de ambiente `STITCH_API_KEY` na máquina ou nos segredos do ambiente de nuvem. Nunca no código, nunca no GitHub (o teste de segredos barra).
3. O `.mcp.json` lê `${STITCH_API_KEY}`. Sem a chave, o Stitch simplesmente não conecta; o app não depende dele.
4. Toda tela gerada pelo Stitch passa pelo Design System (Fase 3) antes de entrar no app.

## Regra de ouro

Se uma ferramenta destas parar ou sumir, o Lembra continua funcionando igual.
