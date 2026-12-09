# Lembra: app nativo da Google Play (Capacitor 8)

O app leva **o site inteiro compilado dentro do APK** (html, js, css, imagens, vídeo da abertura, fontes). Não existe `server.url`: ele abre sem internet, e a internet serve só para sincronizar (Firestore e Worker).
O pacote continua `br.com.meulembra.app`, com a mesma chave de upload do TWA. Assim o AAB substitui o TWA na mesma ficha da Play.

## Como gerar
Precisa de JDK 21, Android SDK 36 e Node 22 ou mais novo.
```bash
cd app-nativo && npm install
npm run sync                                   # build do site + www + cap sync
cd android && ./gradlew assembleDebug          # APK de teste (app/build/outputs/apk/debug)
LEMBRA_VERSION_CODE=3 LEMBRA_KEYSTORE=/caminho/upload.keystore LEMBRA_KEYSTORE_PASSWORD=... LEMBRA_KEY_PASSWORD=... ./gradlew bundleRelease
```
- **A cada envio para a Play, suba o `LEMBRA_VERSION_CODE`.** O TWA foi o 1 e o primeiro nativo é o 2.
- O `versionName` vem do `version.json` da raiz.
- O alias da chave é `lembra` (mude com `LEMBRA_KEY_ALIAS`).
- Nenhuma senha fica no repositório.
- O app tem **todas as funções do site**: Meu ciclo, remédios, saúde, finanças, amigos, stories e planos. Nada é escondido. (As antigas variáveis `LEMBRA_CICLO` e `LEMBRA_COMPRAS` não existem mais.)

## O que muda dentro do app (o site continua igual)
O `copiar-web.mjs` injeta a bandeira `window.__LEMBRA_NATIVO`, e `js/nativo.js` faz o resto:
- **Lembretes no próprio celular:**
  - Saem do mesmo `buildSchedule()` do servidor e cobrem os próximos 14 dias, com no máximo 60 por vez.
  - São agendados com `@capacitor/local-notifications` (`allowWhileIdle`).
  - Tocam com o app fechado, sem internet e depois de reiniciar o celular.
  - Usam o canal `lembra-sininho`, com o som `res/raw/sininho.ogg` e o ícone `ic_stat_lembra`.
  - A lista é refeita ao abrir o app, ao voltar para ele e a cada mudança na agenda.
- **Sem service worker e sem Web Push.**
- **Planos pela Google Play Billing** (veja abaixo). O site continua na Stripe.
- **Abertura instantânea:** ao sair do app, a tela Hoje fica guardada como uma "foto". Na próxima abertura, a foto aparece no lugar da splash enquanto o app carrega por trás e depois é trocada pela tela de verdade, sem pular nada. Vale só para a mesma conta e o mesmo dia. A sincronização com a nuvem roda em segundo plano, sem tela de carregamento.
- **Tela de ponta a ponta:**
  - barras de status e de navegação transparentes;
  - a cor dos ícones das barras acompanha cada tela;
  - as áreas seguras são respeitadas.
  - No Android 15 ou mais novo, o próprio sistema faz isso. Nos anteriores, só vale com WebView 140 ou mais novo; senão fica o layout clássico (`MainActivity.java`).
- **Cara de app, não de site:**
  - sem zoom de pinça, sem "puxar além do fim" e sem barras de rolagem;
  - sem destaque azul ao tocar;
  - sem menu de copiar ao segurar botões e imagens (texto selecionável só nos campos);
  - sem arrastar imagens.
  - O tamanho de fonte do celular é respeitado, entre 85% e 140%.
- **Modo escuro** segue o celular desde a splash: `values-night/colors.xml`, sem clarão branco.
- **Ícone temático** (Android 13 ou mais novo): `ic_launcher_monochrome` é o sininho com rosto, sem fundo e sem alça.
- **Botão e gesto voltar** (com o voltar preditivo do Android 14 ou mais novo), nesta ordem:
  1. fecha o teclado;
  2. fecha a janela ou tela aberta por cima;
  3. volta à aba anterior;
  4. vai para o Hoje;
  5. no Hoje, mostra "Toque de novo para sair".
- **Links:**
  - sites abrem numa aba do navegador por cima do app (Custom Tabs, `@capacitor/browser`);
  - WhatsApp, telefone, e-mail e mapas abrem o app certo;
  - termos, privacidade e suporte abrem dentro do app, sem internet;
  - um link para uma tela que não existe mostra uma tela amigável com o mascote.
- **Teclado:**
  - o campo sobe acima do teclado;
  - o Enter vira "Próximo" ou "Concluir" conforme o campo.
- **Concluir uma tarefa vibra.**
- **Links de convite e compartilhamento** saem sempre com `https://meulembra.com.br/`.
- **Origem interna:** `https://app.meulembra.com.br` (`server.hostname`). **Não troque depois de publicar**, porque os dados locais das pessoas ficam presos a essa origem.

## Antes de publicar
1. **Worker:** `ALLOWED_ORIGINS` já inclui `https://app.meulembra.com.br`. Ele é publicado sozinho pelo GitHub Actions. Sem isso, o assistente, os cinemas e o suporte não funcionam no app.
2. **Firebase → Authentication → Settings → Domínios autorizados:** adicione `app.meulembra.com.br`.
3. **Play Console:**
   - Preencha a declaração de alarme exato, se for usar `USE_EXACT_ALARM`.
   - Sem ela, no Android 14 ou mais novo, o botão "Tocar no minuto exato" (Ajustes → Notificações) leva a pessoa a liberar.
4. **Testar no celular:** use o checklist do documento de instruções. Os principais pontos:
   - modo avião;
   - lembrete com o app fechado;
   - reiniciar o celular;
   - botão voltar;
   - compra de teste dos planos pela Play.

## Cobrança pela Google Play
No app, os planos são comprados pela Google Play (o site continua na Stripe). O servidor confere cada compra com a Google antes de liberar.
1. **Play Console → Monetizar → Produtos → Assinaturas:** crie as assinaturas abaixo. Em cada uma, crie um plano base com o id `padrao`, renovação automática e o preço indicado.
   - `lembra.essencial.mensal` — mensal, R$ 12,90
   - `lembra.essencial.anual` — anual, R$ 119,90
   - `lembra.profissional.mensal` — mensal, R$ 19,90
   - `lembra.profissional.anual` — anual, R$ 179,90
   - `lembra.dupla.mensal` — mensal, R$ 7,90
   - `lembra.equipe.mensal` — mensal, R$ 29,90
2. **Produtos no app (compra única):** `lembra.pioneiros` — R$ 199,00.
3. **Conta de serviço:**
   - No Google Cloud do mesmo projeto, crie uma conta de serviço e baixe a chave em JSON.
   - Ative a "Google Play Android Developer API".
   - No Play Console → Usuários e permissões, convide o e-mail da conta de serviço com as permissões "Ver dados financeiros" e "Gerenciar pedidos e assinaturas".
4. **GitHub → Settings → Secrets → Actions:** crie `GOOGLE_PLAY_SERVICE_ACCOUNT` com o conteúdo inteiro do JSON. O próximo deploy do servidor passa a conferir as compras. Sem essa chave, nada é liberado.
5. **Teste:** em Play Console → Configuração → Teste de licença, cadastre seu e-mail. Compras de teste não cobram.

## O que ainda falta
- **Avisos vindos do servidor** (o parceiro marcou ou concluiu, Dupla/Equipe):
  - Precisam de `@capacitor/push-notifications` (FCM) e do `google-services.json` em `android/app/`.
  - O Worker passa a mandar pela FCM HTTP v1 com `android_channel_id: "lembra-sininho"`.
- **Entrar com Google** (se entrar no app): use `@capacitor-firebase/authentication`, porque o Google bloqueia login em WebView. Cadastre as impressões SHA da chave de upload e da chave de assinatura da Play.
- **Tamanho:** o app tem cerca de 66 MB.
  - Dá para baixar sob demanda as mídias sazonais (`media/niver`, `media/natal`, `media/clima`) e guardar no Cache Storage.
  - Isso deixaria o app com cerca de 25 MB.
- **Atualizar sem passar pela loja** (Capgo ou próprio): é opcional. Avise antes de contratar algo pago.
