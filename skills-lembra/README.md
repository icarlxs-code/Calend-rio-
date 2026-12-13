# Skills oficiais do Lembra

Cada pasta é uma skill independente: tem um `SKILL.md` na raiz (nome, quando usar, como funciona, onde está o código e como testar).
Elas descrevem o que o Lembra já faz hoje, com os arquivos reais do repositório. Nada aqui traz chave, senha, e-mail ou dado de pessoa.

| Skill | Para que serve |
|---|---|
| `lembra-lembretes-e-avisos` | Como os lembretes viram avisos no celular (agendamento no app, disparo no servidor, privacidade) |
| `lembra-remedios` | Cadastro, frequência, horários livres, estoque e avisos discretos dos remédios |
| `lembra-assistente` | O assistente: entende o pedido, mostra o que vai fazer, confirma e desfaz |
| `lembra-atendimentos` | Quem atende clientes: confirmação pelo link, véspera, veio/faltou, relatório e clientes |

Estas skills ficam só neste repositório. Não foram enviadas a nenhum catálogo ou loja externa.
Para validar a estrutura: `node --test test/skills-lembra.test.js`.
