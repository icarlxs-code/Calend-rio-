# Lembrete por print

No Pessoal ou no Trabalho, abra o editor de um lembrete novo pelo botão **+**, escolha **Importar print**, selecione PNG/JPG/WebP e toque **Ler print**. Confira o título, o dia e a hora. **Preencher lembrete** volta ao editor; só **Salvar** cria o item. Se a data estiver ambígua, o campo fica em branco. O fluxo manual continua disponível quando a leitura falha.

## Integração e limites

- O Worker reaproveita o binding `AI` que o Lembra já tem no Cloudflare. A leitura usa [Gemma 4 com visão](https://developers.cloudflare.com/workers-ai/models/gemma-4-26b-a4b-it/). Não requer chave da OpenAI, token adicional, nem troca o Claude/Cloudflare do chat existente.
- O caminho aplica a mesma regra de plano do assistente. O limite padrão é 3 leituras por conta e 20 no total por dia UTC (opcionais `PRINT_MAX_PER_USER` e `PRINT_MAX_PER_DAY`, com teto de 10 e 50). A Cloudflare também aplica a [cota da conta](https://developers.cloudflare.com/workers-ai/platform/pricing/); não há retomada automática com outro provedor.
- O app só envia depois do toque em **Ler print**. O arquivo é reencodado sem EXIF ou nome. O modelo recebe a imagem e instruções fixas, não o login, agenda ou histórico. O app não persiste o print. Recorte do arquivo dados pessoais desnecessários.
- Para homologar: use um Worker isolado com o binding `AI`, sem o banco de produção nem notificações. Use um print sintético com ano e minuto explícitos; teste também data ambígua, falha de rede e cota. Valide no Safari/iPhone antes de liberar.
- Os workflows de servidor atuais podem publicar em pushes que alteram o Worker mesmo fora da branch padrão. Não empurre um teste nesses caminhos sem bloquear o deploy.

## Testes locais

```sh
npm ci
(cd functions && npm ci && npm test)
(cd worker && npm ci && npm test)
npm test
npm run build
```

A suíte de print simula o binding Workers AI, portanto não precisa de conta, chave nem cobrança. O Sininho continua no renderer WebGL original, com fallback Canvas.
