# Lembra — agenda pessoal com lembretes, assistente de IA e gamificação

**Lembra** é um aplicativo de organização pessoal para o celular: uma agenda (de trabalho e pessoal) que **avisa na hora certa, cobra quando você atrasa e comemora cada coisa feita** — não só anota. O mascote é um sino laranja que acompanha o usuário, guia o cadastro e reage ao que acontece no dia.

- **Site / app:** https://meulembra.com.br
- **Apresentação:** https://meulembra.com.br/conheca/
- **Termos de Uso:** https://meulembra.com.br/termos/ (v1.2, em vigor desde 23/11/2026)
- **Política de Privacidade:** https://meulembra.com.br/privacidade/ (v1.2, LGPD)
- **Suporte:** https://meulembra.com.br/suporte/ · **Excluir conta:** https://meulembra.com.br/excluir-conta/
- **Instagram:** [@meulembra](https://instagram.com/meulembra)
- **Versão em produção:** 2.58.2 (05/12/2026) — ver `version.json` / `release.json`
- **Status:** PWA/web em produção. Não há app nativo publicado (App Store / Google Play) — ver "App nativo" abaixo.

> **Mobile-first:** o app foi desenvolvido para o celular. No computador o layout pode parecer estranho — isso não é defeito.

## O que o app faz

### Agenda e lembretes (núcleo)

- **Tela Hoje + Calendário do mês** — compromissos em ordem de horário, próximo compromisso com contagem regressiva.
- **Marcar em linguagem natural** — ex.: "dentista sexta às 14h".
- **Assistente com IA** — responde em português usando os dados do usuário ("quanto gastei esse mês?", "quando minha menstruação vai parar?") e lança registros por texto ("gastei 45 na farmácia", "recebi um Pix de 150 da Maria").
- **Lembretes e notificações no celular, mesmo com o app fechado** — e **cobrança de atraso**: o app reavisa até resolver.
- **"Ficou pra trás"** — resolver pendências com Feito / Pra hoje.
- **Empresas/Clientes e agenda compartilhada** (convites de uso único, válidos por 7 dias).
- **Backup, lixeira (24h para restaurar), desfazer, exportar/importar ICS, importar do banco.**
- **Perguntar ao Claude** — abre o Claude com a agenda dos próximos 14 dias.

### Modo Pessoal e vida pessoal

- **Modo Pessoal** — agenda privada, listas, notas, aniversários.
- **Finanças** — gastos, Pix recebido, estorno, simulador, "plano até o próximo dinheiro".
- **Meu ciclo / Minha saúde** — menstruação, sintomas, conversa do dia, preventivo (Papanicolau).
- **Remédios** (lista e lembretes), **hábitos e humor**, **roupas, música e sons**.
- **Time do coração + futebol ao vivo** (API-Futebol; a chave fica só no servidor).
- **Retrospectiva** anual/compartilhável.

### Social e gamificação

- **XP, nível, 105 emblemas, ofensiva (streak), ranking** — foto de comprovação vale XP em dobro.
- **Stories só entre amigos** (a foto some em 24h), amigos, perfil público, "quem visitou".
- **Mascote animado** (sino laranja, expressões e falas) e **convites** (link de convite).

### Planos e cobrança

- **Lançamento: tudo grátis até 31/12/2026** (sem cartão). A partir de 2027, toda conta nova tem **7 dias grátis** com tudo liberado — um teste por pessoa (mesmo CPF, mesmo aparelho ou mesma conexão de internet em 30 dias).
- **Essencial:** R$ 12,90/mês ou R$ 119,90/ano · **Profissional:** R$ 19,90/mês ou R$ 179,90/ano · **Fundadores:** R$ 199, pagamento único, Profissional para sempre, só para as primeiras 200 contas.
- **Agenda compartilhada** (complemento mensal, à parte): Dupla R$ 7,90/mês (+1 pessoa) ou Equipe R$ 29,90/mês (+4 pessoas). Exige o plano base pago.
- **Cobrança no site: Stripe** (cartão e Pix no anual/Fundadores). **Nos apps das lojas, a cobrança será pela loja** (Compra no App / Google Play Billing) — decisão já tomada, código pronto (`js/loja.js` + `/billing/store-verify`, desligado até existirem as chaves).
- **Garantia de 7 dias** em planos pagos (direito de arrependimento, art. 49 do CDC).
- Planos antigos (mensal R$ 9,90 e vitalício R$ 150) continuam valendo para quem já tem.

## Stack

| Camada | Tecnologia |
|---|---|
| App | JavaScript vanilla (sem framework), empacotado com **esbuild** → `dist/` |
| Hospedagem do site | **GitHub Pages**, domínio próprio via `CNAME` → meulembra.com.br |
| Backend | **Firebase** projeto `calendario-48fdb` (Auth + Firestore; regras em `firestore.rules`) |
| Servidor | **Cloudflare Workers** (`worker/`, `calend-rio.icarlxs.workers.dev`) — push, billing/Stripe, IA |
| Funções | **Firebase Cloud Functions** (`functions/`, Node 22) |
| PWA | `manifest.webmanifest` (nome "Lembra · Agenda de trabalho e pessoal"), `sw.js` (offline/cache) |
| App nativo | **Capacitor** (`app-nativo/`, appId `br.com.meulembra.app`) — base pronta, projetos `ios/`/`android/` **ainda não gerados** |

## Como rodar e buildar

```bash
npm install
npm run build    # gera dist/ — rodar depois de qualquer mudança em js/ ou config.js
npm test         # testes do app (test/, Node test runner)
```

- **Testar no computador:** `npx http-server .` e abrir `http://localhost:8080`.
- **Testes do servidor:** `cd worker && npm install && npm test`
- **Testes das Functions:** `cd functions && npm install && npm test`
- **CI:** `.github/workflows/testes.yml` roda em todo push/PR (app + worker + functions + regras do Firestore).
- **Deploy:** cada push publica sozinho no GitHub Pages. O app publicado fica em `dist/`: poucos arquivos com nome versionado, gerados a partir de `js/` (a versão está em `release.json`; `min` é a versão mínima — abaixo dela o app se atualiza).

## Configuração (`config.js`)

Tudo o que muda sem mexer no código está em [`config.js`](config.js): nome do app, e-mail do dono (`adminEmail`, vê o Painel do dono), endereço do site, e-mail de suporte, versão dos Termos/Privacidade e o endereço do servidor de push.

> **Antes de anunciar:** preencher `legalId` (CPF/CNPJ), `legalAddress` e `supportWhatsapp` no `config.js` (Decreto 7.962/2013). Hoje estão vazios.
> **Segredos nunca vão no código:** `STRIPE_SECRET_KEY` e `STRIPE_WEBHOOK_SECRET` são segredos do Worker, configurados no painel da Cloudflare.

## Estrutura

```
index.html            página principal (SPA)
config.js             configurações do app (único arquivo a editar para personalizar)
conheca/              página de apresentação (landing)
termos/ privacidade/  Termos de Uso e Política de Privacidade v1.2
suporte/              suporte e FAQ
excluir-conta/        exclusão de conta
convite/              convites para o app
pago/                 retorno do pagamento
css/                  visual (claro e escuro automático)
js/                   app (142 módulos): app.js, store.js, billing.js, vip.js, loja.js,
                      game.js, ciclo.js, financas.js, mascote.js, stories.js, views/ (telas)
js/saude/             regras clínicas e catálogo de saúde
worker/               servidor Cloudflare Workers (src/, test/, wrangler.toml)
functions/            Firebase Cloud Functions (Node 22)
app-nativo/           Capacitor (app das lojas — base pronta, sem ios//android/ ainda)
test/                 testes do app (~36 arquivos)
.github/workflows/    testes.yml, servidor-gratis.yml, servidor-notificacoes.yml
sw.js                 service worker (offline/cache)
manifest.webmanifest  PWA
firestore.rules       regras de segurança do Firestore
LANCAMENTO.md         checklist de lançamento
LOJAS.md              roteiro App Store / Google Play
LOJAS-TEXTOS.md       textos prontos das lojas
AUDITORIA-LOJAS.md    auditoria pré-publicação, rodada 1 (23/11/2026)
version.json          versão em produção (2.58.2)
release.json          versão + notas da versão
```

## Documentos internos

- [`LANCAMENTO.md`](LANCAMENTO.md) — checklist de lançamento (Firebase, Stripe, domínio, teste grátis, divulgação).
- [`LOJAS.md`](LOJAS.md) — roteiro para App Store e Google Play.
- [`LOJAS-TEXTOS.md`](LOJAS-TEXTOS.md) — nome, subtítulo, palavras-chave e descrição prontos para as lojas.
- [`AUDITORIA-LOJAS.md`](AUDITORIA-LOJAS.md) — auditoria pré-publicação, rodada 1 (23/11/2026).

## Estado atual (05/12/2026)

- App em produção na v2.58.2, deploy em dia com o repositório.
- Stripe **não está pronto para cobrar de verdade**: a conta tem itens "Incompleto" (dados do responsável, conta bancária) — sem isso a Stripe recusa cobranças reais.
- Contas de desenvolvedor Apple/Google **não existem ainda**; apps das lojas **não gerados**.
- Branch default: `claude/sweet-goldberg-5wxl1u`. **Não existe branch `main`/`master`.**
- Sem licença declarada no repositório.
