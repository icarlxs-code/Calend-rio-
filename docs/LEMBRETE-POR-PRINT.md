# Lembrete por print

No Pessoal ou no Trabalho, abra o editor de um lembrete novo pelo botão **+**, escolha **Importar print**, selecione um PNG/JPG/WebP e toque **Ler print**. Corrija o título, complete o dia e confirme a hora quando houver. **Preencher lembrete** volta ao editor; só **Salvar** cria o item. O fluxo manual continua disponível sem internet, sem credencial ou em caso de erro.

## Configuração segura

- O Worker usa a chave `OPENAI_API_KEY` como segredo do Cloudflare, nunca no frontend, Git, logs ou conversa. Prefira um projeto OpenAI separado para o Lembra; confira acesso ao modelo e a cobrança antes de habilitar.
- `OPENAI_PRINT_MODEL` é opcional (padrão `gpt-5.4-mini`); deve aceitar imagem e saída estruturada no Responses API. O Claude/Cloudflare do assistente continua sem alteração.
- O caminho aplica a mesma regra de plano do assistente. O limite padrão é 5 leituras por conta e 60 no total por dia UTC; ajuste `PRINT_MAX_PER_USER` e `PRINT_MAX_PER_DAY` no Worker conforme a política de custo.
- Na folha de importação o usuário recebe aviso sobre a OpenAI antes do envio. O app reencoda a imagem selecionada sem EXIF ou nome do arquivo. A API externa recebe só a imagem, e não o login, histórico ou dados da agenda. O aplicativo não persiste o print. A chamada usa `store: false`; isso não substitui a política de retenção do provedor. Evite prints com dados pessoais desnecessários e não use exemplos reais no teste.
- Para um teste com o provedor real, configure o segredo em um Worker de homologação ou versão de teste, com armazenamento e notificações separados. Confira um print sintético com ano e minuto explícitos, um ambíguo, uma falha de rede e um caso acima da cota. Valide também no Safari instalado no iPhone antes de habilitar para clientes.
- Atenção: os workflows atuais de servidor podem publicar em pushes com mudanças de Worker fora da branch padrão. Não empurre uma branch de teste com esses caminhos sem bloquear a publicação. Não use a configuração de produção para rodar testes.

## Testes locais

```sh
npm ci
(cd functions && npm ci && npm test)
(cd worker && npm ci && npm test)
npm test
npm run build
```

A suíte de print usa uma resposta simulada da OpenAI e não precisa de chave. Veja também [controles de dados da OpenAI](https://developers.openai.com/api/docs/guides/your-data) e [segredos no Cloudflare](https://developers.cloudflare.com/workers/configuration/secrets/).
