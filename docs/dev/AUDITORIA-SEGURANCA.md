# Auditoria de segurança do Lembra (método inspirado no Claude BugHunter)

Só para o **próprio Lembra**, só em **ambiente de teste** (emuladores do Firebase + servidor local).
Nunca teste destrutivo em produção. Nenhuma ferramenta ofensiva fica disponível para usuários.

## Quando rodar

- Antes de publicar qualquer rota nova no servidor (`worker/src`), regra nova no banco (`firestore.rules`) ou recurso de IA.
- Uma revisão completa a cada fase do plano de evolução.
- `npm test` já roda o teste de segredos em toda publicação.

## Checklist (prioridades do Lembra)

| Área | O que conferir | Onde |
|---|---|---|
| Autenticação | toda rota fora de `/public/*` exige token válido do Firebase | `worker/src/index.js`, `auth.js` |
| Autorização / outra conta | nenhuma rota aceita `uid` vindo do corpo sem conferir com o token; regras do banco só deixam ler/gravar o próprio usuário | `index.js`, `firestore.rules` |
| Dados pessoais | logs e erros sem nome, e-mail, telefone, saúde ou valores | `errlog.js`, `console.log` no servidor |
| APIs | limite por minuto (`LIMITS`), tamanho máximo do corpo, método certo | `index.js` |
| Injeção na tela | todo texto de usuário passa por `esc()` antes de `innerHTML` | `js/` |
| Mensagens entre janelas | `message` só de fontes confiáveis (service worker / WebSocket próprio) | `js/` |
| Configuração | CORS só para os endereços do Lembra; CSP, `referrer`, anti-moldura (frame) | `index.html`, `index.js` |
| Credenciais | nada no repositório (teste automático) | `test/segredos.test.js` |
| Dependências | `npm audit --omit=dev` no app, no servidor e no app nativo | `package.json` |
| Sessão | sair da conta limpa dados locais; token expira | `js/auth*` |
| IA / agentes | texto do usuário, prints e páginas externas são dados, nunca ordens; ações de escrita pedem confirmação; teto de uso por pessoa e por dia | `claude.js`, `entende-ia.js`, `print-draft.js`, `cota.js` |

## Para cada falha encontrada

1. causa · 2. gravidade (crítica/alta/média/baixa) · 3. evidência **sem dados pessoais** ·
4. correção proposta · 5. correção (com autorização) · 6. teste automático que reproduz ·
7. confirmar que o teste passa depois da correção.

## Registro

### 2026-12-16 — versões 4.x (código novo desde a 3.9.0)

- Injeção na tela: código novo (`pc.js`, `financas.js`, `print-import.js`, `acoes-item.js`) usa `esc()` em todo texto de usuário; caixas de confirmação e avisos também escapam. **Sem falha.**
- Mensagens entre janelas: só do próprio service worker, do WebSocket do Hub e do canal "Perto" (texto escapado). **Sem falha.**
- Redirecionamentos: só para endereços devolvidos pelo nosso servidor (Stripe) ou links que a pessoa tocou. **Sem falha.**
- CORS: lista fixa de endereços; CSP e anti-moldura presentes. **Sem falha.**
- `/print/draft`: exige login e plano, aceita só JPEG normalizado até ~700 KB, cota por pessoa e por dia, resposta da IA limpa campo a campo. **Sem falha.**
- **Baixa — `/public/entende` sem login:** limite de 80 por endereço e 400 por dia no total; poucos endereços podem gastar a cota do dia de todos. Hoje só a prévia `/teste-4/` chama. Correção proposta (Fase 6): exigir login e dar cota por conta.
- Segredos: nenhum no repositório (teste novo, 2026-12-16).
- Dependências de produção: `npm audit --omit=dev` sem vulnerabilidades no app e no servidor.
